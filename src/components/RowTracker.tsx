"use client";
import { useEffect, useState } from "react";

// Sample row, not client data. "at" is the chapter where each field gets fixed.
const fields = [
  { name: "Title", bad: "usb c cable 1M", good: "USB-C Cable, 1 m", at: 3 },
  { name: "Price", bad: "$0.00", good: "$4.99", at: 4 },
  { name: "Stock", bad: "-3", good: "42", at: 5 },
  { name: "Channels", bad: "out of sync", good: "in sync", at: 6 },
];

export function RowTracker() {
  const [chapter, setChapter] = useState(1);
  useEffect(() => {
    const onScroll = () => {
      let current = 1;
      document.querySelectorAll<HTMLElement>("[data-chapter]").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.6) current = Number(el.dataset.chapter);
      });
      setChapter(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <aside aria-label="Sample product row, fixed as the story goes on" className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-lime-300 bg-emerald-950 px-4 py-2 text-white">
      <dl className="mx-auto grid max-w-5xl grid-cols-4 gap-2 text-xs sm:text-sm">
        {fields.map((f) => {
          const fixed = chapter >= f.at;
          return (
            <div key={f.name} className="min-w-0">
              <dt className="text-emerald-300">{f.name}</dt>
              <dd className={`truncate font-mono transition-colors ${fixed ? "text-lime-300" : "text-rose-300"}`}>{fixed ? "✓ " : "✗ "}{fixed ? f.good : f.bad}</dd>
            </div>
          );
        })}
      </dl>
    </aside>
  );
}
