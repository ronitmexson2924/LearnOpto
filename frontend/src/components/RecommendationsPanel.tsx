import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Compass, ExternalLink, Lightbulb, RefreshCw } from "lucide-react";
import { API_BASE_URL } from "@/lib/api";

export type TopicRecommendation = { topic: string; reason: string; score: number };
export type ResourceRecommendation = {
  title: string;
  description: string | null;
  url: string;
  type: string;
  reason: string;
};
export type RecommendationsResponse = {
  basedOn: string[];
  topics: TopicRecommendation[];
  resources: ResourceRecommendation[];
};

const logClick = (url: string) => {
  fetch(`${API_BASE_URL}/api/resources/interaction`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ url }),
    keepalive: true,
  }).catch(() => undefined);
};

const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

type Props = {
  enabled: boolean;
  onPickTopic: (topic: string) => void;
  isSearching?: boolean;
};

/** "Recommended for you": next topics and resources based on what the user has searched. */
export const RecommendationsPanel = ({ enabled, onPickTopic, isSearching }: Props) => {
  const { data, isLoading, isError, refetch, isFetching } = useQuery<RecommendationsResponse>({
    queryKey: ["recommendations"],
    queryFn: async () => {
      const res = await fetch(`${API_BASE_URL}/api/recommendations`, { credentials: "include" });
      if (!res.ok) throw new Error("Could not load recommendations");
      return res.json();
    },
    enabled,
    staleTime: 60_000,
  });

  if (!enabled) return null;

  const personalised = (data?.basedOn?.length ?? 0) > 0;

  return (
    <section aria-labelledby="recommendations-heading" className="w-full max-w-5xl mx-auto px-4 pb-6">
      <div className="rounded-2xl border border-border bg-card/60 p-4 sm:p-5 text-left">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h2 id="recommendations-heading" className="text-sm sm:text-base font-semibold font-poppins flex items-center gap-2">
              <Compass className="w-4 h-4 text-primary" /> Recommended for you
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              {personalised
                ? `Based on your interest in ${data!.basedOn.slice(0, 3).join(", ")}`
                : "Search a few topics and we'll tailor these to you"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => refetch()}
            className="p-2 rounded-lg hover:bg-muted text-muted-foreground"
            aria-label="Refresh recommendations"
          >
            <RefreshCw className={`w-4 h-4 ${isFetching ? "animate-spin" : ""}`} />
          </button>
        </div>

        {isLoading && (
          <div className="flex flex-wrap gap-2" aria-busy="true">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-8 w-28 rounded-full bg-muted animate-pulse" />
            ))}
          </div>
        )}

        {isError && <p className="text-xs text-muted-foreground">Recommendations are unavailable right now.</p>}

        {data && (
          <>
            <ul className="flex flex-wrap gap-2" aria-label="Recommended topics">
              {data.topics.map((t) => (
                <li key={t.topic}>
                  <button
                    type="button"
                    disabled={isSearching}
                    onClick={() => onPickTopic(t.topic)}
                    title={t.reason}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-primary/25 bg-accent text-accent-foreground text-xs font-medium hover:border-primary hover:bg-primary/10 transition-colors disabled:opacity-50"
                  >
                    <Lightbulb className="w-3 h-3 text-primary" />
                    {t.topic}
                  </button>
                </li>
              ))}
            </ul>

            {data.resources.length > 0 && (
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {data.resources.map((r, i) => (
                  <motion.a
                    key={r.url}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => logClick(r.url)}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="group block rounded-xl border border-border bg-background p-3 hover:border-primary/50 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] uppercase tracking-wide font-semibold text-primary">{r.type}</span>
                      <ExternalLink className="w-3 h-3 text-muted-foreground group-hover:text-primary" />
                    </div>
                    <p className="text-sm font-medium leading-snug line-clamp-2">{r.title}</p>
                    <p className="text-[11px] text-muted-foreground mt-1 truncate">{hostOf(r.url)}</p>
                    <p className="text-[11px] text-muted-foreground mt-1 line-clamp-1">{r.reason}</p>
                  </motion.a>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
