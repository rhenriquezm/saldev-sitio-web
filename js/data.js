/* ==========================================================================
   CONTENIDO DEL SITIO  ·  Edita SOLO este archivo para personalizar la web.
   No necesitas tocar el HTML ni el JS.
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
      "Diseño y construyo aplicaciones web rápidas, accesibles y mantenibles. " +
      "Me enfoco en código limpio y en resolver problemas reales.",
    primaryCta:   { text: "Ver proyectos", href: "#proyectos" },
    secondaryCta: { text: "Contáctame",    href: "#contacto" }
  },

  // ---------- Redes (icono = texto corto) ----------
  socials: [
    { label: "GitHub",   short: "GH", url: "https://github.com/" },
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
      title: "Diario de hitos del bebé",
      category: "Web App",
      description: "PWA para registrar hitos, controles médicos y fotos, con curvas de crecimiento (OMS), rutina de sueño, blog, alertas por correo, historial en PDF y una página pública opcional.",
      tags: ["React", "Node.js", "Express", "MySQL", "Tailwind CSS"],
      image: "img/baby-journal.svg",
      demo: "",
      repo: "https://github.com/rhenriquezm/baby-journal-app"
    },
    {
      title: "CARMOI · Turnos de taxis",
      category: "Web App",
      description: "Tablero público de posiciones en vivo y panel de administración para gestionar los turnos de una flota de taxis, con sesiones seguras y base de datos SQLite.",
      tags: ["Node.js", "SQLite", "JavaScript", "HTML", "CSS"],
      image: "img/carmoi-turnos.svg",
      demo: "",
      repo: "https://github.com/rhenriquezm/carmoi-gestion-flota-app"
    },
    {
      title: "Boda Karen y Jorge",
      category: "Web App",
      description: "Sitio de invitación para una boda con cuenta regresiva, confirmación de asistencia, ubicación en el mapa y galería de fotos que los invitados suben escaneando un QR, con vista en vivo.",
      tags: ["JavaScript", "Tailwind CSS", "Google Apps Script", "HTML"],
      image: "img/boda-karen-jorge.svg",
      demo: "",
      repo: "https://github.com/rhenriquezm/matrijorgekaren-sitio-web"
    },
    {
      title: "Scala Propiedades",
      category: "Web App",
      description: "Sitio inmobiliario con catálogo de propiedades, formulario de contacto por correo y panel de administración para editar contenido, fotos y usuarios.",
      tags: ["Node.js", "MySQL", "JavaScript", "HTML", "CSS"],
      image: "img/scala-propiedades.svg",
      demo: "https://scalapropiedades.cl",
      repo: "https://github.com/rhenriquezm/scala-propiedades-sitio-web"
    },
    {
      title: "Monitor de presencia",
      category: "IoT",
      description: "Sensor ultrasónico en una Raspberry Pi que detecta el paso por un pasillo o puerta, guarda el historial, avisa al celular y se consulta desde una PWA.",
      tags: ["Raspberry Pi", "Python", "FastAPI", "Vue", "TypeScript"],
      image: "img/presence-monitor.svg",
      demo: "",
      repo: "https://github.com/rhenriquezm/presence-monitor-app"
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
      { label: "GitHub",   value: "github.com/", href: "https://github.com/" }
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

/* ==========================================================================
   TRADUCCIONES  ·  SITE (arriba) es el contenido en español (idioma por defecto).
   SITE_EN solo define lo que cambia en inglés; el resto se hereda de SITE.
   En listas de objetos usa {} para los elementos que no cambian.
   UI_TEXT son los textos fijos del HTML (clave -> texto) y los mensajes del formulario.
   ========================================================================== */

const SITE_EN = {
  title: "SALDEV | Software Engineer",
  metaDescription: "Software developer portfolio: projects, experience and contact.",
  footer: "© {year} SALDEV. Built with HTML, Tailwind CSS and JavaScript.",
  hero: {
    badge: "Available for new projects",
    greeting: "Hi, I'm",
    roles: ["Full Stack Developer", "Software Engineer", "Web Product Builder"],
    description:
      "I design and build fast, accessible and maintainable web applications. " +
      "I focus on clean code and solving real problems.",
    primaryCta:   { text: "View projects" },
    secondaryCta: { text: "Contact me" }
  },
  stats: [
    { label: "Years of experience" },
    { label: "Projects delivered" },
    { label: "Happy clients" },
    { label: "Commits per year" }
  ],
  about: {
    title: "I turn ideas into software that works",
    paragraphs: [
      "I'm a software developer with experience building digital products end to end: " +
      "from architecture and backend to polished, fast interfaces.",
      "I enjoy learning new technologies, working in a team and sharing knowledge. " +
      "When I'm not coding, I like reading, playing sports and traveling."
    ],
    highlights: [
      {},
      { text: "Computer Science Engineering" },
      { text: "Spanish (native) · English (advanced)" },
      { text: "Focus on performance and accessibility" }
    ]
  },
  skills: [{}, {}, { group: "Data & DevOps" }, { group: "Tools" }],
  projects: [
    { description: "PWA to track milestones, medical checkups and photos, with growth charts (WHO), sleep routine, blog, email alerts, PDF history and an optional public page." },
    { title: "CARMOI · Taxi shifts", description: "Public live-position board and admin panel to manage the shifts of a taxi fleet, with secure sessions and a SQLite database." },
    { title: "Karen and Jorge's Wedding", description: "Wedding invitation site with countdown, RSVP, map location and a photo gallery that guests upload by scanning a QR code, with a live view." },
    { title: "Scala Propiedades", description: "Real estate site with a property catalog, email contact form and an admin panel to edit content, photos and users." },
    { title: "Presence monitor", description: "Ultrasonic sensor on a Raspberry Pi that detects movement through a hallway or door, stores the history, notifies your phone and is queried from a PWA." }
  ],
  experience: [
    {
      role: "Senior Full Stack Developer",
      company: "Tech Company Inc.",
      period: "2023 — Present",
      points: [
        "I lead the development of a SaaS platform with over 10,000 users.",
        "Cut load times by 40% by optimizing queries and caching.",
        "Mentoring junior developers and reviewing code."
      ]
    },
    {
      role: "Web Developer",
      company: "Digital Agency",
      points: [
        "Built custom websites and applications for more than 15 clients.",
        "Implemented CI/CD pipelines and automated testing."
      ]
    },
    {
      role: "Junior Developer",
      company: "Local Startup",
      points: [
        "Front-end feature development and API maintenance.",
        "Took part in agile methodologies (Scrum)."
      ]
    }
  ],
  contact: {
    title: "Shall we work together?",
    text: "Tell me about your idea or project. I usually reply within 24 hours.",
    links: [{ label: "Email" }, { label: "Phone" }, {}]
  },
  nav: [
    { label: "Home" }, { label: "About" }, { label: "Skills" },
    { label: "Projects" }, { label: "Experience" }, { label: "Contact" }
  ]
};

const UI_TEXT = {
  es: {
    "meta.langName": "Español",
    "lang.label": "Idioma",
    "theme.toggle": "Cambiar tema",
    "menu.open": "Abrir menú",
    "nav.main": "Principal",
    "nav.sections": "Secciones",
    "about.eyebrow": "01 · Sobre mí",
    "skills.eyebrow": "02 · Habilidades",
    "skills.title": "Tecnologías con las que trabajo",
    "projects.eyebrow": "03 · Proyectos",
    "projects.title": "Cosas que he construido",
    "projects.all": "Todos",
    "projects.demo": "Demo",
    "projects.code": "Código",
    "experience.eyebrow": "04 · Experiencia",
    "experience.title": "Trayectoria profesional",
    "contact.eyebrow": "05 · Contacto",
    "form.name": "Nombre",
    "form.namePh": "Tu nombre",
    "form.email": "Correo",
    "form.emailPh": "tu@correo.com",
    "form.message": "Mensaje",
    "form.messagePh": "Cuéntame sobre tu proyecto...",
    "form.submit": "Enviar mensaje",
    "form.recaptcha1": "Este sitio está protegido por reCAPTCHA y se aplican la ",
    "form.privacy": "Política de privacidad",
    "form.recaptcha2": " y las ",
    "form.terms": "Condiciones del servicio",
    "form.recaptcha3": " de Google.",
    "footer.top": "Volver arriba ↑",
    "msg.invalid": "Completa todos los campos con un correo válido.",
    "msg.mailto": "¡Gracias! Se abrió tu cliente de correo para enviar el mensaje.",
    "msg.sending": "Enviando…",
    "msg.rate": "Enviaste varios mensajes seguidos. Intenta más tarde.",
    "msg.captcha": "No pudimos verificar que no eres un robot. Intenta de nuevo o escríbeme a {email}.",
    "msg.ok": "¡Gracias! Tu mensaje fue enviado, te responderé pronto.",
    "msg.fail": "No se pudo enviar. Escríbeme directamente a {email}.",
    "mail.subject": "Contacto web: {name}"
  },
  en: {
    "meta.langName": "English",
    "lang.label": "Language",
    "theme.toggle": "Toggle theme",
    "menu.open": "Open menu",
    "nav.main": "Main",
    "nav.sections": "Sections",
    "about.eyebrow": "01 · About me",
    "skills.eyebrow": "02 · Skills",
    "skills.title": "Technologies I work with",
    "projects.eyebrow": "03 · Projects",
    "projects.title": "Things I've built",
    "projects.all": "All",
    "projects.demo": "Demo",
    "projects.code": "Code",
    "experience.eyebrow": "04 · Experience",
    "experience.title": "Professional background",
    "contact.eyebrow": "05 · Contact",
    "form.name": "Name",
    "form.namePh": "Your name",
    "form.email": "Email",
    "form.emailPh": "you@email.com",
    "form.message": "Message",
    "form.messagePh": "Tell me about your project...",
    "form.submit": "Send message",
    "form.recaptcha1": "This site is protected by reCAPTCHA and the Google ",
    "form.privacy": "Privacy Policy",
    "form.recaptcha2": " and ",
    "form.terms": "Terms of Service",
    "form.recaptcha3": " apply.",
    "footer.top": "Back to top ↑",
    "msg.invalid": "Fill in all fields with a valid email.",
    "msg.mailto": "Thanks! Your email client opened so you can send the message.",
    "msg.sending": "Sending…",
    "msg.rate": "You sent several messages in a row. Please try again later.",
    "msg.captcha": "We couldn't verify you're not a robot. Try again or write to me at {email}.",
    "msg.ok": "Thanks! Your message was sent, I'll reply soon.",
    "msg.fail": "Could not send. Write to me directly at {email}.",
    "mail.subject": "Website contact: {name}"
  }
};
