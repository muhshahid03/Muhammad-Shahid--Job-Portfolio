import { profile } from "@/data/portfolio";
import { metrics, guarantee } from "@/data/showcase";

export function MetricHero() {
  return (
    <>
      <header className="bg-slate-950 px-5 pb-10 pt-16 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="text-teal-300">{profile.name}, {profile.role}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold sm:text-6xl">{guarantee}</h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="rounded bg-teal-300 px-5 py-3 font-semibold text-slate-950" href={profile.schedule}>Schedule an interview</a>
            <a className="rounded border border-white px-5 py-3" href={profile.resume} download>Download resume</a>
          </div>
        </div>
      </header>
      <aside aria-label="Key metrics" className="sticky top-0 z-20 h-20 border-b-4 border-teal-300 bg-slate-950 px-5 text-white">
        <dl className="mx-auto flex h-full max-w-5xl items-center gap-8 sm:gap-16">
          {metrics.map((m) => (
            <div key={m.label} className="flex flex-col-reverse">
              <dt className="text-xs text-slate-300 sm:text-sm">{m.label}</dt>
              <dd className="text-3xl font-semibold text-teal-300 sm:text-4xl">{m.value}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </>
  );
}
