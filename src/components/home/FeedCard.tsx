"use client";

import Link from "next/link";
import { Calendar, ArrowRight, Layers } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import type { FeedItem } from "@/types/feed";
import { cn } from "@/lib/utils";

interface FeedCardProps {
  item: FeedItem;
  /** Stagger index for enter animation */
  index?: number;
}

/** The title link covers the card, with a separate chapter link above it. */
export default function FeedCard({ item, index = 0 }: FeedCardProps) {
  const { t } = useLocale();

  return (
    <article
      className={cn(
        "group glass relative flex flex-col gap-3.5 rounded-[var(--radius-md)] px-6 py-6 [overflow-wrap:anywhere]",
        "transition-all duration-300 hover:shadow-md hover:-translate-y-0.5",
        "animate-fade-in-up",
      )}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <h3 className="flex flex-wrap items-center gap-2 text-lg font-semibold text-[var(--text-primary)]">
        {item.kind === "column" && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--accent)]">
            <Layers className="h-3 w-3" />
            {t({ en: "Column", "zh-CN": "专栏" })}
          </span>
        )}
        <Link
          href={item.href}
          className="transition-colors after:absolute after:inset-0 after:rounded-[var(--radius-md)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-[var(--accent)]"
        >
          {item.title}
        </Link>
      </h3>

      {/* Summary */}
      {item.summary && (
        <p className="line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          {item.summary}
        </p>
      )}

      {item.kind === "column" && (
        <Link
          href={item.latestChapter.href}
          className="relative z-10 self-start rounded-sm text-sm leading-relaxed text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <span className="font-medium">
            {t({ en: "Latest update", "zh-CN": "最近更新" })} ·{" "}
          </span>
          {item.latestChapter.title}
        </Link>
      )}

      {/* Meta row */}
      <div className="mt-1 flex items-center justify-between text-sm text-[var(--text-tertiary)]">
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5" />
          {item.date || "–"}
        </span>
        <span className="inline-flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
          {item.kind === "column"
            ? t({ en: "View chapters", "zh-CN": "查看目录" })
            : t({ en: "Read more", "zh-CN": "阅读全文" })}
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>

      {/* Tags */}
      {item.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[var(--accent-subtle)] px-2.5 py-0.5 text-xs font-medium text-[var(--accent)]"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
