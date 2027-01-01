import type { Project } from "../types";

export const projects: Project[] = [
  {
    title: "TrackerMultimedia",
    subtitle: "ASP.NET Core 10 + React 19 · Biblioteca personal de seguimiento y progreso",
    description:
      "Aplicación full-stack para llevar el registro y el progreso de lo que ves, lees o juegas: series, películas, libros, cómics, videojuegos y más. Cada elemento guarda estado, progreso en su propia unidad, puntuación y notas. Backend en capas y frontend SPA en repositorios separados.",
    image: "/projects/TrackerMultimedia.webp",
    features: [
      "Autenticación JWT con refresh rotativo y detección de reúso de token",
      "OAuth con Google y GitHub implementando PKCE",
      "API organizada en capas (Domain, Contracts, Services, Infrastructure) con EF Core y migraciones versionadas",
      "Modelo con categorías y formatos definidos por el usuario, y unidad de progreso según el tipo de contenido",
      "Importación y exportación de la biblioteca completa en JSON y CSV",
      "Suite de tests que cubre aislamiento entre usuarios, autorización y endpoints operativos",
    ],
    tags: [
      "ASP.NET Core 10",
      "C#",
      "Entity Framework Core",
      "PostgreSQL",
      "React 19",
      "TypeScript",
      "TanStack Query",
      "Tailwind CSS",
      "xUnit",
    ],
    frontend: "https://github.com/xfiberex/TrackerMultimedia_Frontend",
    backend: "https://github.com/xfiberex/TrackerMultimedia_Backend",
  },
  {
    title: "Stockly",
    subtitle: "Express 5 + React · Inventario con órdenes de compra y venta",
    description:
      "Sistema de gestión de inventario con control de existencias, órdenes de compra y venta, proveedores y auditoría. Construido con atención al comportamiento bajo concurrencia y a la operación en producción.",
    image: "/projects/Stockly.webp",
    features: [
      "Control de concurrencia en stock mediante decremento condicional en una sola sentencia",
      "Decisiones de arquitectura registradas y versionadas como ADRs",
      "Endpoint de métricas protegido por token y logs estructurados con pino",
      "Suite de tests con umbrales de cobertura, contratos de OpenAPI y pruebas de carga propias",
    ],
    tags: [
      "Node.js",
      "Express 5",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "React",
      "TanStack Query",
      "Tailwind CSS",
      "Jest",
      "Docker",
    ],
    frontend: "https://github.com/xfiberex/Stockly-F",
    backend: "https://github.com/xfiberex/Stockly-B",
  },
  {
    title: "Sistema de Gestión de Tareas Recurrentes",
    subtitle: ".NET Blazor · Aplicación Web Full-Stack con Blazor WebAssembly y .NET 10",
    description:
      "Aplicación empresarial para gestión de tareas recurrentes con calendario interactivo y servicios automatizados.",
    image: "/projects/S-Blazor-TDApp.webp",
    features: [
      "Calendario interactivo con programación de tareas por días específicos",
      "Roles y permisos de acceso configurables por menú",
      "Historial de procesos con el usuario que registró cada uno",
      "Panel de reportes y seguimiento de procesos completados",
      "API RESTful documentada con Swagger y servicios en segundo plano",
    ],
    tags: ["Blazor", ".NET 10", "WebAssembly", "EF Core", "SQL Server", "Swagger/OpenAPI", "Background Services"],
    github: "https://github.com/xfiberex/S_Blazor_TDApp",
  },
  {
    title: "Sistema de Ventas Web",
    subtitle: "ASP.NET Core MVC · Gestión de ventas con arquitectura en capas",
    description:
      "Sistema integral de gestión comercial con dashboard ejecutivo, control de inventario y generación automática de reportes.",
    image: "/projects/SistemasVenta-ASPNET-Core-MVC.webp",
    features: [
      "Capas separadas (Entity, DAL, BLL, IOC) con EF Core, repositorios y AutoMapper",
      "Menús por rol y restablecimiento de contraseña por correo",
      "Dashboard con ventas, ingresos y productos más vendidos",
      "Gestión completa de usuarios, productos e inventario",
      "Generación automática de facturas y reportes PDF",
    ],
    tags: [
      "C#",
      "ASP.NET Core MVC",
      "Arquitectura en capas",
      "Entity Framework Core",
      "SQL Server",
      "Firebase",
      "PDF Reports",
    ],
    github: "https://github.com/xfiberex/SistemaVenta_ASP.NET_CORE_MVC",
  },
  {
    title: "Portafolio Web — RAJB",
    subtitle: "Sitio personal",
    description:
      "Portafolio profesional con diseño moderno, animaciones fluidas y secciones completas para mostrar habilidades, experiencia, proyectos, educación y certificaciones.",
    image: "/projects/Portfolio-web-rajb.webp",
    features: [
      "Animaciones y transiciones suaves con Framer Motion",
      "Diseño responsive mobile-first y accesible",
      "Secciones: Sobre mí, Proyectos, Experiencia, Habilidades, Educación, Certificados y Contacto",
    ],
    tags: ["React", "TailwindCSS", "TypeScript", "Framer Motion", "GitHub"],
    github: "https://github.com/xfiberex/portafolio-web-rajb",
    demo: "https://portafolio-web-rajb.netlify.app",
  },
];
