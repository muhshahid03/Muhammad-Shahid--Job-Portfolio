"use client";

import Words from "./Words";
import { useScrollVar } from "./useScrollVar";

export default function Manifesto() {
  const ref = useScrollVar<HTMLElement>();
  return (
    <section id="manifesto" className="manifesto track" ref={ref} aria-label="What I do">
      <div className="sticky mf-wrap">
        <p className="mf-text">
          <Words
            text="Wrong prices, stale stock and broken listings cost companies sales. I find them and fix them. Every number I deliver traces back to its source."
            red={["traces back to its source"]}
          />
        </p>
      </div>
    </section>
  );
}
