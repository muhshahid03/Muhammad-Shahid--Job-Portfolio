/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import { site, resume, email, journey, method, projects, skills } from "@/data/story";

const linkedin = "https://www.linkedin.com/in/muhammad-shahid-z-2790ab391/";
const primary = "rounded-md bg-[#1d4470] px-5 py-3 text-sm font-semibold text-white hover:bg-[#163455]";
const secondary = "rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold hover:border-slate-500";

function Section({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-slate-200">
      <div className="mx-auto grid max-w-5xl gap-8 px-5 py-16 md:grid-cols-[220px_1fr]">
        <header>
          <p className="text-sm font-semibold text-[#1d4470]">{label}</p>
          <h2 className="mt-1 font-serif text-2xl leading-snug">{title}</h2>
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <nav className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 text-sm backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3">
          <a href="#top" className="font-semibold">Muhammad Shahid Zafar</a>
          <div className="flex items-center gap-5">
            <a className="hidden sm:inline" href="#experience">Experience</a>
            <a className="hidden sm:inline" href="#projects">Projects</a>
            <a className="hidden sm:inline" href="#contact">Contact</a>
            <a className="font-semibold text-[#1d4470]" href={resume} download>Resume</a>
          </div>
        </div>
      </nav>

      <header id="top" className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-16 md:grid-cols-[1fr_260px]">
        <div>
          <p className="text-sm font-semibold text-[#1d4470]">E-commerce Data Analyst · Islamabad, Pakistan</p>
          <h1 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">I keep product, price and sales data accurate enough to act on.</h1>
          <p className="mt-5 max-w-xl text-lg text-slate-600">Power BI, SQL, Python and Excel, applied to catalogues and sales across Amazon, eBay, Walmart and Shopify. Open to new roles.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className={primary} href={resume} download>Download resume</a>
            <a className={secondary} href="#contact">Contact me</a>
          </div>
        </div>
        <img src="/img/shahid.jpeg" alt="Muhammad Shahid Zafar" width={260} height={260} className="aspect-square w-48 rounded-lg object-cover md:w-full" />
      </header>

      <dl className="mx-auto mb-14 grid max-w-5xl grid-cols-3 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 max-lg:mx-5">
        {[["3M+", "products managed"], ["4+", "sales channels"], ["98%+", "data accuracy in a past role"]].map(([v, l]) => (
          <div key={l} className="flex flex-col-reverse bg-white p-4 sm:p-6">
            <dt className="text-sm text-slate-500">{l}</dt><dd className="font-serif text-2xl sm:text-3xl">{v}</dd>
          </div>
        ))}
      </dl>

      <Section id="experience" label="Experience" title="Where I have delivered">
        <ol className="space-y-10">
          {journey.slice().reverse().map((j) => (
            <li key={j.company} className="reveal">
              <div className="flex flex-wrap justify-between gap-x-4">
                <h3 className="font-semibold">{j.role}, {j.company}</h3>
                <p className="text-sm text-slate-500">{j.when}</p>
              </div>
              <p className="mt-2 text-slate-600">{j.problem}</p>
              <p className="mt-2">{j.did}</p>
              <p className="mt-3 text-sm font-semibold text-[#1d4470]">{j.results.join("  ·  ")}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="projects" label="Selected projects" title="Work you can inspect">
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((p) => (
            <article key={p.slug} className="reveal flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white first:sm:col-span-2">
              {p.image && <img src={p.image} alt={p.title} loading="lazy" className="aspect-video w-full border-b border-slate-200 object-cover object-top" />}
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs text-slate-500">{p.tools}</p>
                <h3 className="mt-1 font-serif text-xl">{p.title}</h3>
                {p.before && <p className="mt-3 text-sm text-slate-600"><b>Problem:</b> {p.before}</p>}
                {p.after && <p className="mt-1 text-sm"><b>Result:</b> {p.after}</p>}
                <a className="mt-4 text-sm font-semibold text-[#1d4470] underline underline-offset-4" href={`${site}/work/${p.slug}`}>Read case study</a>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="method" label="Approach" title="How I handle messy data">
        <ol className="divide-y divide-slate-200">
          {method.map(([name, text]) => (
            <li key={name} className="grid grid-cols-[100px_1fr] gap-4 py-3"><b>{name}</b><span className="text-slate-600">{text}</span></li>
          ))}
        </ol>
      </Section>

      <Section id="skills" label="Skills" title="Tools I work with">
        <dl className="space-y-4">
          {Object.entries(skills).map(([g, s]) => (
            <div key={g}><dt className="font-semibold">{g}</dt><dd className="text-slate-600">{s}</dd></div>
          ))}
        </dl>
        <p className="mt-6 text-sm text-slate-600">Education: Muhammad Nawaz Sharif University of Agriculture</p>
      </Section>

      <section id="contact" className="scroll-mt-16 bg-[#16202e] px-5 py-16 text-white">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl">Hiring a data analyst?</h2>
          <p className="mt-3 text-slate-300">I would be glad to walk you through any of these projects.</p>
          <div className="mt-7 flex flex-wrap gap-3 text-sm font-semibold">
            <a className="rounded-md bg-white px-5 py-3 text-[#16202e]" href={`mailto:${email}`}>Email me</a>
            <a className="rounded-md border border-slate-500 px-5 py-3" href="https://wa.me/923216878133">WhatsApp</a>
            <a className="rounded-md border border-slate-500 px-5 py-3" href={linkedin}>LinkedIn</a>
            <a className="rounded-md border border-slate-500 px-5 py-3" href="https://github.com/muhshahid03">GitHub</a>
          </div>
        </div>
      </section>
    </main>
  );
}
