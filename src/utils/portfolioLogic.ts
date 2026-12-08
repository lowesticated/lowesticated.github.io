export type IntroPhase = 'initial' | 'steering' | 'extracting' | 'settled';

export type ThemeMode = 'light' | 'dark';

export type ReceiptMode = 'work' | 'off-duty';

export type ProjectCategory = 'All' | 'Figma' | 'Canva' | 'Research & Testing';

export interface ProjectMediaItem {
  src: string;
  label: string;
  caption: string;
}

export interface ProjectExternalLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  indexNumber: string;
  title: string;
  roleLabel: string;
  shortDescription: string;
  category: Exclude<ProjectCategory, 'All'>;
  placeholderHint: string;
  placeholderAspect: 'landscape' | 'portrait' | 'wide';
  cardLayout?: 'single' | 'editorial-collage';
  gallery: ProjectMediaItem[];
  externalLink?: ProjectExternalLink;
  responsibilities: string[];
  tools: string[];
  overview: string;
  processNotes: {
    label: string;
    detail: string;
  }[];
}

export interface CertificateItem {
  id: string;
  indexNumber: string;
  title: string;
  certificateType: string;
  issuerLabel: string;
  dateLabel: string;
  certificateNumber?: string;
  description: string;
  previewImage: string;
  pdfUrl: string;
}

export interface RectBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface FlightTransform {
  x: number;
  y: number;
  scale: number;
}

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const INTRO_TIMINGS = {
  steeringStartMs: 650,
  extractingStartMs: 2550,
  settledStartMs: 3800,
} as const;

/**
 * Exact normalized bounding boxes measured from public/assets/aistudio/portfolyow_6d00196c.png
 * so every letter and the steering wheel O match the uploaded artwork's exact proportions.
 */
export const WORDMARK_LAYOUT = {
  aspectRatio: 993 / 307,
  j: { leftPct: 0, topPct: 0, widthPct: 10.8761, heightPct: 45.2769 },
  uliana: { leftPct: 15.005, topPct: 0, widthPct: 84.8943, heightPct: 45.2769 },
  l2: { leftPct: 4.3303, topPct: 51.1401, widthPct: 12.0846, heightPct: 44.9511 },
  wheel: { leftPct: 16.3142, topPct: 48.5342, widthPct: 15.9114, heightPct: 51.4658 },
  uise: { leftPct: 37.3615, topPct: 51.1401, widthPct: 62.6385, heightPct: 44.9511 },
} as const;

export function getIntroPhase(elapsedMs: number, skipToEnd = false): IntroPhase {
  if (skipToEnd || elapsedMs >= INTRO_TIMINGS.settledStartMs) {
    return 'settled';
  }
  if (elapsedMs >= INTRO_TIMINGS.extractingStartMs) {
    return 'extracting';
  }
  if (elapsedMs >= INTRO_TIMINGS.steeringStartMs) {
    return 'steering';
  }
  return 'initial';
}

export function toggleThemeMode(current: ThemeMode): ThemeMode {
  return current === 'light' ? 'dark' : 'light';
}

export function toggleReceiptMode(current: ReceiptMode): ReceiptMode {
  return current === 'work' ? 'off-duty' : 'work';
}

/**
 * Computes the center-to-center translation and uniform scale transform needed to fly
 * a glyph from its initial centered wordmark rect to its target upper-left JO logo rect.
 */
export function computeGlyphFlight(source: RectBox, target: RectBox): FlightTransform {
  if (source.width <= 0 || source.height <= 0 || target.width <= 0 || target.height <= 0) {
    return { x: 0, y: 0, scale: 1 };
  }
  const sourceCx = source.left + source.width / 2;
  const sourceCy = source.top + source.height / 2;
  const targetCx = target.left + target.width / 2;
  const targetCy = target.top + target.height / 2;

  const scale = target.height / source.height;
  return {
    x: Number((targetCx - sourceCx).toFixed(2)),
    y: Number((targetCy - sourceCy).toFixed(2)),
    scale: Number(scale.toFixed(4)),
  };
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getAdjacentProjectId(
  projects: ProjectItem[],
  currentId: string,
  direction: 'prev' | 'next'
): string | null {
  if (projects.length === 0) return null;
  const index = projects.findIndex((p) => p.id === currentId);
  if (index === -1) return projects[0].id;
  const delta = direction === 'next' ? 1 : -1;
  const nextIndex = (index + delta + projects.length) % projects.length;
  return projects[nextIndex].id;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (message.length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).';
  }

  return errors;
}

export function hasFormErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
