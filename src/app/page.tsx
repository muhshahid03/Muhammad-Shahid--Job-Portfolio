import { profile, experience, caseStudies, skills } from "@/data/portfolio";

const h2 = "mb-8 text-2xl font-semibold";
const solid = "rounded bg-teal-800 px-5 py-3 font-medium text-white hover:bg-teal-900";
const outline = "rounded border border-slate-900 px-5 py-3 font-medium hover:bg-slate-100";
const ext = { target: "_blank", rel: "noopener noreferrer" };

function Actions() {
  return (
    <div className="flex flex-wrap gap-3">
      <a className={solid} href={profile.resume} download>Download resume (PDF)</a>
      <a className={outline} href={profile.schedule} {...ext}>Schedule an interview</a>
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl space-y-20 px-5 py-14">
      <header>
        <h1 className="text-4xl font-semibold sm:text-5xl">{profile.name}</h1>
        <p className="mt-2 text-xl text-teal-800">{profile.role}</p>
        <p className="my-6 max-w-xl text-slate-600">{profile.summary}</p>
        <Actions />
      </header>

      <section id="experience">
        <h2 className={h2}>Experience</h2>
        <ol className="space-y-10 border-l-2 border-slate-300 pl-6">
          {experience.map((job, i) => (
            <li key={i}>
              <h3 className="text-lg font-semibold">{job.role}, {job.company}</h3>
              <p className="text-sm text-slate-500">{job.period}</p>
              <dl className="mt-3 space-y-2">
                <div><dt className="font-medium">Business problem</dt><dd className="text-slate-600">{job.problem}</dd></div>
                <div><dt className="font-medium">Technical solution</dt><dd className="text-slate-600">{job.solution}</dd></div>
              </dl>
              <ul className="mt-3 flex flex-wrap gap-x-6 font-semibold text-teal-800">
                {job.metrics.map((m) => <li key={m}>{m}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section id="case-studies">
        <h2 className={h2}>Case studies</h2>
        <div className="space-y-12">
          {caseStudies.map((c) => (
            <article key={c.title}>
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="mb-3 text-sm text-slate-500">{c.focus}</p>
              <div className="grid border border-slate-300 sm:grid-cols-2">
                <div className="p-4"><h4 className="font-medium">Before</h4><p className="text-slate-600">{c.before}</p></div>
                <div className="bg-teal-50 p-4"><h4 className="font-medium">After</h4><p className="text-slate-700">{c.after}</p></div>
              </div>
              {c.code && <pre className="overflow-x-auto bg-slate-900 p-4 text-sm text-slate-100"><code>{c.code}</code></pre>}
              {c.proof && <a className="mt-2 inline-block underline" href={c.proof} {...ext}>View the project</a>}
            </article>
          ))}
        </div>
      </section>

      <section id="skills">
        <h2 className={h2}>Skills and tools</h2>
        <div className="grid gap-8 sm:grid-cols-3">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}>
              <h3 className="border-b-2 border-slate-900 pb-2 font-semibold">{group}</h3>
              <ul>
                {items.map((s) => (
                  <li key={s.name} className="flex justify-between border-b border-slate-200 py-2">
                    <span>{s.name}</span>
                    {s.proof && <a className="text-teal-800 underline" href={s.proof} {...ext} aria-label={`Proof of ${s.name}`}>Proof</a>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <a className="mt-4 inline-block underline" href={profile.github} {...ext}>All work on GitHub</a>
      </section>

      <section id="resume" className="border-t border-slate-300 pt-10">
        <h2 className={h2}>Resume and interviews</h2>
        <Actions />
      </section>
    </main>
  );
}
