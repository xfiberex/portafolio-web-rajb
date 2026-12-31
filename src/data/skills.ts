import type { Skill } from "../types";

export const skills: Skill[] = [
  {
    category: "Frontend",
    formato: "principal",
    columna: 1,
    items: [
      "React 19",
      "TypeScript",
      "JavaScript",
      "Blazor WebAssembly",
      "Tailwind CSS",
      "TanStack Query",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "Backend",
    formato: "principal",
    columna: 2,
    items: ["C#", ".NET 10", "ASP.NET Core (MVC, Web API)", "Node.js", "Express 5", "APIs REST", "Swagger / OpenAPI"],
  },
  {
    category: "Bases de datos & ORMs",
    formato: "texto",
    columna: 3,
    items: ["SQL Server", "PostgreSQL", "Entity Framework Core", "Prisma"],
  },
  {
    category: "Seguridad",
    formato: "texto",
    columna: 3,
    items: ["JWT con refresh rotativo", "OAuth 2.0 con PKCE", "Control de acceso por rol", "Rate limiting"],
  },
  { category: "Testing", formato: "texto", columna: 1, items: ["xUnit", "Jest", "Vitest", "Playwright (E2E)"] },
  { category: "Escritorio (Windows)", formato: "texto", columna: 1, items: ["WinUI 3", "WinForms"] },
  {
    category: "Herramientas & DevOps",
    formato: "texto",
    columna: 3,
    items: ["Git", "GitHub Actions", "Docker", "Visual Studio", "VS Code", "Postman", "Claude Code"],
  },
  {
    category: "Principios",
    formato: "lista",
    columna: 2,
    items: [
      "Programación Orientada a Objetos (POO)",
      "Principios SOLID",
      "Arquitectura en capas",
      "Registro de decisiones técnicas (ADRs)",
    ],
  },
];
