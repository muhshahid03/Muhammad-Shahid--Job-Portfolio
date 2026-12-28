// Copies the photo, dashboard image and resume from the existing portfolio into public/.
import { mkdir, writeFile, access } from "node:fs/promises";
const from = "https://muhammad-shahid-portfolio.vercel.app";
const files = ["img/shahid.jpeg", "img/amazon-overview.jpg", "Muhammad-Shahid-Zafar-Resume.pdf"];
await mkdir("public/img", { recursive: true });
for (const f of files) {
  try { await access(`public/${f}`); continue; } catch {}
  const res = await fetch(`${from}/${f}`);
  if (!res.ok) throw new Error(`Could not copy ${f}: ${res.status}`);
  await writeFile(`public/${f}`, Buffer.from(await res.arrayBuffer()));
}
