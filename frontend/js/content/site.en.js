/* ==========================================================================
   CONTENIDO EN INGLÉS  ·  SITE (site.es.js) es el contenido en español (idioma por defecto).
   SITE_EN solo define lo que cambia en inglés; el resto se hereda de SITE.
   En listas de objetos usa {} para los elementos que no cambian.
   Los textos fijos del HTML y del formulario están en ui-text.js.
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
