/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import { RowTracker } from "@/components/RowTracker";
import { site, resume, email, journey, method, projects, skills } from "@/data/story";

const btn = "rounded-full px-6 py-3 font-semibold";

function Chapter({ n, id, title, lead, next, children }: { n: number; id: string; title: string; lead: string; next: string; children: ReactNode }) {
  return (
    <section id={id} data-chapter={n} className="mx-auto max-w-5xl scroll-mt-16 px-5 py-20">
      <div className="reveal">
        <p className="font-semibold text-emerald-800">Chapter {n}</p>
        <h2 className="mt-1 text-3xl font-bold tracking-tight sm:text-5xl">{title}</h2>
        <p className="mb-10 mt-4 max-w-2xl text-lg text-slate-600">{lead}</p>
      </div>
      {children}
      <p className="reveal mt-16 border-l-4 border-lime-500 pl-4 text-xl font-semibold text-emerald-900">{next}</p>
    </section>
  );
}

export default function Home() {
  return (
    <main className="pb-16">
      <RowTracker />
      <nav className="sticky top-0 z-20 bg-emerald-950 text-sm text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3">
          <a href="#top" className="font-bold">Muhammad Shahid Zafar</a>
          <div className="flex gap-4">
            <a className="hidden sm:inline" href="#journey">Experience</a>
            <a className="hidden sm:inline" href="#proof">Projects</a>
            <a className="text-lime-300" href={resume} download>Resume</a>
          </div>
        </div>
        <div className="progress h-1 bg-lime-300" />
      </nav>

      <header id="top" data-chapter={1} className="bg-emerald-950 text-white">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-20 md:grid-cols-[3fr_2fr]">
          <div>
            <p className="text-lime-300">Chapter 1: The mess</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">One wrong row can cost a sale.</h1>
            <p className="mt-5 text-lg text-slate-300">Prices drift, stock goes stale, listings break. I am an e-commerce data analyst in Islamabad, and I make the rows right. I am looking for my next role. Follow the broken row at the bottom of your screen.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className={`${btn} bg-lime-300 text-emerald-950`} href="#contact">Hire me</a>
              <a className={`${btn} border border-white`} href={resume} download>Download resume</a>
            </div>
          </div>
          <img src="/img/shahid.jpeg" alt="Muhammad Shahid Zafar" width={400} height={400} className="mx-auto w-full max-w-xs rounded-full border-4 border-lime-300" />
        </div>
        <dl className="mx-auto grid max-w-5xl grid-cols-3 gap-4 px-5 pb-12">
          {[["3M+", "products managed"], ["4+", "sales channels"], ["98%+", "accuracy in a past role"]].map(([v, l]) => (
            <div key={l} className="flex flex-col-reverse border-t border-slate-700 pt-3">
              <dt className="text-sm text-slate-400">{l}</dt><dd className="text-3xl font-bold sm:text-4xl">{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <Chapter n={2} id="person" next="So where did I learn to do this?" title="Someone has to own the data" lead="When a price is wrong or a listing is half-finished, the sale is lost or the order goes wrong. I compare products with competitors, set markups, keep quantities current and fix listings, then build the checks that stop the same problem returning.">
        <p className="reveal">Studied at Muhammad Nawaz Sharif University of Agriculture.</p>
      </Chapter>

      <Chapter n={3} id="journey" next="Those jobs gave me a routine I now use on every catalogue." title="Where I learned it" lead="Each role started with a business problem.">
        <ol className="space-y-12 border-l-4 border-emerald-800 pl-6">
          {journey.map((j) => (
            <li key={j.company} className="reveal">
              <p className="text-sm text-slate-500">{j.when}</p>
              <h3 className="text-xl font-bold">{j.role}, {j.company}</h3>
              <p className="mt-3"><b>The problem:</b> {j.problem}</p>
              <p className="mt-1"><b>What I did:</b> {j.did}</p>
              <ul className="mt-3 flex flex-wrap gap-2">{j.results.map((r) => <li key={r} className="rounded-full bg-lime-100 px-3 py-1 text-sm font-semibold text-emerald-950">{r}</li>)}</ul>
            </li>
          ))}
        </ol>
      </Chapter>

      <Chapter n={4} id="method" next="A method only matters if it produces results." title="How I work: the 5C check" lead="Five steps, each with one job.">
        <ol className="grid gap-4 sm:grid-cols-5">
          {method.map(([name, text], i) => (
            <li key={name} className="reveal border-t-4 border-slate-900 pt-3"><b>{i + 1}. {name}</b><p className="text-sm text-slate-600">{text}</p></li>
          ))}
        </ol>
      </Chapter>

      <Chapter n={5} id="proof" next="Behind each of those projects is a toolkit." title="The proof" lead="Three projects you can open and inspect.">
        <div className="space-y-6">
          {projects.map((p) => (
            <article key={p.slug} className="reveal overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              {p.image && <img src={p.image} alt={p.title} loading="lazy" className="w-full" />}
              <div className="p-6">
                <p className="text-sm text-emerald-800">{p.tools}</p>
                <h3 className="text-xl font-bold">{p.title}</h3>
                {p.before && <p className="mt-2"><b>Before:</b> {p.before}</p>}
                {p.after && <p><b>{p.before ? "After" : "Covers"}:</b> {p.after}</p>}
                <a className="mt-3 inline-block font-semibold underline" href={`${site}/work/${p.slug}`}>Read the case study</a>
              </div>
            </article>
          ))}
        </div>
      </Chapter>

      <Chapter n={6} id="skills" next="That is the story so far. The next part involves you." title="The tools I fix it with" lead="Grouped by the job they do.">
        <div className="grid gap-6 sm:grid-cols-3">
          {Object.entries(skills).map(([g, s]) => (
            <div key={g} className="reveal rounded-2xl bg-slate-100 p-5"><h3 className="font-bold">{g}</h3><p className="mt-2 text-slate-700">{s}</p></div>
          ))}
        </div>
        <a className="mt-6 inline-block underline" href="https://github.com/muhshahid03">See my GitHub</a>
      </Chapter>

      <section id="contact" data-chapter={7} className="pb-32 scroll-mt-16 bg-emerald-800 px-5 py-20 text-white">
        <div className="reveal mx-auto max-w-5xl">
          <p>Chapter 7</p>
          <h2 className="mt-1 text-3xl font-bold sm:text-5xl">The next chapter is with your team</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className={`${btn} bg-white text-emerald-950`} href="https://wa.me/923216878133?text=Hi%20Muhammad%2C%20I%20would%20like%20to%20schedule%20an%20interview.">Schedule an interview</a>
            <a className={`${btn} border border-white`} href={`mailto:${email}`}>Email me</a>
            <a className={`${btn} border border-white`} href="https://www.linkedin.com/in/muhammad-shahid-z-2790ab391/">LinkedIn</a>
            <a className={`${btn} border border-white`} href={resume} download>Download resume</a>
          </div>
        </div>
      </section>
    </main>
  );
}
