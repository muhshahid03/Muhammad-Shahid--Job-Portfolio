/**
 * The public address of the site. When you buy a domain, set NEXT_PUBLIC_SITE_URL in Vercel
 * (Project Settings > Environment Variables) to it, for example https://yourname.com, and redeploy.
 * Canonical links, the sitemap, robots.txt and social previews all follow this value.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://shahid-analyst-portfolio-muhammad-shahid-zafar.vercel.app").replace(/\/$/, "");

export const SITE_NAME = "Muhammad Shahid Zafar";
export const SITE_TITLE = "Muhammad Shahid Zafar | E-commerce Data Analyst";
export const SITE_DESCRIPTION =
  "Muhammad Shahid Zafar, e-commerce data analyst open to new roles. Experience, projects in Power BI, SQL and Python, and resume.";
