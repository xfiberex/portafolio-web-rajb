import type { Skill } from "../types";

/** Las que pasan en la cinta, en este orden: primero .NET, después PERN y los datos. */
export const tecnologias: string[] = [
  "C#",
  "ASP.NET Core",
  "Blazor WebAssembly",
  "TypeScript",
  "React 19",
  "Node.js",
  "Express 5",
  "SQL Server",
  "PostgreSQL",
  "Entity Framework Core",
  "Prisma",
  "TanStack Query",
  "Tailwind CSS",
  "Docker",
];

/** Lo que va fijo debajo. Nada de aquí se repite en la cinta. */
export const skills: Skill[] = [
  {
    category: "Seguridad",
    items: ["JWT con refresh rotativo", "OAuth 2.0 con PKCE", "Control de acceso por rol", "Rate limiting"],
  },
  { category: "Pruebas", items: ["xUnit", "Jest", "Vitest", "Playwright (E2E)"] },
  {
    category: "Arquitectura",
    items: ["Arquitectura en capas", "Principios SOLID", "Decisiones técnicas (ADRs)", "Swagger / OpenAPI"],
  },
  { category: "Escritorio y herramientas", items: ["WinUI 3", "WinForms", "GitHub Actions", "Claude Code"] },
];
