/**
 * Informações dos projetos do portfólio.
 * Para adicionar um projeto novo, basta copiar um objeto de `projects` e trocar os dados.
 * A página (ProjectPage.tsx) lê tudo daqui — não precisa mexer no layout.
 */

// ---------------------------------------------------------------------------
// Tipos
// ---------------------------------------------------------------------------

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
  /** URL do ícone (opcional). Use o helper `devicon('react')` para ícones prontos. */
  icon?: string;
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
  /** Identificador usado na URL (ex.: /projects/project-name). */
  slug: string;
  name: string;
  description: string;
  /** Imagem do banner no topo. Sem ela, a página usa o gradiente cinza → preto. */
  banner?: string;
  github?: string;
  technologies: Technology[];
  /** Imagens e vídeos mostrados no lugar do retângulo cinza. */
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
// Helpers
// ---------------------------------------------------------------------------

/** Ícone de tecnologia pronto: devicon('python'), devicon('react'), devicon('postgresql')... */
export const devicon = (name: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${name}/${name}-original.svg`;

export const getProjectBySlug = (slug?: string) =>
  projects.find((project) => project.slug === slug);

// ---------------------------------------------------------------------------
// Projetos
// ---------------------------------------------------------------------------

export const projects: Project[] = [
  {
    slug: 'project-name',
    name: 'Project Name',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla mi leo, auctor at tincidunt non, laoreet eu turpis. In auctor ultricies lorem. Sed vel urna congue, luctus sapien sit amet, auctor arcu.',
    // Troque pelos seus arquivos (ex.: '/projects/project-name/banner.jpg', dentro de /public)
    banner: 'https://picsum.photos/seed/banner-project/1800/700',
    github: 'https://github.com/seu-usuario/seu-repositorio',
    technologies: [
      { name: 'Python', icon: devicon('python') },
      { name: 'React', icon: devicon('react') },
    ],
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
      // { type: 'video', src: '/projects/project-name/demo.mp4', poster: '/projects/project-name/demo-capa.jpg', alt: 'Demonstração do projeto' },
      // Exemplo de vídeo do YouTube:
      // { type: 'embed', src: 'https://www.youtube.com/embed/ID_DO_VIDEO', poster: '/projects/project-name/yt-capa.jpg', alt: 'Apresentação do projeto no YouTube' },
    ],
    overview: {
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et eleifend ligula. Phasellus condimentum felis libero, ac mollis tortor finibus eu.',
      highlights: [
        {
          title: 'Responsividade',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et eleifend ligula. Phasellus condimentum felis libero, ac mollis tortor finibus eu.',
        },
        {
          title: 'Segurança',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et eleifend ligula. Phasellus condimentum felis libero, ac mollis tortor finibus eu.',
        },
        {
          title: 'Design intuitivo',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et eleifend ligula. Phasellus condimentum felis libero, ac mollis tortor finibus eu.',
        },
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
    challenges: [
      {
        title: 'First challenge',
        description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et eleifend ligula. Phasellus condimentum felis libero, ac mollis tortor finibus eu.',
      },
    ],
  },
];
