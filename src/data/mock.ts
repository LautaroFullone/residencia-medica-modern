import { Article, Author, Category } from './types';

export const categories: Category[] = [
  { id: '1', name: 'Ciencia', slug: 'ciencia', description: 'Explorando las fronteras del conocimiento humano.' },
  { id: '2', name: 'Tecnología', slug: 'tecnologia', description: 'Innovaciones que transforman nuestro mundo.' },
  { id: '3', name: 'Cultura', slug: 'cultura', description: 'Reflexiones sobre la sociedad y las artes.' },
  { id: '4', name: 'Economía', slug: 'economia', description: 'Análisis de los mercados y tendencias globales.' },
];

export const authors: Author[] = [
  {
    id: '1',
    name: 'Dra. Elena Valdés',
    slug: 'elena-valdes',
    role: 'Investigadora Senior',
    bio: 'Especialista en biotecnología con más de 15 años de experiencia en investigación académica.',
    avatar: 'https://picsum.photos/seed/elena/200/200'
  },
  {
    id: '2',
    name: 'Marco Aurelio',
    slug: 'marco-aurelio',
    role: 'Analista Tecnológico',
    bio: 'Escritor y consultor enfocado en el impacto de la IA en la productividad moderna.',
    avatar: 'https://picsum.photos/seed/marco/200/200'
  },
  {
    id: '3',
    name: 'Sofía Chen',
    slug: 'sofia-chen',
    role: 'Crítica Cultural',
    bio: 'Explora la intersección entre la tecnología digital y las expresiones artísticas contemporáneas.',
    avatar: 'https://picsum.photos/seed/sofia/200/200'
  }
];

export const articles: Article[] = [
  {
    id: '1',
    title: 'El Futuro de la Energía Cuántica',
    slug: 'futuro-energia-cuantica',
    summary: 'Cómo los nuevos descubrimientos en mecánica cuántica podrían resolver la crisis energética global.',
    content: `
      <p>La búsqueda de fuentes de energía inagotables y limpias ha llevado a los científicos a explorar los rincones más profundos de la mecánica cuántica. Recientemente, un equipo de investigadores ha propuesto un modelo que utiliza el entrelazamiento cuántico para optimizar la transferencia de energía a escalas macroscópicas.</p>
      <p>Este avance no solo promete una eficiencia sin precedentes, sino que también abre la puerta a una nueva generación de baterías que podrían cargarse en segundos y durar décadas. Sin embargo, los desafíos técnicos siguen siendo considerables, especialmente en lo que respecta a la decoherencia cuántica en entornos no controlados.</p>
      <p>A medida que avanzamos hacia una economía más sostenible, la integración de estas tecnologías será crucial. El camino es largo, pero los cimientos están siendo colocados hoy por mentes brillantes en laboratorios de todo el mundo.</p>
    `,
    authorId: '1',
    categoryId: '1',
    date: '2024-03-15',
    image: 'https://picsum.photos/seed/quantum/1200/600',
    featured: true
  },
  {
    id: '2',
    title: 'La Ética en la Era de la Inteligencia Artificial Generativa',
    slug: 'etica-ia-generativa',
    summary: 'Un análisis profundo sobre los desafíos morales que plantea la creación automatizada de contenido.',
    content: `
      <p>La explosión de la IA generativa ha transformado industrias enteras en cuestión de meses. Desde la creación de imágenes hasta la redacción de ensayos complejos, las máquinas están demostrando una capacidad creativa que antes se consideraba exclusivamente humana.</p>
      <p>Pero, ¿qué significa esto para la propiedad intelectual? ¿Cómo distinguimos la verdad de la ficción en un mar de contenido generado algorítmicamente? Estas son las preguntas que Marco Aurelio explora en este artículo, analizando las implicaciones para creadores y consumidores por igual.</p>
    `,
    authorId: '2',
    categoryId: '2',
    date: '2024-03-10',
    image: 'https://picsum.photos/seed/ai/1200/600',
    featured: true
  },
  {
    id: '3',
    title: 'Minimalismo Digital: El Arte de Desconectarse',
    slug: 'minimalismo-digital-desconectarse',
    summary: 'Por qué reducir nuestro consumo digital es esencial para la salud mental en el siglo XXI.',
    content: `
      <p>Vivimos en una era de distracción constante. Las notificaciones, los feeds infinitos y la presión por estar siempre "conectados" están pasando factura a nuestra capacidad de concentración y bienestar emocional.</p>
      <p>Sofía Chen propone un retorno a lo esencial, sugiriendo prácticas concretas para recuperar el control sobre nuestra atención y redescubrir el valor del silencio y la reflexión profunda.</p>
    `,
    authorId: '3',
    categoryId: '3',
    date: '2024-03-05',
    image: 'https://picsum.photos/seed/minimal/1200/600',
    featured: false
  },
  {
    id: '4',
    title: 'Nuevas Tendencias en la Economía Circular',
    slug: 'tendencias-economia-circular',
    summary: 'Cómo las empresas están rediseñando sus procesos para eliminar el desperdicio desde la raíz.',
    content: `
      <p>La economía lineal de "extraer, fabricar, desechar" está llegando a su límite. En su lugar, surge con fuerza el modelo circular, donde cada residuo se convierte en un recurso para un nuevo ciclo productivo.</p>
      <p>Este artículo detalla casos de éxito en diversas industrias, desde la moda hasta la construcción, demostrando que la sostenibilidad no solo es ética, sino también rentable.</p>
    `,
    authorId: '1',
    categoryId: '4',
    date: '2024-02-28',
    image: 'https://picsum.photos/seed/circular/1200/600',
    featured: false
  }
];
