export type ProjectImage = { src: string; alt: string; description: string };

export type CaseSection = { title: string; content: string };

export type Project = {
  title: string;
  description: string;
  technologies: string[];
  cover: string;
  demoUrl?: string;
  githubUrl?: string;
  gallery: ProjectImage[];
  caseStudy?: CaseSection[];
};

export const projects: Project[] = [
  {
    title: 'SIGCAO · Sistema Integral de Gestión Clínica',
    description:
      'Plataforma para clínicas oftalmológicas que digitaliza expedientes, inventario y citas con microservicios y 4 perfiles de usuario. Redujo 30% el tiempo de atención.',
    technologies: ['.NET Core', 'React 18', 'TypeScript', 'MongoDB', 'Docker', 'Azure'],
    cover: '/images/Login.jpg',
    githubUrl: 'https://github.com/FRANCISCO-LEONARDO-MARTINEZ-NICOLAS',
    gallery: [
      { src: '/images/ArqNube.jpg', alt: 'Arquitectura de Microservicios', description: 'Despliegue en la nube con Azure Container Apps, API Gateway y bases de datos SQL/NoSQL.' },
      { src: '/images/Login.jpg', alt: 'Pantalla de Autenticación', description: 'Interfaz moderna con Control de Acceso Basado en Roles (RBAC).' },
      { src: '/images/DiagramaSIGCAO.png', alt: 'Diagrama de Procesos', description: 'Mapeo de la lógica de negocio y comunicación entre módulos.' },
    ],
    caseStudy: [
      { title: 'Análisis y modelado', content: '• Levantamiento de requerimientos funcionales y no funcionales con los stakeholders.\n• Modelo de datos clínico (ER) pensado para escalar.\n• Casos de uso y diagramas de procesos para pasar del papel a lo digital.' },
      { title: 'Full Stack', content: '• Frontend: SPA con React 18 y TypeScript, con rutas protegidas por 4 roles.\n• Backend: lógica de negocio en microservicios .NET Core que aíslan los módulos Clínico, Punto de Venta, Taller e Inventario.' },
      { title: 'DevOps e infraestructura', content: '• Dockerfiles para contenerizar las APIs y el portal web.\n• Despliegue en Azure Container Apps con API Gateway y alta disponibilidad.' },
      { title: 'Impacto', content: 'Digitalización del 100% de los expedientes clínicos, 30% menos tiempo de atención y control de inventario en tiempo real que redujo las mermas.' },
    ],
  },
  {
    title: 'Cartografía del Pensamiento Latinoamericano',
    description:
      'Plataforma educativa interactiva que mapea a 13 pensadores y 8 países para explorar el pensamiento pedagógico latinoamericano de forma visual.',
    technologies: ['React 18', 'TypeScript', 'Framer Motion', 'Tailwind CSS'],
    cover: '/images/cartografia-1.jpg',
    demoUrl: 'https://andrea-montes-plataformaeducativa.netlify.app/',
    githubUrl: 'https://github.com/FRANCISCO-LEONARDO-MARTINEZ-NICOLAS/PlataformaEducativa.git',
    gallery: [
      { src: '/images/cartografia-1.jpg', alt: 'Pantalla principal', description: 'Bienvenida con búsqueda y mapa interactivo de países.' },
      { src: '/images/cartografia-3.jpg', alt: 'Detalle del contenido', description: 'Información detallada de los pensadores y sus aportes.' },
    ],
  },
];
