/**
 * Pure scoring logic for topic and resource recommendations. It has no database access so
 * it can be unit tested; `recommendationService.ts` loads the data and calls in here.
 *
 * Signals, in order of weight:
 *  1. Collaborative: topics searched by other learners who searched what you searched.
 *  2. Curriculum: hand-written "learn next" links between well-known topics.
 *  3. Popularity: what is trending across LearnOpto (cold start / filler).
 * Each user search is weighted by recency (half-life of 14 days) and repetition.
 */

export type SearchSignal = { query: string; createdAt: Date };
export type PeerSearch = { userId: string; query: string };
export type TopicRecommendation = { topic: string; reason: string; score: number };

const HALF_LIFE_DAYS = 14;
const DAY_MS = 24 * 60 * 60 * 1000;

const STOPWORDS = new Set(
  "a an and the of for to in on with how what why is are learn learning basics basic intro introduction tutorial course guide beginner beginners advanced complete full from vs using into about".split(
    " "
  )
);

export const normalizeTopic = (query: string): string =>
  query
    .toLowerCase()
    .replace(/[^\p{L}\p{N}+#.\s-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

export const tokenize = (query: string): string[] =>
  normalizeTopic(query)
    .split(" ")
    .map((t) => t.replace(/^[.-]+|[.-]+$/g, ""))
    .filter((t) => t.length > 1 && !STOPWORDS.has(t));

/** Display form: keep the user's casing but tidy whitespace. */
const displayTopic = (query: string): string => query.trim().replace(/\s+/g, " ");

/**
 * Curriculum links: if you studied the key, these are good next topics. Keys are matched
 * against the tokens of a search (so "react hooks" matches "react").
 */
export const TOPIC_GRAPH: Record<string, string[]> = {
  javascript: ["TypeScript", "React", "Node.js", "Async JavaScript and Promises", "DOM manipulation"],
  typescript: ["React with TypeScript", "Node.js with TypeScript", "Advanced TypeScript generics", "Zod schema validation"],
  react: ["React Hooks", "Next.js", "State management with Redux Toolkit", "TanStack Query", "Testing React components"],
  next: ["React Server Components", "Next.js App Router", "Vercel deployment"],
  node: ["Express.js", "REST API design", "Authentication with JWT", "PostgreSQL with Prisma"],
  express: ["REST API design", "Authentication with JWT", "API rate limiting", "Node.js testing with Vitest"],
  python: ["Data structures in Python", "NumPy", "Pandas", "FastAPI", "Object oriented programming in Python"],
  pandas: ["Data visualization with Matplotlib", "NumPy", "SQL for data analysis", "Exploratory data analysis"],
  numpy: ["Pandas", "Linear algebra for machine learning", "Matplotlib"],
  machine: ["Deep learning", "Scikit-learn", "Feature engineering", "Linear algebra for machine learning", "Statistics for data science"],
  ml: ["Deep learning", "Scikit-learn", "Feature engineering", "Statistics for data science"],
  deep: ["Neural networks from scratch", "PyTorch", "Convolutional neural networks", "Transformers"],
  ai: ["Machine learning", "Prompt engineering", "Large language models", "Retrieval augmented generation"],
  llm: ["Prompt engineering", "Retrieval augmented generation", "Fine-tuning language models", "AI agents"],
  pytorch: ["Convolutional neural networks", "Transformers", "Deep learning"],
  sql: ["PostgreSQL", "Database indexing", "Database normalization", "SQL joins"],
  postgresql: ["Database indexing", "Prisma ORM", "Query optimization"],
  database: ["SQL", "Database normalization", "NoSQL databases", "Database indexing"],
  docker: ["Kubernetes", "Docker Compose", "CI/CD pipelines"],
  kubernetes: ["Helm", "Service mesh", "Kubernetes networking"],
  devops: ["Docker", "CI/CD pipelines", "Terraform", "Linux command line"],
  git: ["GitHub Actions", "Git branching strategies", "CI/CD pipelines"],
  linux: ["Bash scripting", "Linux networking", "Docker"],
  aws: ["AWS Lambda", "Cloud architecture", "Terraform"],
  cloud: ["Cloudflare Workers", "AWS", "Serverless architecture"],
  java: ["Spring Boot", "Object oriented programming", "Data structures and algorithms"],
  spring: ["Spring Security", "Microservices", "REST API design"],
  algorithms: ["Dynamic programming", "Graph algorithms", "System design"],
  data: ["Data structures and algorithms", "SQL", "Statistics for data science"],
  dsa: ["Dynamic programming", "Graph algorithms", "Binary search"],
  system: ["Distributed systems", "Caching strategies", "Load balancing", "Database sharding"],
  html: ["CSS", "JavaScript", "Web accessibility"],
  css: ["Tailwind CSS", "CSS Grid and Flexbox", "Responsive web design"],
  tailwind: ["shadcn/ui", "Responsive web design", "React"],
  web: ["HTML", "CSS", "JavaScript", "Web performance"],
  security: ["OWASP Top 10", "Web authentication", "Cryptography basics"],
  cybersecurity: ["Network security", "Ethical hacking", "OWASP Top 10"],
  rust: ["Rust ownership and borrowing", "Async Rust", "WebAssembly"],
  go: ["Go concurrency", "Building REST APIs in Go", "gRPC"],
  c: ["Pointers in C", "Data structures in C", "Operating systems"],
  "c++": ["STL in C++", "Object oriented programming in C++", "Competitive programming"],
  statistics: ["Probability", "Hypothesis testing", "Machine learning"],
  calculus: ["Linear algebra", "Multivariable calculus", "Differential equations"],
  math: ["Linear algebra", "Calculus", "Discrete mathematics"],
  physics: ["Classical mechanics", "Electromagnetism", "Quantum mechanics"],
  design: ["UI/UX design", "Figma", "Design systems"],
  figma: ["Design systems", "Prototyping in Figma", "UI/UX design"],
  flutter: ["Dart", "State management in Flutter", "Firebase"],
  android: ["Kotlin", "Jetpack Compose", "Android architecture components"],
  ios: ["Swift", "SwiftUI", "iOS app architecture"],
  blockchain: ["Solidity", "Ethereum smart contracts", "Web3"],
};

export const DEFAULT_TOPICS = [
  "JavaScript",
  "Python",
  "Machine learning",
  "React",
  "SQL",
  "Data structures and algorithms",
  "System design",
  "Docker",
];

export const recencyWeight = (createdAt: Date, now: Date): number => {
  const ageDays = Math.max(0, (now.getTime() - createdAt.getTime()) / DAY_MS);
  return Math.pow(0.5, ageDays / HALF_LIFE_DAYS);
};

/** Token -> interest weight, from the user's own searches. */
export const buildInterestProfile = (searches: SearchSignal[], now = new Date()): Map<string, number> => {
  const profile = new Map<string, number>();
  for (const search of searches) {
    const weight = recencyWeight(search.createdAt, now);
    for (const token of new Set(tokenize(search.query))) {
      profile.set(token, (profile.get(token) ?? 0) + weight);
    }
  }
  return profile;
};

export const topInterests = (profile: Map<string, number>, limit = 5): string[] =>
  [...profile.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([token]) => token);

/** Overlap between a candidate topic and the profile, normalised to 0..1-ish. */
export const relevance = (query: string, profile: Map<string, number>): number => {
  const tokens = tokenize(query);
  if (tokens.length === 0) return 0;
  const total = tokens.reduce((sum, t) => sum + (profile.get(t) ?? 0), 0);
  return total / tokens.length;
};

export const recommendTopics = (input: {
  userSearches: SearchSignal[];
  peerSearches: PeerSearch[];
  trending: { query: string; count: number }[];
  limit?: number;
  now?: Date;
}): TopicRecommendation[] => {
  const { userSearches, peerSearches, trending, limit = 8, now = new Date() } = input;
  const profile = buildInterestProfile(userSearches, now);
  const alreadySearched = new Set(userSearches.map((s) => normalizeTopic(s.query)));
  const candidates = new Map<string, TopicRecommendation>();

  const add = (topic: string, score: number, reason: string) => {
    const key = normalizeTopic(topic);
    if (!key || alreadySearched.has(key) || score <= 0) return;
    const existing = candidates.get(key);
    if (existing) {
      existing.score += score;
      // keep the reason of the strongest signal
      if (score > existing.score - score) existing.reason = reason;
    } else {
      candidates.set(key, { topic: displayTopic(topic), reason, score });
    }
  };

  // 1. Collaborative filtering: peers who share at least one interest token.
  const peerQueries = new Map<string, { query: string; overlap: number }[]>();
  for (const peer of peerSearches) {
    const list = peerQueries.get(peer.userId) ?? [];
    list.push({ query: peer.query, overlap: relevance(peer.query, profile) });
    peerQueries.set(peer.userId, list);
  }
  for (const queries of peerQueries.values()) {
    const similarity = Math.max(...queries.map((q) => q.overlap));
    if (similarity <= 0) continue;
    const seen = new Set<string>();
    for (const { query, overlap } of queries) {
      const key = normalizeTopic(query);
      if (seen.has(key)) continue;
      seen.add(key);
      // Topics that are *related but new* score best; exact overlaps are dampened.
      add(query, 1.5 * similarity * (overlap > 0 ? 0.6 : 1), "Learners with similar interests explored this");
    }
  }

  // 2. Curriculum graph from the user's strongest interests.
  for (const [token, weight] of profile) {
    const next = TOPIC_GRAPH[token];
    if (!next) continue;
    next.forEach((topic, index) => {
      add(topic, weight * (1 - index * 0.08), `A natural next step after ${token}`);
    });
  }

  // 3. Trending, lightly boosted when it matches the user's interests.
  const maxCount = Math.max(1, ...trending.map((t) => t.count));
  for (const item of trending) {
    const base = 0.25 * (item.count / maxCount);
    add(item.query, base + 0.5 * relevance(item.query, profile), "Trending on LearnOpto");
  }

  let results = [...candidates.values()].sort((a, b) => b.score - a.score);

  // Cold start: fill with defaults so the section is never empty.
  if (results.length < limit) {
    for (const topic of DEFAULT_TOPICS) {
      if (results.length >= limit) break;
      const key = normalizeTopic(topic);
      if (alreadySearched.has(key) || results.some((r) => normalizeTopic(r.topic) === key)) continue;
      results.push({ topic, reason: "Popular starting point", score: 0.01 });
    }
  }

  results = results.slice(0, limit);
  return results.map((r) => ({ ...r, score: Math.round(r.score * 1000) / 1000 }));
};

export type CandidateResource = {
  title: string;
  description: string | null;
  url: string;
  type: string;
  query: string;
};

export type ResourceRecommendation = Omit<CandidateResource, "query"> & {
  reason: string;
  score: number;
};

export const recommendResources = (input: {
  candidates: CandidateResource[];
  userSearches: SearchSignal[];
  popularity: Map<string, number>;
  excludeUrls: Set<string>;
  recommendedTopics: TopicRecommendation[];
  limit?: number;
  now?: Date;
}): ResourceRecommendation[] => {
  const { candidates, userSearches, popularity, excludeUrls, recommendedTopics, limit = 6, now = new Date() } = input;
  const profile = buildInterestProfile(userSearches, now);
  const topicKeys = new Map(recommendedTopics.map((t) => [normalizeTopic(t.topic), t]));
  const best = new Map<string, ResourceRecommendation>();

  for (const c of candidates) {
    if (excludeUrls.has(c.url)) continue;
    const match = relevance(c.query, profile);
    const topic = topicKeys.get(normalizeTopic(c.query));
    const pop = Math.log1p(popularity.get(c.url) ?? 0);
    const score = match + (topic ? 0.5 + topic.score * 0.2 : 0) + 0.3 * pop;
    if (score <= 0) continue;
    const reason = topic
      ? `For "${topic.topic}", recommended for you`
      : `Popular with learners studying "${displayTopic(c.query)}"`;
    const existing = best.get(c.url);
    if (!existing || existing.score < score) {
      best.set(c.url, { title: c.title, description: c.description, url: c.url, type: c.type, reason, score });
    }
  }

  // Keep variety: at most two resources per query topic.
  const perTopic = new Map<string, number>();
  const out: ResourceRecommendation[] = [];
  for (const r of [...best.values()].sort((a, b) => b.score - a.score)) {
    const key = r.reason;
    if ((perTopic.get(key) ?? 0) >= 2) continue;
    perTopic.set(key, (perTopic.get(key) ?? 0) + 1);
    out.push({ ...r, score: Math.round(r.score * 1000) / 1000 });
    if (out.length >= limit) break;
  }
  return out;
};
