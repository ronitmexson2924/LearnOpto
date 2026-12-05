import prisma from "../lib/prisma";
import {
  CandidateResource,
  buildInterestProfile,
  normalizeTopic,
  recommendResources,
  recommendTopics,
  topInterests,
} from "./recommendationEngine";

const TRENDING_WINDOW_MS = 14 * 24 * 60 * 60 * 1000;

/** Collects the signals for one user and returns personalised topics and resources. */
export const getRecommendationsForUser = async (userId: string) => {
  const now = new Date();

  const [userSearches, saved] = await Promise.all([
    prisma.searchHistory.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 40,
      select: { query: true, createdAt: true },
    }),
    prisma.savedResource.findMany({ where: { userId }, select: { url: true }, take: 500 }),
  ]);

  const profile = buildInterestProfile(userSearches, now);
  const interests = topInterests(profile, 6);

  // Peers: other users who searched one of my top interest words.
  const peerMatches = interests.length
    ? await prisma.searchHistory.findMany({
        where: {
          userId: { not: userId },
          OR: interests.map((token) => ({ query: { contains: token, mode: "insensitive" as const } })),
        },
        orderBy: { createdAt: "desc" },
        take: 300,
        select: { userId: true },
      })
    : [];
  const peerIds = [...new Set(peerMatches.map((p) => p.userId))].slice(0, 50);

  const [peerSearches, trendingRows] = await Promise.all([
    peerIds.length
      ? prisma.searchHistory.findMany({
          where: { userId: { in: peerIds } },
          orderBy: { createdAt: "desc" },
          take: 600,
          select: { userId: true, query: true },
        })
      : Promise.resolve([]),
    prisma.searchHistory.findMany({
      where: { createdAt: { gte: new Date(now.getTime() - TRENDING_WINDOW_MS) } },
      orderBy: { createdAt: "desc" },
      take: 1000,
      select: { query: true, userId: true },
    }),
  ]);

  // Trending = distinct users per normalised query.
  const trendingUsers = new Map<string, { query: string; users: Set<string> }>();
  for (const row of trendingRows) {
    const key = normalizeTopic(row.query);
    const entry = trendingUsers.get(key) ?? { query: row.query, users: new Set<string>() };
    entry.users.add(row.userId);
    trendingUsers.set(key, entry);
  }
  const trending = [...trendingUsers.values()]
    .map((t) => ({ query: t.query, count: t.users.size }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 30);

  const topics = recommendTopics({ userSearches, peerSearches, trending, now, limit: 8 });

  // Candidate resources: results previously generated for the recommended topics or
  // for my interests, across all users (already link-checked when they were created).
  const resourceQueries = [
    ...topics.map((t) => ({ query: { equals: t.topic, mode: "insensitive" as const } })),
    ...interests.slice(0, 3).map((token) => ({ query: { contains: token, mode: "insensitive" as const } })),
  ];
  const candidateRows = resourceQueries.length
    ? await prisma.searchResource.findMany({
        where: { search: { OR: resourceQueries } },
        orderBy: { createdAt: "desc" },
        take: 300,
        select: {
          title: true,
          description: true,
          url: true,
          type: true,
          search: { select: { query: true } },
        },
      })
    : [];
  const candidates: CandidateResource[] = candidateRows.map((r) => ({
    title: r.title,
    description: r.description,
    url: r.url,
    type: r.type,
    query: r.search.query,
  }));

  // Popularity = saves + clicks across all users.
  const urls = [...new Set(candidates.map((c) => c.url))];
  const popularity = new Map<string, number>();
  if (urls.length) {
    const [saves, clicks] = await Promise.all([
      prisma.savedResource.groupBy({ by: ["url"], where: { url: { in: urls } }, _count: { _all: true } }),
      prisma.resourceInteraction.groupBy({
        by: ["resourceUrl"],
        where: { resourceUrl: { in: urls } },
        _count: { _all: true },
      }),
    ]);
    for (const s of saves) popularity.set(s.url, (popularity.get(s.url) ?? 0) + 2 * s._count._all);
    for (const c of clicks) popularity.set(c.resourceUrl, (popularity.get(c.resourceUrl) ?? 0) + c._count._all);
  }

  // Do not recommend what the user already has: saved items or results of their own searches.
  const ownResults = await prisma.searchResource.findMany({
    where: { search: { userId }, url: { in: urls } },
    select: { url: true },
  });
  const excludeUrls = new Set([...saved.map((s) => s.url), ...ownResults.map((r) => r.url)]);

  const resources = recommendResources({
    candidates,
    userSearches,
    popularity,
    excludeUrls,
    recommendedTopics: topics,
    now,
    limit: 6,
  });

  return {
    basedOn: interests,
    topics,
    resources,
    generatedAt: now.toISOString(),
  };
};
