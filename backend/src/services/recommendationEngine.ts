// Pure recommendation logic (no database, no network) so it can be unit tested in isolation.

export type SearchSignal = { query: string; createdAt: Date };

export type Interest = { topic: string; label: string; score: number; searches: number };

export type SuggestedTopic = { topic: string; reason: string; basedOn: string | null };

export type CandidateResource = {
  id: string;
  title: string;
  description: string | null;
  url: string;
  type: string;
  source: string;
  query: string;
};

export type RankedResource = Omit<CandidateResource, "query"> & {
  matchedTopic: string;
  popularity: number;
  score: number;
};

const STOPWORDS = new Set([
  "the", "and", "for", "with", "how", "what", "why", "learn", "learning", "intro", "introduction",
  "basics", "beginner", "beginners", "guide", "tutorial", "course", "about", "from", "into", "using",
  "advanced", "best", "way", "ways", "to", "of", "in", "on", "a", "an", "is", "are",
]);

/** Half-life used to decay older searches: interest from 14 days ago counts half as much. */
export const INTEREST_HALF_LIFE_DAYS = 14;

export const normalizeTopic = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}+#.\s-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

export const tokenize = (value: string): string[] =>
  Array.from(
    new Set(
      normalizeTopic(value)
        .split(" ")
        .map((token) => token.replace(/^[.-]+|[.-]+$/g, ""))
        .filter((token) => token.length >= 2 && !STOPWORDS.has(token))
    )
  );

/**
 * Rank the topics a user is interested in. Each search contributes a recency-decayed weight,
 * so repeated and recent searches rank higher than a one-off search from months ago.
 */
export const computeInterests = (searches: SearchSignal[], now: Date = new Date(), limit = 5): Interest[] => {
  const byTopic = new Map<string, Interest>();

  for (const search of searches) {
    const topic = normalizeTopic(search.query);
    if (!topic) continue;

    const ageDays = Math.max(0, (now.getTime() - search.createdAt.getTime()) / 86_400_000);
    const weight = Math.pow(0.5, ageDays / INTEREST_HALF_LIFE_DAYS);

    const existing = byTopic.get(topic);
    if (existing) {
      existing.score += weight;
      existing.searches += 1;
    } else {
      byTopic.set(topic, { topic, label: search.query.trim(), score: weight, searches: 1 });
    }
  }

  return Array.from(byTopic.values())
    .sort((a, b) => b.score - a.score || b.searches - a.searches || a.topic.localeCompare(b.topic))
    .slice(0, limit)
    .map((interest) => ({ ...interest, score: Math.round(interest.score * 1000) / 1000 }));
};

/** Cache key for AI suggestions: changes only when the user's top interests change. */
export const interestSignature = (interests: Interest[]): string =>
  interests.map((interest) => interest.topic).sort().join("|");

export const buildSuggestionPrompt = (interests: Interest[], alreadySearched: string[]): string => {
  const interestLines = interests.map((interest) => `- ${interest.label} (searched ${interest.searches}x)`).join("\n");
  const avoid = alreadySearched.slice(0, 30).map((topic) => `"${topic}"`).join(", ");

  return `You are a learning-path advisor. A learner has recently studied these topics (most important first):
${interestLines}

Suggest 6 specific topics they should learn next to deepen or broaden these interests.
Rules:
- Each topic is 2 to 6 words, concrete and searchable (e.g. "React Server Components", not "More React").
- Do not repeat any of these already-searched topics: ${avoid || "none"}.
- Mix natural next steps (deeper) with adjacent skills (broader).
- "basedOn" must be copied exactly from one of the learner's topics above.

Return only a raw JSON array of objects with keys: "topic" (string), "reason" (one short sentence), "basedOn" (string).`;
};

/** Parse and sanitize the model's JSON. Never trusts shape or length of model output. */
export const parseSuggestions = (raw: string, interests: Interest[], alreadySearched: string[]): SuggestedTopic[] => {
  const cleaned = raw.replace(/^\s*```(?:json)?/i, "").replace(/```\s*$/, "").trim();
  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    return [];
  }
  if (!Array.isArray(parsed)) return [];

  const known = new Map(interests.map((interest) => [interest.topic, interest.label]));
  const seen = new Set(alreadySearched.map(normalizeTopic));
  const results: SuggestedTopic[] = [];

  for (const item of parsed) {
    if (!item || typeof item !== "object") continue;
    const record = item as Record<string, unknown>;
    if (typeof record.topic !== "string") continue;

    const topic = record.topic.replace(/\s+/g, " ").trim().slice(0, 80);
    const key = normalizeTopic(topic);
    if (!key || seen.has(key)) continue;
    seen.add(key);

    const basedOnKey = typeof record.basedOn === "string" ? normalizeTopic(record.basedOn) : "";
    results.push({
      topic,
      reason: typeof record.reason === "string" ? record.reason.trim().slice(0, 200) : "",
      basedOn: known.get(basedOnKey) ?? null,
    });
    if (results.length >= 8) break;
  }

  return results;
};

/** Suggestions when the AI is unavailable: progression steps on the user's top interests. */
export const fallbackSuggestions = (interests: Interest[], alreadySearched: string[]): SuggestedTopic[] => {
  const seen = new Set(alreadySearched.map(normalizeTopic));
  const templates: { make: (label: string) => string; reason: string }[] = [
    { make: (label) => `${label} projects`, reason: "Apply what you've learned by building something." },
    { make: (label) => `advanced ${label}`, reason: "Go deeper once the fundamentals click." },
    { make: (label) => `${label} best practices`, reason: "Learn how experienced practitioners approach it." },
    { make: (label) => `${label} interview questions`, reason: "Test your understanding with real questions." },
  ];

  const results: SuggestedTopic[] = [];
  for (const template of templates) {
    for (const interest of interests.slice(0, 3)) {
      const topic = template.make(interest.label);
      const key = normalizeTopic(topic);
      if (seen.has(key)) continue;
      seen.add(key);
      results.push({ topic, reason: template.reason, basedOn: interest.label });
      if (results.length >= 6) return results;
    }
  }
  return results;
};

/**
 * Rank resources other learners found for similar searches. Score = token overlap with the
 * user's interests (weighted by interest strength) + popularity (saves and clicks), excluding
 * links the user already has.
 */
export const rankResources = (
  candidates: CandidateResource[],
  interests: Interest[],
  popularity: Map<string, number>,
  excludeUrls: Set<string>,
  limit = 6
): RankedResource[] => {
  const interestTokens = interests.map((interest) => ({ interest, tokens: new Set(tokenize(interest.topic)) }));
  const best = new Map<string, RankedResource>();

  for (const candidate of candidates) {
    if (excludeUrls.has(candidate.url)) continue;

    const queryTokens = tokenize(candidate.query);
    let relevance = 0;
    let matchedTopic = "";
    for (const { interest, tokens } of interestTokens) {
      if (tokens.size === 0) continue;
      const overlap = queryTokens.filter((token) => tokens.has(token)).length / tokens.size;
      const weighted = overlap * interest.score;
      if (weighted > relevance) {
        relevance = weighted;
        matchedTopic = interest.label;
      }
    }
    if (relevance === 0) continue;

    const pop = popularity.get(candidate.url) ?? 0;
    const score = relevance + Math.log1p(pop) * 0.5;
    const existing = best.get(candidate.url);
    if (!existing || score > existing.score) {
      const { query: _query, ...resource } = candidate;
      best.set(candidate.url, { ...resource, matchedTopic, popularity: pop, score: Math.round(score * 1000) / 1000 });
    }
  }

  return Array.from(best.values())
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
};
