/**
 * Design da página de projeto.
 * Todas as classes Tailwind ficam aqui, agrupadas por elemento — para mudar cor, tamanho,
 * espaçamento ou animação, edite só este arquivo.
 *
 * IMPORTANTE: como as classes estão em um arquivo .ts, confirme que o Tailwind escaneia
 * esse tipo de arquivo (tailwind.config: content: ['./src/**\/*.{ts,tsx}']).
 * Mantenha as classes como texto completo (sem montar com template string), senão o Tailwind não as encontra.
 *
 * Fonte: Outfit (a mesma do portfólio). Cores principais:
 *   fundo #111111 · cinza do botão/placeholder #d9d9d9 · texto branco
 */

export const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ');

export const styles = {
  // ----- Página -----
  page: 'min-h-screen bg-[#111111] pb-32 text-white antialiased [font-family:Outfit,sans-serif]',
  container: 'mx-auto w-full max-w-[1193px] px-6 sm:px-10',

  // ----- Banner (gradiente cinza → fundo, ou imagem do projeto com o mesmo degradê por cima) -----
  banner: 'relative h-[240px] w-full overflow-hidden sm:h-[390px]',
  bannerFallback: 'absolute inset-0 bg-gradient-to-b from-[#d9d9d9] to-[#111111]',
  bannerImage: 'h-full w-full object-cover',
  bannerFade:
    'absolute inset-0 bg-gradient-to-b from-transparent via-[#111111]/30 to-[#111111]',

  // ----- Cabeçalho -----
  headerRow: 'flex flex-wrap items-center justify-between gap-4 pt-4',
  title: 'text-4xl font-light sm:text-[44px] sm:leading-[1.15]',
  githubButton:
    'inline-flex h-[52px] items-center gap-4 rounded-full bg-[#d9d9d9] px-8 text-lg text-[#111111] transition-colors duration-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111] motion-reduce:transition-none',
  githubIcon: 'h-6 w-6',
  description: 'mt-6 max-w-4xl text-lg font-light leading-[1.6] sm:text-xl',
  tagList: 'mt-6 flex flex-wrap gap-2',
  tag: 'inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/[0.06] px-3 py-1.5 text-sm',
  tagIcon: 'h-4 w-4',

  // ----- Layout (conteúdo + índice lateral) -----
  layout:
    'mt-14 grid grid-cols-1 gap-y-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-x-16 xl:grid-cols-[minmax(0,700px)_1fr] xl:gap-x-24',
  content: 'min-w-0',
  sections: 'mt-10 flex flex-col gap-20',

  // ----- Seções -----
  section: 'scroll-mt-24',
  sectionLast: 'lg:min-h-[60vh]',
  sectionTitle: 'text-[28px] font-light sm:text-[32px]',
  sectionBody: 'mt-5',
  bodyText: 'text-lg font-light leading-[1.6] sm:text-xl',

  // ----- Mídia (imagens e vídeos) -----
  media: 'w-full',
  mediaPlaceholder: 'aspect-[2/1] w-full bg-[#d9d9d9]',
  mediaFrame:
    'group relative aspect-[2/1] w-full overflow-hidden bg-[#1a1a1a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white',
  mediaSlide: 'absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none',
  mediaSlideActive: 'opacity-100',
  mediaSlideInactive: 'pointer-events-none opacity-0',
  // troque object-contain por object-cover se preferir que a mídia preencha todo o retângulo
  mediaFill: 'h-full w-full object-contain',
  mediaEmbed: 'h-full w-full border-0',
  mediaArrow:
    'absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 hover:bg-black/75 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100 motion-reduce:transition-none',
  mediaArrowPrev: 'left-3',
  mediaArrowNext: 'right-3',
  mediaArrowIcon: 'h-5 w-5',

  thumbRow:
    'relative mt-3 flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
  thumb:
    'relative aspect-video w-24 shrink-0 overflow-hidden rounded-sm bg-[#1a1a1a] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-28 motion-reduce:transition-none',
  thumbActive: 'opacity-100 ring-2 ring-white',
  thumbInactive: 'opacity-55 ring-1 ring-white/10 hover:opacity-100',
  thumbImage: 'h-full w-full object-cover',
  thumbPlay: 'absolute inset-0 flex items-center justify-center bg-black/35 text-white',
  thumbPlayIcon: 'h-5 w-5',

  // ----- Accordion (Responsividade / Segurança / Design intuitivo) -----
  accordion: 'mt-10',
  accordionItem: 'border-b border-white/70 last:border-b-0',
  accordionButton:
    'flex w-full items-center gap-5 py-5 pl-4 text-left text-xl font-light transition-colors duration-300 hover:text-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:gap-6 sm:pl-10 motion-reduce:transition-none',
  accordionChevron:
    'h-7 w-7 shrink-0 transition-transform duration-300 ease-out motion-reduce:transition-none',
  accordionChevronOpen: 'rotate-90',
  accordionPanel:
    'grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none',
  accordionPanelOpen: 'grid-rows-[1fr]',
  accordionPanelClosed: 'grid-rows-[0fr]',
  accordionPanelInner: 'overflow-hidden',
  accordionText:
    'pb-6 pl-16 pr-4 text-lg font-light leading-[1.6] text-white/80 sm:pl-[92px]',

  // ----- Listas (arquitetura e contribuições) -----
  archGroups: 'flex flex-col gap-1',
  archGroupTitle: 'pl-2 text-lg font-light sm:text-xl',
  bulletList: 'flex flex-col pl-4',
  bulletItem: 'flex items-start gap-3 text-lg font-light leading-[1.5] sm:text-xl',
  bulletDot: 'mt-[0.65em] h-[3px] w-[3px] shrink-0 rounded-full bg-white',

  // ----- Challenges -----
  challenges: 'flex flex-col gap-10',
  challengeTitle: 'text-2xl font-light',
  challengeText: 'mt-3',

  // ----- Índice lateral -----
  indexNav: 'sticky top-24 hidden self-start pb-10 pl-12 pt-1 lg:block',
  indexTrack: 'absolute left-0 top-0 h-full w-px bg-white/25',
  indexBar:
    'absolute -left-px w-[3px] rounded-full bg-white transition-[top,height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
  indexTitle: 'text-[28px] font-light',
  indexList: 'mt-3 flex flex-col',
  indexItem:
    'block w-full py-3 text-left text-base font-light transition-all duration-300 ease-out hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white motion-reduce:transition-none',
  indexItemActive: 'translate-x-1 text-white',
  indexItemIdle: 'text-white/60',

  // ----- Projeto não encontrado -----
  notFound:
    'flex min-h-screen flex-col items-center justify-center gap-4 bg-[#111111] px-6 text-center text-white [font-family:Outfit,sans-serif]',
  notFoundText: 'text-lg font-light text-white/70',
} as const;
