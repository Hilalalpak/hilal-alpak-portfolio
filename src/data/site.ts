export const site = {
  name: "Hilal Alpak",
  location: "İzmir, Turkey",

  email: "hhilalalpak@gmail.com",
  github: "https://github.com/Hilalalpak",
  linkedin: "https://www.linkedin.com/in/hilalalpak/",
  medium: "https://medium.com/@hhilalalpak",
  kaggle: "https://www.kaggle.com/hilalalpak",
  upwork: "https://www.upwork.com/freelancers/~0137c9322f561385d2",

  resumeUrl: "/resume.pdf",

  // Replace this after the first Cloudflare deployment.
  url: "https://YOUR-SUBDOMAIN.workers.dev",
};

export const siteText = {
  en: {
    role: "AI Engineer · MLOps · LLMOps",
    description:
      "AI/ML engineer with a healthcare background, working on multi-agent systems, retrieval, evaluation, observability and the infrastructure around production AI.",
    availability: "Full-time roles & freelance engagements",
  },
  tr: {
    role: "AI Mühendisi · MLOps · LLMOps",
    description:
      "Sağlık geçmişine sahip bir AI/ML mühendisiyim; multi-agent sistemler, retrieval, evaluation, observability ve production AI altyapısı üzerine çalışıyorum.",
    availability: "Tam zamanlı roller ve freelance projeler",
  },
} as const;

export type Lang = keyof typeof siteText;
