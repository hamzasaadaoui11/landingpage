export type BlockType =
  | 'hero_showcase'
  | 'heading'
  | 'text'
  | 'image'
  | 'button'
  | 'split'
  | 'gallery'
  | 'features'
  | 'pricing'
  | 'form'
  | 'faq'
  | 'video'
  | 'spacer';

export type PixelEventName =
  | 'None'
  | 'Lead'
  | 'InitiateCheckout'
  | 'Purchase'
  | 'AddToCart'
  | 'ViewContent'
  | 'Contact';

export type TextAlign = 'left' | 'center' | 'right';
export type VerticalPadding = 'none' | 'sm' | 'md' | 'lg';
export type FontFamilyChoice =
  | 'auto'
  | 'ibm_plex_arabic'
  | 'tajawal'
  | 'cairo'
  | 'jakarta';
export type TextDirection = 'auto' | 'rtl' | 'ltr';
export type SurfaceTheme = 'white' | 'royal_blue' | 'slate_dark' | 'ice_blue';

export type FeatureIconName =
  | 'users'
  | 'file'
  | 'pos'
  | 'truck'
  | 'package'
  | 'wallet'
  | 'chart'
  | 'globe'
  | 'clock'
  | 'store'
  | 'briefcase'
  | 'shield'
  | 'smartphone'
  | 'check';

export interface HeroHighlightItem {
  id: string;
  label: string;
  icon: FeatureIconName;
}

export interface HeroShowcaseBlockData {
  brandName: string;
  showBrandHeader: boolean;
  title: string;
  highlightText?: string;
  highlightColor?: string;
  subtitle: string;
  titleSizePx?: number;
  subtitleSizePx?: number;
  theme: 'royal_blue' | 'white' | 'slate_dark';
  visualMode: 'app_devices' | 'image';
  imageSrc: string;
  imageAlt: string;
  desktopScreenSrc?: string;
  mobileScreenSrc?: string;
  mockupCompany?: string;
  mockupRevenue?: string;
  mockupExpenses?: string;
  showCta: boolean;
  ctaLabel: string;
  ctaActionType: 'url' | 'whatsapp' | 'scroll_form' | 'tel';
  ctaUrl: string;
  whatsappPhone: string;
  whatsappMessage: string;
  phoneNumber: string;
  ctaBgColor: string;
  ctaTextColor: string;
  priceHighlight?: string;
  pixelEvent: PixelEventName;
  pixelValue: string;
  pixelCurrency: string;
  highlights: HeroHighlightItem[];
  fontFamily?: FontFamilyChoice;
  dir?: TextDirection;
  paddingY: VerticalPadding;
}

export interface HeadingBlockData {
  text: string;
  highlightText?: string;
  highlightColor?: string;
  level: 'h1' | 'h2' | 'h3';
  align: TextAlign;
  color: string;
  size: 'sm' | 'md' | 'lg' | 'xl';
  fontSizePx?: number;
  fontWeight?: '400' | '500' | '600' | '700' | '800';
  fontFamily?: FontFamilyChoice;
  dir?: TextDirection;
  paddingY: VerticalPadding;
}

export interface TextBlockData {
  content: string;
  align: TextAlign;
  color: string;
  size: 'sm' | 'md' | 'lg';
  fontSizePx?: number;
  maxWidth: 'narrow' | 'medium' | 'full';
  maxWidthPx?: number;
  fontFamily?: FontFamilyChoice;
  dir?: TextDirection;
  paddingY: VerticalPadding;
}

export interface ImageBlockData {
  src: string;
  alt: string;
  caption: string;
  edgeToEdge?: boolean;
  width: '25' | '50' | '75' | '100';
  widthPercent?: number;
  maxHeightPx?: number;
  objectFit?: 'cover' | 'contain';
  align: TextAlign;
  borderRadius: 'none' | 'md' | 'lg' | 'xl';
  aspectRatio: 'auto' | '16:9' | '4:3' | '1:1';
  shadow: 'none' | 'soft';
  linkUrl: string;
  paddingY: VerticalPadding;
}

export interface ButtonBlockData {
  label: string;
  actionType: 'url' | 'whatsapp' | 'scroll_form' | 'tel';
  url: string;
  whatsappPhone: string;
  whatsappMessage: string;
  phoneNumber: string;
  openInNewTab: boolean;
  bgColor: string;
  textColor: string;
  variant: 'solid' | 'outline';
  size: 'sm' | 'md' | 'lg';
  fontSizePx?: number;
  fontFamily?: FontFamilyChoice;
  width: 'auto' | 'full';
  align: TextAlign;
  radius: 'none' | 'md' | 'full';
  icon: 'none' | 'arrow' | 'bag' | 'message' | 'phone' | 'check';
  animated?: boolean;
  subtext?: string;
  pixelEvent: PixelEventName;
  pixelValue: string;
  pixelCurrency: string;
  paddingY: VerticalPadding;
}

export interface SplitBlockData {
  imageSrc: string;
  imageAlt: string;
  imagePosition: 'left' | 'right';
  imageHeightPx?: number;
  title: string;
  titleSizePx?: number;
  body: string;
  bodySizePx?: number;
  fontFamily?: FontFamilyChoice;
  dir?: TextDirection;
  showButton: boolean;
  buttonLabel: string;
  buttonActionType: 'url' | 'whatsapp' | 'scroll_form';
  buttonUrl: string;
  whatsappPhone: string;
  whatsappMessage: string;
  buttonBgColor: string;
  buttonTextColor: string;
  pixelEvent: PixelEventName;
  paddingY: VerticalPadding;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface GalleryBlockData {
  columns: '2' | '3';
  gap: 'sm' | 'md' | 'lg';
  aspectRatio: '4:3' | '1:1' | '16:9';
  maxHeightPx?: number;
  borderRadius: 'none' | 'md' | 'lg';
  items: GalleryItem[];
  paddingY: VerticalPadding;
}

export type FlagCode = 'MA' | 'DZ' | 'TN' | 'EG' | 'LB' | 'FR' | 'GB' | 'AR';

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon?: FeatureIconName;
  tag?: string;
  imageSrc?: string;
  flag?: FlagCode;
}

export interface FeaturesBlockData {
  heading: string;
  highlightText?: string;
  highlightColor?: string;
  subheading?: string;
  headingSizePx?: number;
  itemTitleSizePx?: number;
  itemDescSizePx?: number;
  fontFamily?: FontFamilyChoice;
  dir?: TextDirection;
  columns: '2' | '3' | '4';
  surfaceTheme?: SurfaceTheme;
  cardStyle?: 'numbered' | 'icon_badge' | 'compact' | 'dark_glass' | 'comparison';
  items: FeatureItem[];
  accentColor: string;
  paddingY: VerticalPadding;
}

export interface PricingBlockData {
  heading: string;
  highlightText?: string;
  highlightColor?: string;
  subheading?: string;
  kicker?: string;
  price: string;
  originalPrice?: string;
  periodLabel: string;
  billingNote?: string;
  includedHeading: string;
  features: string[];
  comparisonNote?: string;
  ctaLabel: string;
  ctaActionType: 'url' | 'whatsapp' | 'scroll_form' | 'tel';
  ctaUrl: string;
  whatsappPhone: string;
  whatsappMessage: string;
  phoneNumber: string;
  ctaBgColor: string;
  ctaTextColor: string;
  ctaSubtext?: string;
  surfaceTheme?: SurfaceTheme;
  pixelEvent: PixelEventName;
  pixelValue: string;
  pixelCurrency: string;
  fontFamily?: FontFamilyChoice;
  dir?: TextDirection;
  paddingY: VerticalPadding;
}

export interface FormBlockData {
  heading: string;
  highlightText?: string;
  highlightColor?: string;
  headingSizePx?: number;
  subheading: string;
  subheadingSizePx?: number;
  offerSummaryLabel?: string;
  offerSummaryPrice?: string;
  offerSummaryNote?: string;
  surfaceTheme?: SurfaceTheme;
  visualImageSrc?: string;
  fontFamily?: FontFamilyChoice;
  dir?: TextDirection;
  showName: boolean;
  showPhone: boolean;
  showCity: boolean;
  showEmail: boolean;
  showNote: boolean;
  submitLabel: string;
  submitBgColor: string;
  submitTextColor: string;
  successMessage: string;
  pixelEvent: 'Lead' | 'Purchase' | 'InitiateCheckout';
  pixelValue: string;
  pixelCurrency: string;
  trustItems?: string[];
  paddingY: VerticalPadding;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqBlockData {
  heading: string;
  highlightText?: string;
  highlightColor?: string;
  subheading?: string;
  items: FaqItem[];
  supportTitle?: string;
  supportNote?: string;
  whatsappPhone?: string;
  whatsappMessage?: string;
  whatsappLabel?: string;
  surfaceTheme?: SurfaceTheme;
  pixelEvent?: PixelEventName;
  fontFamily?: FontFamilyChoice;
  dir?: TextDirection;
  paddingY: VerticalPadding;
}

export interface VideoBlockData {
  title: string;
  highlightText?: string;
  highlightColor?: string;
  subtitle?: string;
  url: string;
  aspectRatio: '16:9' | '4:3';
  maxWidth: 'medium' | 'full';
  fontFamily?: FontFamilyChoice;
  dir?: TextDirection;
  paddingY: VerticalPadding;
}

export interface SpacerBlockData {
  height: '16' | '32' | '48' | '64' | '96';
  showDivider: boolean;
  dividerColor: string;
}

export type PageBlock =
  | { id: string; type: 'hero_showcase'; data: HeroShowcaseBlockData }
  | { id: string; type: 'heading'; data: HeadingBlockData }
  | { id: string; type: 'text'; data: TextBlockData }
  | { id: string; type: 'image'; data: ImageBlockData }
  | { id: string; type: 'button'; data: ButtonBlockData }
  | { id: string; type: 'split'; data: SplitBlockData }
  | { id: string; type: 'gallery'; data: GalleryBlockData }
  | { id: string; type: 'features'; data: FeaturesBlockData }
  | { id: string; type: 'pricing'; data: PricingBlockData }
  | { id: string; type: 'form'; data: FormBlockData }
  | { id: string; type: 'faq'; data: FaqBlockData }
  | { id: string; type: 'video'; data: VideoBlockData }
  | { id: string; type: 'spacer'; data: SpacerBlockData };

export interface FacebookPixelEntry {
  id: string;
  name: string;
  pixelId: string;
  enabled: boolean;
  createdAt: string;
}

export interface LandingPage {
  id: string;
  title: string;
  slug: string;
  status: 'published' | 'draft';
  pixelId: string;
  pixelIds?: string[];
  pixelMode?: 'all' | 'custom';
  canvasBg: string;
  maxWidth: '760' | '960' | '1140';
  fontFamily?: FontFamilyChoice;
  dir?: TextDirection;
  seoDescription: string;
  blocks: PageBlock[];
  createdAt: string;
  updatedAt: string;
}

export interface PublicPageResponse {
  page: LandingPage;
  effectivePixelId: string;
  effectivePixelIds: string[];
  brandName: string;
  paymentUrl?: string;
}
