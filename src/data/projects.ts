import type { CertificateItem, ProjectItem } from '../utils/portfolioLogic';

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'figma-website-prototype',
    indexNumber: '01',
    title: 'Bankify Prototype',
    roleLabel: 'Figma Website Prototype',
    shortDescription:
      'A digital banking website prototype created in Figma featuring a landing hero, service directory, and credit card comparison screens.',
    category: 'Figma',
    placeholderHint: 'Bankify Prototype screens',
    placeholderAspect: 'wide',
    cardLayout: 'single',
    gallery: [
      {
        src: '/assets/aistudio/bankify_prototype_home_page_acf6f393.png',
        label: 'Home Page',
        caption:
          'Main landing screen with top navigation, monochrome ATM hero banner, and quick-access banking service cards.',
      },
      {
        src: '/assets/aistudio/bankify_prototype_services_offered_page_0a65a8b6.png',
        label: 'Services Offered',
        caption:
          'Credit Cards showcase highlighting Bankify Student, Business, and Premium card tiers with clickable application prompts.',
      },
    ],
    externalLink: {
      label: 'Open in Figma',
      url: 'https://www.figma.com/proto/qG1qiRsLricgdL8IyGkWsm/Bankify-Prototype?node-id=1-2&t=0VbI1Vk28Kvl5i8N-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2',
    },
    responsibilities: [
      'Designed the Bankify home page and services offered screens in Figma',
      'Practiced arranging navigation, hero banners, and card-based service sections',
      'Built clickable screen transitions so visitors can explore the prototype flow',
      'Referenced real banking web layouts to keep structure and spacing clean',
    ],
    tools: ['Figma'],
    overview:
      'Bankify is a hands-on beginner website prototype I created in Figma. It includes a clean landing page for digital banking services alongside a dedicated Credit Cards screen comparing Student, Business, and Premium card options.',
    processNotes: [
      {
        label: '01. Page Outline',
        detail:
          'Mapped out core sections including navigation, hero banner, service cards, and credit card tiers.',
      },
      {
        label: '02. Framing in Figma',
        detail:
          'Built desktop page frames, customized card visuals, and organized spacing at a beginner level.',
      },
      {
        label: '03. Clickable Flow',
        detail:
          'Linked navigation items and action buttons so the prototype can be clicked through directly in Figma.',
      },
    ],
  },
  {
    id: 'canva-magazine',
    indexNumber: '02',
    title: 'Canva Magazine & Zines',
    roleLabel: 'Editorial Cover & Printable Zine Collection',
    shortDescription:
      'A magazine front cover ("Awaken: Voices of Change") and a collection of foldable 8-panel scrapbook and music zines created in Canva.',
    category: 'Canva',
    placeholderHint: 'Canva magazine cover and zine collection',
    placeholderAspect: 'landscape',
    cardLayout: 'editorial-collage',
    gallery: [
      {
        src: '/assets/aistudio/magazine_2c3f5332.png',
        label: 'Magazine Cover — Awaken',
        caption:
          'Front cover for "Awaken: Voices of Change" (Social Awareness · March 2025 · Issue No. 3) designed in Canva.',
      },
      {
        src: '/assets/aistudio/zine1_bb3148cb.png',
        label: 'Zine 01 — Happy with You',
        caption:
          'Foldable 8-panel scrapbook zine ("Love in Every Flip" · 07-11-25) combining photo strips, torn paper textures, and checkered frames.',
      },
      {
        src: '/assets/aistudio/zine2_e575373a.png',
        label: 'Zine 02 — This Song Made Me Think of You',
        caption:
          '8-panel song-lyric zine sheet pairing expressive display typography with a painted heart cover and curated playlist tracklist.',
      },
      {
        src: '/assets/aistudio/zine3_5d533269.png',
        label: 'Zine 03 — Happy 14th Scrapbook',
        caption:
          '8-panel collage zine laid out for print folding, featuring polaroid cutouts, vinyl soundtrack art, and handwritten notes.',
      },
    ],
    responsibilities: [
      'Designed the "Awaken: Voices of Change" magazine front cover in Canva',
      'Laid out a collection of foldable 8-panel personal zines for print',
      'Customized templates, typography, photo cutouts, and paper textures',
      'Worked from editorial and scrapbook references to keep each piece cohesive',
    ],
    tools: ['Canva', 'Basic Graphic Design'],
    overview:
      'A collection of editorial and print layouts created in Canva—including the "Awaken: Voices of Change" social awareness magazine cover and three foldable 8-panel zines blending photos, lyrics, and scrapbook textures.',
    processNotes: [
      {
        label: '01. References & Concept',
        detail:
          'Collected magazine cover and printable 8-panel zine inspirations before setting up each Canva canvas.',
      },
      {
        label: '02. Layout & Collage',
        detail:
          'Customized templates, layered paper textures, arranged upside-down folding panels, and framed photography.',
      },
      {
        label: '03. Visual Cohesion',
        detail:
          'Balanced color palettes, display headlines, and margins so every cover and folded page reads cleanly.',
      },
    ],
  },
  {
    id: 'bloomhub-system',
    indexNumber: '03',
    title: 'BloomHub System',
    roleLabel: 'Lead Researcher & Basic System Tester',
    shortDescription:
      'Live floral e-commerce portal (Annsthetic Flowers) where I served as lead researcher and helped test buttons, features, responsiveness, and bugs.',
    category: 'Research & Testing',
    placeholderHint: 'BloomHub landing page screenshot',
    placeholderAspect: 'wide',
    cardLayout: 'single',
    gallery: [
      {
        src: '/assets/aistudio/bloomhub_landing_page_05d2bb91.png',
        label: 'Landing Page',
        caption:
          'Live BloomHub portal landing page for Annsthetic Flowers—featuring catalog browsing, custom bouquets, order tracking, and sign-in.',
      },
    ],
    externalLink: {
      label: 'Visit Live Site',
      url: 'https://bloomhub.shop/portal/index.php',
    },
    responsibilities: [
      'Served as the lead researcher for the project',
      'Helped test the live system across core pages and user actions',
      'Checked whether buttons and features worked properly',
      'Checked screen responsiveness across different device widths',
      'Identified and reported bugs or broken parts for the team to fix',
    ],
    tools: ['System Research', 'Manual Feature Testing', 'Responsiveness Checks'],
    overview:
      'I contributed to the BloomHub system team through research and basic system testing rather than programming or main development. My focus was leading the research and catching broken buttons, layout issues, and unexpected behavior across the live portal.',
    processNotes: [
      {
        label: '01. Lead Research',
        detail:
          'Compiled references and background research to support the project direction.',
      },
      {
        label: '02. Feature Checks',
        detail:
          'Tested navigation links, catalog buttons, and portal features to confirm everything worked as intended.',
      },
      {
        label: '03. Responsiveness & Bugs',
        detail:
          'Checked layouts across screen sizes and reported bugs or parts that did not behave properly.',
      },
    ],
  },
];

export interface SkillCard {
  id: string;
  name: string;
  level: string;
  summary: string;
  details: string[];
}

export const ACTUAL_SKILLS: SkillCard[] = [
  {
    id: 'canva',
    name: 'Canva',
    level: 'Template Editing & Layouts',
    summary:
      'Customizing existing templates, building layouts, and creating materials such as magazines, zines, and brochures.',
    details: [
      'Adapting existing templates to fit content and visual themes',
      'Putting together organized layouts like magazines, zines, and brochures',
      'Using design references and inspirations to keep work neat and clear',
    ],
  },
  {
    id: 'figma',
    name: 'Figma',
    level: 'Beginner Level',
    summary:
      'Beginner hands-on experience creating website prototypes like Bankify and practicing clean screen layouts.',
    details: [
      'Building basic website prototypes to practice page structure',
      'Connecting simple frames and navigation flows between screens',
      'Continuously practicing and learning more of Figma step by step',
    ],
  },
  {
    id: 'graphic-design',
    name: 'Basic Graphic Design',
    level: 'Foundational Practice',
    summary:
      'Simple graphic design tasks—mainly through Canva—focused on clean spacing and visual order.',
    details: [
      'Balancing typography, color choices, and clean alignment',
      'Studying visual references thoughtfully to improve layout decisions',
      'Growing steadily through hands-on student projects',
    ],
  },
];

export const BLOOMHUB_EXPERIENCE = {
  project: 'BloomHub System',
  role: 'Lead Researcher & Basic System Tester',
  honestNote:
    'Contributed through research and hands-on testing rather than programming or main system development.',
  responsibilities: [
    'Served as the lead researcher for the project.',
    'Helped test the system during development.',
    'Checked whether buttons and features worked properly.',
    'Checked whether screens and layouts were responsive.',
    'Identified and reported bugs or parts that did not function as expected.',
  ],
};

export const E_CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-figma-101-part-1',
    indexNumber: '01',
    title: 'Figma 101: Introductory Workshop on UX Design (Part 1)',
    certificateType: '2-Hour Training · TechTalks Thursday',
    issuerLabel: 'DICT Region V — Camarines Sur (ILCDB)',
    dateLabel: 'March 14, 2024',
    certificateNumber: '2024-TPWEB1426',
    description:
      'Certificate of participation for completing Part 1 of the DICT Tech4ED DTC Initiative introductory UX design workshop in Figma.',
    previewImage: '/assets/certificates/cert-figma-101-p1.png',
    pdfUrl:
      '/assets/aistudio/JULIANA_LOUISE_G._OLA_O_-_Figma_101_P1_Cert_of_Participation_sgd__b927ddaf.pdf',
  },
  {
    id: 'cert-figma-101-part-2',
    indexNumber: '02',
    title: 'Figma 101: Introductory Workshop on UX Design (Part 2)',
    certificateType: '2-Hour Training · TechTalks Thursday',
    issuerLabel: 'DICT Region V — Camarines Sur (ILCDB)',
    dateLabel: 'March 21, 2024',
    certificateNumber: '2024-TPWEB2230',
    description:
      'Certificate of participation for completing Part 2 of the DICT Tech4ED DTC Initiative introductory UX design workshop in Figma.',
    previewImage: '/assets/certificates/cert-figma-101-p2.png',
    pdfUrl:
      '/assets/aistudio/JULIANA_LOUISE_G._OLA_O_-_Figma_101_P2_Cert_of_Participation_sgd__9ce66133.pdf',
  },
  {
    id: 'cert-dict-upskilling-privacy',
    indexNumber: '03',
    title: 'Upskilling in the 21st Century with Secure Data Privacy',
    certificateType: '4-Hour Webinar',
    issuerLabel: 'DICT Region 2',
    dateLabel: 'February 8, 2025',
    description:
      'Certificate of participation for attending the 4-hour DICT Region 2 webinar on 21st-century upskilling and secure data privacy.',
    previewImage: '/assets/certificates/cert-dict-upskilling.png',
    pdfUrl: '/assets/aistudio/Juliana_Louise_Ola_o_e-cert_upskilling__6f0e5d71.pdf',
  },
];
