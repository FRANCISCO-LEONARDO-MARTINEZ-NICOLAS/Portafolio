export const profile = {
  name: 'Francisco Leonardo',
  fullName: 'Francisco Leonardo Martínez Nicolás',
  location: 'CDMX, México',
  email: 'leonardomtz000426@gmail.com',
  cv: '/CV_Leonardo_Martinez_Nicolas.pdf',
  github: 'https://github.com/FRANCISCO-LEONARDO-MARTINEZ-NICOLAS',
  linkedin: 'https://www.linkedin.com/in/leonardo-martinez-dev/',
  // Foto principal (ideal: PNG sin fondo, medio cuerpo) y foto secundaria
  portrait: '/images/Leonardo.jpeg',
  secondaryPhoto: '/images/Leonardo2.jpeg',
  available: true,
  headline: 'Licenciado en Ciencias de la informática, especializado en',
  specialty: 'desarrollo full-stack y arquitectura de software',
};

export type Skill = { name: string; logos?: string[] };

const L = (file: string) => `/images/${file}`;

export const skillGroups: { label: string; items: Skill[] }[] = [
  {
    label: 'Frontend',
    items: [
      { name: 'React', logos: [L('react.webp')] },
      { name: 'TypeScript', logos: [L('typescript.png')] },
      { name: 'Tailwind CSS', logos: [L('tailwind.png')] },
      { name: 'HTML/CSS', logos: [L('html.png'), L('css3.jpg')] },
    ],
  },
  {
    label: 'Backend',
    items: [
      { name: 'C#', logos: [L('c-sharp.png')] },
      { name: '.NET Core', logos: [L('dotnet.png')] },
      { name: 'Java' },
      { name: 'Spring Boot' },
      { name: 'Python' },
      { name: 'Node.js', logos: [L('node.png')] },
      { name: 'Express' }, // pendiente: logo
    ],
  },
  {
    label: 'Datos',
    items: [
      { name: 'SQL Server', logos: [L('sqlserver.webp')] },
      { name: 'PostgreSQL', logos: [L('postgresql.png')] },
      { name: 'MongoDB', logos: [L('mongodb.png')] },
      { name: 'MySQL', logos: [L('mysql.png')] },
      { name: 'Data Warehouse' }, // sin logo oficial: usa ícono genérico
    ],
  },
  {
    label: 'Herramientas',
    items: [
      { name: 'Git/GitHub', logos: [L('git.png'), L('github.png')] },
      { name: 'Plane' },
      { name: 'Docker', logos: [L('docker.png')] },
      { name: 'Azure DevOps', logos: [L('azuredevops.png')] },
      { name: 'Swagger/OpenAPI', logos: [L('swagger.png')] },
      { name: 'Postman', logos: [L('postman.webp')] },
    ],
  },
  {
    label: 'IA',
    items: [
      { name: 'Prompt Engineering' }, // sin logo oficial: usa ícono genérico
      { name: 'Ollama', logos: [L('ollama-icon.webp')] },
    ],
  },
];

export const experience = [
  { role: 'Full-Stack Developer', place: 'MDM Centro de Servicios Empresariales', detail: 'Desarrollo de soluciones empresariales de punta a punta.' },
  { role: 'Servicio Social', place: 'IDEII', detail: 'Implementación de un CMS (Frontend y Backend).' },
  { role: 'Becario', place: 'Coperva', detail: 'Soporte técnico y gestión de infraestructura.' },
];
