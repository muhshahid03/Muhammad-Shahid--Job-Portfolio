// Puts the photo, dashboard image and resume into public/. Uses a copy in the repo first, then the old site.
import { mkdir, writeFile, access, copyFile, readdir } from "node:fs/promises";
const from = "https://muhammad-shahid-portfolio.vercel.app";
const files = ["img/shahid.jpeg", "img/amazon-overview.jpg", "Muhammad-Shahid-Zafar-Resume.pdf"];
await mkdir("public/img", { recursive: true });
const repo = (await readdir(".", { recursive: true })).filter((p) => !p.startsWith("node_modules") && !p.startsWith(".next"));
for (const f of files) {
  try { await access(`public/${f}`); continue; } catch {}
  const name = f.split("/").pop();
  const local = repo.find((p) => p.split(/[\\/]/).pop() === name);
  if (local) { await copyFile(local, `public/${f}`); continue; }
  const res = await fetch(`${from}/${f}`);
  if (res.ok) await writeFile(`public/${f}`, Buffer.from(await res.arrayBuffer()));
  else console.warn(`Missing ${f}: add it to the repo`);
}
