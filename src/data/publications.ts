export type Publication = {
  title: string;
  authorsHtml: string;
  conference: string;
  relatedPreprint?: { title: string; abstract: string; pdf: string };
  pdf?: string;
  code?: string;
  page?: string;
  arxiv?: string;
  pageLabel?: string;
  bibtex?: string;
  notes?: string;
} & ({ publishedAt: string } | { eventDate: string });

export const publications: Publication[] = [
  {
    title: "Hyperiax and phylogenetic inference from shape data",
    authorsHtml: "<strong>Gefan Yang</strong>, Marcus Teller, Christy Hipsley, Rasmus Nielsen, Stefan Sommer",
    conference: "Bioinformatics, 42(12), btag861, 2026.",
    publishedAt: "2026-11-24",
    code: "https://github.com/ComputationalEvolutionaryMorphometry/hyperiax-phylo",
    pdf: "https://arxiv.org/pdf/2606.26974",
    arxiv: "https://arxiv.org/abs/2606.26974",
    page: "https://doi.org/10.1093/bioinformatics/btag861",
    pageLabel: "Journal",
  },
  {
    title: "Neural Backward Filtering Forward Guiding",
    authorsHtml: "<strong>Gefan Yang</strong>, Frank van der Meulen, Stefan Sommer",
    conference: "NeurIPS 2026.",
    // datePublished in the NeurIPS poster page metadata.
    publishedAt: "2026-09-25",
    code: "https://github.com/gefanyang/nbffg",
    pdf: "https://arxiv.org/pdf/2601.23030",
    arxiv: "https://arxiv.org/abs/2601.23030",
    page: "https://neurips.cc/virtual/2026/poster/153704",
    pageLabel: "NeurIPS",
    notes: "Poster",
  },
  {
    title: "Stochastics of Shapes and Kunita Flows",
    authorsHtml: "Stefan Sommer, <strong>Gefan Yang</strong>, Elizabeth Louise Baker",
    conference: "Harvard Data Science Review, 8(3), 2026.",
    publishedAt: "2026-07-30",
    pdf: "https://assets.pubpub.org/c99608f92-d70f-46c1-a72c-df272215f13e/p995aeed6-6aff-40ae-a6e0-41ad83709c2b/exports/8b5d2bdf9b665512.pdf",
    page: "https://doi.org/10.1162/99608f92.995aeed6",
    pageLabel: "Journal",
  },
  {
    title: "Conditioning Surface Shape Processes with Neural Operators",
    authorsHtml: "Jingchao Zhou, <strong>Gefan Yang</strong>, Stefan Sommer",
    conference:
      "Geometric Science of Information, Lecture Notes in Computer Science 16033:188-197, 2025.",
    publishedAt: "2025-10-20",
    code: "https://github.com/MateosCz/ShapeSphericalFNO",
    page: "https://doi.org/10.1007/978-3-032-03918-7_20",
  },
  {
    title: "Neural Guided Diffusion Bridges",
    authorsHtml: "<strong>Gefan Yang</strong>, Frank van der Meulen, Stefan Sommer",
    conference:
      "Proceedings of the 42nd International Conference on Machine Learning, PMLR 267:71210-71230, 2025.",
    publishedAt: "2025-10-06",
    pdf: "https://arxiv.org/pdf/2502.11909",
    code: "https://github.com/gefanyang/neuralbridge",
    page: "https://proceedings.mlr.press/v267/yang25af.html",
  },
  {
    title: "Infinite-dimensional Diffusion Bridge Simulation via Operator Learning",
    authorsHtml:
      "<strong>Gefan Yang</strong>, Elizabeth L. Baker, Michael L. Severinsen, Christy Anna Hipsley, Stefan Sommer",
    conference:
      "Proceedings of the 28th International Conference on Artificial Intelligence and Statistics, PMLR 258:3556-3564, 2025.",
    publishedAt: "2025-04-23",
    pdf: "https://arxiv.org/pdf/2405.18353",
    code: "https://github.com/gefanyang/scoreoperator",
    page: "https://proceedings.mlr.press/v258/yang25c.html",
  },
  {
    title: "Conditioning Non-linear and Infinite-dimensional Diffusion Processes",
    authorsHtml:
      "Elizabeth L. Baker, <strong>Gefan Yang</strong>, Michael L. Severinsen, Christy Anna Hipsley, Stefan Sommer",
    conference:
      "Advances in Neural Information Processing Systems 37, 10801-10826, 2024.",
    publishedAt: "2024-12-16",
    pdf: "https://proceedings.neurips.cc/paper_files/paper/2024/file/14ad9256c430e6c8977e470d8e268320-Paper-Conference.pdf",
    code: "https://github.com/libbylbaker/infsdebridge",
    page: "https://proceedings.neurips.cc/paper_files/paper/2024/hash/14ad9256c430e6c8977e470d8e268320-Abstract-Conference.html",
    notes: "Spotlight",
  },
  {
    title: "A Denoising Diffusion Model for Synthetic Fluid Field Prediction",
    authorsHtml: "<strong>Gefan Yang</strong>, Stefan Sommer",
    conference: "NeurIPS 2023 Workshop on Diffusion Models.",
    eventDate: "2023-12-15",
    code: "https://github.com/gefanyang/fluid-diff",
    relatedPreprint: {
      title: "A Denoising Diffusion Model for Fluid Field Prediction",
      abstract: "https://arxiv.org/abs/2301.11661",
      pdf: "https://arxiv.org/pdf/2301.11661",
    },
    page: "https://neurips.cc/virtual/2023/74855",
    pageLabel: "Workshop page",
    notes: "Workshop Poster",
  },
];

export const preprints: Publication[] = [
  {
    title: "Parameter Inference via Differentiable Diffusion Bridge Importance Sampling",
    authorsHtml:
      "Nicklas Boserup, <strong>Gefan Yang</strong>, Michael Lind Severinsen, Christy Anna Hipsley, Stefan Sommer",
    conference: "arXiv preprint, arXiv:2411.08993",
    publishedAt: "2024-11-13",
    pdf: "https://arxiv.org/pdf/2411.08993",
    page: "https://arxiv.org/abs/2411.08993",
    pageLabel: "arXiv",
  },
];
