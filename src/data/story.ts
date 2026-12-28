export const site = "https://muhammad-shahid-portfolio.vercel.app";
export const resume = "/Muhammad-Shahid-Zafar-Resume.pdf";
export const email = "muhshahid03@gmail.com";

export const journey = [
  { when: "Mar 2024 to Mar 2025", role: "Virtual Analyst", company: "Back Office Admins, Lahore",
    problem: "A US real estate company, Easy Street Offers, needed property data it could trust, and reporting was slow.",
    did: "Scraped property data, cleaned it with Python, SQL and Excel, validated it regularly and built Power BI KPI dashboards.",
    results: ["98%+ data accuracy", "20% productivity lift", "15% workflow efficiency gain"] },
  { when: "Jun 2025 to present", role: "Data Analyst", company: "Acgile, Islamabad",
    problem: "Store data arrives from several e-commerce sources, so reports disagree and numbers are hard to trust.",
    did: "Clean and structure the data, analyse sales, pricing and inventory, and maintain Power BI dashboards and Excel reports.",
    results: ["Real-time business monitoring"] },
];

export const method = [
  ["Count", "List every product, channel and price source."],
  ["Catch", "Flag bad prices, stale stock and empty fields."],
  ["Correct", "Fix at the source with repeatable steps."],
  ["Compare", "Check markups against competitors and costs."],
  ["Check", "Run a weekly routine so errors surface in days."],
];

export const projects = [
  { slug: "amazon-sales-dashboard", title: "Amazon sales and products dashboard", tools: "Power BI, DAX, data modeling",
    before: "Sales, products and reviews sat in separate exports.",
    after: "One report: ₹89.08M in sales and 120K units, drilling down to a single product.", image: "/img/amazon-overview.jpg" },
  { slug: "electronics-sales-dashboard", title: "Electronics sales dashboard, 2021 to 2023", tools: "Power BI, DAX, Power Query, Excel",
    before: "Each team looked at its own slice of three years of sales, so they planned from different numbers.",
    after: "One interactive report with revenue trends, top and bottom products, regions and supervisor comparison.",
    image: "https://muhammad-shahid-portfolio.vercel.app/img/electronics-overview.jpg" },
  { slug: "retail-sales-eda", title: "Retail sales analysis: peak periods and best customers", tools: "Python, Pandas, Seaborn",
    before: "The retailer did not know when sales peaked or which customers mattered most.",
    after: "Cleaned the data, found seasonal peaks, segmented customers with RFM and recommended inventory and marketing actions.",
    image: "" },
];

export const skills = {
  "Business intelligence": "Power BI, DAX, Power Query, data modeling, dashboard design, KPI tracking",
  "Data engineering": "SQL (MySQL, PostgreSQL), Excel, Google Sheets, web scraping",
  "Analysis": "Python, NumPy, Pandas, Matplotlib, Seaborn, RFM segmentation",
};
