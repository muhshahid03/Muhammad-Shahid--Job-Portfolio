"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { nodes, edges, type GraphEdge, type GraphNode } from "@/data/showcase";

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

function Edge({ edge, progress }: { edge: GraphEdge; progress: MotionValue<number> }) {
  const a = byId[edge.from];
  const b = byId[edge.to];
  const length = useTransform(progress, [a.at + 0.05, b.at], [0, 1]);
  const opacity = useTransform(length, [0, 0.02], [0, 1]);
  return <motion.path d={`M${a.x} ${a.y} L${b.x} ${b.y}`} stroke="#5eead4" strokeWidth={3} fill="none" style={{ pathLength: length, opacity }} />;
}

function Node({ node, progress }: { node: GraphNode; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [node.at - 0.08, node.at + 0.02], [0.2, 1]);
  return (
    <motion.g style={{ opacity }}>
      <rect x={node.x - 56} y={node.y - 20} width={112} height={40} rx={8} fill="#0f172a" stroke="#5eead4" />
      <text x={node.x} y={node.y + 5} textAnchor="middle" fontSize={14} fill="#fff">{node.label}</text>
    </motion.g>
  );
}

export function PropagationGraph() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const full = useTransform(scrollYProgress, () => 1);
  const progress = reduced ? full : smooth;

  return (
    <section ref={ref} className="relative h-[240vh] bg-slate-950 text-white motion-reduce:h-auto">
      <div className="sticky top-20 flex h-[calc(100vh-5rem)] flex-col items-center px-5 py-6 motion-reduce:static motion-reduce:h-auto">
        <h2 className="text-2xl font-semibold sm:text-3xl">How data reaches the dashboard</h2>
        <svg viewBox="0 0 400 430" className="mt-4 min-h-0 w-full max-w-xl flex-1" role="img"
          aria-label="Shopify, Amazon and eBay data passes through ETL checks into a warehouse, then a dashboard">
          {edges.map((e) => <Edge key={`${e.from}-${e.to}`} edge={e} progress={progress} />)}
          {nodes.map((n) => <Node key={n.id} node={n} progress={progress} />)}
        </svg>
      </div>
    </section>
  );
}
