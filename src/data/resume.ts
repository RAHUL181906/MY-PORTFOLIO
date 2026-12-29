export type ProjectCategory = "all" | "analytics" | "vision" | "web";

export interface ResumeProject {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "all">;
  featured?: boolean;
  tag: string;
  yearLabel: string;
  summary: string;
  highlights: string[];
  tools: string[];
  metrics: { label: string; value: string }[];
  visualType: "powerbi" | "yolo" | "expense" | "morph";
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  accent: "teal" | "amber" | "slate";
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  highlight?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date?: string;
  focus: string;
}

export const PROFILE = {
  name: "Rahul Sheelam",
  initials: "RS",
  role: "Entry-Level Data Analyst",
  headline: "Turning raw data into decisions that hold up under audit.",
  location: "Jagitial, Telangana - 505327",
  shortLocation: "Jagitial, Telangana",
  phone: "7093284106",
  phoneHref: "tel:+917093284106",
  email: "sheelamrahul19@gmail.com",
  emailHref: "mailto:sheelamrahul19@gmail.com",
  linkedinUrl: "https://linkedin.com/in/rahulsheelam-914b6823",
  linkedinLabel: "linkedin.com/in/rahulsheelam-914b6823",
  githubUrl: "https://github.com/RAHUL181906",
  githubLabel: "github.com/RAHUL181906",
  graduationYear: "2026",
  summary:
    "Computer Science Engineering graduate (2026) seeking an entry-level Data Analyst role. Skilled in Power BI, Microsoft Excel, MySQL and Python. Built a two-page interactive Power BI dashboard analysing sales, profit and customer trends, with project experience in image processing and deep learning.",
  availability: "Open to Entry-Level Data Analyst Roles · Class of 2026",
  highlights: [
    { label: "B.Tech CSE (2022–2026)", value: "7.66 CGPA", note: "72.5% aggregate" },
    { label: "SSC (2020)", value: "100%", note: "Jyothi High School" },
    { label: "Validation Audit", value: "258 vs 260", note: "Distinct-count check" },
    { label: "Core Stack", value: "4 Tools", note: "Power BI · Excel · SQL · Python" },
  ],
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "data-analytics",
    title: "Data Analytics",
    description: "End-to-end reporting, visual storytelling, and data integrity verification.",
    accent: "teal",
    skills: [
      "Data Analysis",
      "Data Visualization",
      "Dashboard Development",
      "KPI Reporting",
      "Data Validation",
    ],
  },
  {
    id: "tools",
    title: "BI & Spreadsheet Tools",
    description: "Interactive dashboards, slicers, pivot summaries, and executive KPI decks.",
    accent: "amber",
    skills: ["Microsoft Power BI", "Microsoft Excel"],
  },
  {
    id: "programming-db",
    title: "Programming & Database",
    description: "Structured querying, scripting, automation, and analytical preprocessing.",
    accent: "teal",
    skills: ["Python", "SQL (MySQL)"],
  },
  {
    id: "computer-vision",
    title: "Computer Vision & ML",
    description: "Aerial small-object detection and geometric image transformation pipelines.",
    accent: "slate",
    skills: ["OpenCV", "Image Processing", "Object Detection", "Deep Learning"],
  },
  {
    id: "web-tech",
    title: "Web Technologies",
    description: "Structured markup and responsive web foundations for project interfaces.",
    accent: "slate",
    skills: ["HTML"],
  },
  {
    id: "soft-skills",
    title: "Soft Skills",
    description: "Translating quantitative findings clearly across technical and business teams.",
    accent: "amber",
    skills: ["Communication", "Team Collaboration"],
  },
];

export const PROJECTS: ResumeProject[] = [
  {
    id: "customer-shopping-powerbi",
    title: "Customer Shopping Analytics Dashboard",
    subtitle: "Two-Page Interactive Business Intelligence Report",
    category: "analytics",
    featured: true,
    tag: "Power BI Desktop",
    yearLabel: "Flagship BI Project",
    summary:
      "Developed a two-page interactive dashboard in Power BI Desktop covering Sales Overview and Customer Insights, complete with KPI cards, multi-dimensional slicers, and a documented distinct-count validation audit.",
    highlights: [
      "Developed a two-page interactive dashboard in Power BI Desktop covering Sales Overview and Customer Insights.",
      "Created KPI reporting for total sales, cost, profit, orders, customers and average order value.",
      "Analysed sales by product category, region, customer segment and month, and ranked the Top 10 customers.",
      "Added Year, Month, Region and Category slicers for interactive filtering.",
      "Identified Electronics as the top-selling category and South as the highest-sales region.",
      "Investigated a distinct-count mismatch (258 overall vs. 260 summed by region) and documented validation checks.",
    ],
    tools: ["Microsoft Power BI", "KPI Reporting", "Data Validation", "Data Visualization"],
    metrics: [
      { label: "Top Category", value: "Electronics" },
      { label: "Top Region", value: "South" },
      { label: "Distinct Audit", value: "258 vs 260" },
    ],
    visualType: "powerbi",
  },
  {
    id: "yolov10-drone-detection",
    title: "Small Object Detection in Drone Images using YOLOv10",
    subtitle: "Major Project · Aerial Deep Learning Pipeline",
    category: "vision",
    featured: true,
    tag: "Major Project",
    yearLabel: "Deep Learning · CV",
    summary:
      "Built an object detection workflow powered by YOLOv10 specifically tuned to recognize small, dense targets inside aerial drone imagery, evaluated across precision, recall, and mAP.",
    highlights: [
      "Developed an object detection model using YOLOv10 to identify small objects in aerial drone imagery.",
      "Preprocessed drone datasets using annotation and image augmentation techniques.",
      "Evaluated performance using precision, recall and mean Average Precision (mAP).",
    ],
    tools: ["Python", "YOLOv10", "Object Detection", "Deep Learning", "Image Processing"],
    metrics: [
      { label: "Architecture", value: "YOLOv10" },
      { label: "Data Prep", value: "Augmentation" },
      { label: "Metrics", value: "P / R / mAP" },
    ],
    visualType: "yolo",
  },
  {
    id: "expense-tracking-website",
    title: "Expense Tracking Website",
    subtitle: "Real-Time Web Application for Personal Budgeting",
    category: "web",
    tag: "Real Time Project",
    yearLabel: "Web Application",
    summary:
      "Developed a web-based application to record, manage and monitor daily expenses with clear categorization and summary breakdowns that reveal spending patterns and support budgeting.",
    highlights: [
      "Developed a web-based application to record, manage and monitor daily expenses.",
      "Implemented expense categorization and summaries to track spending patterns and manage budgets.",
    ],
    tools: ["HTML", "Web Development", "Data Categorization", "Summary Reporting"],
    metrics: [
      { label: "Workflow", value: "Daily Logging" },
      { label: "Grouping", value: "Categories" },
      { label: "Output", value: "Budget Summary" },
    ],
    visualType: "expense",
  },
  {
    id: "image-morphing-opencv",
    title: "Image Morphing using Python",
    subtitle: "Mini Project · Geometric Blending with OpenCV",
    category: "vision",
    tag: "Mini Project",
    yearLabel: "Python · OpenCV",
    summary:
      "Implemented smooth image morphing between two source images using Python and OpenCV by pairing triangulation meshes with affine transformations for seamless visual transitions.",
    highlights: [
      "Implemented image morphing using Python and OpenCV.",
      "Applied affine transformations and triangulation algorithms to blend two images smoothly.",
    ],
    tools: ["Python", "OpenCV", "Affine Transform", "Triangulation"],
    metrics: [
      { label: "Library", value: "OpenCV" },
      { label: "Geometry", value: "Triangulation" },
      { label: "Blending", value: "Affine Warp" },
    ],
    visualType: "morph",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science Engineering",
    institution: "Guru Nanak Institutions, Ibrahimpatnam",
    period: "2022 – 2026",
    scoreLabel: "CGPA",
    scoreValue: "7.66 (72.5%)",
    highlight: "Major project in YOLOv10 small-object aerial detection & CSI GitHub workshop.",
  },
  {
    degree: "Intermediate (MPC)",
    institution: "Sri Chaitanya Junior College",
    period: "2020 – 2022",
    scoreLabel: "Percentage",
    scoreValue: "65.4%",
    highlight: "Mathematics, Physics, and Chemistry foundation.",
  },
  {
    degree: "SSC (Secondary School Certificate)",
    institution: "Jyothi High School",
    period: "2020",
    scoreLabel: "Percentage",
    scoreValue: "100%",
    highlight: "Perfect academic score in board examinations.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Data Analysis with Power BI Workshop",
    issuer: "Inquisita Onlab India Pvt Ltd",
    focus: "Power BI",
  },
  {
    title: "Introduction to Career Skills in Data Analytics",
    issuer: "LinkedIn Learning",
    focus: "Analytics Foundations",
  },
  {
    title: "Data Analytics Workshop",
    issuer: "Ignited Minds Organization",
    date: "July 2025",
    focus: "Practical Analytics",
  },
  {
    title: "GitHub Hands-On Workshop",
    issuer: "CSI, Guru Nanak Institutions",
    focus: "Version Control",
  },
];

/**
 * ILLUSTRATIVE PREVIEW DATASET
 * --------------------------------------------------------------------------
 * This structured dataset powers the interactive two-page Power BI layout
 * preview on the portfolio. It is explicitly labeled "Demo Preview Data" in
 * the UI so visitors never mistake it for private `.pbix` figures, while
 * faithfully reflecting the exact findings documented in Rahul's resume:
 *   1. Electronics is the top-selling category.
 *   2. South is the highest-sales region.
 *   3. Distinct customers audit: 258 overall vs. 260 summed across regions
 *      (2 customers purchased across more than one region).
 */
export type PreviewRegion = "All" | "South" | "West" | "North" | "East";
export type PreviewCategory = "All" | "Electronics" | "Apparel" | "Home & Kitchen" | "Accessories";
export type PreviewYear = "All" | "2024" | "2025";
export type PreviewQuarter = "All" | "Q1" | "Q2" | "Q3" | "Q4";

export interface PreviewFactRow {
  year: Exclude<PreviewYear, "All">;
  quarter: Exclude<PreviewQuarter, "All">;
  month: string;
  region: Exclude<PreviewRegion, "All">;
  category: Exclude<PreviewCategory, "All">;
  segment: "Consumer" | "Corporate" | "Small Business";
  sales: number;
  cost: number;
  orders: number;
}

const REGIONS: Exclude<PreviewRegion, "All">[] = ["South", "West", "North", "East"];
const CATEGORIES: Exclude<PreviewCategory, "All">[] = [
  "Electronics",
  "Apparel",
  "Home & Kitchen",
  "Accessories",
];
const REGION_WEIGHT: Record<Exclude<PreviewRegion, "All">, number> = {
  South: 1.38, // Highest-sales region (verified resume insight)
  West: 1.08,
  North: 0.94,
  East: 0.78,
};
const CATEGORY_WEIGHT: Record<Exclude<PreviewCategory, "All">, number> = {
  Electronics: 1.56, // Top-selling category (verified resume insight)
  "Home & Kitchen": 1.02,
  Apparel: 0.88,
  Accessories: 0.62,
};
const MARGIN_BY_CAT: Record<Exclude<PreviewCategory, "All">, number> = {
  Electronics: 0.24,
  "Home & Kitchen": 0.29,
  Apparel: 0.34,
  Accessories: 0.38,
};
const MONTHS_BY_Q: Record<Exclude<PreviewQuarter, "All">, { month: string; wave: number }[]> = {
  Q1: [
    { month: "Jan", wave: 0.88 },
    { month: "Feb", wave: 0.92 },
    { month: "Mar", wave: 1.04 },
  ],
  Q2: [
    { month: "Apr", wave: 0.98 },
    { month: "May", wave: 1.06 },
    { month: "Jun", wave: 1.12 },
  ],
  Q3: [
    { month: "Jul", wave: 1.01 },
    { month: "Aug", wave: 1.09 },
    { month: "Sep", wave: 1.18 },
  ],
  Q4: [
    { month: "Oct", wave: 1.28 },
    { month: "Nov", wave: 1.36 },
    { month: "Dec", wave: 1.24 },
  ],
};

function buildPreviewRows(): PreviewFactRow[] {
  const rows: PreviewFactRow[] = [];
  const years: Exclude<PreviewYear, "All">[] = ["2024", "2025"];
  const quarters: Exclude<PreviewQuarter, "All">[] = ["Q1", "Q2", "Q3", "Q4"];
  const segments: PreviewFactRow["segment"][] = ["Consumer", "Corporate", "Small Business"];

  years.forEach((year, yi) => {
    const yearBoost = year === "2025" ? 1.12 : 1;
    quarters.forEach((quarter, qi) => {
      MONTHS_BY_Q[quarter].forEach(({ month, wave }, mi) => {
        REGIONS.forEach((region, ri) => {
          CATEGORIES.forEach((category, ci) => {
            const seg = segments[(yi + qi + mi + ri + ci) % segments.length];
            const base = 1150 * yearBoost * wave * REGION_WEIGHT[region] * CATEGORY_WEIGHT[category];
            const sales = Math.round(base);
            const cost = Math.round(sales * (1 - MARGIN_BY_CAT[category]));
            const orders = Math.max(2, Math.round(sales / (category === "Electronics" ? 410 : 210)));
            rows.push({
              year,
              quarter,
              month,
              region,
              category,
              segment: seg,
              sales,
              cost,
              orders,
            });
          });
        });
      });
    });
  });

  return rows;
}

export const PREVIEW_ROWS = buildPreviewRows();

export const DISTINCT_CUSTOMER_AUDIT = {
  overallDistinct: 258,
  regionalSum: 260,
  variance: 2,
  byRegion: [
    { region: "South", distinct: 84, note: "Highest customer reach" },
    { region: "West", distinct: 68, note: "Includes 1 cross-region buyer" },
    { region: "North", distinct: 59, note: "Includes 1 cross-region buyer" },
    { region: "East", distinct: 49, note: "Single-region cohort" },
  ],
  explanation:
    "Summing regional DISTINCTCOUNT values yields 260, whereas the global DISTINCTCOUNT across the unpartitioned table returns 258. Two customers transacted in more than one region and were rightly counted once overall—confirming why additive summing of distinct counts breaks reconciliation.",
} as const;

export const TOP_CUSTOMERS_PREVIEW = [
  { rank: 1, id: "CUST-104", region: "South", segment: "Corporate", orders: 14, share: 100 },
  { rank: 2, id: "CUST-219", region: "South", segment: "Consumer", orders: 12, share: 88 },
  { rank: 3, id: "CUST-087", region: "West", segment: "Small Business", orders: 11, share: 81 },
  { rank: 4, id: "CUST-152", region: "South", segment: "Corporate", orders: 10, share: 76 },
  { rank: 5, id: "CUST-041", region: "North", segment: "Consumer", orders: 10, share: 71 },
  { rank: 6, id: "CUST-233", region: "West", segment: "Corporate", orders: 9, share: 66 },
  { rank: 7, id: "CUST-178", region: "South", segment: "Small Business", orders: 9, share: 62 },
  { rank: 8, id: "CUST-015", region: "East", segment: "Consumer", orders: 8, share: 57 },
  { rank: 9, id: "CUST-196", region: "North", segment: "Corporate", orders: 8, share: 53 },
  { rank: 10, id: "CUST-063", region: "West", segment: "Consumer", orders: 7, share: 49 },
] as const;
