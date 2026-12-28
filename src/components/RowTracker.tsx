"use client";
import { useEffect, useRef, useState } from "react";

// Sample row, not client data. "at" is the chapter where each field gets fixed.
const fields = [
  { name: "Title", bad: "usb c cable 1M", good: "USB-C Cable, 1 m", at: 3 },
  { name: "Price", bad: "$0.00", good: "$4.99", at: 4 },
  { name: "Stock", bad: "-3", good: "42", at: 5 },
  { name: "Channels", bad: "out of sync", good: "in sync", at: 6 },
];

const clamp = (n: number) => Math.min(1, Math.max(0, n));

// Letters of the main headline fly in from random places.
function scatterHeadline() {
  const h1 = document.querySelector<HTMLElement>("h1");
  if (!h1) return () => {};
  const text = h1.textContent ?? "";
  h1.setAttribute("aria-label", text);
  h1.textContent = "";
  text.split(" ").forEach((word) => {
    const w = document.createElement("span");
    w.setAttribute("aria-hidden", "true");
    w.style.cssText = "display:inline-block;white-space:nowrap";
    Array.from(word).forEach((ch) => {
      const s = document.createElement("span");
      s.textContent = ch;
      s.style.display = "inline-block";
      w.appendChild(s);
      const x = (Math.random() - 0.5) * 500;
      const y = (Math.random() - 0.5) * 350;
      s.animate(
        [{ transform: `translate(${x}px, ${y}px) rotate(${x / 3}deg)`, opacity: 0 }, { transform: "none", opacity: 1 }],
        { duration: 1100, delay: Math.random() * 500, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" },
      );
    });
    h1.append(w, " ");
  });
  return () => { h1.textContent = text; };
}

export function RowTracker() {
  const [chapter, setChapter] = useState(1);
  const canvas = useRef<HTMLCanvasElement>(null);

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

  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const restore = scatterHeadline();
    document.body.style.overflowX = "clip"; // stops swinging cards adding sideways scroll
    const cells = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), phase: Math.random() * 6 }));
    const items = Array.from(document.querySelectorAll<HTMLElement>("main section li, main section article"));
    let frame = 0;

    const draw = (time: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      const p = clamp(window.scrollY / Math.max(1, document.documentElement.scrollHeight - h));

      // Data cells drift in chaos at the top and line up into a table by the end.
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = `hsl(${350 + p * 50} 85% 55%)`;
      cells.forEach((c, i) => {
        const drift = (1 - p) * 40;
        const gx = ((i % 9) + 0.5) * (w / 9);
        const gy = (Math.floor(i / 9) + 0.5) * (h / 10);
        const x = (c.x * w + Math.sin(time / 900 + c.phase) * drift) * (1 - p) + gx * p;
        const y = (c.y * h + Math.cos(time / 1100 + c.phase) * drift) * (1 - p) + gy * p;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((1 - p) * (c.phase + time / 2000));
        ctx.fillRect(-9, -5, 18, 10);
        ctx.restore();
      });

      // Cards swing in from alternating sides, and back out on scroll up.
      items.forEach((el, i) => {
        const rest = 1 - clamp((h - el.getBoundingClientRect().top) / (h * 0.45));
        const side = i % 2 ? 1 : -1;
        el.style.transform = `translateX(${side * rest * 140}px) rotate(${side * rest * 6}deg) scale(${1 - rest * 0.15})`;
      });
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      items.forEach((el) => { el.style.transform = ""; });
      restore();
      document.body.style.overflowX = "";
    };
  }, []);

  return (
    <>
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 opacity-30" />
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
    </>
  );
}
