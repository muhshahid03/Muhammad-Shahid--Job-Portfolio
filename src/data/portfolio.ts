// All site content lives here. Replace every [bracketed] value with real, defensible facts.
export const profile = {
  name: "Muhammad Shahid Zafar",
  role: "E-commerce Data Analyst",
  summary: "I turn order, inventory and marketing data into reporting that teams can act on.",
  github: "https://github.com/muhshahid03",
  resume: "/resume.pdf", // put your PDF in public/resume.pdf
  schedule: "https://calendly.com/your-handle/30min", // your booking link
};

export const experience = [
  {
    role: "[Job title]", company: "[Company]", period: "[Start] to [End]",
    problem: "[What was slow, costly or unreliable, and who it affected]",
    solution: "[What you built: model, pipeline, dashboard, automation]",
    metrics: ["[Hours saved per week]", "[Cost reduced]"],
  },
];

export const caseStudies = [
  {
    title: "Sales model and DAX measures", focus: "Data modeling, DAX",
    before: "[e.g. how sales were reported, how long it took, what went wrong]",
    after: "[The star schema and reporting you built, with the measured result]",
    code: `Repeat Customer % =
VAR Buyers = VALUES ( Sales[CustomerKey] )
VAR Repeaters =
    FILTER ( Buyers, CALCULATE ( DISTINCTCOUNT ( Sales[OrderID] ) ) > 1 )
RETURN DIVIDE ( COUNTROWS ( Repeaters ), COUNTROWS ( Buyers ) )`,
    proof: "",
  },
  {
    title: "Order ETL pipeline", focus: "ETL",
    before: "[Manual exports, refresh time, error rate]",
    after: "[Sources, schedule, validation checks, new refresh time]",
    code: "",
    proof: "",
  },
  {
    title: "Query tuning", focus: "SQL efficiency",
    before: "[Original runtime and why: full scan, repeated subqueries]",
    after: "[Change made and new runtime]",
    code: `-- Filter on the raw column so an index on order_date can be used
SELECT customer_id, SUM(net_amount) AS revenue
FROM orders
WHERE order_date >= '2026-01-01' AND order_date < '2027-01-01'
GROUP BY customer_id;`,
    proof: "",
  },
];

// Keep only skills you can discuss in an interview. Add a repo or dashboard URL as proof.
export const skills: Record<string, { name: string; proof: string }[]> = {
  "Business intelligence": [{ name: "Power BI", proof: "" }, { name: "DAX", proof: "" }],
  "Data engineering": [{ name: "SQL", proof: "" }, { name: "ETL pipelines", proof: "" }],
  "Applied math": [{ name: "Statistics", proof: "" }, { name: "Forecasting", proof: "" }],
};
