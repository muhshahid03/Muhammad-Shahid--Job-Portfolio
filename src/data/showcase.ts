export interface Metric { value: string; label: string }
export interface Row { sku: string; title: string; price: string; issue?: string }
export interface GraphNode { id: string; label: string; x: number; y: number; at: number }
export interface GraphEdge { from: string; to: string }

// Publish only figures you can explain in an interview.
export const metrics: Metric[] = [
  { value: "3M+", label: "products managed" },
  { value: "98%+", label: "accuracy" },
];
export const guarantee = "Numbers you can trace back to the source, or I fix them.";

// Illustrative sample rows, not client data.
export const before: Row[] = [
  { sku: "A-101", title: "usb c cable 1M", price: "4.99", issue: "Title format" },
  { sku: "A-101", title: "USB-C Cable 1 m", price: "4.99", issue: "Duplicate" },
  { sku: "B-220", title: "Wireless Mouse", price: "0.00", issue: "Zero price" },
  { sku: "C-305", title: "Desk Lamp", price: "18.50" },
];
export const after: Row[] = [
  { sku: "A-101", title: "USB-C Cable, 1 m", price: "4.99" },
  { sku: "B-220", title: "Wireless Mouse", price: "Held for review" },
  { sku: "C-305", title: "Desk Lamp", price: "18.50" },
];

export const sales: Record<string, number[]> = {
  Shopify: [42, 55, 48, 66, 72, 80],
  Amazon: [60, 58, 70, 65, 84, 92],
  eBay: [30, 28, 36, 41, 39, 47],
};
export const dashboardEmbedUrl = ""; // a public dashboard URL replaces the sample chart

export const sql = {
  before: `SELECT * FROM orders
WHERE YEAR(order_date) = 2026;`,
  after: `SELECT customer_id, net_amount FROM orders
WHERE order_date >= '2026-01-01'
  AND order_date < '2027-01-01';`,
};

// "at" is the scroll progress (0 to 1) where a node appears.
export const nodes: GraphNode[] = [
  { id: "shop", label: "Shopify", x: 70, y: 40, at: 0 },
  { id: "amz", label: "Amazon", x: 200, y: 40, at: 0.05 },
  { id: "ebay", label: "eBay", x: 330, y: 40, at: 0.1 },
  { id: "etl", label: "ETL checks", x: 200, y: 160, at: 0.3 },
  { id: "db", label: "Warehouse", x: 200, y: 280, at: 0.55 },
  { id: "bi", label: "Dashboard", x: 200, y: 390, at: 0.8 },
];
export const edges: GraphEdge[] = [
  { from: "shop", to: "etl" }, { from: "amz", to: "etl" }, { from: "ebay", to: "etl" },
  { from: "etl", to: "db" }, { from: "db", to: "bi" },
];
