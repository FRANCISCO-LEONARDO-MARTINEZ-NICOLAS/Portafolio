export type ProjectImage = { src: string; alt: string; description: string };

export type CaseSection = {
  title: string;
  content: string;
  featured?: boolean;
  links?: { title: string; description?: string; url: string }[];
};

export type Project = {
  title: string;
  subtitle?: string;
  description: string;
  technologies: string[];
  cover?: string;
  demoUrl?: string;
  demoLabel?: string;
  demoNote?: string;
  githubUrl?: string;
  githubLabel?: string;
  gallery: ProjectImage[];
  caseStudy?: CaseSection[];
  caseStudyLabel?: string;
};

export const projects: Project[] = [
  {
    title: 'Rosas Eternas · Plataforma E-Commerce & Gestión de Pedidos',
    subtitle: 'Frontend Developer, Arquitectura Base & Coordinación Técnica',
    description:
      'Aplicación web de comercio electrónico y gestión de pedidos desarrollada en equipo durante un hackatón. Encargado del levantamiento de requerimientos, reglas de negocio, diseño base del modelo Entidad-Relación (ER), desarrollo del frontend en React y coordinación técnica del equipo mediante Plane.',
    technologies: ['React', 'TypeScript', 'Vite', 'Python', 'Render', 'Plane'],
    cover: '/images/DulceEternidad.png',
    demoUrl: 'https://rosas-eternas-staging.onrender.com/tienda',
    demoLabel: 'Demo en vivo',
    demoNote: 'Alojado en Render; la primera carga puede tardar unos segundos en iniciar el servidor.',
    caseStudyLabel: 'Ver arquitectura y repos',
    gallery: [],
    caseStudy: [
      {
        title: 'Aportaciones y responsabilidades clave',
        content:
          'Análisis y reglas de negocio: levantamiento de requerimientos funcionales y definición de reglas de negocio en conjunto con el equipo.\n\nArquitectura base (ER, Backend y Frontend): diseño inicial del diagrama Entidad-Relación y preparación de la estructura base de los repositorios para habilitar el trabajo en paralelo.\n\nDesarrollo Frontend (React): construcción de las vistas de la tienda, flujos de usuario e integración con la API.\n\nCoordinación y soporte técnico: asignación y seguimiento de tareas mediante matriz de responsabilidades y tablero en Plane, brindando asesoría al equipo para resolver bloqueos en backend y base de datos.',
        featured: true,
      },
      {
        title: 'Repositorios del proyecto',
        content: 'El desarrollo de código directo estuvo enfocado principalmente en el Frontend; además definí la arquitectura base y brindé asesoría técnica al equipo.',
        links: [
          {
            title: 'Repositorio Frontend · Mi responsabilidad principal',
            url: 'https://github.com/Hackaton-Cursor-Utopia/RosasEternasVistas',
          },
          {
            title: 'Repositorio Backend · Arquitectura base y asesoría técnica',
            url: 'https://github.com/Hackaton-Cursor-Utopia/RosasEternasBackend',
          },
        ],
      },
    ],
  },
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
    title: 'SIGCAO · Arquitectura de Microservicios (Java)',
    subtitle: 'Ecosistema distribuido para gestión clínica oftalmológica desarrollado en equipo.',
    description:
      'Implementación en arquitectura de microservicios para clínicas oftalmológicas desarrollada en equipo. Responsable del desarrollo de los servicios de autenticación, orquestación y ventas en Java/Spring Boot, así como del desarrollo y refinamiento del frontend en React. Contenedores desplegados con Docker en Azure e integración con base de datos en servidor local.',
    technologies: ['Java', 'Spring Boot', 'React', 'Docker', 'Azure'],
    githubUrl: 'https://github.com/UPIICSA-DPSI-Apolo11',
    githubLabel: 'Organización GitHub',
    caseStudyLabel: 'Ver microservicios',
    gallery: [],
    caseStudy: [
      {
        title: 'Módulos bajo mi responsabilidad',
        content: 'Desarrollo de servicios y de la interfaz del proyecto.',
        featured: true,
        links: [
          {
            title: 'Login y Usuarios · Java / Spring Boot',
            description: 'Gestión de acceso y autenticación de usuarios.',
            url: 'https://github.com/UPIICSA-DPSI-Apolo11/vision-login-users',
          },
          {
            title: 'Orquestador de Componentes · Java / Spring Boot',
            description: 'Coordinación e integración de flujos entre microservicios.',
            url: 'https://github.com/UPIICSA-DPSI-Apolo11/vison-component-orchestrator',
          },
          {
            title: 'Servicio de Ventas / Asesor · Java / Spring Boot',
            description: 'Lógica de negocio del módulo de asesoría y ventas.',
            url: 'https://github.com/UPIICSA-DPSI-Apolo11/vision-sales-service',
          },
          {
            title: 'Frontend UX/UI · React',
            description: 'Desarrollo principal de la interfaz de usuario y cierre de detalles visuales y funcionales.',
            url: 'https://github.com/UPIICSA-DPSI-Apolo11/vision-UXUI-frontend',
          },
        ],
      },
      {
        title: 'Resto del ecosistema',
        content: 'Servicios desarrollados en conjunto con el equipo.',
        links: [
          { title: 'Servicio de Optometría', url: 'https://github.com/UPIICSA-DPSI-Apolo11/vision-optometry-service' },
          { title: 'Servicio de Taller', url: 'https://github.com/UPIICSA-DPSI-Apolo11/vision-workshop-service' },
          { title: 'Servicio de Administración', url: 'https://github.com/UPIICSA-DPSI-Apolo11/vision-admin-service' },
        ],
      },
      {
        title: 'Infraestructura',
        content: 'Imágenes empaquetadas con Docker y desplegadas en Azure. Base de datos montada y operada en un servidor local para el entorno del proyecto.',
      },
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
