export type NewsItem = {
  publishedAt: string;
  date: string;
  title: string;
  venue?: string;
  href?: string;
  prefix?: string;
};

export const news: NewsItem[] = [
  {
    publishedAt: "2026-10",
    date: "Oct 2026",
    prefix: "I joined ",
    title: "Kairos Materials",
    href: "https://www.kairosmaterials.com",
  },
  {
    publishedAt: "2026-09",
    date: "Sep 2026",
    title: "I successfully defended and completed my PhD",
  },
  {
    publishedAt: "2026-09",
    date: "Sep 2026",
    title: "Neural Backward Filtering Forward Guiding",
    venue: "NeurIPS 2026",
    href: "https://neurips.cc/virtual/2026/poster/153704",
  },
  {
    publishedAt: "2026-04",
    date: "Apr 2026",
    title: "Stochastics of Shapes and Kunita Flows",
    venue: "Harvard Data Science Review",
    href: "https://doi.org/10.1162/99608f92.995aeed6",
  },
  {
    publishedAt: "2025-10-28",
    date: "Oct 2025",
    title: "Conditioning Surface Shape Processes with Neural Operators",
    venue: "GSI 2025",
    href: "https://doi.org/10.1007/978-3-032-03918-7_20",
  },
  {
    publishedAt: "2025-07-13",
    date: "Jul 2025",
    title: "Neural Guided Diffusion Bridges",
    venue: "ICML 2025",
    href: "https://proceedings.mlr.press/v267/yang25af.html",
  },
  {
    publishedAt: "2025-05-03",
    date: "May 2025",
    title: "Infinite-dimensional Diffusion Bridge Simulation via Operator Learning",
    venue: "AISTATS 2025",
    href: "https://proceedings.mlr.press/v258/yang25c.html",
  },
  {
    publishedAt: "2024-12-10",
    date: "Dec 2024",
    title: "Conditioning Non-linear and Infinite-dimensional Diffusion Processes",
    venue: "NeurIPS 2024",
    href: "https://proceedings.neurips.cc/paper_files/paper/2024/hash/14ad9256c430e6c8977e470d8e268320-Abstract-Conference.html",
  },
];
