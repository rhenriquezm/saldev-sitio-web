/* ==========================================================================
   CONTENIDO DEL SITIO  ·  Edita SOLO este archivo para personalizar la web.
   No necesitas tocar el HTML ni el JS.
   ========================================================================== */

const SITE = {
  // ---------- General ----------
  title: "SALDEV | Ingeniero de Software",
  logo: "dev",                      // texto dentro de  <dev/>
  email: "r.henriquez.moreno@gmail.com",           // recibe los mensajes del formulario
  footer: "© {year} SALDEV. Hecho con HTML, Tailwind CSS y JavaScript.",

  // ---------- Hero ----------
  hero: {
    badge: "Disponible para nuevos proyectos",
    greeting: "Hola, soy",
    name: "Rodrigo Henríquez M.",
    // Los roles rotan con efecto de escritura
    roles: ["Desarrollador Full Stack", "Ingeniero de Software", "Creador de productos web"],
    description:
      "Diseño y construyo aplicaciones web rápidas, accesibles y mantenibles. " +
      "Me enfoco en código limpio y en resolver problemas reales.",
    primaryCta:   { text: "Ver proyectos", href: "#proyectos" },
    secondaryCta: { text: "Contáctame",    href: "#contacto" }
  },

  // ---------- Redes (icono = texto corto) ----------
  socials: [
    { label: "GitHub",   short: "GH", url: "https://github.com/rhenriquezm" },
    { label: "LinkedIn", short: "in", url: "https://linkedin.com/in/tu-usuario" },
    { label: "X",        short: "X",  url: "https://x.com/tu-usuario" }
  ],

  // ---------- Tarjeta de código del hero ----------
  codeCard: {
    variable: "developer",
    fields: {
      name: "Rodrigo Henríquez",
      location: "Valparaíso, Chile",
      stack: ["JavaScript", "TypeScript", "Node.js", "React"],
      coffee: true,
      available: true
    }
  },

  // ---------- Estadísticas ----------
  stats: [
    { value: 5,  suffix: "+", label: "Años de experiencia" },
    { value: 30, suffix: "+", label: "Proyectos entregados" },
    { value: 15, suffix: "+", label: "Clientes felices" },
    { value: 10, suffix: "k", label: "Commits al año" }
  ],

  // ---------- Sobre mí ----------
  about: {
    title: "Convierto ideas en software que funciona",
    paragraphs: [
      "Soy desarrollador de software con experiencia creando productos digitales de principio a fin: " +
      "desde la arquitectura y el backend hasta interfaces cuidadas y rápidas.",
      "Disfruto aprender nuevas tecnologías, trabajar en equipo y compartir conocimiento. " +
      "Cuando no estoy programando, me gusta leer, hacer deporte y viajar."
    ],
    highlights: [   // icon: location | education | language | performance
      { icon: "location", text: "Valparaíso, Chile" },
      { icon: "education", text: "Ingeniería en Informática" },
      { icon: "language", text: "Español (nativo) · Inglés (avanzado)" },
      { icon: "performance", text: "Enfoque en rendimiento y accesibilidad" }
    ]
  },

  // ---------- Habilidades (level: 0-100) ----------
  skills: [
    { group: "Frontend", items: [
      { name: "HTML & CSS / SCSS", level: 95 },
      { name: "JavaScript / TypeScript", level: 90 },
      { name: "React / Vue", level: 85 }
    ]},
    { group: "Backend", items: [
      { name: "Node.js / Express", level: 88 },
      { name: "Python / Django", level: 75 },
      { name: "APIs REST & GraphQL", level: 85 }
    ]},
    { group: "Datos & DevOps", items: [
      { name: "PostgreSQL / MongoDB", level: 80 },
      { name: "Docker & CI/CD", level: 75 },
      { name: "AWS / Cloud", level: 70 }
    ]},
    { group: "Herramientas", items: [
      { name: "Git & GitHub", level: 92 },
      { name: "Testing (Jest, Cypress)", level: 78 },
      { name: "Figma", level: 65 }
    ]}
  ],

  // ---------- Proyectos ----------
  // category: se usa para los filtros (se generan solos)
  // image: ruta opcional, p. ej. "img/proyecto1.jpg". Si se deja vacío se usa un degradado.
  projects: [
    {
      title: "Plataforma E-commerce",
      category: "Web App",
      description: "Tienda en línea con carrito, pagos con Stripe y panel de administración.",
      tags: ["React", "Node.js", "PostgreSQL"],
      image: "img/ecommerce.svg",
      demo: "#",
      repo: "#"
    },
    {
      title: "Dashboard de Analítica",
      category: "Web App",
      description: "Visualización de métricas en tiempo real con gráficos interactivos.",
      tags: ["Vue", "D3.js", "WebSockets"],
      image: "img/analytics.svg",
      demo: "#",
      repo: "#"
    },
    {
      title: "API de Gestión de Tareas",
      category: "Backend",
      description: "API REST documentada con autenticación JWT, roles y pruebas automáticas.",
      tags: ["Node.js", "Express", "MongoDB"],
      image: "img/api.svg",
      demo: "",
      repo: "#"
    },
    {
      title: "App Móvil de Fitness",
      category: "Mobile",
      description: "Aplicación multiplataforma para seguimiento de rutinas y progreso.",
      tags: ["React Native", "Firebase"],
      image: "img/fitness.svg",
      demo: "#",
      repo: "#"
    },
    {
      title: "CLI de Automatización",
      category: "Herramientas",
      description: "Herramienta de línea de comandos que automatiza despliegues y tareas repetitivas.",
      tags: ["Node.js", "TypeScript"],
      image: "img/cli.svg",
      demo: "",
      repo: "#"
    },
    {
      title: "Sitio Corporativo",
      category: "Web App",
      description: "Sitio web institucional responsivo, optimizado para SEO y velocidad.",
      tags: ["HTML", "SCSS", "JavaScript"],
      image: "img/corporate.svg",
      demo: "#",
      repo: "#"
    }
  ],

  // ---------- Experiencia ----------
  experience: [
    {
      role: "Desarrollador Full Stack Senior",
      company: "Empresa Tecnológica S.A.",
      period: "2023 — Presente",
      points: [
        "Lidero el desarrollo de una plataforma SaaS con más de 10.000 usuarios.",
        "Reduje los tiempos de carga un 40% optimizando consultas y caché.",
        "Mentoría a desarrolladores junior y revisión de código."
      ]
    },
    {
      role: "Desarrollador Web",
      company: "Agencia Digital",
      period: "2021 — 2023",
      points: [
        "Construí sitios y aplicaciones a medida para más de 15 clientes.",
        "Implementé pipelines de CI/CD y pruebas automatizadas."
      ]
    },
    {
      role: "Desarrollador Junior",
      company: "Startup Local",
      period: "2019 — 2021",
      points: [
        "Desarrollo de funcionalidades front-end y mantenimiento de APIs.",
        "Participación en metodologías ágiles (Scrum)."
      ]
    }
  ],

  // ---------- Contacto ----------
  contact: {
    title: "¿Trabajamos juntos?",
    text: "Cuéntame sobre tu idea o proyecto. Respondo normalmente en menos de 24 horas.",
    links: [
      { label: "Correo",   value: "tu@correo.com",  href: "mailto:tu@correo.com" },
      { label: "Teléfono", value: "+56 9 0000 0000", href: "tel:+56900000000" },
      { label: "GitHub",   value: "github.com/rhenriquezm", href: "https://github.com/rhenriquezm" }
    ]
  },

  // ---------- Menú ----------
  nav: [
    { label: "Inicio",       href: "#inicio" },
    { label: "Sobre mí",     href: "#sobre-mi" },
    { label: "Habilidades",  href: "#habilidades" },
    { label: "Proyectos",    href: "#proyectos" },
    { label: "Experiencia",  href: "#experiencia" },
    { label: "Contacto",     href: "#contacto" }
  ]
};
