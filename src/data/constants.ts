export { formatDate } from "@/lib/utils";

export const projectCategoryLabels = {
  web: "Web",
  mobile: "Mobile",
  fullstack: "Full-Stack",
  opensource: "Open Source",
  other: "Outros",
} as const;

export const projectStatusLabels = {
  completed: "Concluído",
  "in-progress": "Em Andamento",
  archived: "Arquivado",
} as const;

export const projectCategories = [
  { value: "all", label: "Todos" },
  { value: "web", label: "Web" },
  { value: "mobile", label: "Mobile" },
  { value: "fullstack", label: "Full-Stack" },
  { value: "opensource", label: "Open Source" },
] as const;

export const siteConfig = {
  name: "Dánrley Ximenes",
  title: "Full-Stack Developer",
  description: "Desenvolvedor Full-Stack apaixonado por criar soluções web e mobile performáticas, acessíveis e bem documentadas.",
  url: "https://danrleyximenes.vercel.app",
  ogImage: "/og-image.png",
  keywords: [
    "Full-Stack Developer",
    "React",
    "Node.js",
    "TypeScript",
    "Astro",
    "Tailwind CSS",
    "Mobile",
    "React Native",
    "Capacitor",
    "Portfolio",
  ],
  author: "Dánrley Ximenes",
};

export const navItems = [
  { href: "#sobre", label: "Sobre" },
  { href: "#habilidades", label: "Habilidades" },
  { href: "#projetos", label: "Projetos" },
  { href: "#contato", label: "Contato" },
];

export const socialLinks = {
  whatsapp: "https://wa.me/5585997308534",
  github: "https://github.com/danrleyfximenes",
  linkedin: "https://www.linkedin.com/in/danrleyximenes",
  email: "danrleyfximenes@gmail.com",
};

export const socialLabels = {
  whatsapp: "WhatsApp",
  github: "GitHub",
  linkedin: "LinkedIn",
  email: "E-mail",
};

export const socialIcons = {
  whatsapp: "message-circle",
  github: "github",
  linkedin: "linkedin",
  email: "mail",
};