import { describe, expect, it } from "vitest";
import {
  buildInterestProfile,
  normalizeTopic,
  recencyWeight,
  recommendResources,
  recommendTopics,
  tokenize,
} from "../src/services/recommendationEngine";

const now = new Date("2026-12-01T00:00:00Z");
const daysAgo = (d: number) => new Date(now.getTime() - d * 86400000);

describe("tokenize / normalize", () => {
  it("drops stopwords and punctuation but keeps tech names", () => {
    expect(tokenize("Learn React Hooks for beginners!")).toEqual(["react", "hooks"]);
    expect(tokenize("C++ and Node.js")).toEqual(["c++", "node.js"]);
    expect(normalizeTopic("  React   HOOKS ")).toBe("react hooks");
  });
});

describe("recency", () => {
  it("halves every 14 days", () => {
    expect(recencyWeight(now, now)).toBe(1);
    expect(recencyWeight(daysAgo(14), now)).toBeCloseTo(0.5);
  });
  it("weights recent searches higher", () => {
    const profile = buildInterestProfile(
      [
        { query: "python", createdAt: daysAgo(60) },
        { query: "react", createdAt: daysAgo(1) },
      ],
      now
    );
    expect(profile.get("react")!).toBeGreaterThan(profile.get("python")!);
  });
});

describe("recommendTopics", () => {
  it("returns defaults for a brand new user", () => {
    const topics = recommendTopics({ userSearches: [], peerSearches: [], trending: [], now });
    expect(topics).toHaveLength(8);
    expect(topics[0].reason).toBe("Popular starting point");
  });

  it("uses peers and the curriculum graph, never repeating searched topics", () => {
    const topics = recommendTopics({
      userSearches: [{ query: "React hooks", createdAt: daysAgo(1) }],
      peerSearches: [
        { userId: "p1", query: "react hooks" },
        { userId: "p1", query: "TanStack Query" },
        { userId: "p2", query: "cooking pasta" }, // unrelated peer
      ],
      trending: [{ query: "react hooks", count: 5 }],
      now,
    });
    const names = topics.map((t) => t.topic.toLowerCase());
    expect(names).not.toContain("react hooks");
    expect(names[0]).toBe("tanstack query");
    expect(names).toContain("next.js");
    expect(names).not.toContain("cooking pasta");
  });
});

describe("recommendResources", () => {
  it("excludes known urls, prefers popular and limits per topic", () => {
    const candidates = ["a", "b", "c", "d"].map((x) => ({
      title: x,
      description: null,
      url: `https://e.com/${x}`,
      type: "article",
      query: "TanStack Query",
    }));
    const out = recommendResources({
      candidates,
      userSearches: [{ query: "react", createdAt: now }],
      popularity: new Map([["https://e.com/c", 10]]),
      excludeUrls: new Set(["https://e.com/a"]),
      recommendedTopics: [{ topic: "TanStack Query", reason: "", score: 1 }],
      now,
    });
    expect(out.map((r) => r.url)).not.toContain("https://e.com/a");
    expect(out[0].url).toBe("https://e.com/c");
    expect(out.length).toBe(2);
  });
});
