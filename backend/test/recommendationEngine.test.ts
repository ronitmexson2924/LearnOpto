import { test } from "node:test";
import assert from "node:assert/strict";
import {
  computeInterests,
  fallbackSuggestions,
  interestSignature,
  parseSuggestions,
  rankResources,
  tokenize,
} from "../src/services/recommendationEngine.ts";

const now = new Date("2026-12-05T00:00:00Z");
const daysAgo = (days: number) => new Date(now.getTime() - days * 86_400_000);

test("tokenize drops stopwords and punctuation", () => {
  assert.deepEqual(tokenize("Learn React Hooks for beginners!"), ["react", "hooks"]);
  assert.deepEqual(tokenize("C++ and C#"), ["c++", "c#"]);
});

test("computeInterests merges case variants and favours recent, repeated searches", () => {
  const interests = computeInterests(
    [
      { query: "React hooks", createdAt: daysAgo(1) },
      { query: "react  HOOKS", createdAt: daysAgo(2) },
      { query: "Rust ownership", createdAt: daysAgo(0) },
      { query: "Python decorators", createdAt: daysAgo(90) },
    ],
    now
  );
  assert.equal(interests[0].topic, "react hooks");
  assert.equal(interests[0].searches, 2);
  assert.equal(interests[1].topic, "rust ownership");
  assert.equal(interests.at(-1)?.topic, "python decorators");
  assert.ok(interests.at(-1)!.score < 0.02, "a 90-day-old search should have decayed");
});

test("interestSignature is order independent", () => {
  const a = computeInterests([{ query: "a b", createdAt: now }, { query: "c d", createdAt: daysAgo(1) }], now);
  assert.equal(interestSignature(a), interestSignature([...a].reverse()));
});

test("parseSuggestions sanitises model output", () => {
  const interests = computeInterests([{ query: "React hooks", createdAt: now }], now);
  const raw = '```json\n[{"topic":"React Server Components","reason":"Next step","basedOn":"react hooks"},' +
    '{"topic":"React hooks","reason":"dup of history"},{"nope":1},{"topic":"Zustand","basedOn":"made up"}]\n```';
  const parsed = parseSuggestions(raw, interests, ["React hooks"]);
  assert.deepEqual(parsed.map((item) => item.topic), ["React Server Components", "Zustand"]);
  assert.equal(parsed[0].basedOn, "React hooks");
  assert.equal(parsed[1].basedOn, null);
  assert.deepEqual(parseSuggestions("not json", interests, []), []);
});

test("fallbackSuggestions never repeats searched topics", () => {
  const interests = computeInterests([{ query: "SQL", createdAt: now }], now);
  const topics = fallbackSuggestions(interests, ["SQL projects"]).map((item) => item.topic);
  assert.ok(topics.length > 0);
  assert.ok(!topics.includes("SQL projects"));
});

test("rankResources excludes known URLs, dedupes, and boosts popular links", () => {
  const interests = computeInterests([{ query: "react hooks", createdAt: now }], now);
  const base = { description: null, type: "video", source: "gemini" };
  const ranked = rankResources(
    [
      { ...base, id: "1", title: "A", url: "https://a", query: "react hooks tutorial" },
      { ...base, id: "2", title: "A dup", url: "https://a", query: "hooks" },
      { ...base, id: "3", title: "B", url: "https://b", query: "react hooks deep dive" },
      { ...base, id: "4", title: "Seen", url: "https://seen", query: "react hooks" },
      { ...base, id: "5", title: "Off topic", url: "https://c", query: "gardening" },
    ],
    interests,
    new Map([["https://b", 10]]),
    new Set(["https://seen"])
  );
  assert.deepEqual(ranked.map((item) => item.url), ["https://b", "https://a"]);
  assert.equal(ranked[0].matchedTopic, "react hooks");
});
