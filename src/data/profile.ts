export const profile = {
  name: 'Francisco Leonardo',
  fullName: 'Francisco Leonardo Martínez Nicolás',
  location: 'CDMX, México',
  email: 'leonardomtz000426@gmail.com',
  phone: '+52 56 1323 7943',
  phoneHref: 'tel:+525613237943',
  whatsapp: '525613237943',
  cv: '/CV_Leonardo_Martinez_Nicolas.pdf',
  github: 'https://github.com/FRANCISCO-LEONARDO-MARTINEZ-NICOLAS',
  // Pendiente: coloca aquí tu URL de LinkedIn (si está vacío, el botón no se muestra)
  linkedin: '',
  // Foto principal (ideal: PNG sin fondo, medio cuerpo) y foto secundaria
  portrait: '/images/Leonardo.jpg',
  secondaryPhoto: '/images/Leonardo.jpg',
  available: true,
  headline: 'Pasante de Ciencias de la Informática en UPIICSA, IPN, especializado en',
  specialty: 'desarrollo full-stack y arquitectura de software',
};

export const skillGroups: { label: string; items: string[] }[] = [
  { label: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'HTML/CSS'] },
  { label: 'Backend', items: ['C#', '.NET Core', 'Node.js', 'Express'] },
  { label: 'Datos', items: ['SQL Server', 'PostgreSQL', 'MongoDB', 'MySQL', 'Data Warehouse'] },
  { label: 'Herramientas', items: ['Git/GitHub', 'Docker', 'Azure DevOps', 'Swagger/OpenAPI', 'Postman'] },
  { label: 'IA', items: ['Prompt Engineering', 'Ollama'] },
];

export const experience = [
  { role: 'Full-Stack Developer', place: 'MDM Centro de Servicios Empresariales', detail: 'Desarrollo de soluciones empresariales de punta a punta.' },
  { role: 'Servicio Social', place: 'IDEII', detail: 'Implementación de un CMS (Frontend y Backend).' },
  { role: 'Becario', place: 'Coperva', detail: 'Soporte técnico y gestión de infraestructura.' },
];
