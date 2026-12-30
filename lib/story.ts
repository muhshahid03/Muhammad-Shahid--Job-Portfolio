/** The thread: ids of the sections in order. Each bridge between two sections is a red line that drops into the next one. */
export const CHAPTERS = [
  { n: 1, id: "top", title: "Messy Data" },
  { n: 2, id: "manifesto", title: "What I Do" },
  { n: 3, id: "about", title: "The Person" },
  { n: 4, id: "connect", title: "The Map" },
  { n: 5, id: "lineage", title: "The Address" },
  { n: 6, id: "process", title: "The Method" },
  { n: 7, id: "ask", title: "Ask" },
  { n: 8, id: "structure", title: "The Structure" },
  { n: 9, id: "projects", title: "The Proof" },
  { n: 10, id: "skills", title: "The Tools" },
  { n: 11, id: "contact", title: "Your Move" },
] as const;

export const chapter = (n: number) => CHAPTERS[n - 1];
export const BRIDGES: Record<number, string> = {};
