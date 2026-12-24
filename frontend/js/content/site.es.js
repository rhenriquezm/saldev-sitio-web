/* ==========================================================================
   CONTENIDO DEL SITIO  ·  Edita este archivo (y site.en.js / ui-text.js para el inglés)
   para personalizar la web. No necesitas tocar el HTML ni el JS.
   ========================================================================== */

const SITE = {
  // ---------- General ----------
  title: "SALDEV | Ingeniero de Software",
  logo: "dev",                      // texto dentro de  <dev/>
  email: "rodrigo.henriquez@saldev.cl",           // recibe los mensajes del formulario
  // Ruta del backend de cada ambiente (mismo dominio del sitio; ver backend/README.md).
  // Si se deja vacía, el formulario abre el cliente de correo del visitante.
  formEndpoint: "/api/contacto",
  // Clave PÚBLICA de reCAPTCHA v3 (la secreta va solo en las variables de la app en cPanel).
  recaptchaSiteKey: "6LdQPkouAAAAAFNSSnhvGndz5utgZxq53B8KWY32",
  footer: "© {year} SALDEV. Hecho con HTML, Tailwind CSS y JavaScript.",

  // ---------- Hero ----------
  hero: {
    badge: "Disponible para nuevos proyectos",
    greeting: "Hola, soy",
    name: "Rodrigo Henríquez M.",
    // Los roles rotan con efecto de escritura
    roles: ["Desarrollador Full Stack", "Ingeniero de Software", "Creador de productos web"],
    description:
      "Creo aplicaciones web a medida (sitios, paneles de administración, PWA e integraciones con hardware) " +
      "desde la idea hasta producción: rápidas, accesibles y fáciles de mantener.",
    // El botón principal lleva al contacto; el secundario, a los proyectos
    primaryCta:   { text: "Cuéntame tu proyecto", href: "#contacto" },
    secondaryCta: { text: "Ver proyectos",        href: "#proyectos" }
  },

  // ---------- CV (opcional) ----------
  // Pon aquí la ruta del PDF (p. ej. "assets/cv-rodrigo-henriquez.pdf"); si está vacío, el botón no se muestra.
  cv: "",

  // ---------- Redes (icono = texto corto) ----------
  // Solo se muestran las redes con url. Para agregar otra, descomenta y pon tu URL real.
  // icon: github | linkedin (si no hay icono se usa el texto de "short")
  socials: [
    { label: "GitHub", short: "GH", icon: "github", url: "https://github.com/rhenriquezm" }
    // { label: "LinkedIn", short: "in", icon: "linkedin", url: "https://www.linkedin.com/in/TU-USUARIO" },
    // { label: "X",        short: "X",  url: "https://x.com/TU-USUARIO" }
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

  // ---------- Estadísticas (opcional) ----------
  // Si la lista está vacía, la franja de estadísticas no se muestra. Agrega solo cifras reales y verificables.
  // Ejemplo: { value: 5, suffix: "+", label: "Proyectos publicados" }
  stats: [],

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

  // ---------- Habilidades (se muestran agrupadas, sin porcentajes) ----------
  skills: [
    { group: "Frontend", items: ["HTML & CSS / SCSS", "JavaScript / TypeScript", "React / Vue", "Tailwind CSS"] },
    { group: "Backend", items: ["Node.js / Express", "Python / Django", "APIs REST & GraphQL"] },
    { group: "Datos & DevOps", items: ["PostgreSQL / MongoDB", "Docker & CI/CD", "AWS / Cloud"] },
    { group: "Herramientas", items: ["Git & GitHub", "Testing (Jest, Cypress)", "Figma"] }
  ],

  // ---------- Proyectos ----------
  // category: se usa para los filtros (se generan solos)
  // impact: opcional; una línea con el resultado real del proyecto (se muestra solo si la completas)
  // image: ruta opcional, p. ej. "assets/img/proyecto1.jpg". Si se deja vacío se usa un degradado.
  projects: [
    {
      title: "Diario de hitos del bebé",
      category: "Web App",
      description: "PWA para registrar hitos, controles médicos y fotos, con curvas de crecimiento (OMS), rutina de sueño, blog, alertas por correo, historial en PDF y una página pública opcional.",
      tags: ["React", "Node.js", "Express", "MySQL", "Tailwind CSS"],
      image: "assets/img/baby-journal.svg",
      demo: "",
      repo: "https://github.com/rhenriquezm/baby-journal-app"
    },
    {
      title: "CARMOI · Turnos de taxis",
      category: "Web App",
      description: "Tablero público de posiciones en vivo y panel de administración para gestionar los turnos de una flota de taxis, con sesiones seguras y base de datos SQLite.",
      tags: ["Node.js", "SQLite", "JavaScript", "HTML", "CSS"],
      image: "assets/img/carmoi-turnos.svg",
      demo: "",
      repo: "https://github.com/rhenriquezm/carmoi-gestion-flota-app"
    },
    {
      title: "Boda Karen y Jorge",
      category: "Web App",
      description: "Sitio de invitación para una boda con cuenta regresiva, confirmación de asistencia, ubicación en el mapa y galería de fotos que los invitados suben escaneando un QR, con vista en vivo.",
      tags: ["JavaScript", "Tailwind CSS", "Google Apps Script", "HTML"],
      image: "assets/img/boda-karen-jorge.svg",
      demo: "",
      repo: "https://github.com/rhenriquezm/matrijorgekaren-sitio-web"
    },
    {
      title: "Scala Propiedades",
      category: "Web App",
      description: "Sitio inmobiliario con catálogo de propiedades, formulario de contacto por correo y panel de administración para editar contenido, fotos y usuarios.",
      tags: ["Node.js", "MySQL", "JavaScript", "HTML", "CSS"],
      image: "assets/img/scala-propiedades.svg",
      demo: "",
      repo: "https://github.com/rhenriquezm/scala-propiedades-sitio-web"
    },
    {
      title: "Monitor de presencia",
      category: "IoT",
      description: "Sensor ultrasónico en una Raspberry Pi que detecta el paso por un pasillo o puerta, guarda el historial, avisa al celular y se consulta desde una PWA.",
      tags: ["Raspberry Pi", "Python", "FastAPI", "Vue", "TypeScript"],
      image: "assets/img/presence-monitor.svg",
      demo: "",
      repo: "https://github.com/rhenriquezm/presence-monitor-app"
    },
    {
      title: "Alme TV Stream",
      category: "Web App",
      description: "Reproductor IPTV ligero para LG webOS (probado en webOS 6.5) con API Xtream Codes, listas virtualizadas, carga por categoría y video nativo, empaquetado como .ipk con ares-cli.",
      tags: ["JavaScript", "webOS", "Xtream Codes", "HTML", "CSS"],
      image: "assets/img/alme-tv-stream.svg",
      demo: "",
      repo: "https://github.com/rhenriquezm/steam-tv-app"
    },
    {
      title: "Memory Room",
      category: "Web App",
      description: "Habitación en realidad virtual para guardar recuerdos familiares, que se recorre con un Meta Quest 2 desde el navegador. Cada objeto guarda un audio, un video o fotos; todo se genera por código, sin modelos 3D externos.",
      tags: ["Three.js", "WebXR", "TypeScript", "Vite"],
      image: "assets/img/memory-room.svg",
      demo: "",
      repo: "https://github.com/rhenriquezm/memory-room-app"
    }
  ],

  // ---------- Experiencia (opcional) ----------
  // Si la lista está vacía, la sección y su enlace del menú no se muestran. Agrega solo experiencia real
  // (y su enlace en "nav": { label: "Experiencia", href: "#experiencia" }). Ejemplo:
  // { role: "Cargo", company: "Empresa", period: "2023 — Presente", points: ["Logro o responsabilidad real."] }
  experience: [],

  // ---------- Testimonios (opcional) ----------
  // Si la lista está vacía, la sección no se muestra. Solo con testimonios reales y autorizados:
  // { quote: "Texto del testimonio.", name: "Nombre", role: "Cargo, Empresa" }
  testimonials: [],

  // ---------- Contacto ----------
  contact: {
    title: "¿Trabajamos juntos?",
    text: "Cuéntame sobre tu idea o proyecto. Respondo normalmente en menos de 24 horas.",
    links: [
      { label: "Correo", value: "rodrigo.henriquez@saldev.cl", href: "mailto:rodrigo.henriquez@saldev.cl" },
      // { label: "Teléfono", value: "+56 9 XXXX XXXX", href: "tel:+569XXXXXXXX" },   // agrega tu número real
      { label: "GitHub", value: "github.com/rhenriquezm", href: "https://github.com/rhenriquezm" }
    ]
  },

  // ---------- Menú ----------
  nav: [
    { label: "Inicio",       href: "#inicio" },
    { label: "Sobre mí",     href: "#sobre-mi" },
    { label: "Habilidades",  href: "#habilidades" },
    { label: "Proyectos",    href: "#proyectos" },
    { label: "Contacto",     href: "#contacto" }
  ]
};
