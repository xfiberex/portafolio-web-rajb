import type { Project } from "../types";

export const projects: Project[] = [
  {
    title: "TrackerMultimedia",
    subtitle: "Biblioteca de series, libros y juegos",
    description: "Registra el estado, el progreso, la puntuación y las notas de lo que ves, lees o juegas.",
    image: "/projects/TrackerMultimedia.webp",
    features: [
      "JWT con refresh rotativo y detección de reúso de token, y OAuth con PKCE",
      "API en capas (Domain, Contracts, Services, Infrastructure) con migraciones versionadas",
      "Tests de aislamiento entre usuarios, autorización y endpoints operativos",
    ],
    tags: ["ASP.NET Core 10", "Entity Framework Core", "PostgreSQL", "React 19", "TypeScript", "xUnit"],
    frontend: "https://github.com/xfiberex/TrackerMultimedia_Frontend",
    backend: "https://github.com/xfiberex/TrackerMultimedia_Backend",
  },
  {
    title: "Stockly",
    subtitle: "Inventario con compras y ventas",
    description:
      "Controla existencias, proveedores y auditoría, con atención a la concurrencia y a la operación en producción.",
    image: "/projects/Stockly.webp",
    features: [
      "Control de concurrencia en stock mediante decremento condicional en una sola sentencia",
      "Tests con umbrales de cobertura, contratos de OpenAPI y pruebas de carga propias",
      "Métricas protegidas por token y logs estructurados con pino",
    ],
    tags: ["TypeScript", "Express 5", "Prisma", "PostgreSQL", "React", "Docker"],
    frontend: "https://github.com/xfiberex/Stockly-F",
    backend: "https://github.com/xfiberex/Stockly-B",
  },
  {
    title: "Sistema de Gestión de Tareas Recurrentes",
    subtitle: "Aplicación empresarial con calendario",
    description:
      "Programa tareas por días en un calendario interactivo y sigue los procesos completados en un panel de reportes.",
    image: "/projects/S-Blazor-TDApp.webp",
    features: [
      "Roles y permisos de acceso configurables por menú",
      "Historial de procesos con el usuario que registró cada uno",
      "API REST documentada con Swagger y servicios en segundo plano",
    ],
    tags: ["Blazor WebAssembly", ".NET 10", "Entity Framework Core", "SQL Server", "Swagger / OpenAPI"],
    github: "https://github.com/xfiberex/S_Blazor_TDApp",
  },
  {
    title: "Sistema de Ventas Web",
    subtitle: "Gestión de ventas e inventario",
    description: "Reúne usuarios, productos e inventario, con un panel de ventas, ingresos y productos más vendidos.",
    image: "/projects/SistemasVenta-ASPNET-Core-MVC.webp",
    features: [
      "Capas separadas (Entity, DAL, BLL, IOC) con EF Core, repositorios y AutoMapper",
      "Menús por rol y restablecimiento de contraseña por correo",
      "Facturas y reportes en PDF generados automáticamente",
    ],
    tags: ["C#", "ASP.NET Core MVC", "Entity Framework Core", "SQL Server", "Firebase"],
    github: "https://github.com/xfiberex/SistemaVenta_ASP.NET_CORE_MVC",
  },
  {
    title: "Portafolio Web — RAJB",
    subtitle: "Este sitio",
    description: "Página estática con HTML prerenderizado, tema claro y oscuro, y ninguna petición a terceros.",
    image: "/projects/Portfolio-web-rajb.webp",
    features: [
      "Pruebas unitarias, de navegador, visuales y de accesibilidad en cada cambio",
      "Límites de rendimiento y accesibilidad con Lighthouse que hacen fallar la integración continua",
      "Cabeceras de seguridad con una política de contenido (CSP) cerrada",
    ],
    tags: ["React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "GitHub Actions"],
    github: "https://github.com/xfiberex/portafolio-web-rajb",
  },
];
