/** Builders that fold blog posts and columns into one feed. */

import type { BlogPost } from "@/types/blog";
import { parseTags } from "@/types/blog";
import type { ColumnItem } from "@/types/column";
import type { FeedItem } from "@/types/feed";
import { fmtUnixDate } from "@/lib/columns";

/** Ordering key for a post: prefer the DB timestamp, fall back to the
 *  authored date when the API omits it. */
function postSortAt(post: BlogPost): number {
  if (post.updatedAt) return post.updatedAt;
  if (post.createdAt) return post.createdAt;
  const parsed = Date.parse(post.date);
  return Number.isNaN(parsed) ? 0 : Math.floor(parsed / 1000);
}

export function postToFeedItem(post: BlogPost): FeedItem {
  const sortAt = postSortAt(post);
  return {
    key: `post-${post.id}`,
    kind: "post",
    href: `/blog/${encodeURIComponent(post.id)}`,
    title: post.title,
    summary: post.summary,
    date: fmtUnixDate(sortAt) || post.date,
    sortAt,
    tags: parseTags(post.tags),
  };
}

function columnToFeedItem(col: ColumnItem): FeedItem | null {
  const latest = col.latestChapter;
  if (!latest) return null;

  const href = `/column/${encodeURIComponent(col.slug)}`;
  const sortAt = latest.updatedAt ?? col.updatedAt;
  return {
    key: `column-${col.slug}`,
    kind: "column",
    href,
    title: col.title,
    summary: col.summary,
    date: fmtUnixDate(sortAt),
    sortAt,
    tags: col.tags,
    latestChapter: {
      title: latest.title,
      href: `${href}/${encodeURIComponent(latest.slug)}`,
    },
  };
}

/** Stable sorting preserves each API's tie order, with posts first on ties. */
export function buildFeed(
  posts: BlogPost[],
  columns: ColumnItem[],
  limit: number,
): FeedItem[] {
  const items = posts.map(postToFeedItem);
  for (const column of columns) {
    const item = columnToFeedItem(column);
    if (item) items.push(item);
  }
  return items.sort((a, b) => b.sortAt - a.sortAt).slice(0, limit);
}
