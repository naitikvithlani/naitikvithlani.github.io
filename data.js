/* All editable content lives in this file. Layout and behaviour are in styles.css and app.js. */

// Icons that orbit the portrait, in the order they reach the bottom.
const SYSTEMS = [
  { name: "Odoo ERP", icon: "odoo", fact: "Odoo from version 16 to version 20, with functional certificates for Odoo 16 and 18." },
  { name: "n8n automation", icon: "n8n", fact: "Certified in n8n: workflows that move data between Odoo and other systems." },
  { name: "Zoho Books", icon: "book", fact: "Zoho Books for cloud accounting and invoicing." },
  { name: "AI agents", icon: "spark", fact: "Custom AI agents automate everyday work inside Odoo for a medicine manufacturer in Australia." },
  { name: "Live dashboards", icon: "chart", fact: "An AI-based live dashboard gives top management at Hattan Investment the current picture." }
];

// Map pins: longitude and latitude. Country-level positions, except Jakarta and Vadodara.
const HOME = [73.2, 22.3];
const PLACES = [
  { name: "India", at: HOME, cls: "up" },
  { name: "UAE", at: [54.4, 24], cls: "left" },
  { name: "Indonesia", at: [106.8, -6.2], cls: "left" },
  { name: "Australia", at: [134, -25], cls: "" },
  { name: "Spain", at: [-3.7, 40.4], cls: "left" },
  { name: "Canada", at: [-106, 56], cls: "up" },
  { name: "USA", at: [-98, 39], cls: "" }
];

const CASES = [
  {
    sector: "FMCG and distribution", place: "Jakarta, Indonesia",
    title: "Field orders from an Android app, straight into Odoo",
    need: "A large field force and distributor network had to take orders, run promotions and log expenses on the move, in step with an existing Dynamics AX system.",
    did: ["Field Service, Sales, Inventory, HR and Accounting for head office", "Distributor management and coupon programs", "REST APIs behind the Android app", "Two-way order sync with Microsoft Dynamics AX", "Server setup, maintenance and ongoing support"],
    sizes: [["2,000+", "app users"], ["50+", "backend users"]],
    flow: [["Android app", "Distributors", "Expenses"], "Odoo", ["Dynamics AX", "Inventory", "Accounting"]]
  },
  {
    sector: "Pharmaceutical", place: "Australia, exporting to Africa",
    title: "Odoo 19 and AI agents for a medicine manufacturer",
    need: "A manufacturer shipping mainly across Africa and supplying local pharmacists needed one system, plus a foundation for AI-powered patient services.",
    did: ["Sales, Purchase, Inventory and Accounting on Odoo 19", "Website, eCommerce and email marketing for pharmacists and distributors", "Approval workflows with any number of levels", "APIs that power a custom AI-based patient app", "Custom AI agents that automate everyday work inside Odoo"],
    sizes: [["20+", "users"]],
    flow: [["Patient app", "Online shop", "Email"], "Odoo 19", ["AI agents", "Approvals", "Accounting"]]
  },
  {
    sector: "Retail, Coco Industry", place: "UAE",
    title: "Point of sale and multi-company ERP for multi-store retail",
    need: "A home accessories retailer needed one system for its stores, online shop and group accounting, with stock in warehouses across several emirates.",
    did: ["Odoo 17 Point of Sale in every store", "Multi-company accounting for the group", "Several warehouses with stock visibility per store", "Website and eCommerce with WhatsApp messaging", "CRM, Sales and Purchase for leads, B2B orders and suppliers"],
    sizes: [["20+", "users"]],
    flow: [["Store POS", "Online shop", "WhatsApp"], "Odoo 17", ["Warehouses", "B2B sales", "Group books"]]
  },
  {
    sector: "Pharmaceutical", place: "Gujarat, India",
    title: "One Odoo for a drug maker's plant, payroll and field reps",
    need: "One system for production, purchasing, HR and payroll, plus tools for medical representatives and the online and phone sales channels.",
    did: ["Manufacturing, Purchase, Inventory, Accounting, HR and Payroll", "Medicine salt (composition) mapping for products", "Android app APIs for field representatives", "eCommerce and biometric attendance integration", "Facebook lead campaigns and CRM automation from IVR call details"],
    sizes: [["300+", "app users"], ["20+", "backend users"]],
    flow: [["Field app", "IVR calls", "Biometrics"], "Odoo", ["Production", "CRM", "Payroll"]]
  },
  {
    sector: "Information technology", place: "India",
    title: "Multi-company Odoo for an IT group",
    need: "Companies across India needed shared processes with separate books, and a connection to the group's in-house .NET applications.",
    did: ["CRM, Sales, Purchase, Projects, Inventory and Manufacturing", "HR, Expenses and Payroll for all group companies", "IndiaMART leads flowing into CRM", "In-house .NET integration with centralised error logging", "Product ownership, user training and server maintenance"],
    sizes: [["200+", "users"], ["15+", "companies"]],
    flow: [["IndiaMART", ".NET apps", "Expenses"], "Odoo", ["CRM", "Payroll", "Error log"]]
  },
  {
    sector: "Construction", place: "Canada and USA",
    title: "Projects, equipment and imports in one place for builders",
    need: "Construction businesses needed to manage projects, equipment, customer support and imported materials in one place.",
    did: ["Projects, Helpdesk and Equipment management", "Sales, Purchase and Inventory with importation orders", "Accounting", "Custom development and testing", "Full technical documentation"],
    sizes: [["250+", "users across customers"]],
    flow: [["Projects", "Equipment", "Import orders"], "Odoo", ["Helpdesk", "Inventory", "Accounting"]]
  },
  {
    sector: "Hospitality", place: "UAE",
    title: "Odoo 20 for a multi-company hospitality group",
    need: "A group running several companies wanted one up-to-date system for its outlets, customers, purchasing and group accounting.",
    did: ["Odoo 20 with separate books for each company", "Point of Sale for the outlets, tied to stock and accounts", "CRM, Sales and WhatsApp for guest communication", "Purchase and Inventory for supplies", "End-user training and after-sales support"],
    sizes: [["40+", "users"]],
    flow: [["Outlet POS", "WhatsApp", "CRM"], "Odoo 20", ["Supplies", "Purchase", "Group books"]]
  },
  {
    sector: "Healthcare", place: "Spain",
    title: "Odoo 18 for a healthcare device manufacturer",
    need: "One system for sales, purchasing, stock and accounting, with strict approval controls and a faster way for the team to find information.",
    did: ["Sales, Purchase, Inventory and Accounting on Odoo 18", "eCommerce for online orders, with WhatsApp", "Approval workflows with any number of levels", "A customised search algorithm for products and records", "End-user training"],
    sizes: [["15+", "users"]],
    flow: [["Online shop", "WhatsApp", "Purchase"], "Odoo 18", ["Approvals", "Fast search", "Accounting"]]
  },
  {
    sector: "Telecom", place: "UAE",
    title: "Replacing disconnected tools at a telecom company",
    need: "The company wanted to replace disconnected tools with one ERP for sales, purchasing, projects, HR and finance.",
    did: ["CRM, Sales, Purchase and Projects", "Inventory and Accounting", "HR and Payroll", "Project management", "A dedicated development team for custom features"],
    sizes: [["50+", "users"]],
    flow: [["CRM", "Projects", "Purchase"], "Odoo", ["Inventory", "Payroll", "Accounting"]]
  },
  {
    sector: "Food and beverage", place: "UAE",
    title: "Point of sale for grocery stores and restaurants",
    need: "Grocery groups and a restaurant business needed fast checkout, accurate stock and consolidated accounting in one system.",
    did: ["Odoo 16 and Odoo 20 in multi-company setups", "Point of Sale for grocery counters and restaurant service", "Inventory and Purchase for fast-moving stock", "Sales, Accounting and WhatsApp for customer orders", "End-user training and after-sales support"],
    sizes: [["20+", "users per project"]],
    flow: [["Grocery POS", "Restaurant", "WhatsApp"], "Odoo", ["Stock", "Suppliers", "Accounting"]]
  }
];

// The part with class "m" is the one that moves on hover.
const SKILLS = [
  { name: "ERP systems", move: "translate(-14px, 14px)", art: '<path d="M8 8h24v24H8zM8 40h24v24H8zM40 40h24v24H40z"/><path class="m" d="M46 2h24v24H46z"/>', list: ["Odoo functional and technical expertise", "Zoho Books accounting", "Project estimation and implementation", "Third-party integration and REST APIs", "Reports and dashboards for management"] },
  { name: "n8n automation", move: "translateX(10px)", art: '<circle cx="12" cy="36" r="8"/><circle cx="60" cy="14" r="8"/><circle cx="60" cy="58" r="8"/><path d="M20 36h8c12 0 8-22 24-22M28 36c12 0 8 22 24 22"/><circle class="m" cx="28" cy="36" r="4"/>', list: ["Certified n8n automation", "Workflow creation", "Odoo and n8n integration"] },
  { name: "Applied AI", move: "rotate(90deg) scale(1.15)", art: '<path d="M8 12h56v40H34L20 64V52H8z"/><path class="m" d="M36 20c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12z"/>', list: ["Custom AI bot design", "Local AI setup", "Claude and OpenAI integration"] },
  { name: "Delivery", move: "translate(6px, -6px)", art: '<path d="M6 64h60M12 64V46h12v18M30 64V34h12v30M48 64V22h12v42"/><path class="m" d="M10 30 30 16l8 4L58 4M46 4h12v12"/>', list: ["Agile project management", "Team and resource management", "Requirement gathering", "Client communication"] }
];

// from/to: [year, month]. No "to" means the job is current.
const JOBS = [
  { role: "In-house techno-functional consultant", org: "Hattan Investment LLC", place: "Remote, UAE", from: [2025, 3], did: ["Third-party integrations with Odoo", "AI-based live dashboard for top management", "Management reports"] },
  { role: "Technical lead", org: "Oakland General Trading LLC", place: "Remote, UAE", from: [2023, 10], to: [2025, 3], did: ["Technical reviews and pre-sales estimates", "Resource planning and releases", "Odoo.sh processes"] },
  { role: "Team lead", org: "Brainvire Infotech Inc.", place: "Remote, India", from: [2022, 12], to: [2023, 10], did: ["Client communication", "End-user training", "REST APIs for Odoo"] },
  { role: "Odoo developer", org: "Blackwaretech Technologies Inc", place: "Remote, Canada", from: [2021, 8], to: [2022, 11], did: ["Custom Odoo modules and documentation", "Change and release reviews"] },
  { role: "Development team lead", org: "Ethics Infotech LLP", place: "Vadodara, India", from: [2020, 1], to: [2021, 8], did: ["Odoo, Android, UI/UX, Ionic and PHP", "Pre-sales demonstrations", "Production servers"] },
  { role: "Project lead, Odoo and Android", org: "Evozard Consulting Services Pvt. Ltd.", place: "Vadodara, India", from: [2018, 6], to: [2020, 1], did: ["Team resources and client demonstrations", "Interviews and server management"] },
  { role: "Senior developer, Odoo and Android", org: "Evozard Consulting Services Pvt. Ltd.", place: "Vadodara, India", from: [2016, 11], to: [2018, 6], did: ["Resource planning across departments", "Project workflows in Odoo"] },
  { role: "Android developer", org: "AIS Technolabs Pvt. Ltd.", place: "Ahmedabad, India", from: [2015, 12], to: [2016, 11], did: ["IPTV apps for Android set-top boxes", "10+ native Android apps"] },
  { role: "System developer", org: "Sufalam Technology Pvt. Ltd.", place: "Ahmedabad, India", from: [2014, 5], to: [2016, 1], did: ["20+ native Android apps for events and mid-scale industries"] }
];

const CERTS = [
  { name: "Odoo 18 Functional Certificate", by: "Odoo SA", key: 1 },
  { name: "Odoo 16 Functional Certificate", by: "Odoo SA", key: 1 },
  { name: "n8n: Quickstart", by: "n8n Academy", key: 1 },
  { name: "Claude Code in Action", by: "Anthropic", url: "https://verify.skilljar.com/c/y54wwe3buqpa", key: 1 },
  { name: "Claude 101", by: "Anthropic", url: "https://verify.skilljar.com/c/mkhoqwzazgor", key: 1 },
  { name: "Agile Project Management", by: "Scrum, coaching, problem solving", url: "https://coursera.org/verify/ASZJMAW9PRPM" },
  { name: "Foundations of Project Management", by: "Culture, strategic thinking", url: "https://www.coursera.org/account/accomplishments/verify/SALA3HXUS93V" },
  { name: "Six Sigma: Green Belt", by: "Richard Chua", url: "https://www.linkedin.com/learning/certificates/6a7a9ae7b5b08fcc453f21fa921f9605e8532dd4dd5a27a1ba7fdba482e39bbe/" },
  { name: "Project Management Foundations: Teams", by: "Daniel Stanton", url: "https://www.linkedin.com/learning/certificates/c9e440ee6eec1e5eed18f16726a8c39eb0c3126e18d455d5933599ea17905bf1" },
  { name: "What Is Generative AI?", by: "Pinar Seyhan Demirdag", url: "https://www.linkedin.com/learning/certificates/125c7418c4519d42731a4e9d25525575ee63a341940c4242a3580621dc74c1e5" }
];

// Dotted world map. Each row is 2.5 degrees of latitude from 74 N; each bit is 2.5 degrees of longitude from 168 W.
const LAND = [
  "000038020007ffe00000006003ff0000000",
  "80003fccfc03ffe0000000c17ffffe9f000",
  "3f00045d987e007fffe03ff240000000010",
  "e00000003c1c03ffff80480080000000000",
  "1fffffff41c1e01800f7dfffffffffffffe",
  "7ffffffc0600e00003efffffffffffffff8",
  "0c0ffffc0f40000003e7fffffffffff8880",
  "0001ffff07e00000614fffffffffffe0380",
  "0002ffffeff8000091bffffffffffff0300",
  "00007ffffffc000037fffffffffffff8200",
  "00005fffff4c00001ffffffffffffff8000",
  "00003fffffd000001fffdf7fffffffe8000",
  "00003fffff4000001ebe1effffffffc8000",
  "00003ffffe000000f85ece7fffffff00000",
  "00003ffffc000000f02bfe7fffffe200000",
  "00001ffff80000004f01bffffffff230000",
  "00000ffff80000007f003ffffffff0c0000",
  "000007ffe0000000ffcc3ffffffff000000",
  "000001fc00000001fffffefffffff000000",
  "000002f810000003ffffbf1ffffff000000",
  "0000017800000007ffffdfe1ffffe000000",
  "0800003808000007ffffffe0fc7f0000000",
  "0000003981000007ffffefe07c7d0000000",
  "0000000f00000007ffffe780785e0800000",
  "00000001c0000007fffff600301e0800000",
  "0000000040000007fffff90030160000000",
  "000000003fe00003ffffff0020100000000",
  "0000000007f80001fffffe0000002400000",
  "0000000007fe000001fffe0000286000000",
  "000000000fff000001fffc000019e000000",
  "000000001fff800001fff8000009f880000",
  "000000000ffff00000fff00000045a78000",
  "000000001ffffc00007fe0000002005f000",
  "000000000ffffc00007fe00000004a0a000",
  "0000000007fff800007ff00000000000000",
  "0000000007fff000007ff100000000c8000",
  "0000000003fff00000fff300000007ec000",
  "0000000000fff000007fc60000000ffc000",
  "0000000000ffe000007fc60000003ffe000",
  "0000000000ffc000007fc60000007fff000",
  "0000000001ff0000003f800000007fff800",
  "0000000001ff0000003f800000003fff800",
  "0000000001fe0000001f000000003fff800",
  "0000000001fc0000001c00000000383f000",
  "0000000001f80000000000000000001f004",
  "0000000003f000000000000000000002002",
  "0000000003e000000000000000000002000",
  "0000000003c000000000000000000002008",
  "00000000038000000000000000000000030",
  "00000000078000000000000000000000000",
  "00000000030000000000000000000000000",
  "00000000038000000000000000000000000"
];
