"use client";
import { useState, type ReactNode } from "react";
import { before, after, sales, sql, dashboardEmbedUrl } from "@/data/showcase";

interface TabsProps<T extends string> { options: readonly T[]; value: T; onChange: (v: T) => void }

function Tabs<T extends string>({ options, value, onChange }: TabsProps<T>) {
  return (
    <div className="mb-3 flex gap-2">
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={o === value} onClick={() => onChange(o)}
          className="rounded border border-slate-900 px-3 py-1 text-sm aria-pressed:bg-slate-900 aria-pressed:text-white">{o}</button>
      ))}
    </div>
  );
}

function Card({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <article className="min-w-0 rounded-lg border border-slate-300 p-5">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mb-4 text-sm text-slate-500">{note}</p>
      {children}
    </article>
  );
}

const views = ["Before", "After"] as const;

export function CaseGrid() {
  const [data, setData] = useState<(typeof views)[number]>("Before");
  const [query, setQuery] = useState<(typeof views)[number]>("Before");
  const [channel, setChannel] = useState("Shopify");
  const rows = data === "Before" ? before : after;

  return (
    <section id="case-studies" className="mx-auto max-w-5xl px-5 py-20">
      <h2 className="mb-8 text-3xl font-semibold">Case studies</h2>
      <div className="grid gap-6 md:grid-cols-2">
        <Card title="Catalog cleanup" note="ETL checks on illustrative sample data">
          <Tabs options={views} value={data} onChange={setData} />
          <table className="w-full text-left text-sm">
            <thead><tr><th>SKU</th><th>Title</th><th>Price</th></tr></thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className={`border-t border-slate-200 ${r.issue ? "bg-amber-100" : ""}`}>
                  <td className="py-2">{r.sku}</td>
                  <td>{r.title}{r.issue && <span className="block text-xs text-amber-800">{r.issue}</span>}</td>
                  <td>{r.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <Card title="Channel sales dashboard" note={dashboardEmbedUrl ? "Live dashboard" : "Sample figures, last six months"}>
          {dashboardEmbedUrl ? (
            <iframe title="Sales dashboard" src={dashboardEmbedUrl} loading="lazy" className="h-64 w-full" />
          ) : (
            <>
              <Tabs options={Object.keys(sales)} value={channel} onChange={setChannel} />
              <div className="flex h-44 items-end gap-2" role="img" aria-label={`${channel} sample sales: ${sales[channel].join(", ")}`}>
                {sales[channel].map((v, i) => (
                  <div key={i} className="flex-1 bg-teal-700 transition-[height] motion-reduce:transition-none" style={{ height: `${v}%` }} />
                ))}
              </div>
            </>
          )}
        </Card>
        <Card title="Query tuning" note="Fewer columns, and a date filter an index can use">
          <Tabs options={views} value={query} onChange={setQuery} />
          <pre className="overflow-x-auto rounded bg-slate-900 p-4 text-sm text-slate-100"><code>{query === "Before" ? sql.before : sql.after}</code></pre>
        </Card>
      </div>
    </section>
  );
}
