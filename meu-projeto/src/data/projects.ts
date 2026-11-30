/**
 * FONTE ÚNICA dos projetos do portfólio.
 *
 * Tudo que aparece sobre um projeto (card do Explore, destaque da home e página
 * de detalhes) é lido daqui. Para adicionar um projeto novo, copie um objeto de
 * `projects`, troque os dados e pronto — nenhuma página precisa ser alterada.
 *
 *   - ProjectsPage.tsx    → usa `projects`, `summary`, `thumbnail`, `types`, `technologies`
 *   - FeaturedProjects.tsx → usa `featuredProjects` (projetos com `featured: true`)
 *   - ProjectDetailPage.tsx → usa `getProjectBySlug`, `PROJECT_SECTIONS` e o restante
 */

// ---------------------------------------------------------------------------
// Tipos
// ---------------------------------------------------------------------------

/** Tipos usados no filtro lateral da página Explore. Um projeto pode ter mais de um. */
export type ProjectType = 'web' | 'desktop' | 'mobile' | 'ia';

export interface MediaItem {
  /** 'image' = imagem/GIF · 'video' = arquivo de vídeo (.mp4/.webm) · 'embed' = YouTube/Vimeo etc. */
  type: 'image' | 'video' | 'embed';
  /** Imagem: URL/caminho da imagem. Vídeo: URL do arquivo. Embed: URL de embed (ex.: https://www.youtube.com/embed/ID). */
  src: string;
  /** Descrição curta (acessibilidade). */
  alt: string;
  /** Capa do vídeo/embed — também usada na miniatura. Opcional. */
  poster?: string;
}

export interface Technology {
  name: string;
  /** URL do ícone (opcional). */
  icon?: string;
  /** `true` para logos pretas, que somem em fundo escuro. */
  invert?: boolean;
}

export interface AccordionItem {
  title: string;
  description: string;
}

export interface ArchitectureGroup {
  title: string;
  items: string[];
}

export interface Challenge {
  title: string;
  description: string;
}

export interface Project {
  /** Identificador usado na URL (ex.: /projetos/dm-insight). */
  slug: string;
  name: string;
  /** Texto curto, usado nos cards (Explore) e no destaque da home. */
  summary: string;
  /** Texto completo, usado na página de detalhes. */
  description: string;
  /** Categorias do filtro da página Explore. */
  types: ProjectType[];
  /** Mostrar na seção de destaques da home? */
  featured?: boolean;
  /** Imagem do card (Explore e destaques). Sem ela, aparece um placeholder. */
  thumbnail?: string;
  /** Imagem do banner no topo da página de detalhes. Sem ela, usa o gradiente cinza → preto. */
  banner?: string;
  github?: string;
  technologies: Technology[];
  /** Imagens e vídeos mostrados na página de detalhes. */
  media: MediaItem[];
  overview: {
    text: string;
    highlights: AccordionItem[];
  };
  architecture: ArchitectureGroup[];
  contributions: string[];
  challenges: Challenge[];
}

// ---------------------------------------------------------------------------
// Seções (alimentam os títulos da página e o índice lateral)
// ---------------------------------------------------------------------------

export const PROJECT_SECTIONS = [
  { id: 'overview', label: 'Project Overview & Goal' },
  { id: 'architecture', label: 'The Fullstack Architecture' },
  { id: 'contributions', label: 'My Role & Core Contributions' },
  { id: 'challenges', label: 'Challenges & Learnings' },
] as const;

// ---------------------------------------------------------------------------
// Tecnologias (logos via Devicon)
// Para adicionar uma nova: inclua uma entrada em TECH_CATALOG e use tech('chave').
// ---------------------------------------------------------------------------

const devicon = (folder: string, file = `${folder}-original`) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${folder}/${file}.svg`;

const TECH_CATALOG = {
  python: { name: 'Python', icon: devicon('python') },
  typescript: { name: 'TypeScript', icon: devicon('typescript') },
  javascript: { name: 'JavaScript', icon: devicon('javascript') },
  react: { name: 'React', icon: devicon('react') },
  reactnative: { name: 'React Native', icon: devicon('react') },
  flutter: { name: 'Flutter', icon: devicon('flutter') },
  tailwind: { name: 'Tailwind CSS', icon: devicon('tailwindcss') },
  node: { name: 'Node.js', icon: devicon('nodejs') },
  postgres: { name: 'PostgreSQL', icon: devicon('postgresql') },
  mysql: { name: 'MySQL', icon: devicon('mysql') },
  docker: { name: 'Docker', icon: devicon('docker') },
  java: { name: 'Java', icon: devicon('java') },
  spring: { name: 'Spring', icon: devicon('spring') },
  fastapi: { name: 'FastAPI', icon: devicon('fastapi') },
  flask: { name: 'Flask', icon: devicon('flask'), invert: true },
  nextjs: { name: 'Next.js', icon: devicon('nextjs'), invert: true },
  tensorflow: { name: 'TensorFlow', icon: devicon('tensorflow') },
} satisfies Record<string, Technology>;

export type TechKey = keyof typeof TECH_CATALOG;

/** Tecnologia pronta: tech('python'), tech('react'), tech('postgres')... */
export const tech = (key: TechKey): Technology => TECH_CATALOG[key];

// ---------------------------------------------------------------------------
// Rotas e helpers
// ---------------------------------------------------------------------------

/** Rota da página de detalhes. Se mudar a rota no router, ajuste só aqui. */
export const projectPath = (slug: string) => `/projetos/${slug}`;

export const getProjectBySlug = (slug?: string) =>
  projects.find((project) => project.slug === slug);

// ---------------------------------------------------------------------------
// Projetos
// ---------------------------------------------------------------------------

const LOREM_SHORT =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed placerat, ex mattis sollicitudin fermentum.';

const LOREM_LONG =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla mi leo, auctor at tincidunt non, laoreet eu turpis. In auctor ultricies lorem. Sed vel urna congue, luctus sapien sit amet, auctor arcu.';

const LOREM_PARAGRAPH =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et eleifend ligula. Phasellus condimentum felis libero, ac mollis tortor finibus eu.';

/**
 * Conteúdo provisório da página de detalhes (mídia, visão geral, arquitetura etc.).
 * Enquanto um projeto não tiver conteúdo próprio, ele herda este modelo com `...placeholderDetails`.
 * Para escrever o conteúdo real, apague o `...placeholderDetails` do projeto e preencha os campos.
 */
const placeholderDetails: Pick<
  Project,
  'banner' | 'media' | 'overview' | 'architecture' | 'contributions' | 'challenges'
> = {
  // Troque pelos seus arquivos (ex.: '/projects/dm-insight/banner.jpg', dentro de /public)
  banner: 'https://picsum.photos/seed/banner-project/1800/700',
  media: [
    {
      type: 'image',
      src: 'https://picsum.photos/seed/projeto-1/1400/700',
      alt: 'Tela inicial do projeto',
    },
    {
      type: 'image',
      src: 'https://picsum.photos/seed/projeto-2/1400/700',
      alt: 'Tela de listagem do projeto',
    },
    // Exemplo de vídeo em arquivo:
    // { type: 'video', src: '/projects/dm-insight/demo.mp4', poster: '/projects/dm-insight/demo-capa.jpg', alt: 'Demonstração do projeto' },
    // Exemplo de vídeo do YouTube:
    // { type: 'embed', src: 'https://www.youtube.com/embed/ID_DO_VIDEO', poster: '/projects/dm-insight/yt-capa.jpg', alt: 'Apresentação do projeto no YouTube' },
  ],
  overview: {
    text: LOREM_PARAGRAPH,
    highlights: [
      { title: 'Responsividade', description: LOREM_PARAGRAPH },
      { title: 'Segurança', description: LOREM_PARAGRAPH },
      { title: 'Design intuitivo', description: LOREM_PARAGRAPH },
    ],
  },
  architecture: [
    {
      title: 'Frontend (Interface do Usuário):',
      items: [
        'Framework/Biblioteca: (Ex: React, Vue, Angular)',
        'Linguagens/Ferramentas: (Ex: TypeScript, Redux/Vuex, CSS-in-JS, Testes com Jest/Enzyme)',
      ],
    },
    {
      title: 'Backend (Lógica e Servidor):',
      items: [
        'Linguagem/Runtime: (Ex: Node.js, Python/Django, Java/Spring)',
        'Framework/Biblioteca: (Ex: Express, NestJS, Flask)',
        'Autenticação/Autorização: (Ex: JWT, OAuth 2.0)',
      ],
    },
    {
      title: 'Banco de Dados:',
      items: [
        'Tipo: (Ex: PostgreSQL, MongoDB, MySQL, Firebase)',
        'ORM/ODMs: (Ex: Sequelize, Prisma, Mongoose)',
      ],
    },
  ],
  contributions: [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    'Ut et eleifend ligula. Phasellus condimentum felis libero.',
  ],
  challenges: [{ title: 'First challenge', description: LOREM_PARAGRAPH }],
};

export const projects: Project[] = [
  {
    slug: 'dm-insight',
    name: 'DM Insight',
    summary: LOREM_SHORT,
    description: LOREM_LONG,
    types: ['web'],
    featured: true,
    thumbnail: '',
    github: 'https://github.com/seu-usuario/dm-insight',
    technologies: [tech('python'), tech('react')],
    ...placeholderDetails,
  },
  {
    slug: 'sphera',
    name: 'Sphera',
    summary: LOREM_SHORT,
    description: LOREM_LONG,
    types: ['desktop'],
    featured: true,
    github: 'https://github.com/seu-usuario/sphera',
    technologies: [tech('python')],
    ...placeholderDetails,
  },
  {
    slug: 'pro4tech-api',
    name: 'PRO4TECH API',
    summary: LOREM_SHORT,
    description: LOREM_LONG,
    types: ['web', 'ia'],
    featured: true,
    github: 'https://github.com/seu-usuario/pro4tech-api',
    technologies: [tech('typescript'), tech('reactnative')],
    ...placeholderDetails,
  },
  {
    slug: 'mothers3',
    name: 'Mothers3',
    summary: LOREM_SHORT,
    description: LOREM_LONG,
    types: ['desktop'],
    featured: true,
    github: 'https://github.com/seu-usuario/mothers3',
    technologies: [tech('python'), tech('flutter')],
    ...placeholderDetails,
  },
];

/** Projetos da seção de destaques da home (os que têm `featured: true`). */
export const featuredProjects: Project[] = projects.filter((project) => project.featured);
