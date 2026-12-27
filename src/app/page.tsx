import { MetricHero } from "@/components/MetricHero";
import { CaseGrid } from "@/components/CaseGrid";
import { PropagationGraph } from "@/components/PropagationGraph";
import { experience, skills } from "@/data/portfolio";

export default function Home() {
  return (
    <main>
      <MetricHero />
      <CaseGrid />
      <PropagationGraph />
      <section id="experience" className="mx-auto max-w-5xl px-5 py-20">
        <h2 className="mb-8 text-3xl font-semibold">Experience</h2>
        <ol className="space-y-8 border-l-2 border-slate-300 pl-6">
          {experience.map((j, i) => (
            <li key={i}>
              <h3 className="font-semibold">{j.role}, {j.company}</h3>
              <p className="text-sm text-slate-500">{j.period}</p>
              <p className="mt-2"><b>Problem:</b> {j.problem}</p>
              <p><b>Solution:</b> {j.solution}</p>
              <p className="font-semibold text-teal-800">{j.metrics.join(", ")}</p>
            </li>
          ))}
        </ol>
        <h2 className="mb-6 mt-16 text-3xl font-semibold">Skills and tools</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}>
              <h3 className="border-b-2 border-slate-900 pb-2 font-semibold">{group}</h3>
              <ul>
                {items.map((s) => (
                  <li key={s.name} className="py-1">
                    {s.proof ? <a className="underline" href={s.proof}>{s.name}</a> : s.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
