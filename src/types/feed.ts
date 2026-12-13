/** Shared fields for cards in the home page's latest feed. */
interface FeedEntry {
  /** Stable React key. */
  key: string;
  href: string;
  title: string;
  summary: string;
  /** Display date, YYYY-MM-DD. */
  date: string;
  /** Unix seconds — what the feed is ordered by. */
  sortAt: number;
  tags: string[];
}

export type FeedItem = FeedEntry & (
  | { kind: "post" }
  | { kind: "column"; latestChapter: { title: string; href: string } }
);
