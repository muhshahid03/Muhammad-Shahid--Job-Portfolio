/**
 * The public address of the site. When you buy a domain, set NEXT_PUBLIC_SITE_URL in Vercel
 * (Project Settings > Environment Variables) to it, for example https://yourname.com, and redeploy.
 * Canonical links, the sitemap, robots.txt and social previews all follow this value.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://shahid-analyst-portfolio-muhammad-shahid-zafar.vercel.app").replace(/\/$/, "");

export const SITE_NAME = "Muhammad Shahid Zafar";
export const SITE_TITLE = "Muhammad Shahid Zafar | E-commerce Data Analyst in Islamabad";
export const SITE_DESCRIPTION =
  "E-commerce data analyst in Islamabad: Power BI, SQL, Python, ETL, pricing, inventory and vendor analysis. Projects and resume.";
