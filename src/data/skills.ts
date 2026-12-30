export interface Skill {
  name: string;
  icon?: string;
  level: "beginner" | "intermediate" | "advanced" | "expert";
  category: "frontend" | "backend" | "mobile" | "tools" | "soft";
  description?: string;
}

export const skills: Skill[] = [
  // Frontend
  { name: "React", icon: "code", level: "advanced", category: "frontend", description: "Hooks, Context, Performance" },
  { name: "TypeScript", icon: "code", level: "advanced", category: "frontend", description: "Strict typing, Generics" },
  { name: "Next.js", icon: "globe", level: "intermediate", category: "frontend", description: "App Router, SSR/SSG" },
  { name: "Astro", icon: "rocket", level: "intermediate", category: "frontend", description: "Islands, Content Collections" },
  { name: "Tailwind CSS", icon: "palette", level: "advanced", category: "frontend", description: "Design Systems, Responsive" },
  { name: "HTML5/CSS3", icon: "code", level: "expert", category: "frontend", description: "Semantic, Accessible, Modern" },
  { name: "JavaScript (ES6+)", icon: "code", level: "advanced", category: "frontend", description: "Async, Modules, Patterns" },
  
  // Backend
  { name: "Node.js", icon: "server", level: "advanced", category: "backend", description: "Express, Fastify, APIs" },
  { name: "Python", icon: "code", level: "intermediate", category: "backend", description: "FastAPI, Django, Scripts" },
  { name: "PostgreSQL", icon: "database", level: "intermediate", category: "backend", description: "Relational, Prisma ORM" },
  { name: "MongoDB", icon: "database", level: "intermediate", category: "backend", description: "Document, Aggregation" },
  { name: "Redis", icon: "database", level: "beginner", category: "backend", description: "Caching, Sessions" },
  { name: "Docker", icon: "box", level: "intermediate", category: "backend", description: "Containers, Compose" },
  
  // Mobile
  { name: "React Native", icon: "smartphone", level: "intermediate", category: "mobile", description: "Expo, CLI, Native Modules" },
  { name: "Capacitor", icon: "smartphone", level: "advanced", category: "mobile", description: "WebView, Plugins, Build" },
  { name: "Kotlin", icon: "code", level: "beginner", category: "mobile", description: "Android basics" },
  { name: "Android SDK", icon: "smartphone", level: "beginner", category: "mobile", description: "Activities, Fragments, Jetpack" },
  
  // Tools
  { name: "Git/GitHub", icon: "git-branch", level: "advanced", category: "tools", description: "Workflows, CI/CD, Actions" },
  { name: "Vercel", icon: "cloud", level: "advanced", category: "tools", description: "Deploy, Edge, Analytics" },
  { name: "Linux/WSL", icon: "terminal", level: "intermediate", category: "tools", description: "Bash, Scripting, Servers" },
  { name: "VS Code", icon: "code", level: "expert", category: "tools", description: "Extensions, Debugging" },
  { name: "Figma", icon: "figma", level: "intermediate", category: "tools", description: "UI Design, Prototyping" },
  
  // Soft Skills
  { name: "Resolução de Problemas", icon: "lightbulb", level: "advanced", category: "soft" },
  { name: "Comunicação", icon: "message-square", level: "advanced", category: "soft" },
  { name: "Aprendizado Contínuo", icon: "book-open", level: "expert", category: "soft" },
  { name: "Trabalho em Equipe", icon: "users", level: "advanced", category: "soft" },
  { name: "Inglês Técnico", icon: "globe", level: "intermediate", category: "soft" },
];

export const skillCategories = [
  { key: "frontend", label: "Frontend", icon: "monitor" },
  { key: "backend", label: "Backend", icon: "server" },
  { key: "mobile", label: "Mobile", icon: "smartphone" },
  { key: "tools", label: "Ferramentas", icon: "wrench" },
  { key: "soft", label: "Soft Skills", icon: "heart" },
] as const;
