/**
 * Todo el contenido del portafolio vive aquí. Para personalizarlo, edita
 * únicamente este archivo: los componentes en src/components solo lo leen
 * y lo muestran, no hace falta tocar JSX para cambiar texto.
 *
 * Todo lo que está entre [corchetes] es un placeholder pensado para que
 * lo reemplaces. Los campos opcionales (marcados como `undefined`) pueden
 * dejarse así y la sección/elemento correspondiente se oculta solo.
 */

export interface Stat {
  label: string
  value: string
}

export interface SkillGroup {
  label: string
  items: string[]
}

export type ProjectCategory = 'apps' | 'fullstack' | 'landing' | 'portfolio'

export const PROJECT_CATEGORIES: Record<ProjectCategory, string> = {
  apps: 'Apps & herramientas',
  fullstack: 'Full stack',
  landing: 'Landings',
  portfolio: 'Portafolios',
}

export interface Project {
  id: string
  name: string
  category: ProjectCategory
  description: string
  tags: string[]
  /** Link a la demo o al sitio en producción. */
  href?: string
  /** Link al repositorio (GitHub, GitLab, etc.). */
  repo?: string
  /** Ruta de una captura del proyecto, colocada en /public. Ej: '/projects/mi-proyecto.jpg' */
  image?: string
  featured?: boolean
}

export interface ExperienceItem {
  role: string
  /** Empresa, o el contexto del trabajo si fue independiente/informal. */
  company: string
  /** Deja `undefined` si no quieres mostrar fechas (mejor eso que inventarlas). */
  period?: string
  /** 3-5 viñetas cortas con lo que hiciste en ese rol. */
  highlights: string[]
}

export interface EducationItem {
  title: string
  institution: string
  period: string
}

export type SocialIcon = 'github' | 'linkedin' | 'x' | 'mail' | 'website'

export interface SocialLink {
  label: string
  href: string
  icon: SocialIcon
}

export interface PortfolioData {
  name: string
  /** Marca personal / alias, mostrado junto al nombre en el hero y el logo de navegación. */
  alias: string
  role: string
  location: string
  availability: string
  tagline: string
  heroSubtext: string
  email: string
  /** Ruta al PDF del CV dentro de /public. Deja `undefined` para ocultar el botón de descarga. */
  resumeUrl?: string
  /** Ruta a tu foto dentro de /public, ej. '/avatar.jpg'. Deja `undefined` para usar el monograma. */
  avatarUrl?: string
  about: {
    paragraphs: string[]
    stats: Stat[]
  }
  skills: SkillGroup[]
  projects: Project[]
  experience: ExperienceItem[]
  education: EducationItem[]
  social: SocialLink[]
}

export const portfolio: PortfolioData = {
  // Asumí "Luciano Rodríguez López" (nombre + ambos apellidos, con tildes) porque
  // así nombraste tu propio CV. Si lo quieres distinto (con "Manuel", sin tildes,
  // en otro orden), cambialo acá nomás.
  name: 'Luciano Rodríguez López',
  alias: 'Kilorito',
  role: 'Desarrollador de software',
  location: 'Famaillá, Tucumán, Argentina',
  availability: 'Disponible todo el día, todos los días',
  tagline:
    'Desarrollador de software: apps de escritorio para Windows en Rust y TypeScript, y web full-stack con React.',
  heroSubtext:
    'Hago software que se puede medir: Rust Sonar, mi mezclador de audio para Windows, ocupa 4,8 MB de RAM en segundo plano; SteelSeries GG, la app comercial en la que se inspira, ocupa 275 MB en la misma PC.',
  email: 'luciano07.rodri@gmail.com',
  resumeUrl: '/CV_Luciano_Rodriguez_Lopez.pdf',
  avatarUrl: '/avatar.jpg',

  about: {
    paragraphs: [
      'Estudio la Tecnicatura Universitaria en Programación en la UTN (Tucumán). Por mi cuenta hago apps de escritorio para Windows: Rust Sonar (mezclador de audio en Rust, con app de celular en Flutter), Michi (navegador en Rust sobre WebView2) y Mirra (controlar la PC desde el celular por WebRTC).',
      'En web hago aplicaciones completas como Takitho, un sistema de pedidos para una taquería con tablero de cocina en vivo y 562 tests automáticos, y landings animadas con GSAP y Three.js. Todo lo que muestro acá tiene el código público en GitHub y, cuando se puede, una demo para probarlo.',
    ],
    stats: [
      { label: 'RAM de Rust Sonar en segundo plano', value: '4,8 MB' },
      { label: 'Tests automáticos en Takitho', value: '562' },
      { label: 'Disponibilidad', value: 'Full-time' },
    ],
  },

  // HTML/CSS/JS/Python salen de tu bio. El resto lo confirmé revisando el
  // código de tus repos (React, TypeScript, Tailwind, Next.js, Supabase,
  // Vite, Motion), para no poner tecnologías que en realidad no usaste.
  skills: [
    {
      label: 'Frontend',
      items: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'Tailwind CSS', 'HTML', 'CSS'],
    },
    { label: 'Animación y 3D', items: ['GSAP', 'Motion', 'Lenis', 'Three.js'] },
    { label: 'Escritorio y móvil', items: ['Rust', 'Electron', 'WebView2', 'WebRTC', 'Flutter'] },
    { label: 'Backend & datos', items: ['Node.js', 'Python', 'PostgreSQL', 'Supabase', 'APIs REST'] },
    { label: 'Herramientas', items: ['Git', 'GitHub Actions', 'Vite', 'Vitest', 'Playwright', 'Vercel'] },
  ],

  projects: [
    {
      id: 'rust-sonar',
      name: 'Rust Sonar',
      category: 'apps',
      description:
        'Mezclador de audio por canales para Windows, al estilo de SteelSeries Sonar: canales separados (juego, chat y más), EQ paramétrico de hasta 16 bandas, supresión de ruido del micrófono con IA local y control desde una app de celular. En segundo plano usa 4,8 MB de RAM contra 275 MB de SteelSeries GG, medido en la misma PC.',
      tags: ['Rust', 'Flutter', 'Windows'],
      repo: 'https://github.com/kilorito2/rust-sonar',
      image: '/projects/rust-sonar.jpg',
      featured: true,
    },
    {
      id: 'michi',
      name: 'Michi',
      category: 'apps',
      description:
        'Navegador web para Windows hecho en Rust y WebView2: sin barra de pestañas fija (aparecen desde el borde al acercar el cursor), fondo animado que recorre toda la interfaz y una capa propia de seguridad con HTTPS primero, SmartScreen y extensiones firmadas.',
      tags: ['Rust', 'WebView2', 'Windows'],
      href: 'https://github.com/kilorito2/michi/releases/latest',
      repo: 'https://github.com/kilorito2/michi',
      image: '/projects/michi.jpg',
      featured: true,
    },
    {
      id: 'mirra',
      name: 'Mirra',
      category: 'apps',
      description:
        'Mirá y controlá tu PC con Windows desde el navegador del celular: pantalla en vivo por WebRTC directo en tu red, sin nube ni cuentas, con conexión por QR o PIN y aprobación desde la PC.',
      tags: ['TypeScript', 'Electron', 'WebRTC'],
      href: 'https://github.com/kilorito2/mirra-remote/releases/latest',
      repo: 'https://github.com/kilorito2/mirra-remote',
      image: '/projects/mirra.jpg',
    },
    {
      id: 'takitho',
      name: 'Takitho',
      category: 'fullstack',
      description:
        'Proyecto personal: pedidos online para una taquería de barrio, con carta y checkout para clientes, tablero de cocina en vivo y panel de administración. Los precios y horarios los decide siempre el servidor. Tiene 562 tests automáticos y CI en GitHub Actions.',
      tags: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
      repo: 'https://github.com/kilorito2/takitho',
      image: '/projects/takitho.jpg',
    },
    {
      id: 'sakana-chat',
      name: 'Sakana Chat',
      category: 'apps',
      description:
        'Cliente de escritorio no oficial para los modelos de Sakana AI: chat con razonamiento visible, modo agente sobre una carpeta de tu PC, navegador integrado y skills instalables, con permisos que controla el usuario.',
      tags: ['Electron', 'React', 'TypeScript', 'Tailwind CSS'],
      repo: 'https://github.com/kilorito2/sakana-desktop',
      image: '/projects/sakana-chat.jpg',
    },
    {
      id: 'et1-famailla',
      name: 'ET1 Famaillá',
      category: 'fullstack',
      description:
        'Sitio institucional de la Escuela Técnica N° 1 «Crucero ARA General Belgrano»: calendario, ingreso y trámites para las familias, y un panel con Payload CMS para que la escuela publique avisos sola. Accesible (WCAG 2.1 AA) y pensado para celulares.',
      tags: ['Next.js', 'TypeScript', 'Payload CMS', 'Tailwind CSS'],
      href: 'https://et1-famailla.vercel.app',
      repo: 'https://github.com/kilorito2/et1-famailla',
      image: '/projects/et1-famailla.jpg',
    },
    {
      id: 'projsim',
      name: 'ProjSim',
      category: 'apps',
      description:
        'Calculadora de tiro para juegos de simulación (MIL, MOA, clicks de torreta, Arma 3 + ACE3) y simulador educativo de trayectorias de proyectiles. Funciona sin conexión como PWA.',
      tags: ['React', 'TypeScript', 'Vite', 'PWA'],
      href: 'https://simulador-de-trayectoria-de-proyect.vercel.app',
      repo: 'https://github.com/kilorito2/Simulador-de-trayectoria-de-proyectiles',
      image: '/projects/projsim.jpg',
    },
    {
      id: 'huso',
      name: 'Huso',
      category: 'fullstack',
      description:
        'SaaS open source de agenda pública para freelancers y equipos chicos: reservas online, disponibilidad, zonas horarias y emails automáticos de confirmación/recordatorio.',
      tags: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
      // TODO: reemplazar por la URL del deploy en Vercel una vez publicado (ej. huso-demo.vercel.app).
      href: undefined,
      repo: 'https://github.com/kilorito2/Open-source-scheduling-SaaS',
      image: '/projects/huso.jpg',
    },
    {
      id: 'traza',
      name: 'Traza',
      category: 'fullstack',
      description:
        'Panel de productividad climática y ESG para pymes: centraliza energía, residuos y viajes en un solo lugar, calcula un score ESG y sugiere recomendaciones accionables.',
      tags: ['Next.js', 'TypeScript', 'Supabase', 'Recharts'],
      // TODO: reemplazar por la URL del deploy en Vercel una vez publicado (ej. traza-demo.vercel.app).
      href: undefined,
      repo: 'https://github.com/kilorito2/Climate-ESG-productivity-dashboard',
      image: '/projects/traza.jpg',
    },
    {
      id: 'kiomusic',
      name: 'KioMusic',
      category: 'apps',
      description:
        'Bot de música para Discord con YouTube y Spotify, cola, filtros de audio en vivo, autoplay, letras sincronizadas en modo karaoke, playlists personales y un panel web para controlar la reproducción desde el navegador.',
      tags: ['Node.js', 'discord.js', 'Express', 'FFmpeg'],
      repo: 'https://github.com/kilorito2/kiomusic-discord-bot',
    },
    {
      id: 'lanitas-tejidas',
      name: 'Lanitas Tejidas',
      category: 'landing',
      description:
        'Landing page para un emprendimiento de tejidos a crochet hechos a mano: amigurumis, gorros, mantas y accesorios, con galería de productos y contacto directo por WhatsApp e Instagram.',
      tags: ['React', 'Vite', 'Tailwind CSS'],
      href: 'https://lanitas-tejidas.vercel.app',
      repo: 'https://github.com/kilorito2/Lanitas-Tejidas',
      image: '/projects/lanitas-tejidas.jpg',
    },
    {
      id: 'vex',
      name: 'Vex',
      category: 'landing',
      description:
        'Landing page sobre exploración y conservación del océano profundo: presenta una organización que financia expediciones, tecnología de investigación y datos abiertos frente al avance de la minería del lecho marino.',
      tags: ['React', 'TypeScript', 'Tailwind CSS'],
      href: 'https://vex-eight-liart.vercel.app',
      repo: 'https://github.com/kilorito2/Vex',
      image: '/projects/vex.jpg',
    },
    {
      id: 'hinode',
      name: 'Hinode',
      category: 'landing',
      description:
        'Landing conceptual con scroll narrativo para una marca ficticia de silencio y rituales diarios: dolly-zoom del sol en el hero, camino de montaña que se dibuja al bajar y un campo de nieve en Three.js.',
      tags: ['React', 'TypeScript', 'GSAP', 'Three.js'],
      href: 'https://hinode-ashy.vercel.app',
      repo: 'https://github.com/kilorito2/hinode',
      image: '/projects/hinode.jpg',
    },
    {
      id: 'armand-de-brignac-brut',
      name: 'Armand de Brignac · Brut',
      category: 'landing',
      description:
        'Landing conceptual contada con el scroll: la caja laqueada se abre, la botella aparece vestida de oro y las piezas se ensamblan en la foto final. Todo se renderiza en local, sin requests externos. Proyecto de portfolio, no afiliado a la marca.',
      tags: ['React', 'TypeScript', 'GSAP', 'Three.js', 'Tailwind CSS'],
      href: 'https://armand-de-brignac-brut.vercel.app',
      repo: 'https://github.com/kilorito2/armand-de-brignac-brut',
      image: '/projects/armand-de-brignac-brut.jpg',
    },
    {
      id: 'nocturne',
      name: 'NOCTURNE',
      category: 'landing',
      description:
        'Concept piece de portfolio (no oficial): landing scrollytelling para un bolso de lujo, con animaciones GSAP, pantalla de carga con contador y assets optimizados vía Cloudinary.',
      tags: ['React', 'TypeScript', 'GSAP', 'Three.js', 'Tailwind CSS'],
      href: 'https://nocturne-delta-brown.vercel.app',
      repo: 'https://github.com/kilorito2/nocturne',
      image: '/projects/nocturne.jpg',
    },
    {
      id: 'velmont-grand-hotel',
      name: 'Velmont Grand Hotel',
      category: 'landing',
      description:
        "Sitio de un hotel de lujo ficticio en la Côte d'Azur: hero a pantalla completa, buscador de reservas y secciones de estancia, gastronomía, wellness y experiencias.",
      tags: ['HTML', 'CSS', 'JavaScript'],
      href: 'https://velmont-grand-hotel.vercel.app',
      repo: 'https://github.com/kilorito2/velmont-grand-hotel',
      image: '/projects/velmont-grand-hotel.jpg',
    },
    {
      id: 'portafolio-camarografo',
      name: 'Emilia Duarte · Foto & Cine',
      category: 'portfolio',
      description:
        'Portafolio conceptual para una fotógrafa y camarógrafa ficticia: intro con scroll fijado donde el video se reproduce mientras el texto se revela, y galería de trabajos con animaciones GSAP.',
      tags: ['React', 'GSAP', 'Lenis'],
      href: 'https://portafolio-camarografo.vercel.app',
      repo: 'https://github.com/kilorito2/portafolio-camarografo',
      image: '/projects/portafolio-camarografo.jpg',
    },
  ],

  // Sin fechas inventadas, tal como pediste: uso el contexto de cada rol en vez de un año.
  experience: [
    {
      role: 'Asistente de Soporte Técnico Informal',
      company: 'Experiencia independiente',
      highlights: [
        'Diagnóstico y resolución de problemas básicos de computadoras',
        'Instalación y configuración de programas y aplicaciones',
        'Mantenimiento preventivo de equipos informáticos',
        'Asesoramiento a usuarios sobre herramientas tecnológicas',
        'Organización y seguimiento de tareas técnicas',
      ],
    },
    {
      role: 'Desarrollo de software',
      company: 'Proyectos propios',
      highlights: [
        'Rust Sonar: mezclador de audio para Windows en Rust; 4,8 MB de RAM en segundo plano contra 275 MB de SteelSeries GG',
        'Michi: navegador para Windows en Rust sobre WebView2, con instalador publicado',
        'Takitho: sistema de pedidos con tablero de cocina en vivo, 562 tests automáticos y CI en GitHub Actions',
        'Mirra: control de la PC desde el celular por WebRTC cifrado, con tests unitarios y end-to-end',
      ],
    },
    {
      role: 'Atención y Gestión de Redes Sociales',
      company: 'Colaboraciones ocasionales',
      highlights: [
        'Atención de consultas de clientes',
        'Organización de publicaciones y contenido',
        'Seguimiento de mensajes y atención al público',
      ],
    },
  ],

  education: [
    {
      title: 'Tecnicatura en Programación',
      institution: 'Universidad Tecnológica Nacional (UTN) · Facultad Regional Tucumán',
      period: 'En curso',
    },
  ],

  social: [
    { label: 'GitHub', href: 'https://github.com/kilorito2', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kilorito/', icon: 'linkedin' },
    { label: 'Email', href: 'mailto:luciano07.rodri@gmail.com', icon: 'mail' },
  ],
}
