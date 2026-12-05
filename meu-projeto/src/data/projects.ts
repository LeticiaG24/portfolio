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
  { id: 'overview', label: 'Visão Geral' },
  { id: 'architecture', label: 'Tecnologias' },
  { id: 'contributions', label: 'Minhas Contribuções' },
  { id: 'challenges', label: 'Desafios & Aprendizados' },
] as const;

// ---------------------------------------------------------------------------
// Tecnologias (logos via Devicon)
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
  express: { name: 'Express', icon: devicon('express', 'express-original'), invert: true },
  postgres: { name: 'PostgreSQL', icon: devicon('postgresql') },
  mysql: { name: 'MySQL', icon: devicon('mysql') },
  docker: { name: 'Docker', icon: devicon('docker') },
  java: { name: 'Java', icon: devicon('java') },
  spring: { name: 'Spring', icon: devicon('spring') },
  javafx: { name: 'JavaFX' },
  maven: { name: 'Maven', icon: devicon('maven') },
  fastapi: { name: 'FastAPI', icon: devicon('fastapi') },
  flask: { name: 'Flask', icon: devicon('flask'), invert: true },
  nextjs: { name: 'Next.js', icon: devicon('nextjs'), invert: true },
  tensorflow: { name: 'TensorFlow', icon: devicon('tensorflow') },
  html: { name: 'HTML5', icon: devicon('html5') },
  css: { name: 'CSS3', icon: devicon('css3') },
  itext: { name: 'iText' },
  lightRag: { name: 'LightRAG' },
  ollama: { name: 'Ollama' },
  figma: { name: 'Figma', icon: devicon('figma') },
  astah: { name: 'Astah' },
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

export const projects: Project[] = [
  {
    slug: 'pro4tech-api',
    name: 'PRO4TECH',
    summary:
      'Plataforma com base de conhecimento e assistentes de IA para apoiar Product Owners na análise de projetos, elaboração de backlogs e consulta de conhecimento anterior.',
    description:
      'Desenvolvido em parceria com a PRO4TECH, consultoria de transformação digital e Inteligência Artificial, o projeto busca reduzir a dispersão do conhecimento gerado em projetos de software e permitir seu reaproveitamento no planejamento de novos produtos. A aplicação oferece recursos de análise de projetos, chats com IA, sugestão de desenvolvedores para PBIs e exportação de backlogs para o Azure DevOps. Atuei como Product Owner e desenvolvedora: organizei requisitos e backlog, mantive o alinhamento com o cliente, implementei rotas de cadastro e consulta com Node.js e Express e integrei componentes React/TypeScript aos serviços de IA disponibilizados pelo backend Python/FastAPI.',
    types: ['web', 'ia'],
    thumbnail: '/projetos/pro4tech/banner.png',
    banner: '/projetos/pro4tech/banner.png',
    featured: true,
    github: 'https://github.com/TeamMinerva/PRO4TECH-API',
    technologies: [
      tech('react'),
      tech('typescript'),
      tech('tailwind'),
      tech('node'),
      tech('express'),
      tech('python'),
      tech('fastapi'),
      tech('postgres'),
      tech('lightRag'),
      tech('ollama'),
      tech('docker'),
    ],
    media: [
      {
      type: 'video',
      src: '/pro4tech/video.mp4',
      alt: 'Vídeo demonstração',
      },
    ],
    overview: {
      text:
        'A plataforma foi concebida para apoiar Product Owners na análise e elaboração de projetos e backlogs, aproveitando informações de projetos anteriores por meio de uma base de conhecimento e de recursos de Inteligência Artificial. O usuário pode consultar um projeto específico em um chat contextualizado, solicitar sugestões de desenvolvedores diretamente a partir de um PBI e exportar o backlog para o Azure DevOps. Minha atuação combinou Product Ownership e desenvolvimento: organizei épicos, histórias de usuário e tarefas, conduzi o alinhamento com o cliente, desenvolvi rotas de cadastro e consulta com Express e conectei a interface React/TypeScript aos serviços de IA expostos pelo backend Python/FastAPI.',
      highlights: [
        {
          title: 'Chat com IA contextualizado por projeto',
          description:
            'Integrei no frontend um chat que permite ao usuário fazer perguntas sobre um projeto específico, conectando a interface React/TypeScript aos serviços de IA disponibilizados pelo backend.',
        },
        {
          title: 'Sugestão de desenvolvedor nos PBIs',
          description:
            'Implementei um botão nos itens do Product Backlog (PBIs) para solicitar à IA uma sugestão de desenvolvedor, aproximando o recurso de assistência do fluxo de planejamento do PO.',
        },
        {
          title: 'Cadastro e consulta de informações',
          description:
            'Desenvolvi rotas com Node.js e Express para cadastrar e consultar dados utilizados pela aplicação, mantendo essa responsabilidade separada dos serviços de IA em Python/FastAPI.',
        },
        {
          title: 'Exportação para Azure DevOps',
          description:
            'A aplicação implementa a exportação dos backlogs para o Azure DevOps, permitindo que o sistema complemente o fluxo de trabalho já utilizado pelo cliente e reduzindo a necessidade de manter o planejamento manualmente em duas ferramentas.',
        },
        {
          title: 'Base de conhecimento para projetos',
          description:
            'A solução utiliza LightRAG e modelos executados pelo Ollama para apoiar a recuperação e consulta de conhecimento relacionado aos projetos.',
        },
      ],
    },
    architecture: [
      {
        title: 'Frontend',
        items: [
          'React — construção da interface e dos fluxos de interação do Product Owner.',
          'TypeScript — tipagem e organização do código frontend.',
          'Tailwind CSS — estilização das telas e componentes.',
        ],
      },
      {
        title: 'Backend da aplicação',
        items: [
          'Node.js e Express — rotas de cadastro e consulta de dados da aplicação.',
          'PostgreSQL — persistência das informações estruturadas.',
        ],
      },
      {
        title: 'Serviços de Inteligência Artificial',
        items: [
          'Python e FastAPI — disponibilização dos serviços de IA por API.',
          'LightRAG — recuperação de informações a partir da base de conhecimento.',
          'Ollama — execução local dos modelos de linguagem utilizados pela aplicação.',
        ],
      },
      {
        title: 'Infraestrutura e integração',
        items: [
          'Docker — containerização dos serviços.',
          'Azure DevOps API — integração para exportação dos backlogs.',
        ],
      },
    ],
    contributions: [
      'Atuei como Product Owner, mantendo contato com o cliente para compreender necessidades, apresentar o andamento e ajustar as entregas.',
      'Organizei o backlog em épicos, histórias de usuário e tarefas, apoiando a priorização e a distribuição do trabalho.',
      'Elaborei e mantive a documentação de requisitos, funcionalidades e decisões do projeto.',
      'Desenvolvi rotas de cadastro e consulta de dados utilizando Node.js e Express.',
      'Implementei no frontend React/TypeScript a integração de um chat com IA que permite consultar informações de um projeto específico, conectando a interface aos serviços disponibilizados pelo backend Python/FastAPI.',
      'Criei um botão nos PBIs para acionar a funcionalidade de sugestão de desenvolvedor por IA.',
      'Propus e participei da entrega da exportação de backlogs para o Azure DevOps, integrando a aplicação ao fluxo de trabalho já adotado pelo cliente.',
    ],
    challenges: [
      {
        title: 'Integrar recursos de IA ao fluxo de trabalho do Product Owner',
        description:
          'Um desafio foi tornar os recursos de IA acessíveis dentro das atividades de planejamento, em vez de deixá-los isolados em uma ferramenta separada. A integração do chat contextualizado e do botão de sugestão de desenvolvedor nos PBIs aproximou a assistência por IA do fluxo de criação e análise do backlog. Minha contribuição técnica foi conectar os componentes do frontend aos serviços de IA disponibilizados pelo backend.',
      },
      {
        title: 'Complementar o Azure DevOps sem duplicar o trabalho',
        description:
          'Ao compreender que o cliente não pretendia substituir o Azure DevOps, identifiquei que manter o backlog atualizado em duas ferramentas poderia gerar retrabalho. A proposta de exportação foi incorporada ao projeto por meio da integração com a API do Azure DevOps, permitindo que a aplicação complementasse o processo existente.',
      },
      {
        title: 'Transformar necessidades do cliente em funcionalidades utilizáveis',
        description:
          'A atuação como Product Owner exigiu compreender dificuldades reais do cliente, priorizar funcionalidades e organizar requisitos em épicos, histórias de usuário e tarefas. A proposta de manter o backlog ao lado de um chat com IA e oferecer sugestões de desenvolvedores nos PBIs buscou facilitar o planejamento sem substituir a decisão do PO.',
      },
    ],
  },
  {
    slug: 'dm-insight',
    name: 'DM Insight',
    summary:
      'Plataforma de inteligência de dados de crédito que transforma indicadores do Banco Central em mapas, gráficos e rankings para apoiar decisões de expansão sustentável.',
    description:
      'Desenvolvido em parceria com a DM Card, empresa do setor financeiro que atua com crédito e meios de pagamento, o DM Insight é uma plataforma de análise de dados do mercado de crédito. A solução organiza indicadores do Sistema Financeiro Nacional para ajudar a identificar regiões com menor risco de inadimplência e potencial de expansão de crédito. Atuei como Product Owner, conduzindo o alinhamento com o cliente, a documentação e a organização do backlog, e também contribuí tecnicamente no backend, desenvolvendo rotas em Node.js e Express para consultar dados armazenados no PostgreSQL e disponibilizá-los ao frontend.',
    types: ['web'],
    featured: true,
    thumbnail: '/projetos/dm/header.jpeg',
    banner: '/projetos/dm/header.jpeg',
    github: 'https://github.com/TeamMinerva/DM-API',
    technologies: [
      tech('react'),
      tech('tailwind'),
      tech('javascript'),
      tech('node'),
      tech('express'),
      tech('postgres'),
      tech('python'),
      tech('docker'),
    ],
    media: [
      {
      type: 'embed',
      src: 'https://www.youtube.com/embed/8kruHTAhN28?si=U9aBvFbRu_b7lF_T',
      alt: 'Vídeo demonstração',
      },
    ],
    overview: {
      text:
        'O DM Insight transforma dados de crédito em visualizações que facilitam a análise geográfica e temporal da carteira ativa, da inadimplência e de indicadores relacionados ao crédito sustentável. A plataforma reúne mapas de calor, gráficos comparativos e rankings por estado e macrorregião, permitindo explorar diferenças regionais e comparar indicadores. Minha contribuição técnica foi concentrada no backend: desenvolvi rotas com Node.js e Express para consultar os dados já armazenados no PostgreSQL e disponibilizá-los às visualizações do frontend. Como Product Owner, também fui responsável pela comunicação com o cliente, elaboração da documentação e organização do backlog e das tarefas.',
      highlights: [
        {
          title: 'Distribuição geográfica da carteira ativa',
          description:
            'Mapa de calor do Brasil que apresenta a distribuição da carteira ativa por estado, acompanhado de ranking dos estados com maior volume de crédito ativo.',
        },
        {
          title: 'Evolução mensal por estado',
          description:
            'Gráfico de linhas que permite comparar o crescimento mensal da carteira ativa de até três estados, apoiando a análise de tendências regionais.',
        },
        {
          title: 'Análise por macrorregião',
          description:
            'Visualizações da participação de cada macrorregião na carteira, além de gráfico de colunas que compara taxa de inadimplência e ativo problemático entre as regiões.',
        },
        {
          title: 'Inadimplência por estado, renda e perfil',
          description:
            'Mapa de calor para explorar a inadimplência estadual segmentada por faixa de renda, com filtro entre pessoa física (PF) e pessoa jurídica (PJ).',
        },
        {
          title: 'Indicadores de crédito sustentável',
          description:
            'Ranking dos estados com melhor score para crédito sustentável, oferecendo uma referência comparativa para análise de oportunidades.',
        },
      ],
    },
    architecture: [
      {
        title: 'Frontend',
        items: [
          'React — construção da interface da plataforma de análise.',
          'Tailwind CSS — estilização dos componentes e das páginas.',
          'JavaScript — implementação das interações da aplicação.',
        ],
      },
      {
        title: 'Backend e API',
        items: [
          'Node.js — ambiente de execução do backend.',
          'Express — implementação das rotas de consulta dos dados armazenados.',
        ],
      },
      {
        title: 'Banco de Dados',
        items: ['PostgreSQL — armazenamento dos dados consultados pela aplicação.'],
      },
      {
        title: 'Processamento e ambiente',
        items: [
          'Python — tratamento de dados utilizado pelo projeto.',
          'Docker — containerização dos serviços da aplicação.',
        ],
      },
    ],
    contributions: [
      'Atuei como Product Owner, mantendo a comunicação com o cliente e alinhando requisitos, prioridades e entregas às expectativas do projeto.',
      'Elaborei a documentação funcional, organizei o backlog e estruturei as tarefas para orientar o desenvolvimento da equipe.',
      'Desenvolvi rotas de backend com Node.js e Express para consultar dados já armazenados no PostgreSQL.',
      'Preparei endpoints de consulta para disponibilizar ao frontend os dados utilizados nas visualizações analíticas da plataforma.',
      'Estudei o domínio do mercado de crédito para compreender o problema de negócio e compartilhar os conceitos relevantes com a equipe.',
    ],
    challenges: [
      {
        title: 'Compreender um domínio de negócio novo: mercado de crédito',
        description:
          'Como a equipe não tinha familiaridade prévia com o mercado de crédito, precisei pesquisar e estudar o funcionamento desse domínio para entender o problema apresentado pelo cliente. Depois, compartilhei o conhecimento adquirido com os demais integrantes, ajudando a transformar conceitos do setor em requisitos e funcionalidades compreensíveis para a equipe.',
      },
      {
        title: 'Conectar as necessidades analíticas às consultas do backend',
        description:
          'A plataforma reúne diferentes recortes de análise — estado, macrorregião, evolução mensal, renda e perfil PF/PJ. Minha atuação no backend exigiu compreender quais dados cada visualização precisava consumir e desenvolver rotas de consulta para disponibilizar os registros armazenados ao frontend.',
      },
    ],
  },
  {
    slug: 'siraas',
    name: 'SIRAAS',
    summary:
      'Sistema web para registro e gerenciamento de atestados médicos, consulta de afastamentos e avaliação de equipes Scrum pelo método PACER.',
    description:
      'Desenvolvido em um projeto acadêmico com a Fatec São José dos Campos, o SIRAAS (Sistema de Registro de Atestados e Avaliação Scrum) foi criado para agilizar o registro e a consulta de atestados médicos de alunos, reduzir a perda de informações e apoiar a avaliação de equipes ágeis. A aplicação reúne funcionalidades de cadastro e gerenciamento de atestados, páginas para docentes, estatísticas de afastamento e cadastro de integrantes Scrum, considerando os papéis de Scrum Master, Product Owner e Time de Desenvolvimento.',
    types: ['web'],
    featured: false,
    thumbnail: '/projetos/siraas/logo.jpg',
    banner: '/projetos/siraas/logo.jpg',
    github: 'https://github.com/Gabrielle0905/SIRAAS',
    technologies: [
      tech('html'),
      tech('css'),
      tech('javascript'),
      tech('python'),
      tech('flask'),
      tech('figma'),
      tech('astah'),
    ],
    media: [],
    overview: {
      text:
        'O SIRAAS foi concebido para centralizar o registro e o acompanhamento de atestados médicos no contexto acadêmico. Além do gerenciamento dos afastamentos, o sistema apresenta páginas direcionadas aos docentes e estatísticas relacionadas aos registros. Outra frente do projeto foi o cadastro de integrantes das equipes Scrum, utilizado no contexto de avaliação pelo método PACER — Produtividade, Autonomia, Colaboração e Entrega de Resultados. Minha atuação concentrou-se na construção de páginas com HTML e CSS, na estruturação do formulário de cadastro Scrum e no recebimento e armazenamento dos dados por meio de uma aplicação Flask.',
      highlights: [
        {
          title: 'Cadastro de integrantes Scrum',
          description:
            'Página estruturada em HTML para registrar os membros das equipes Scrum. Implementei o endpoint com Flask para receber os dados enviados pelo formulário e armazená-los em arquivos TXT.',
        },
        {
          title: 'Páginas para docentes e estatísticas',
          description:
            'Desenvolvi a estrutura HTML e a estilização CSS da página do docente e da página de estatísticas de afastamento, contribuindo para a consulta das informações do sistema.',
        },
        {
          title: 'Apoio à avaliação PACER',
          description:
            'A aplicação contempla o contexto de avaliação das equipes Scrum considerando Produtividade, Autonomia, Colaboração e Entrega de Resultados.',
        },
      ],
    },
    architecture: [
      {
        title: 'Frontend',
        items: [
          'HTML5 — estruturação das páginas do docente, estatísticas e cadastro de membros Scrum.',
          'CSS3 — estilização das interfaces.',
          'JavaScript — interações do frontend.',
        ],
      },
      {
        title: 'Backend',
        items: [
          'Python — implementação do processamento no servidor.',
          'Flask — endpoint para recebimento dos dados enviados pelo formulário de cadastro.',
        ],
      },
      {
        title: 'Persistência e modelagem',
        items: [
          'Arquivos TXT — armazenamento dos dados recebidos pelo formulário.',
          'Astah — modelagem dos casos de uso e apoio à documentação funcional.',
        ],
      },
      {
        title: 'Design e prototipação',
        items: ['Figma e Canva — apoio à prototipação e ao design das telas.'],
      },
    ],
    contributions: [
      'Desenvolvi a estrutura HTML e a estilização CSS da página destinada aos docentes.',
      'Criei a estrutura HTML e o CSS da página de estatísticas de afastamento.',
      'Estruturei o HTML da página de cadastro dos integrantes das equipes Scrum.',
      'Implementei o backend desse cadastro com Python e Flask, recebendo os dados enviados pelo formulário e armazenando-os em arquivos TXT.',
      'Modelei os casos de uso no Astah, contribuindo para a documentação e para a compreensão dos requisitos funcionais.',
    ],
    challenges: [
      {
        title: 'Aprender desenvolvimento web durante o primeiro projeto',
        description:
          'Por ser minha primeira experiência com programação, precisei aprender as tecnologias e compreender o fluxo de desenvolvimento enquanto contribuía com a equipe. O projeto fortaleceu minha capacidade de adaptação e aprendizado autônomo, especialmente na construção de páginas com HTML e CSS e no primeiro contato com Flask.',
      },
      {
        title: 'Identificar riscos de planejamento durante a sprint',
        description:
          'Percebi que uma sprint havia começado sem que o Product Owner tivesse finalizado o backlog. Comuniquei a situação à equipe para que pudéssemos nos organizar e tratar a pendência antes que provocasse atrasos maiores. A experiência reforçou a importância da comunicação, proatividade e acompanhamento do processo ágil.',
      },
    ],
  },
  {
    slug: 'sphera',
    name: 'Sphera',
    summary:
      'Aplicação desktop para registrar e acompanhar Planos de Desenvolvimento Individual (PDIs), com consulta de metas e geração de relatórios em PDF.',
    description:
      'Desenvolvido em parceria acadêmica com a Youtan, o Sphera é uma aplicação desktop voltada à gestão de Planos de Desenvolvimento Individual (PDIs). A solução permite registrar e acompanhar metas de desenvolvimento profissional, oferecendo informações para gestores e equipes de RH acompanharem responsáveis, departamentos, descrições, prazos e status dos planos. Minha participação técnica envolveu a integração da tabela de metas do JavaFX com o MySQL e a geração de relatórios em PDF com iText.',
    types: ['desktop'],
    featured: true,
    github: 'https://github.com/Minerva2025/Minerva',
    technologies: [tech('java'), tech('javafx'), tech('mysql'), tech('itext')],
    thumbnail: '/projetos/sphera/sphera.png',
    banner: '/projetos/sphera/sphera.png',
    media: [],
    overview: {
      text:
        'O Sphera apoia o acompanhamento do desenvolvimento profissional dos colaboradores por meio do registro e da consulta de PDIs. Cada registro reúne o funcionário responsável, seu departamento, a descrição da meta, o prazo e o status, permitindo que gestores e RH acompanhem a evolução dos planos. No desenvolvimento, trabalhei na camada de controle da aplicação desktop, conectando a tabela de metas do JavaFX ao banco de dados MySQL para realizar cadastro e consulta, além de implementar a geração de relatórios PDF com iText.',
      highlights: [
        {
          title: 'Cadastro e consulta de PDIs',
          description:
            'Implementei uma classe Controller para conectar a tabela de metas da interface JavaFX ao MySQL, permitindo cadastrar e consultar os registros de desenvolvimento individual.',
        },
        {
          title: 'Acompanhamento de metas',
          description:
            'Os registros de PDI organizam informações do funcionário responsável, departamento, descrição, prazo e status, facilitando o acompanhamento pelos gestores e pelo RH.',
        },
        {
          title: 'Relatórios em PDF',
          description:
            'Desenvolvi a geração de relatórios de metas utilizando a biblioteca iText, transformando os dados cadastrados em documentos para consulta e acompanhamento.',
        },
      ],
    },
    architecture: [
      {
        title: 'Aplicação Desktop',
        items: [
          'Java — linguagem utilizada na implementação da aplicação e das regras de controle.',
          'JavaFX — construção da interface e da tabela de metas.',
          'Padrão MVC — separação entre interface e lógica de controle, conforme a organização arquitetural adotada no projeto.',
        ],
      },
      {
        title: 'Backend e persistência',
        items: [
          'Controller Java — conexão entre a tabela de metas da interface e as operações de dados.',
          'MySQL — armazenamento dos registros de PDIs.',
        ],
      },
      {
        title: 'Relatórios',
        items: ['iText — geração de relatórios de metas em formato PDF.'],
      },
    ],
    contributions: [
      'Criei uma classe Controller responsável por conectar a tabela de metas do JavaFX ao banco de dados MySQL.',
      'Implementei as operações de cadastro e consulta dos registros de PDI.',
      'Desenvolvi a geração de relatórios de metas em PDF utilizando a biblioteca iText.',
      'Participei das sprints, reuniões diárias (dailies) e revisões, acompanhando o processo de desenvolvimento com Scrum.',
    ],
    challenges: [
      {
        title: 'Adaptação ao Java e à arquitetura MVC',
        description:
          'O projeto representou uma mudança em relação à experiência anterior com Python: foi necessário compreender a estrutura de uma aplicação Java desktop e a separação de responsabilidades do padrão MVC. A implementação do Controller e sua comunicação com a interface JavaFX e o banco MySQL consolidaram esse aprendizado.',
      },
      {
        title: 'Atenção à consistência entre requisitos, protótipo e implementação',
        description:
          'Durante o planejamento, identifiquei divergências entre os campos apresentados no protótipo e os previstos no banco de dados, tarefas marcadas como concluídas que ainda tinham pendências e dependências de desenvolvimento que não estavam respeitadas. Levei essas inconsistências à equipe para alinhar o planejamento às necessidades reais da implementação.',
      },
    ],
  },
  {
    slug: 'mothers3',
    name: 'Mothers3',
    summary:
      'Aplicação desktop para organizar encontros, participantes, intenções de oração e grupos locais do movimento Mães que Oram pelos Filhos.',
    description:
      'O Mothers3 é um sistema desenvolvido para facilitar a organização, o registro e o acompanhamento das atividades do movimento Mães que Oram pelos Filhos. Com uma interface simples e intuitiva, a aplicação permite cadastrar encontros, participantes, intenções de oração e grupos locais, apoiando a gestão das informações e a continuidade das atividades pastorais. Fui responsável por todo o desenvolvimento do backend, desde a configuração inicial do projeto Maven e a modelagem do banco de dados MySQL até a implementação das regras de negócio, operações de cadastro e edição, integração com as tabelas JavaFX e geração de relatórios em TXT.',
    types: ['desktop'],
    featured: false,
    thumbnail: '/projetos/mothers3/Mothers3.png',
    banner: '/projetos/mothers3/Mothers3.png',
    github: 'https://github.com/LeticiaG24/Mothers3',
    technologies: [tech('java'), tech('javafx'), tech('maven'), tech('mysql')],
    media: [],
    overview: {
      text:
        'O Mothers3 busca simplificar a gestão das atividades do movimento Mães que Oram pelos Filhos, centralizando informações sobre encontros, participantes, intenções de oração e grupos locais. A aplicação oferece recursos para registrar e acompanhar essas informações com mais agilidade e precisão. Fui responsável por todo o backend do sistema: configurei a estrutura Maven, modelei e implementei o banco MySQL, desenvolvi a lógica de negócio e a filtragem de dados, conectei as tabelas da interface JavaFX ao banco, implementei cadastros e edição de encontros e desenvolvi a geração de relatórios TXT. Também produzi a documentação técnica, incluindo modelos conceitual e lógico e diagrama de classes.',
      highlights: [
        {
          title: 'Gestão de encontros e participantes',
          description:
            'Funcionalidades de cadastro para organizar encontros e os participantes relacionados às atividades do movimento, apoiando o registro e o acompanhamento das informações.',
        },
        {
          title: 'Registro de intenções de oração e grupos locais',
          description:
            'A aplicação contempla o cadastro de intenções de oração e grupos locais, reunindo informações importantes para a organização das atividades do movimento.',
        },
        {
          title: 'Edição de encontros',
          description:
            'Implementei a funcionalidade de edição de encontros, permitindo atualizar informações já registradas no sistema.',
        },
        {
          title: 'Persistência e filtragem de dados',
          description:
            'Modelei o banco de dados MySQL e desenvolvi a lógica de negócio responsável por consultar, filtrar e persistir os registros utilizados pela aplicação.',
        },
        {
          title: 'Relatórios em TXT',
          description:
            'Implementei a geração de relatórios em formato TXT para disponibilizar informações registradas no sistema.',
        },
        {
          title: 'Documentação técnica',
          description:
            'Produzi os modelos conceitual e lógico do banco de dados e o diagrama de classes, documentando a estrutura e as relações do sistema.',
        },
      ],
    },
    architecture: [
      {
        title: 'Aplicação Desktop',
        items: [
          'Java — linguagem utilizada na implementação da lógica de negócio.',
          'JavaFX — interface desktop e tabelas conectadas aos dados persistidos.',
          'Maven — configuração e gerenciamento da estrutura e dependências do projeto.',
        ],
      },
      {
        title: 'Backend e regras de negócio',
        items: [
          'Java — implementação dos cadastros, edição de encontros, filtragem e operações de acesso aos dados.',
          'Camada de acesso a dados — integração entre os componentes JavaFX e o banco MySQL.',
        ],
      },
      {
        title: 'Banco de Dados',
        items: [
          'MySQL — modelagem e persistência dos dados de encontros, participantes, intenções de oração e grupos locais.',
        ],
      },
      {
        title: 'Relatórios e documentação',
        items: [
          'TXT — geração de relatórios textuais.',
          'Modelagem de dados — documentação conceitual e lógica do banco.',
          'Diagrama de classes — documentação da estrutura da aplicação.',
        ],
      },
    ],
    contributions: [
      'Fui responsável por todo o desenvolvimento do backend, desde a estrutura inicial até as funcionalidades finais.',
      'Criei e configurei o projeto Maven, organizando a estrutura e o gerenciamento de dependências.',
      'Modelei e implementei o banco de dados MySQL para persistir as informações gerenciadas pela aplicação.',
      'Desenvolvi a lógica de negócio e os mecanismos de filtragem dos dados.',
      'Implementei a conexão das tabelas JavaFX com o banco de dados MySQL.',
      'Desenvolvi as funcionalidades de cadastro de mães e encontros e a edição de encontros.',
      'Implementei a geração de relatórios em formato TXT.',
      'Elaborei a documentação técnica, incluindo modelo conceitual, modelo lógico e diagrama de classes.',
    ],
    challenges: [
      {
        title: 'Assumir o backend de ponta a ponta',
        description:
          'Fiquei responsável por toda a camada backend, desde a configuração do projeto até as funcionalidades finais. Isso exigiu conectar decisões de modelagem de dados, regras de negócio, persistência e integração com a interface JavaFX, mantendo coerência entre as informações exibidas e os registros armazenados.',
      },
      {
        title: 'Modelar informações de diferentes atividades do movimento',
        description:
          'O sistema reúne dados relacionados a encontros, participantes, intenções de oração e grupos locais. A modelagem conceitual e lógica do MySQL, acompanhada do diagrama de classes, ajudou a estruturar essas informações e documentar como a aplicação organiza os registros.',
      },
      {
        title: 'Documentar e disponibilizar os dados para acompanhamento',
        description:
          'Além das operações de cadastro e edição, implementei a filtragem dos dados e a geração de relatórios TXT. Essas entregas reforçaram a importância de estruturar as informações para que possam ser consultadas e utilizadas na organização das atividades.',
      },
    ],
  },
];

/** Projetos da seção de destaques da home (os que têm `featured: true`). */
export const featuredProjects: Project[] = projects.filter((project) => project.featured);
