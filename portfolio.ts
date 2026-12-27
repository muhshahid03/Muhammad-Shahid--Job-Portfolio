const live = "https://muhammad-shahid-portfolio.vercel.app";

export const profile = {
  name: "Muhammad Shahid Zafar",
  role: "E-commerce Data Analyst",
  github: "https://github.com/muhshahid03",
  resume: `${live}/Muhammad-Shahid-Zafar-Resume.pdf`,
  schedule: "https://wa.me/923216878133?text=Hi%20Muhammad%2C%20I%20would%20like%20to%20schedule%20an%20interview.",
};

export const experience = [
  {
    role: "Data Analyst", company: "Parts Synergy Inc (remote, United States)", period: "Jun 2025 to present",
    problem: "A 3M+ automotive catalogue is sold on Amazon, eBay, Walmart, Shopify and B2B platforms, where a wrong price, quantity or listing loses a sale.",
    solution: "Keep price and quantity updates accurate across channels, set markups against competitor prices, fix listings and process orders in the OMS.",
    metrics: ["3M+ product catalogue", "4+ sales channels"],
  },
  {
    role: "Data Analyst", company: "Acgile (Islamabad)", period: "Jun 2025 to present",
    problem: "Store data arrives from several e-commerce sources, so reports disagree and numbers are hard to trust.",
    solution: "Clean and structure the data, analyse sales, pricing and inventory, and maintain Power BI and Excel reporting.",
    metrics: ["Real-time business monitoring"],
  },
  {
    role: "Virtual Analyst", company: "Back Office Admins (Lahore)", period: "Mar 2024 to Mar 2025",
    problem: "A US real estate company needed property data it could trust, and its operational reporting was slow.",
    solution: "Scraped property data, cleaned it with Python, SQL and Excel, validated it regularly and built Power BI KPI dashboards.",
    metrics: ["98%+ data accuracy", "20% productivity lift", "15% workflow efficiency gain"],
  },
];

export const skills: Record<string, { name: string; proof: string }[]> = {
  "Business intelligence": [
    { name: "Power BI and DAX (Amazon sales dashboard)", proof: `${live}/work/amazon-sales-dashboard` },
    { name: "Power Query (electronics sales dashboard)", proof: `${live}/work/electronics-sales-dashboard` },
  ],
  "Data engineering": [
    { name: "SQL (MySQL, PostgreSQL)", proof: "" },
    { name: "Web scraping", proof: "" },
    { name: "Excel and Google Sheets", proof: "" },
  ],
  "Applied math": [
    { name: "Python retail analysis and RFM segmentation", proof: `${live}/work/retail-sales-eda` },
  ],
};
