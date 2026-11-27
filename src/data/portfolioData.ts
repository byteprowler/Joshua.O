import { CapabilityGroup, NavigationChapter, ProjectItem } from '../types/portfolio';

export const BRAND_ASSETS = {
  logoMark: '/assets/aistudio/logo_9867dee7.png',
  katakanaGlitch: '/assets/aistudio/byteprowler_2057cdca.webp',
  previousPortfolioShot: '/assets/aistudio/byteprowler_e4d0e3f8.png',
};

export const PROFILE_INFO = {
  alias: 'BYTEPROWLER',
  katakana: 'バイトプロウラー',
  name: 'Joshua Ogo',
  role: 'Frontend Developer & Interface Builder',
  trajectory: 'Transitioning into Full-Stack Engineering',
  location: 'Lagos, Nigeria',
  githubUrl: 'https://github.com/byteprowler',
  v2ArchiveUrl: 'https://byteprowler.vercel.app/',
  email: 'hello@byteprowler.dev',
  statement:
    'Building expressive, accessible web interfaces where editorial composition, responsive architecture, and purposeful interaction meet.',
};

export const NAVIGATION_CHAPTERS: NavigationChapter[] = [
  {
    index: '01',
    id: 'index',
    label: 'Index',
    japaneseLabel: '序章・インデックス',
    synopsis: 'Opening viewfinder stage, brand sculpture, and interactive optical rotor.',
    previewImage: BRAND_ASSETS.logoMark,
  },
  {
    index: '02',
    id: 'selected-work',
    label: 'Selected Work',
    japaneseLabel: '厳選作品・展示',
    synopsis: 'Curated exhibition of industrial, editorial, and commerce web interfaces.',
    previewImage: '/assets/aistudio/j_lpowertools_89416abb.png',
  },
  {
    index: '03',
    id: 'identity',
    label: 'Identity',
    japaneseLabel: '開発者・プロフィール',
    synopsis: 'The practice behind Joshua Ogo and the ByteProwler engineering ethos.',
    previewImage: BRAND_ASSETS.katakanaGlitch,
  },
  {
    index: '04',
    id: 'capabilities',
    label: 'Capabilities',
    japaneseLabel: '技術領域・体系',
    synopsis: 'Structured engineering disciplines, interface systems, and semantic craft.',
    previewImage: '/assets/aistudio/tgn_8c1aa491.png',
  },
  {
    index: '05',
    id: 'experiments',
    label: 'Experiments',
    japaneseLabel: '実験室・プレイグラウンド',
    synopsis: 'Live interactive vector fields and real-time kinetic typography modulators.',
    previewImage: '/assets/aistudio/de-clothing_115800f1.png',
  },
  {
    index: '06',
    id: 'connect',
    label: 'Connect',
    japaneseLabel: '連絡・アーカイブ',
    synopsis: 'Direct correspondence, verified repositories, and exhibition archive.',
    previewImage: BRAND_ASSETS.previousPortfolioShot,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'jl-powertools',
    indexNumber: '01',
    slug: 'jl-powertools',
    title: 'J & L Powertools LTD',
    japaneseTag: '産業機器・SEO構築',
    category: 'Industrial',
    year: '2024',
    role: 'Frontend Design & SEO Web Engineering',
    description:
      'Production business platform for an industrial aluminium ladders and scaffolding supplier in Lagos, built for clarity across mobile field inquiries and desktop procurement.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Technical SEO'],
    thumbnail: '/assets/aistudio/j_lpowertools_89416abb.png',
    thumbnailAlt:
      'Desktop and mobile showcase of J & L Powertools LTD reading Premium Aluminium Ladders for Every Job',
    liveUrl: 'https://jlpowertools.biz/',
    atmosphere: {
      surface: '#1A140B',
      accent: '#D99B26',
      ink: '#F6F3EC',
      gradientClass: 'from-[#1A140B] via-[#2B1F0D] to-[#08090D]',
    },
    layoutVariant: 'monolith',
    caseStudy: {
      overview:
        'J & L Powertools LTD required a credible, search-discoverable digital storefront to represent their industrial aluminium ladders and scaffolding catalog for contractors and commercial buyers.',
      objective:
        'Replace fragmented product inquiries with a fast-loading, mobile-first presentation that communicates structural durability immediately and surfaces catalog categories without friction.',
      approach:
        'Paired bold typographic hierarchy with authentic warehouse photography, high-contrast hand-drawn focal accents around key material differentiators, and semantic markup structured for local search indexing.',
      challengesAndSolutions: [
        {
          challenge: 'Field contractors frequently browse catalog pages on low-bandwidth mobile connections.',
          solution:
            'Prioritised responsive image sizing, streamlined critical CSS delivery, and immediate above-the-fold product navigation.',
        },
        {
          challenge: 'Balancing industrial ruggedness with clean, modern web usability.',
          solution:
            'Anchored the visual identity in warm amber industrial tones contrasted with crisp high-legibility typography and direct action paths.',
        },
      ],
      highlights: [
        'Verified live production deployment at jlpowertools.biz',
        'Mobile-first layout tuned for rapid product browsing',
        'Structured semantic headings and metadata for search discovery',
      ],
    },
  },
  {
    id: 'tgn-nexus',
    indexNumber: '02',
    slug: 'tgn-techgamer-nexus',
    title: 'TGN — TechGamer Nexus',
    japaneseTag: 'デジタル出版・編集UI',
    category: 'Editorial',
    year: '2024',
    role: 'UI/UX Design & Frontend Development',
    description:
      'Multi-column technology and gaming editorial interface pairing dark-mode readability with modular category navigation and long-form article layouts.',
    stack: ['React', 'Tailwind CSS', 'Editorial Grid', 'Responsive UI'],
    thumbnail: '/assets/aistudio/tgn_8c1aa491.png',
    thumbnailAlt:
      'Desktop and mobile views of TGN TechGamer Nexus publication displaying Master Your Game editorial spread',
    liveUrl: 'https://tgn-two.vercel.app/',
    atmosphere: {
      surface: '#101827',
      accent: '#367BFF',
      ink: '#F0F2F8',
      gradientClass: 'from-[#101827] via-[#1B2A52] to-[#2B1B4D]',
    },
    layoutVariant: 'split-midnight',
    caseStudy: {
      overview:
        'TechGamer Nexus (TGN) explores editorial layout density for gaming reviews and consumer technology coverage across desktop and handheld screens.',
      objective:
        'Create a publication interface where feature stories, category tags, and featured media coexist cleanly without visual fatigue during long reading sessions.',
      approach:
        'Constructed an asymmetric three-column desktop reading grid that collapses gracefully into an uninterrupted vertical editorial stream on mobile viewports.',
      challengesAndSolutions: [
        {
          challenge: 'Managing dense multi-article headlines alongside embedded feature photography.',
          solution:
            'Established strict typographic hierarchy between lead feature titles, publication timestamps, and condensed preview excerpts.',
        },
        {
          challenge: 'Maintaining crisp contrast across dark editorial panels and vibrant accent callouts.',
          solution:
            'Paired deep slate surfaces with calibrated electric blue and violet interactive states reserved strictly for category links and actions.',
        },
      ],
      highlights: [
        'Verified live web prototype at tgn-two.vercel.app',
        'Asymmetric broadsheet column architecture on wide screens',
        'Touch-friendly mobile reading flow with slide-out navigation',
      ],
    },
  },
  {
    id: 'de-clothing',
    indexNumber: '03',
    slug: 'de-clothing',
    title: 'De-Clothing',
    japaneseTag: '現代小売・コマース設計',
    category: 'Commerce',
    year: '2024',
    role: 'Frontend Engineering & Storefront UX',
    description:
      'Clean apparel retail storefront prototype balancing rapid category discovery, visual carousel merchandising, and streamlined account entry flows.',
    stack: ['React', 'Tailwind CSS', 'Component Architecture', 'E-Commerce UI'],
    thumbnail: '/assets/aistudio/de-clothing_115800f1.png',
    thumbnailAlt:
      'Desktop and mobile interface preview of De-Clothing retail storefront showing product search and visual carousel',
    liveUrl: 'https://de-clothing.vercel.app/',
    atmosphere: {
      surface: '#1E1608',
      accent: '#D4941A',
      ink: '#F7F5F0',
      gradientClass: 'from-[#161209] via-[#2D210B] to-[#08090D]',
    },
    layoutVariant: 'broadsheet',
    caseStudy: {
      overview:
        'De-Clothing is a modern retail web storefront prototype focused on clear product search, accessible authentication entry points, and clean visual merchandising.',
      objective:
        'Reduce friction between landing on a clothing marketplace and browsing collections across both desktop browsers and mobile devices.',
      approach:
        'Combined a stark high-contrast white merchandising canvas with warm ochre call-to-action accents, structured search bar placement, and a focal lookbook carousel.',
      challengesAndSolutions: [
        {
          challenge: 'Keeping primary search, category drawers, and sign-in actions immediately reachable on small screens.',
          solution:
            'Designed a compact mobile header bar paired with full-width stacked action triggers above the lookbook preview.',
        },
        {
          challenge: 'Preventing product imagery from competing with navigation controls.',
          solution:
            'Isolated photography inside framed high-contrast dark containers with minimal pagination indicators.',
        },
      ],
      highlights: [
        'Verified live storefront prototype at de-clothing.vercel.app',
        'Consistent desktop-to-mobile visual merchandising parity',
        'Clean reusable UI structure ready for headless commerce APIs',
      ],
    },
  },
];

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    index: '01',
    title: 'Interface Architecture',
    japaneseSub: '構造設計',
    summary:
      'Translating editorial concepts and product requirements into resilient, component-driven web applications.',
    principles: [
      'Semantic HTML5 document outlines built for screen readers and search engines alike',
      'Portable component boundaries designed for Next.js App Router and React 19',
      'Zero-pill typographic clarity and disciplined visual hierarchy',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Semantic HTML5'],
  },
  {
    index: '02',
    title: 'Creative Motion & Interaction',
    japaneseSub: '動的表現',
    summary:
      'Choreographing scroll-linked transitions, tactile micro-interactions, and responsive canvas experiments without sacrificing frame pacing.',
    principles: [
      'Compositor-only transforms and opacity animations for consistent 60fps smoothness',
      'Native scrolling preserved with purposeful section-level choreography',
      'Respectful reduced-motion parity where every control works statically',
    ],
    stack: ['Motion', 'CSS Custom Properties', 'HTML5 Canvas', 'SVG Geometry'],
  },
  {
    index: '03',
    title: 'Design Systems & Responsive Craft',
    japaneseSub: 'デザイン体系',
    summary:
      'Building adaptable token architectures, fluid typographic scales, and layouts that hold their poise from 375px phones to 1440px displays.',
    principles: [
      'Fluid clamp() typographic scales and optical contrast compensation across light and dark surfaces',
      'WCAG 2.2 AA contrast verification and >=44px mobile touch targets',
      'Modular Tailwind CSS v4 tokens cleanly separated from business logic',
    ],
    stack: ['Tailwind CSS', 'CSS Grid & Subgrid', 'WCAG 2.2 AA', 'Responsive Media'],
  },
  {
    index: '04',
    title: 'Full-Stack Foundations',
    japaneseSub: '基盤拡張',
    summary:
      'Expanding beyond client interfaces into server-rendered architectures, structured data modeling, and production deployment workflows.',
    principles: [
      'Technical SEO implementation, metadata orchestration, and asset optimization',
      'Lazy-loaded media pipelines and on-demand video streaming architecture',
      'Clean API integration patterns with explicit loading, empty, and error states',
    ],
    stack: ['Node.js', 'REST Integration', 'Technical SEO', 'Performance Profiling'],
  },
];
