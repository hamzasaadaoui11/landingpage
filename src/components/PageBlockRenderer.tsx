import {useState, type FormEvent, type ReactNode} from 'react';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  Globe,
  MessageCircle,
  Package,
  Phone,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Store,
  Truck,
  Users,
  Video,
  Wallet,
  XCircle,
} from 'lucide-react';
import type {
  ButtonBlockData,
  FaqBlockData,
  FeatureIconName,
  FlagCode,
  FormBlockData,
  PageBlock,
  TextAlign,
  VerticalPadding,
} from '../types/builder';
import {
  buildWhatsAppUrl,
  extractVideoEmbedUrl,
  isSafeUrl,
  resolveFontFamilyCss,
} from '../utils/blockDefaults';
import {trackFacebookEvent} from '../utils/pixel';
import {ResilientImage} from './ResilientImage';

interface PageBlockRendererProps {
  block: PageBlock;
  pageId: string;
  effectivePixelId: string;
  effectivePixelIds?: string[];
  paymentUrl?: string;
  isEditor?: boolean;
  viewportMode?: 'desktop' | 'tablet' | 'mobile';
  fullBleed?: boolean;
  innerContainerClass?: string;
}

const PADDING_MAP: Record<VerticalPadding, string> = {
  none: 'py-0',
  sm: 'py-2.5 sm:py-3',
  md: 'py-4 sm:py-6',
  lg: 'py-6 sm:py-9',
};

const ALIGN_TEXT_MAP: Record<TextAlign, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

const ALIGN_FLEX_MAP: Record<TextAlign, string> = {
  left: 'justify-start',
  center: 'justify-center',
  right: 'justify-end',
};

const ROYAL_BLUE_BG =
  'linear-gradient(155deg, #03153D 0%, #072F7D 52%, #041A4B 100%)';

function getCustomFontSize(
  px: number | undefined,
  isMobileView: boolean,
): string | undefined {
  if (!px || Number.isNaN(px)) {
    return undefined;
  }
  const clamped = Math.max(10, Math.min(120, px));
  if (isMobileView) {
    const mobilePx =
      clamped <= 40 ? clamped : Math.round(40 + (clamped - 40) * 0.35);
    return `${mobilePx}px`;
  }
  if (clamped <= 32) {
    return `${clamped}px`;
  }
  return `clamp(${Math.round(clamped * 0.6)}px, 5.5vw, ${clamped}px)`;
}

function renderHighlightedText(
  text: string,
  highlightText?: string,
  highlightColor?: string,
): ReactNode {
  const needle = (highlightText || '').trim();
  if (!needle) {
    return text;
  }
  const idx = text.indexOf(needle);
  if (idx === -1) {
    return text;
  }
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + needle.length);
  const after = text.slice(idx + needle.length);
  return (
    <>
      {before}
      <span style={{color: highlightColor || '#10B981'}}>{match}</span>
      {after}
    </>
  );
}

function FeatureLucideIcon({
  icon,
  className = 'w-5 h-5',
}: {
  icon?: FeatureIconName;
  className?: string;
}) {
  switch (icon) {
    case 'users':
      return <Users className={className} />;
    case 'file':
      return <FileText className={className} />;
    case 'pos':
      return <ShoppingCart className={className} />;
    case 'truck':
      return <Truck className={className} />;
    case 'package':
      return <Package className={className} />;
    case 'wallet':
      return <Wallet className={className} />;
    case 'chart':
      return <BarChart3 className={className} />;
    case 'globe':
      return <Globe className={className} />;
    case 'clock':
      return <Clock className={className} />;
    case 'store':
      return <Store className={className} />;
    case 'briefcase':
      return <Briefcase className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'smartphone':
      return <Smartphone className={className} />;
    default:
      return <Check className={className} />;
  }
}

function ButtonIcon({icon}: {icon: ButtonBlockData['icon']}) {
  switch (icon) {
    case 'arrow':
      return <ArrowRight className="w-4 h-4 shrink-0" />;
    case 'bag':
      return <ShoppingBag className="w-4 h-4 shrink-0" />;
    case 'message':
      return <MessageCircle className="w-4 h-4 shrink-0" />;
    case 'phone':
      return <Phone className="w-4 h-4 shrink-0" />;
    case 'check':
      return <Check className="w-4 h-4 shrink-0" />;
    default:
      return null;
  }
}

function resolveFlagCode(flag?: FlagCode, tag?: string): FlagCode | null {
  if (flag) {
    return flag;
  }
  const t = (tag || '').toUpperCase().trim();
  if (t.includes('MAD') || t === 'MA') return 'MA';
  if (t.includes('DZD') || t === 'DZ') return 'DZ';
  if (t.includes('TND') || t === 'TN') return 'TN';
  if (t.includes('EGP') || t === 'EG') return 'EG';
  if (t.includes('LBP') || t === 'LB') return 'LB';
  if (t === 'FR') return 'FR';
  if (t === 'EN' || t === 'GB' || t === 'UK') return 'GB';
  if (t.includes('AR') || t.includes('ض')) return 'AR';
  return null;
}

function CountryFlagSvg({
  code,
  shape = 'rect',
  size = 'md',
}: {
  code: FlagCode;
  shape?: 'rect' | 'circle';
  size?: 'sm' | 'md';
}) {
  const frameClass =
    size === 'sm'
      ? 'w-5 h-3.5 rounded-[2px] overflow-hidden ring-1 ring-slate-900/10 shrink-0'
      : shape === 'circle'
        ? 'w-12 h-12 rounded-full overflow-hidden shadow-md ring-2 ring-slate-200/90 shrink-0'
        : 'w-14 h-10 rounded-lg overflow-hidden shadow-md ring-1 ring-slate-900/10 shrink-0';

  if (code === 'AR') {
    return (
      <div
        className={
          size === 'sm'
            ? 'w-5 h-3.5 rounded-[2px] bg-emerald-600 text-white shrink-0 flex items-center justify-center font-black text-[9px] leading-none select-none'
            : shape === 'circle'
              ? 'w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-md ring-2 ring-emerald-200/80 shrink-0 flex items-center justify-center font-black text-2xl leading-none select-none'
              : 'w-14 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-md shrink-0 flex items-center justify-center font-black text-xl leading-none select-none'
        }
        aria-label="العربية"
      >
        ض
      </div>
    );
  }

  return (
    <div className={frameClass} aria-label={code}>
      {code === 'MA' && (
        <svg
          viewBox="0 0 60 40"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full block"
        >
          <rect width="60" height="40" fill="#C1272D" />
          <path
            d="M30 11.2 L32.2 18 L39.4 18 L33.6 22.2 L35.8 29 L30 24.8 L24.2 29 L26.4 22.2 L20.6 18 L27.8 18 Z"
            fill="none"
            stroke="#006233"
            strokeWidth="2.1"
            strokeLinejoin="miter"
          />
        </svg>
      )}
      {code === 'DZ' && (
        <svg
          viewBox="0 0 60 40"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full block"
        >
          <rect width="30" height="40" fill="#006233" />
          <rect x="30" width="30" height="40" fill="#FFFFFF" />
          <path
            d="M33.2 11.6 A9.5 9.5 0 1 0 33.2 28.4 A7.6 7.6 0 1 1 33.2 11.6 Z"
            fill="#D21034"
          />
          <polygon
            points="35.6,16.5 36.8,19.3 39.8,19.5 37.5,21.4 38.2,24.3 35.6,22.7 33,24.3 33.7,21.4 31.4,19.5 34.4,19.3"
            fill="#D21034"
          />
        </svg>
      )}
      {code === 'TN' && (
        <svg
          viewBox="0 0 60 40"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full block"
        >
          <rect width="60" height="40" fill="#E70013" />
          <circle cx="30" cy="20" r="10.5" fill="#FFFFFF" />
          <circle cx="30.8" cy="20" r="7.2" fill="#E70013" />
          <circle cx="32.8" cy="20" r="5.8" fill="#FFFFFF" />
          <polygon
            points="32.4,16.5 33.5,19 36.2,19.2 34.1,20.9 34.8,23.5 32.4,22.1 30.1,23.5 30.8,20.9 28.7,19.2 31.4,19"
            fill="#E70013"
          />
        </svg>
      )}
      {code === 'EG' && (
        <svg
          viewBox="0 0 60 40"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full block"
        >
          <rect width="60" height="13.34" fill="#CE1126" />
          <rect y="13.34" width="60" height="13.34" fill="#FFFFFF" />
          <rect y="26.68" width="60" height="13.32" fill="#000000" />
          <path
            d="M30 15.2 L32.8 18 L32 23.6 L30 24.8 L28 23.6 L27.2 18 Z M26 18.2 L34 18.2 L33.2 22 L26.8 22 Z"
            fill="#C09300"
          />
        </svg>
      )}
      {code === 'LB' && (
        <svg
          viewBox="0 0 60 40"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full block"
        >
          <rect width="60" height="10" fill="#ED1C24" />
          <rect y="10" width="60" height="20" fill="#FFFFFF" />
          <rect y="30" width="60" height="10" fill="#ED1C24" />
          <path
            d="M30 11.4 L32.1 14.8 L30.9 14.8 L33.7 18.3 L31.7 18.3 L35 22.1 L32.2 22.1 L35.6 25.4 L31.2 25.4 L31.2 28.4 L28.8 28.4 L28.8 25.4 L24.4 25.4 L27.8 22.1 L25 22.1 L28.3 18.3 L26.3 18.3 L29.1 14.8 L27.9 14.8 Z"
            fill="#00A651"
          />
        </svg>
      )}
      {code === 'FR' && (
        <svg
          viewBox={shape === 'circle' ? '0 0 45 45' : '0 0 60 40'}
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full block"
        >
          {shape === 'circle' ? (
            <>
              <rect width="15" height="45" fill="#002395" />
              <rect x="15" width="15" height="45" fill="#FFFFFF" />
              <rect x="30" width="15" height="45" fill="#ED2939" />
            </>
          ) : (
            <>
              <rect width="20" height="40" fill="#002395" />
              <rect x="20" width="20" height="40" fill="#FFFFFF" />
              <rect x="40" width="20" height="40" fill="#ED2939" />
            </>
          )}
        </svg>
      )}
      {code === 'GB' && (
        <svg
          viewBox="0 0 60 40"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full block"
        >
          <rect width="60" height="40" fill="#012169" />
          <path d="M0 0 L60 40 M60 0 L0 40" stroke="#FFFFFF" strokeWidth="8" />
          <path d="M0 0 L60 40 M60 0 L0 40" stroke="#C8102E" strokeWidth="4.2" />
          <path d="M30 0 V40 M0 20 H60" stroke="#FFFFFF" strokeWidth="12" />
          <path d="M30 0 V40 M0 20 H60" stroke="#C8102E" strokeWidth="7" />
        </svg>
      )}
    </div>
  );
}

function ModuleMiniPreview({icon}: {icon?: FeatureIconName}) {
  if (icon === 'chart') {
    return (
      <div className="mt-3 rounded-lg bg-[#04163D] border border-cyan-400/20 p-2.5" dir="ltr">
        <div className="flex items-center justify-between text-[9px] text-cyan-200/80 mb-1.5">
          <span>Revenus</span>
          <span className="text-[#14E0B8] font-mono font-bold">+34%</span>
        </div>
        <div className="h-7 flex items-end gap-1">
          {[35, 52, 44, 68, 62, 85, 100].map((h, i) => (
            <div
              key={i}
              style={{height: `${h}%`}}
              className="flex-1 rounded-t-xs bg-gradient-to-t from-emerald-500 to-[#14E0B8]"
            />
          ))}
        </div>
      </div>
    );
  }
  if (icon === 'file' || icon === 'briefcase') {
    return (
      <div className="mt-3 rounded-lg bg-[#04163D] border border-cyan-400/20 p-2.5 space-y-1.5" dir="ltr">
        <div className="flex items-center justify-between text-[9px]">
          <span className="font-mono text-white font-semibold">
            {icon === 'briefcase' ? 'BL-2026-041' : 'FAC-2026-018'}
          </span>
          <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-[#14E0B8] font-bold">
            {icon === 'briefcase' ? 'Livré' : 'PDF'}
          </span>
        </div>
        <div className="flex items-center justify-between text-[9px] text-blue-200/75">
          <span>ATLAS DISTRIB</span>
          <span className="font-mono tabular-nums text-white">4,850 MAD</span>
        </div>
      </div>
    );
  }
  if (icon === 'pos') {
    return (
      <div className="mt-3 rounded-lg bg-[#04163D] border border-cyan-400/20 p-2 grid grid-cols-3 gap-1.5" dir="ltr">
        {['Produit A', 'Produit B', 'Total'].map((label, i) => (
          <div
            key={label}
            className={`rounded px-1.5 py-1 text-center text-[8px] font-bold ${
              i === 2
                ? 'bg-emerald-500 text-white'
                : 'bg-white/10 text-blue-100'
            }`}
          >
            {label}
          </div>
        ))}
      </div>
    );
  }
  if (icon === 'wallet') {
    return (
      <div className="mt-3 rounded-lg bg-[#04163D] border border-cyan-400/20 p-2.5 space-y-1" dir="ltr">
        <div className="flex items-center justify-between text-[9px]">
          <span className="text-blue-200/80">FAC-001</span>
          <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-[#14E0B8] font-bold">Payé</span>
        </div>
        <div className="flex items-center justify-between text-[9px]">
          <span className="text-blue-200/80">FAC-002</span>
          <span className="px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 font-bold">En cours</span>
        </div>
      </div>
    );
  }
  return (
    <div className="mt-3 rounded-lg bg-[#04163D] border border-cyan-400/20 p-2.5 space-y-1.5" dir="ltr">
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-[#14E0B8]" />
        <div className="h-1.5 flex-1 rounded-full bg-white/20" />
        <span className="text-[8px] font-mono text-[#14E0B8]">OK</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-cyan-400/70" />
        <div className="h-1.5 w-2/3 rounded-full bg-white/15" />
      </div>
    </div>
  );
}

function FormBlockView({
  data,
  pageId,
  effectivePixelId,
  effectivePixelIds,
  isEditor,
  isMobileView,
  fullBleed,
  innerContainerClass,
}: {
  data: FormBlockData;
  pageId: string;
  effectivePixelId: string;
  effectivePixelIds?: string[];
  isEditor?: boolean;
  isMobileView?: boolean;
  fullBleed?: boolean;
  innerContainerClass?: string;
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isRtl = data.dir === 'rtl';

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (isEditor) {
      return;
    }
    setError('');
    if (!name.trim() && !phone.trim() && !email.trim()) {
      setError(
        isRtl
          ? 'المرجو إدخال الاسم أو رقم الهاتف للتواصل معك.'
          : 'Veuillez remplir vos coordonnées.',
      );
      return;
    }
    setSubmitting(true);
    trackFacebookEvent(
      effectivePixelIds && effectivePixelIds.length > 0
        ? effectivePixelIds
        : effectivePixelId,
      data.pixelEvent,
      data.pixelValue,
      data.pixelCurrency,
    );
    setSubmitted(true);
    setSubmitting(false);
  }

  const paddingClass = isMobileView
    ? {none: 'py-0', sm: 'py-2', md: 'py-4', lg: 'py-5'}[data.paddingY]
    : PADDING_MAP[data.paddingY];

  const blockFont = resolveFontFamilyCss(data.fontFamily);
  const isRoyal = data.surfaceTheme === 'royal_blue';

  const cardInner = (
    <div
      className={`max-w-lg mx-auto bg-white border border-slate-200 rounded-2xl shadow-xl ${
        isMobileView ? 'p-4' : 'p-6 sm:p-8'
      }`}
    >
      {!isRoyal && (
        <>
          <h3
            style={{
              fontSize: getCustomFontSize(data.headingSizePx, Boolean(isMobileView)),
              fontFamily: blockFont,
            }}
            className={`font-extrabold text-slate-900 text-center text-balance ${
              isMobileView ? 'text-lg' : 'text-xl sm:text-2xl'
            }`}
          >
            {renderHighlightedText(
              data.heading,
              data.highlightText,
              data.highlightColor || '#059669',
            )}
          </h3>
          {data.subheading && (
            <p
              style={{
                fontSize: getCustomFontSize(data.subheadingSizePx, Boolean(isMobileView)),
              }}
              className="mt-1.5 sm:mt-2 text-sm text-slate-600 text-center"
            >
              {data.subheading}
            </p>
          )}
        </>
      )}

      {data.offerSummaryPrice && (
        <div className="mb-5 pb-4 border-b border-slate-200 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-extrabold text-slate-900">
              {data.offerSummaryLabel || 'النسخة الكاملة مدى الحياة'}
            </p>
            {data.offerSummaryNote && (
              <p className="mt-0.5 text-xs text-slate-500">{data.offerSummaryNote}</p>
            )}
          </div>
          <div className="shrink-0 text-end" dir="ltr">
            <span className="text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-[#059669] leading-none">
              {data.offerSummaryPrice}
            </span>
          </div>
        </div>
      )}

      {submitted ? (
        <div className="py-5 px-4 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
          <CheckCircle2 className="w-9 h-9 text-emerald-600 mx-auto mb-2" />
          <p className="text-sm font-semibold text-emerald-950">{data.successMessage}</p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setPhone('');
              setCity('');
              setEmail('');
              setNote('');
            }}
            className="mt-3 text-xs font-semibold text-emerald-700 underline hover:text-emerald-900 cursor-pointer"
          >
            {isRtl ? 'إرسال طلب آخر' : 'Envoyer une autre demande'}
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className={`${isRoyal ? '' : 'mt-5 sm:mt-6'} space-y-3.5 sm:space-y-4`}
        >
          {data.showName && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {isRtl ? 'الاسم الكامل' : 'Nom complet'}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isRtl ? 'مثال: ياسين بناني' : 'Ex: Yassine Bennani'}
                disabled={isEditor}
                className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
              />
            </div>
          )}
          {data.showPhone && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {isRtl ? 'رقم الهاتف / واتساب' : 'Téléphone / WhatsApp'}
              </label>
              <input
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={isRtl ? '06 12 34 56 78' : 'Ex: 06 12 34 56 78'}
                disabled={isEditor}
                className={`w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 ${
                  isRtl ? 'text-right' : ''
                }`}
              />
            </div>
          )}
          {data.showCity && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {isRtl ? 'المدينة' : 'Ville / Adresse'}
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder={isRtl ? 'مثال: الدار البيضاء، الرباط، مراكش...' : 'Ex: Casablanca'}
                disabled={isEditor}
                className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
              />
            </div>
          )}
          {data.showEmail && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {isRtl ? 'البريد الإلكتروني' : 'Email'}
              </label>
              <input
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="exemple@email.com"
                disabled={isEditor}
                className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
              />
            </div>
          )}
          {data.showNote && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {isRtl ? 'نوع النشاط التجاري (اختياري)' : 'Note / Activité'}
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={
                  isRtl
                    ? 'مثال: محل تجاري / توزيع / شركة...'
                    : 'Ex: Commerce / Distribution / Société...'
                }
                disabled={isEditor}
                className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
              />
            </div>
          )}

          {error && <p className="text-xs font-medium text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={submitting || isEditor}
            style={{
              backgroundColor: data.submitBgColor || '#10B981',
              color: data.submitTextColor || '#FFFFFF',
            }}
            className="w-full py-3.5 px-6 rounded-full text-sm sm:text-base font-bold transition-all hover:opacity-95 active:scale-[0.99] disabled:opacity-70 cursor-pointer shadow-md"
          >
            {submitting
              ? isRtl
                ? 'جاري إرسال طلبك...'
                : 'Envoi en cours...'
              : data.submitLabel}
          </button>
        </form>
      )}
    </div>
  );

  const hasVisualSide = Boolean(isRoyal && data.visualImageSrc && !isMobileView);

  return (
    <div id="order-form" dir={data.dir || 'auto'} style={{fontFamily: blockFont}} className={paddingClass}>
      {isRoyal ? (
        <section
          style={{background: ROYAL_BLUE_BG}}
          className={`${
            fullBleed
              ? `w-full ${isMobileView ? 'py-10 px-4' : 'py-14 sm:py-20'}`
              : `rounded-2xl sm:rounded-3xl ${isMobileView ? 'p-5' : 'p-6 sm:p-12'}`
          }`}
        >
          <div className={fullBleed ? innerContainerClass || 'max-w-[1140px] mx-auto px-4 sm:px-8' : ''}>
            {hasVisualSide ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <div className="text-center lg:text-start">
                    <h3
                      style={{
                        fontSize: getCustomFontSize(data.headingSizePx, Boolean(isMobileView)),
                        fontFamily: blockFont,
                      }}
                      className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight text-balance leading-[1.18]"
                    >
                      {renderHighlightedText(
                        data.heading,
                        data.highlightText,
                        data.highlightColor || '#14E0B8',
                      )}
                    </h3>
                    {data.subheading && (
                      <p
                        style={{
                          fontSize: getCustomFontSize(data.subheadingSizePx, Boolean(isMobileView)),
                        }}
                        className="mt-3 text-sm sm:text-base text-blue-100/90 leading-relaxed"
                      >
                        {data.subheading}
                      </p>
                    )}
                  </div>

                  <div className="relative rounded-2xl overflow-hidden border border-cyan-400/35 shadow-2xl">
                    <ResilientImage
                      src={data.visualImageSrc!}
                      alt={data.heading}
                      className="w-full aspect-[16/10] object-cover object-top block"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#03153D]/85 via-transparent to-transparent" />
                    <div
                      dir="ltr"
                      className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 bg-[#041A4B]/90 backdrop-blur-sm border border-cyan-400/35 rounded-xl px-3.5 py-2.5 text-white"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-8 h-8 rounded-lg bg-[#14E0B8]/20 text-[#14E0B8] flex items-center justify-center shrink-0">
                          <FileText className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[11px] font-extrabold truncate">FacturaGo Mobile & PC</p>
                          <p className="text-[10px] text-cyan-200/80 truncate">ATLAS PRO DISTRIB SARL</p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-xs font-extrabold font-mono tabular-nums text-[#14E0B8]">
                          77,692.80 MAD
                        </p>
                        <p className="text-[9px] text-blue-200/80">Chiffre d’affaires</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6">{cardInner}</div>
              </div>
            ) : (
              <>
                <div className="max-w-2xl mx-auto text-center mb-7 sm:mb-9">
                  <h3
                    style={{
                      fontSize: getCustomFontSize(data.headingSizePx, Boolean(isMobileView)),
                      fontFamily: blockFont,
                    }}
                    className={`font-extrabold text-white tracking-tight text-balance ${
                      isMobileView ? 'text-2xl' : 'text-2xl sm:text-4xl'
                    }`}
                  >
                    {renderHighlightedText(
                      data.heading,
                      data.highlightText,
                      data.highlightColor || '#14E0B8',
                    )}
                  </h3>
                  {data.subheading && (
                    <p
                      style={{
                        fontSize: getCustomFontSize(data.subheadingSizePx, Boolean(isMobileView)),
                      }}
                      className="mt-2.5 text-sm sm:text-base text-blue-100 leading-relaxed"
                    >
                      {data.subheading}
                    </p>
                  )}
                </div>

                {data.visualImageSrc && (
                  <div className="mb-5 rounded-2xl overflow-hidden border border-cyan-400/30 shadow-lg max-w-lg mx-auto">
                    <ResilientImage
                      src={data.visualImageSrc}
                      alt={data.heading}
                      className="w-full aspect-[16/10] object-cover object-top block"
                    />
                  </div>
                )}

                {cardInner}
              </>
            )}

            {data.trustItems && data.trustItems.length > 0 && (
              <div
                className={`mt-8 sm:mt-10 pt-6 border-t border-cyan-400/20 grid gap-3 ${
                  isMobileView
                    ? 'grid-cols-2'
                    : 'grid-cols-2 sm:grid-cols-4'
                } max-w-4xl mx-auto`}
              >
                {data.trustItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-blue-50"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#14E0B8] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      ) : (
        cardInner
      )}
    </div>
  );
}

function FaqBlockView({
  data,
  effectivePixelId,
  effectivePixelIds,
  isEditor,
  isMobileView,
  fullBleed,
  innerContainerClass,
}: {
  data: FaqBlockData;
  effectivePixelId: string;
  effectivePixelIds?: string[];
  isEditor?: boolean;
  isMobileView?: boolean;
  fullBleed?: boolean;
  innerContainerClass?: string;
}) {
  const [closedIds, setClosedIds] = useState<Record<string, boolean>>({});
  const faqFont = resolveFontFamilyCss(data.fontFamily);
  const isRoyal = data.surfaceTheme === 'royal_blue';
  const isIce = data.surfaceTheme === 'ice_blue';
  const paddingClass = isMobileView
    ? {none: 'py-0', sm: 'py-2', md: 'py-3.5', lg: 'py-5'}[data.paddingY]
    : PADDING_MAP[data.paddingY];

  const wrapperStyle = isRoyal
    ? {background: ROYAL_BLUE_BG, fontFamily: faqFont}
    : isIce
      ? {backgroundColor: '#F0F6FF', fontFamily: faqFont}
      : {fontFamily: faqFont};

  const wrapperClass = isRoyal
    ? fullBleed
      ? `w-full border-t border-cyan-400/20 ${
          isMobileView ? 'py-9 px-4' : 'py-12 sm:py-16'
        }`
      : `rounded-2xl sm:rounded-3xl ${isMobileView ? 'p-4' : 'p-5 sm:p-9'}`
    : isIce
      ? fullBleed
        ? `w-full border-t border-blue-100 ${
            isMobileView ? 'py-9 px-4' : 'py-12 sm:py-16'
          }`
        : `rounded-2xl sm:rounded-3xl border border-blue-100 ${
            isMobileView ? 'p-4' : 'p-5 sm:p-9'
          }`
      : '';

  const waUrl = buildWhatsAppUrl(
    data.whatsappPhone || '',
    data.whatsappMessage || '',
  );
  const displayPhone = (data.whatsappPhone || '').trim();
  const formattedPhone = displayPhone.replace(
    /^\+?212(\d{3})(\d{3})(\d{3})$/,
    '+212 $1 $2 $3',
  );
  const activePixels =
    effectivePixelIds && effectivePixelIds.length > 0
      ? effectivePixelIds
      : effectivePixelId;

  function toggleItem(id: string) {
    setClosedIds((prev) => ({...prev, [id]: !prev[id]}));
  }

  return (
    <div
      id="faq-section"
      dir={data.dir || 'auto'}
      className={fullBleed ? 'py-0' : paddingClass}
    >
      <section style={wrapperStyle} className={wrapperClass}>
        <div
          className={
            fullBleed && (isRoyal || isIce)
              ? innerContainerClass || 'max-w-[1140px] mx-auto px-4 sm:px-8'
              : ''
          }
        >
          {data.heading && (
            <div className={`text-center ${isMobileView ? 'mb-6' : 'mb-8 sm:mb-10'}`}>
              <h3
                style={{fontFamily: faqFont}}
                className={`font-extrabold tracking-tight text-balance ${
                  isRoyal ? 'text-white' : 'text-slate-900'
                } ${isMobileView ? 'text-xl' : 'text-2xl sm:text-3xl lg:text-[34px]'}`}
              >
                {renderHighlightedText(
                  data.heading,
                  data.highlightText,
                  data.highlightColor || '#059669',
                )}
              </h3>
              {data.subheading && (
                <p
                  className={`mt-2.5 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed ${
                    isRoyal ? 'text-blue-100/90' : 'text-slate-600'
                  }`}
                >
                  {data.subheading}
                </p>
              )}
            </div>
          )}

          <div className="max-w-3xl mx-auto space-y-3">
            {(data.items || []).map((item, idx) => {
              const isOpen = !closedIds[item.id];
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl transition-colors ${
                    isRoyal
                      ? 'bg-[#062259]/90 border border-cyan-400/30 text-white'
                      : 'bg-white border border-slate-200/90 text-slate-900 shadow-xs'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                    className={`w-full flex items-center justify-between gap-4 text-start cursor-pointer ${
                      isMobileView ? 'p-4' : 'px-5 py-4 sm:px-6 sm:py-5'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span
                        className={`text-xs sm:text-sm font-mono font-bold tabular-nums mt-0.5 shrink-0 ${
                          isRoyal ? 'text-[#14E0B8]' : 'text-[#059669]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span
                        className={`text-sm sm:text-base font-extrabold leading-snug ${
                          isRoyal ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      } ${isRoyal ? 'text-[#14E0B8]' : 'text-slate-400'}`}
                    />
                  </button>
                  {isOpen && (
                    <div
                      className={`${
                        isMobileView ? 'px-4 pb-4' : 'px-5 pb-5 sm:px-6 sm:pb-6'
                      } pt-0`}
                    >
                      <div
                        className={`pt-3 border-t text-sm sm:text-[15px] leading-relaxed whitespace-pre-line ${
                          isRoyal
                            ? 'border-cyan-400/20 text-blue-100/90'
                            : 'border-slate-100 text-slate-600'
                        }`}
                      >
                        {item.answer
                          .split(/(\+\d[\d\s-]{6,}\d)/g)
                          .map((part, pIdx) =>
                            /^\+\d[\d\s-]{6,}\d$/.test(part) ? (
                              <span
                                key={pIdx}
                                dir="ltr"
                                className={`inline-block font-mono tabular-nums font-bold mx-1 ${
                                  isRoyal ? 'text-[#14E0B8]' : 'text-[#059669]'
                                }`}
                              >
                                {part}
                              </span>
                            ) : (
                              part
                            ),
                          )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {waUrl && (
            <div
              className={`max-w-3xl mx-auto mt-6 sm:mt-8 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 ${
                isRoyal
                  ? 'bg-[#041A4B] border border-cyan-400/35 text-white'
                  : 'bg-white border border-slate-200 shadow-sm text-slate-900'
              } ${isMobileView ? 'p-4 text-center' : 'p-5 sm:p-6 text-center sm:text-start'}`}
            >
              <div className="min-w-0">
                <p
                  className={`text-sm sm:text-base font-extrabold ${
                    isRoyal ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {data.supportTitle || 'هل لديك سؤال آخر أو تحتاج مساعدة؟'}
                </p>
                {data.supportNote && (
                  <p
                    className={`mt-1 text-xs sm:text-sm ${
                      isRoyal ? 'text-blue-100/85' : 'text-slate-600'
                    }`}
                  >
                    {data.supportNote}
                  </p>
                )}
              </div>

              {isEditor ? (
                <div className="w-full sm:w-auto max-w-full inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-4 sm:px-5 py-3 rounded-2xl sm:rounded-full bg-[#10B981] text-white text-xs sm:text-sm font-bold text-center">
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>{data.whatsappLabel || 'واتساب'}</span>
                  <span dir="ltr" className="font-mono tabular-nums text-xs sm:text-sm font-bold tracking-normal whitespace-nowrap">
                    {formattedPhone}
                  </span>
                </div>
              ) : (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    if (data.pixelEvent && data.pixelEvent !== 'None') {
                      trackFacebookEvent(activePixels, data.pixelEvent);
                    }
                  }}
                  className="w-full sm:w-auto max-w-full inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-4 sm:px-5 py-3 rounded-2xl sm:rounded-full bg-[#10B981] hover:bg-[#059669] text-white text-xs sm:text-sm font-bold shadow-md transition-colors text-center"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>{data.whatsappLabel || 'تواصل معنا عبر واتساب'}</span>
                  <span dir="ltr" className="font-mono tabular-nums text-xs sm:text-sm font-bold tracking-normal whitespace-nowrap">
                    {formattedPhone}
                  </span>
                </a>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export function PageBlockRenderer({
  block,
  pageId,
  effectivePixelId,
  effectivePixelIds,
  paymentUrl = '',
  isEditor = false,
  viewportMode = 'desktop',
  fullBleed = false,
  innerContainerClass,
}: PageBlockRendererProps) {
  const isMobileView = viewportMode === 'mobile';
  const getPad = (p: VerticalPadding) =>
    isMobileView ? {none: 'py-0', sm: 'py-2', md: 'py-3.5', lg: 'py-5'}[p] : PADDING_MAP[p];
  const activePixels =
    effectivePixelIds && effectivePixelIds.length > 0
      ? effectivePixelIds
      : effectivePixelId;

  function resolvePaymentUrl(localUrl?: string): string {
    const candidate = (localUrl || '').trim() || (paymentUrl || '').trim();
    return candidate && isSafeUrl(candidate) ? candidate : '';
  }

  function executeAction(
    actionType: 'url' | 'whatsapp' | 'scroll_form' | 'tel',
    opts: {
      url?: string;
      whatsappPhone?: string;
      whatsappMessage?: string;
      phoneNumber?: string;
      openInNewTab?: boolean;
      pixelEvent?: string;
      pixelValue?: string;
      pixelCurrency?: string;
    },
  ) {
    if (opts.pixelEvent && opts.pixelEvent !== 'None') {
      trackFacebookEvent(
        activePixels,
        opts.pixelEvent,
        opts.pixelValue,
        opts.pixelCurrency,
      );
    }
    if (isEditor) {
      return;
    }

    if (actionType === 'scroll_form') {
      const el =
        document.getElementById('order-form') ||
        document.getElementById('pricing-offer');
      if (el) {
        el.scrollIntoView({behavior: 'smooth', block: 'center'});
      }
      return;
    }
    if (actionType === 'whatsapp') {
      const waUrl = buildWhatsAppUrl(opts.whatsappPhone || '', opts.whatsappMessage || '');
      if (waUrl) {
        window.location.assign(waUrl);
      }
      return;
    }
    if (actionType === 'tel') {
      const digits = (opts.phoneNumber || '').replace(/[^\d+]/g, '');
      if (digits) {
        window.location.assign(`tel:${digits}`);
      }
      return;
    }
    if (actionType === 'url') {
      const resolvedUrl = resolvePaymentUrl(opts.url);
      if (resolvedUrl) {
        window.location.assign(resolvedUrl);
        return;
      }
      const fallbackWa = buildWhatsAppUrl(
        opts.whatsappPhone || '',
        opts.whatsappMessage || '',
      );
      if (fallbackWa) {
        window.location.assign(fallbackWa);
        return;
      }
      const fallbackEl =
        document.getElementById('pricing-offer') ||
        document.getElementById('order-form');
      if (fallbackEl) {
        fallbackEl.scrollIntoView({behavior: 'smooth', block: 'center'});
      }
    }
  }

  switch (block.type) {
    case 'hero_showcase': {
      const {data} = block;
      const heroFont = resolveFontFamilyCss(data.fontFamily);
      const isRoyal = data.theme === 'royal_blue';
      const isDark = data.theme === 'slate_dark';
      const isWhite = data.theme === 'white';

      const containerStyle = isRoyal
        ? {background: ROYAL_BLUE_BG, fontFamily: heroFont}
        : isDark
          ? {backgroundColor: '#0F172A', fontFamily: heroFont}
          : {backgroundColor: '#FFFFFF', fontFamily: heroFont};

      const brandText = data.brandName || 'FacturaGo';
      const isFacturaGoBrand = brandText.toLowerCase() === 'facturago';

      return (
        <div dir={data.dir || 'auto'} className={fullBleed ? 'py-0' : getPad(data.paddingY)}>
          <section
            style={containerStyle}
            className={`relative isolate overflow-hidden ${
              fullBleed
                ? `w-full border-b border-cyan-400/20 ${
                    isMobileView ? 'pt-12 pb-8 px-4' : 'pt-10 pb-12 sm:pt-14 sm:pb-16'
                  }`
                : `rounded-2xl sm:rounded-3xl ${
                    isWhite ? 'border border-slate-200 shadow-sm' : 'shadow-lg'
                  } ${isMobileView ? 'p-4' : 'p-5 sm:p-9 lg:p-11'}`
            }`}
          >
            <div
              className={
                fullBleed
                  ? innerContainerClass || 'max-w-[1140px] mx-auto px-4 sm:px-8'
                  : ''
              }
            >
              {/* Crisp Brand Lockup (Poster 1 & 2 style — no pill box) */}
              {data.showBrandHeader && (
                <div className="mb-6 sm:mb-8 flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2.5" dir="ltr">
                    <span className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-[#14E0B8]/50 text-[#14E0B8] flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5" />
                    </span>
                    <span
                      className={`text-xl sm:text-2xl font-extrabold tracking-tight whitespace-nowrap ${
                        isWhite ? 'text-slate-900' : 'text-white'
                      }`}
                    >
                      {isFacturaGoBrand ? (
                        <>
                          Factura<span className="text-[#14E0B8]">Go</span>
                        </>
                      ) : (
                        brandText
                      )}
                    </span>
                  </div>
                </div>
              )}

              {/* Main 2-Column Hero Grid (Poster 1 Pro Balance: Copy + Tight MacBook & iPhone Studio Pair) */}
              <div
                className={`grid gap-7 items-center ${
                  isMobileView ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12 lg:gap-8'
                }`}
              >
                {/* Copy + CTA Column */}
                <div className={isMobileView ? 'text-center' : 'lg:col-span-5 text-center lg:text-start'}>
                  <h1
                    style={{
                      fontSize: getCustomFontSize(data.titleSizePx, isMobileView),
                      fontFamily: heroFont,
                    }}
                    className={`font-extrabold tracking-tight leading-[1.18] text-balance ${
                      isWhite ? 'text-slate-900' : 'text-white'
                    } ${
                      data.titleSizePx
                        ? ''
                        : isMobileView
                          ? 'text-2xl'
                          : 'text-3xl sm:text-4xl lg:text-[42px]'
                    }`}
                  >
                    {renderHighlightedText(
                      data.title,
                      data.highlightText,
                      data.highlightColor || '#14E0B8',
                    )}
                  </h1>

                  {data.subtitle && (
                    <p
                      style={{
                        fontSize: getCustomFontSize(data.subtitleSizePx, isMobileView),
                        fontFamily: heroFont,
                      }}
                      className={`mt-4 leading-relaxed max-w-xl mx-auto lg:mx-0 ${
                        isWhite ? 'text-slate-600' : 'text-blue-100/95'
                      } ${
                        data.subtitleSizePx
                          ? ''
                          : isMobileView
                            ? 'text-sm'
                            : 'text-sm sm:text-base lg:text-[17px]'
                      }`}
                    >
                      {data.subtitle}
                    </p>
                  )}

                  {data.showCta && (() => {
                    const heroPaymentLink =
                      data.ctaActionType === 'url'
                        ? resolvePaymentUrl(data.ctaUrl)
                        : '';
                    const heroCtaClass = `cta-animated-btn inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-bold shadow-lg shadow-emerald-950/35 hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer ${
                      isMobileView ? 'w-full max-w-[330px] mx-auto' : 'w-full max-w-[330px] sm:max-w-none sm:w-auto'
                    }`;
                    const heroCtaStyle = {
                      backgroundColor: data.ctaBgColor || '#10B981',
                      color: data.ctaTextColor || '#FFFFFF',
                    };
                    return (
                      <div className="mt-6 sm:mt-8 flex flex-col items-center lg:items-start gap-2.5">
                        {!isEditor && heroPaymentLink ? (
                          <a
                            href={heroPaymentLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={heroCtaStyle}
                            onClick={() => {
                              if (data.pixelEvent && data.pixelEvent !== 'None') {
                                trackFacebookEvent(
                                  activePixels,
                                  data.pixelEvent,
                                  data.pixelValue,
                                  data.pixelCurrency,
                                );
                              }
                            }}
                            className={heroCtaClass}
                          >
                            <span>{data.ctaLabel}</span>
                            <ArrowRight className="w-4 h-4 shrink-0" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            style={heroCtaStyle}
                            onClick={() =>
                              executeAction(data.ctaActionType, {
                                url: data.ctaUrl,
                                whatsappPhone: data.whatsappPhone,
                                whatsappMessage: data.whatsappMessage,
                                phoneNumber: data.phoneNumber,
                                openInNewTab: false,
                                pixelEvent: data.pixelEvent,
                                pixelValue: data.pixelValue,
                                pixelCurrency: data.pixelCurrency,
                              })
                            }
                            className={heroCtaClass}
                          >
                            <span>{data.ctaLabel}</span>
                            <ArrowRight className="w-4 h-4 shrink-0" />
                          </button>
                        )}
                        {data.priceHighlight && (
                          <p
                            className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium ${
                              isWhite ? 'text-slate-600' : 'text-cyan-100/90'
                            }`}
                          >
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 ${
                                isWhite ? 'text-emerald-600' : 'text-[#14E0B8]'
                              }`}
                            />
                            <span>{data.priceHighlight}</span>
                          </p>
                        )}
                      </div>
                    );
                  })()}
                </div>

                {/* Tight Studio Composition: Realistic iPhone Pro Tucked Right Next to 16:10 MacBook Pro */}
                <div className={isMobileView ? '' : 'lg:col-span-7'}>
                  {data.visualMode === 'image' && data.imageSrc ? (
                    <div className="overflow-hidden rounded-2xl border border-cyan-400/25 shadow-2xl bg-slate-950">
                      <ResilientImage
                        src={data.imageSrc}
                        alt={data.imageAlt || brandText}
                        className="w-full h-auto block object-cover"
                      />
                    </div>
                  ) : (
                    (() => {
                      const desktopSrc =
                        data.desktopScreenSrc && isSafeUrl(data.desktopScreenSrc)
                          ? data.desktopScreenSrc
                          : '/assets/aistudio/Image_ChatGPT_13_de_c._2026__14_45_43_bd5f80e5.webp';
                      const mobileSrc =
                        data.mobileScreenSrc && isSafeUrl(data.mobileScreenSrc)
                          ? data.mobileScreenSrc
                          : '/assets/aistudio/Image_ChatGPT_13_de_c._2026__14_45_33_ebe28b03.webp';
                      return (
                        <div
                          dir="ltr"
                          className="relative isolate mx-auto w-full max-w-[660px] pt-2 pb-3 select-none"
                        >
                          {/* Subtle cyan studio glow behind the paired hardware */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-4 bg-[radial-gradient(ellipse_at_center,rgba(20,224,184,0.24),transparent_68%)] blur-2xl"
                          />

                          <div className="relative z-10 flex items-end justify-center">
                            {/* Realistic iPhone Pro — Tucked Right Beside & Slightly Forward of MacBook */}
                            <div
                              className={`relative z-20 shrink-0 ${
                                isMobileView
                                  ? 'w-[106px] -mr-4'
                                  : 'w-[116px] sm:w-[156px] lg:w-[164px] -mr-5 sm:-mr-7'
                              }`}
                            >
                              {/* Physical Side Hardware Buttons */}
                              <span
                                aria-hidden="true"
                                className="absolute -left-[2.5px] top-[19%] w-[2.5px] h-4 rounded-l-sm bg-slate-300/90"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute -left-[2.5px] top-[30%] w-[2.5px] h-6 rounded-l-sm bg-slate-300/90"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute -right-[2.5px] top-[25%] w-[2.5px] h-8 rounded-r-sm bg-slate-300/90"
                              />

                              {/* Brushed Titanium Outer Frame */}
                              <div className="rounded-[20px] sm:rounded-[28px] p-[2.5px] bg-gradient-to-br from-slate-200 via-slate-400 to-slate-700 shadow-[0_24px_50px_rgba(0,0,0,0.78)]">
                                {/* Matte Black OLED Bezel */}
                                <div className="rounded-[18px] sm:rounded-[25.5px] bg-[#090B10] p-[4px] sm:p-[5px]">
                                  {/* Inner Display Surface */}
                                  <div className="relative overflow-hidden rounded-[14px] sm:rounded-[21px] bg-white">
                                    {/* Dedicated iOS Status Bar ABOVE Screenshot (keeps FacturaGo header 100% clear) */}
                                    <div className="bg-white px-2.5 sm:px-3 pt-1.5 pb-1 flex items-center justify-between text-[7px] sm:text-[8px] font-bold text-slate-900">
                                      <span className="font-mono tabular-nums">10:24</span>
                                      <span className="w-8 sm:w-10 h-2 sm:h-2.5 rounded-full bg-[#090B10] block" />
                                      <span className="w-2.5 sm:w-3 h-1.5 rounded-[1.5px] border border-slate-800 p-[0.5px] inline-flex items-center">
                                        <span className="w-full h-full bg-emerald-600 rounded-[1px]" />
                                      </span>
                                    </div>

                                    {/* Full Uncropped Real Mobile App Screenshot */}
                                    <ResilientImage
                                      src={mobileSrc}
                                      alt={`${brandText} — Application Mobile`}
                                      className="w-full h-auto block"
                                    />

                                    {/* Bottom Home Indicator */}
                                    <div className="bg-white py-1.5 flex justify-center">
                                      <span className="w-10 sm:w-12 h-[3px] rounded-full bg-slate-900/30 block" />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Realistic MacBook Pro — Authentic 16:10 Laptop Proportions Right Behind Phone */}
                            <div className="relative z-10 flex-1 min-w-0 mb-1.5 sm:mb-2">
                              <div className="px-2 sm:px-3">
                                {/* Brushed Aluminum Lid Rim */}
                                <div className="rounded-t-[13px] sm:rounded-t-[18px] p-[2px] bg-gradient-to-b from-slate-200 via-slate-400 to-slate-600 shadow-[0_26px_58px_-12px_rgba(0,0,0,0.72)]">
                                  {/* Matte Black Screen Bezel */}
                                  <div className="rounded-t-[11px] sm:rounded-t-[16px] bg-[#0B0E14] px-2 pt-2 pb-2 sm:px-2.5 sm:pt-2 sm:pb-2.5">
                                    {/* Top Webcam Dot */}
                                    <div className="flex justify-center mb-1">
                                      <span className="w-1.5 h-1.5 rounded-full bg-slate-700 ring-1 ring-slate-500/70 block" />
                                    </div>

                                    {/* Authentic 16:10 MacBook Display (macOS Bar + Full Uncropped PC App + Matching Canvas) */}
                                    <div className="relative overflow-hidden rounded-[5px] sm:rounded-[7px] bg-[#F6F8FA] aspect-[16/10] flex flex-col ring-1 ring-white/15">
                                      {/* Crisp macOS App Window Header */}
                                      <div className="bg-[#EEF2F6] border-b border-slate-200/90 px-2.5 py-1 flex items-center justify-between shrink-0">
                                        <div className="flex items-center gap-1">
                                          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#FF5F56]" />
                                          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#FFBD2E]" />
                                          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#27C93F]" />
                                        </div>
                                        <div className="px-2.5 py-0.5 rounded bg-white/90 border border-slate-200/80 text-[7px] sm:text-[8px] font-mono text-slate-500 leading-none">
                                          app.facturago.ma
                                        </div>
                                        <div className="w-6" />
                                      </div>

                                      {/* Uncropped Full-Width Real Desktop Dashboard Screenshot */}
                                      <ResilientImage
                                        src={desktopSrc}
                                        alt={`${brandText} — Logiciel PC`}
                                        className="w-full h-auto block shrink-0"
                                      />

                                      {/* Seamless Sidebar + Canvas Bottom Extension so 16:10 Frame Never Looks Cut */}
                                      <div className="flex-1 flex min-h-0">
                                        <div className="w-[18.2%] bg-[#00945F] shrink-0" />
                                        <div className="flex-1 bg-[#F6F8FA]" />
                                      </div>

                                      {/* Subtle Glass Reflection */}
                                      <div
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-white/[0.06]"
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Metallic MacBook Base Deck */}
                              <div className="relative w-full h-3 sm:h-3.5 rounded-b-[10px] sm:rounded-b-[13px] bg-gradient-to-b from-[#F1F5F9] via-[#CBD5E1] to-[#64748B] border-t border-white shadow-[0_14px_26px_rgba(0,0,0,0.55)]">
                                <div className="mx-auto w-14 sm:w-20 h-1 sm:h-1.5 rounded-b-full bg-slate-500/75 shadow-inner" />
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()
                  )}
                </div>
              </div>

              {/* Bottom 3 Capability Bars (Poster 1 cyan-outlined style) */}
              {data.highlights && data.highlights.length > 0 && (
                <div
                  className={`mt-5 sm:mt-10 pt-5 sm:pt-6 border-t ${
                    isWhite ? 'border-slate-200' : 'border-cyan-400/20'
                  } grid gap-2.5 sm:gap-3 ${
                    isMobileView ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'
                  }`}
                >
                  {data.highlights.map((hl) => (
                    <div
                      key={hl.id}
                      className={`flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold ${
                        isWhite
                          ? 'bg-slate-50 text-slate-800 border border-slate-200'
                          : 'bg-[#06225A]/80 text-white border border-cyan-400/35'
                      }`}
                    >
                      <span className="w-7 h-7 rounded-lg bg-[#14E0B8]/15 text-[#14E0B8] flex items-center justify-center shrink-0">
                        <FeatureLucideIcon icon={hl.icon} className="w-4 h-4" />
                      </span>
                      <span className="truncate">{hl.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      );
    }

    case 'heading': {
      const {data} = block;
      const sizeClasses = isMobileView
        ? {
            sm: 'text-base',
            md: 'text-xl',
            lg: 'text-2xl',
            xl: 'text-2xl',
          }[data.size]
        : {
            sm: 'text-base sm:text-2xl',
            md: 'text-xl sm:text-3xl',
            lg: 'text-2xl sm:text-4xl',
            xl: 'text-2xl sm:text-5xl',
          }[data.size];
      const Tag = data.level;
      const headingFont = resolveFontFamilyCss(data.fontFamily);
      return (
        <div
          dir={data.dir || 'auto'}
          className={`${getPad(data.paddingY)} ${ALIGN_TEXT_MAP[data.align]}`}
        >
          <Tag
            style={{
              color: data.color || '#0F172A',
              fontSize: getCustomFontSize(data.fontSizePx, isMobileView),
              fontWeight: data.fontWeight ? Number(data.fontWeight) : undefined,
              fontFamily: headingFont,
            }}
            className={`font-bold tracking-tight leading-tight text-balance break-words ${
              data.fontSizePx ? '' : sizeClasses
            }`}
          >
            {renderHighlightedText(
              data.text,
              data.highlightText,
              data.highlightColor || '#10B981',
            )}
          </Tag>
        </div>
      );
    }

    case 'text': {
      const {data} = block;
      const sizeClasses = isMobileView
        ? {
            sm: 'text-xs leading-relaxed',
            md: 'text-sm leading-relaxed',
            lg: 'text-base leading-relaxed',
          }[data.size]
        : {
            sm: 'text-sm leading-relaxed',
            md: 'text-base leading-relaxed',
            lg: 'text-base sm:text-lg leading-relaxed',
          }[data.size];
      const maxWidthClasses = {
        narrow: 'max-w-lg',
        medium: 'max-w-2xl',
        full: 'max-w-none',
      }[data.maxWidth];
      const alignContainer =
        data.align === 'center' ? 'mx-auto' : data.align === 'right' ? 'ml-auto' : '';
      const textFont = resolveFontFamilyCss(data.fontFamily);
      return (
        <div dir={data.dir || 'auto'} className={getPad(data.paddingY)}>
          <p
            style={{
              color: data.color || '#475569',
              fontSize: getCustomFontSize(data.fontSizePx, isMobileView),
              fontFamily: textFont,
              maxWidth:
                data.maxWidthPx && data.maxWidthPx > 0
                  ? `${data.maxWidthPx}px`
                  : undefined,
            }}
            className={`whitespace-pre-line break-words leading-relaxed ${
              data.fontSizePx ? '' : sizeClasses
            } ${data.maxWidthPx ? '' : maxWidthClasses} ${alignContainer} ${ALIGN_TEXT_MAP[data.align]}`}
          >
            {data.content}
          </p>
        </div>
      );
    }

    case 'image': {
      const {data} = block;
      const isEdgeToEdge = Boolean(data.edgeToEdge);
      const widthPercent = isEdgeToEdge
        ? 100
        : typeof data.widthPercent === 'number'
          ? Math.max(10, Math.min(100, data.widthPercent))
          : Number(data.width || 100);
      const radiusMap = {
        none: 'rounded-none',
        md: 'rounded-lg',
        lg: 'rounded-xl',
        xl: 'rounded-2xl',
      }[data.borderRadius];
      const aspectMap = {
        auto: 'h-auto',
        '16:9': 'aspect-video object-cover',
        '4:3': 'aspect-[4/3] object-cover',
        '1:1': 'aspect-square object-cover',
      }[data.aspectRatio];
      const shadowClass = data.shadow === 'soft' ? 'shadow-md' : '';
      const imgStyle =
        data.maxHeightPx && data.maxHeightPx > 0
          ? {
              height: `${data.maxHeightPx}px`,
              objectFit: data.objectFit || ('cover' as const),
            }
          : data.objectFit
            ? {objectFit: data.objectFit}
            : undefined;

      const imageEl = (
        <div
          style={{width: `${widthPercent}%`}}
          className={`max-w-full overflow-hidden ${radiusMap} ${shadowClass}`}
        >
          <ResilientImage
            src={data.src}
            alt={data.alt}
            style={imgStyle}
            className={`w-full block ${data.maxHeightPx ? '' : aspectMap}`}
          />
          {data.caption && (
            <p className="mt-2 px-4 text-xs text-slate-500 text-center">{data.caption}</p>
          )}
        </div>
      );

      return (
        <div
          className={`${getPad(data.paddingY)} flex ${
            isEdgeToEdge ? 'justify-center w-full' : ALIGN_FLEX_MAP[data.align]
          }`}
        >
          {!isEditor && data.linkUrl && isSafeUrl(data.linkUrl) ? (
            <a
              href={data.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{width: `${widthPercent}%`}}
              className="max-w-full block"
            >
              <div className={`w-full overflow-hidden ${radiusMap} ${shadowClass}`}>
                <ResilientImage
                  src={data.src}
                  alt={data.alt}
                  style={imgStyle}
                  className={`w-full block ${data.maxHeightPx ? '' : aspectMap}`}
                />
                {data.caption && (
                  <p className="mt-2 px-4 text-xs text-slate-500 text-center">{data.caption}</p>
                )}
              </div>
            </a>
          ) : (
            imageEl
          )}
        </div>
      );
    }

    case 'button': {
      const {data} = block;
      const sizeMap = isMobileView
        ? {
            sm: 'px-4 py-2 text-xs',
            md: 'px-5 py-2.5 text-sm',
            lg: 'px-6 py-3.5 text-sm',
          }[data.size]
        : {
            sm: 'px-4 py-2 text-xs',
            md: 'px-5 py-2.5 sm:px-6 sm:py-3 text-sm',
            lg: 'px-6 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base',
          }[data.size];
      const radiusMap = {
        none: 'rounded-none',
        md: 'rounded-lg',
        full: 'rounded-full',
      }[data.radius];
      const widthClass =
        data.width === 'full'
          ? 'w-full justify-center'
          : isMobileView
            ? 'w-full max-w-[330px] justify-center'
            : 'w-full max-w-[330px] sm:max-w-none sm:w-auto justify-center';

      const baseStyle =
        data.variant === 'outline'
          ? {
              backgroundColor: 'transparent',
              color: data.bgColor || '#0F172A',
              borderColor: data.bgColor || '#0F172A',
              borderWidth: '2px',
            }
          : {
              backgroundColor: data.bgColor || '#0F172A',
              color: data.textColor || '#FFFFFF',
            };

      const style = {
        ...baseStyle,
        fontSize: getCustomFontSize(data.fontSizePx, isMobileView),
        fontFamily: resolveFontFamilyCss(data.fontFamily),
      };

      const resolvedBtnUrl =
        data.actionType === 'url' ? resolvePaymentUrl(data.url) : '';
      const alignItemsClass =
        data.align === 'center'
          ? 'items-center'
          : data.align === 'right'
            ? 'items-end'
            : 'items-start';
      const btnClasses = `${
        data.animated ? 'cta-animated-btn shadow-lg shadow-emerald-900/20' : ''
      } inline-flex items-center gap-2.5 font-bold text-center whitespace-normal sm:whitespace-nowrap transition-transform active:scale-[0.99] hover:opacity-95 cursor-pointer ${sizeMap} ${radiusMap} ${widthClass}`;

      return (
        <div className={`${getPad(data.paddingY)} flex flex-col ${alignItemsClass} gap-2`}>
          {!isEditor && resolvedBtnUrl ? (
            <a
              href={resolvedBtnUrl}
              target={data.openInNewTab ? '_blank' : '_self'}
              rel={data.openInNewTab ? 'noopener noreferrer' : undefined}
              style={style}
              onClick={() => {
                if (data.pixelEvent && data.pixelEvent !== 'None') {
                  trackFacebookEvent(
                    activePixels,
                    data.pixelEvent,
                    data.pixelValue,
                    data.pixelCurrency,
                  );
                }
              }}
              className={btnClasses}
            >
              <span>{data.label}</span>
              <ButtonIcon icon={data.icon} />
            </a>
          ) : (
            <button
              type="button"
              style={style}
              onClick={() =>
                executeAction(data.actionType, {
                  url: data.url,
                  whatsappPhone: data.whatsappPhone,
                  whatsappMessage: data.whatsappMessage,
                  phoneNumber: data.phoneNumber,
                  openInNewTab: data.openInNewTab,
                  pixelEvent: data.pixelEvent,
                  pixelValue: data.pixelValue,
                  pixelCurrency: data.pixelCurrency,
                })
              }
              className={btnClasses}
            >
              <span>{data.label}</span>
              <ButtonIcon icon={data.icon} />
            </button>
          )}
          {data.subtext && (
            <p className="text-xs sm:text-sm text-slate-500 font-medium text-center">
              {data.subtext}
            </p>
          )}
        </div>
      );
    }

    case 'split': {
      const {data} = block;
      const splitFont = resolveFontFamilyCss(data.fontFamily);
      return (
        <div
          dir={data.dir || 'auto'}
          style={{fontFamily: splitFont}}
          className={getPad(data.paddingY)}
        >
          <div
            className={`grid gap-5 items-center ${
              isMobileView ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 md:gap-8'
            }`}
          >
            <div
              className={
                !isMobileView && data.imagePosition === 'right' ? 'md:order-2' : ''
              }
            >
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <ResilientImage
                  src={data.imageSrc}
                  alt={data.imageAlt}
                  style={
                    data.imageHeightPx && data.imageHeightPx > 0
                      ? {height: `${data.imageHeightPx}px`, objectFit: 'cover'}
                      : undefined
                  }
                  className={`w-full object-cover block ${
                    data.imageHeightPx ? '' : 'aspect-[4/3]'
                  }`}
                />
              </div>
            </div>
            <div
              className={
                !isMobileView && data.imagePosition === 'right' ? 'md:order-1' : ''
              }
            >
              <h3
                style={{
                  fontSize: getCustomFontSize(data.titleSizePx, isMobileView),
                  fontFamily: splitFont,
                }}
                className={`font-bold text-slate-900 tracking-tight text-balance ${
                  data.titleSizePx ? '' : isMobileView ? 'text-xl' : 'text-xl sm:text-3xl'
                }`}
              >
                {data.title}
              </h3>
              <p
                style={{
                  fontSize: getCustomFontSize(data.bodySizePx, isMobileView),
                  fontFamily: splitFont,
                }}
                className={`mt-2.5 text-slate-600 leading-relaxed whitespace-pre-line ${
                  data.bodySizePx
                    ? ''
                    : isMobileView
                      ? 'text-sm'
                      : 'sm:mt-3 text-sm sm:text-base'
                }`}
              >
                {data.body}
              </p>
              {data.showButton && (
                <div className="mt-5 sm:mt-6">
                  <button
                    type="button"
                    style={{
                      backgroundColor: data.buttonBgColor || '#1E40AF',
                      color: data.buttonTextColor || '#FFFFFF',
                    }}
                    onClick={() =>
                      executeAction(data.buttonActionType, {
                        url: data.buttonUrl,
                        whatsappPhone: data.whatsappPhone,
                        whatsappMessage: data.whatsappMessage,
                        pixelEvent: data.pixelEvent,
                      })
                    }
                    className={`justify-center inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer ${
                      isMobileView ? 'w-full' : 'w-full sm:w-auto'
                    }`}
                  >
                    <span>{data.buttonLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    case 'gallery': {
      const {data} = block;
      const colsClass = isMobileView
        ? 'grid-cols-1'
        : data.columns === '3'
          ? 'grid-cols-1 sm:grid-cols-3'
          : 'grid-cols-1 sm:grid-cols-2';
      const gapClass = {
        sm: 'gap-3',
        md: 'gap-5',
        lg: 'gap-8',
      }[data.gap];
      const aspectClass = {
        '4:3': 'aspect-[4/3]',
        '1:1': 'aspect-square',
        '16:9': 'aspect-video',
      }[data.aspectRatio];
      const radiusClass = {
        none: 'rounded-none',
        md: 'rounded-lg',
        lg: 'rounded-xl',
      }[data.borderRadius];

      return (
        <div className={getPad(data.paddingY)}>
          <div className={`grid ${colsClass} ${gapClass}`}>
            {data.items.map((item) => (
              <div key={item.id} className="space-y-2">
                <div className={`overflow-hidden border border-slate-200 ${radiusClass}`}>
                  <ResilientImage
                    src={item.src}
                    alt={item.alt}
                    style={
                      data.maxHeightPx && data.maxHeightPx > 0
                        ? {height: `${data.maxHeightPx}px`, objectFit: 'cover'}
                        : undefined
                    }
                    className={`w-full object-cover block ${
                      data.maxHeightPx ? '' : aspectClass
                    }`}
                  />
                </div>
                {item.caption && (
                  <p className="text-xs text-slate-500 text-center">{item.caption}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'features': {
      const {data} = block;
      const colsClass = isMobileView
        ? 'grid-cols-1'
        : data.columns === '4'
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          : data.columns === '3'
            ? 'grid-cols-1 sm:grid-cols-3'
            : 'grid-cols-1 sm:grid-cols-2';
      const featFont = resolveFontFamilyCss(data.fontFamily);
      const isRoyal = data.surfaceTheme === 'royal_blue';
      const isIce = data.surfaceTheme === 'ice_blue';
      const cardStyleMode = data.cardStyle || 'numbered';

      const wrapperStyle = isRoyal
        ? {background: ROYAL_BLUE_BG, fontFamily: featFont}
        : isIce
          ? {backgroundColor: '#F0F6FF', fontFamily: featFont}
          : {fontFamily: featFont};

      const wrapperClass = isRoyal
        ? fullBleed
          ? `w-full border-b border-cyan-400/20 ${
              isMobileView ? 'py-9 px-4' : 'py-12 sm:py-16'
            }`
          : `rounded-2xl sm:rounded-3xl ${isMobileView ? 'p-4' : 'p-5 sm:p-9'}`
        : isIce
          ? fullBleed
            ? `w-full border-b border-blue-100 ${
                isMobileView ? 'py-9 px-4' : 'py-12 sm:py-16'
              }`
            : `rounded-2xl sm:rounded-3xl border border-blue-100 ${
                isMobileView ? 'p-4' : 'p-5 sm:p-9'
              }`
          : '';

      return (
        <div dir={data.dir || 'auto'} className={fullBleed ? 'py-0' : getPad(data.paddingY)}>
          <section style={wrapperStyle} className={wrapperClass}>
            <div
              className={
                fullBleed && (isRoyal || isIce)
                  ? innerContainerClass || 'max-w-[1140px] mx-auto px-4 sm:px-8'
                  : ''
              }
            >
              {data.heading && (
                <div className={`text-center ${isMobileView ? 'mb-5' : 'mb-8 sm:mb-10'}`}>
                  <h3
                    style={{
                      fontSize: getCustomFontSize(data.headingSizePx, isMobileView),
                      fontFamily: featFont,
                    }}
                    className={`font-extrabold tracking-tight text-balance ${
                      isRoyal ? 'text-white' : 'text-slate-900'
                    } ${
                      data.headingSizePx
                        ? ''
                        : isMobileView
                          ? 'text-xl'
                          : 'text-2xl sm:text-3xl lg:text-[34px]'
                    }`}
                  >
                    {renderHighlightedText(
                      data.heading,
                      data.highlightText,
                      data.highlightColor || data.accentColor || '#14E0B8',
                    )}
                  </h3>
                  {data.subheading && (
                    <p
                      className={`mt-2.5 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed ${
                        isRoyal ? 'text-blue-100/90' : 'text-slate-600'
                      }`}
                    >
                      {data.subheading}
                    </p>
                  )}
                </div>
              )}

              {cardStyleMode === 'comparison' ? (
                <div className={`grid ${colsClass} ${isMobileView ? 'gap-4' : 'gap-6'}`}>
                  {data.items.map((item, idx) => {
                    const isPositive =
                      item.tag === 'after' || (item.tag !== 'before' && idx > 0);
                    const lines = item.description
                      .split('\n')
                      .map((l) => l.trim())
                      .filter(Boolean);
                    return (
                      <div
                        key={item.id}
                        style={isPositive ? {background: ROYAL_BLUE_BG} : undefined}
                        className={`rounded-2xl overflow-hidden flex flex-col ${
                          isPositive
                            ? 'text-white border border-cyan-400/35 shadow-xl'
                            : 'bg-white text-slate-900 border border-slate-200 shadow-sm'
                        }`}
                      >
                        {item.imageSrc && (
                          <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-900">
                            <ResilientImage
                              src={item.imageSrc}
                              alt={item.title}
                              className="w-full h-full object-cover object-top block"
                            />
                            <div
                              className={`absolute inset-0 ${
                                isPositive
                                  ? 'bg-gradient-to-t from-[#03153D]/80 via-transparent to-transparent'
                                  : 'bg-gradient-to-t from-slate-900/55 via-transparent to-transparent'
                              }`}
                            />
                            <span
                              className={`absolute bottom-3 start-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-extrabold shadow-md ${
                                isPositive
                                  ? 'bg-[#10B981] text-white'
                                  : 'bg-red-600 text-white'
                              }`}
                            >
                              {isPositive ? (
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              ) : (
                                <XCircle className="w-3.5 h-3.5" />
                              )}
                              <span>{item.title}</span>
                            </span>
                          </div>
                        )}
                        <div className={isMobileView ? 'p-5' : 'p-6 sm:p-7'}>
                          {!item.imageSrc && (
                            <h4
                              style={{
                                fontSize: getCustomFontSize(data.itemTitleSizePx, isMobileView),
                                fontFamily: featFont,
                              }}
                              className={`text-lg sm:text-xl font-extrabold mb-4 ${
                                isPositive ? 'text-[#14E0B8]' : 'text-slate-900'
                              }`}
                            >
                              {item.title}
                            </h4>
                          )}
                          <ul className="space-y-3">
                            {lines.map((line, lineIdx) => (
                              <li
                                key={lineIdx}
                                style={{
                                  fontSize: getCustomFontSize(data.itemDescSizePx, isMobileView),
                                  fontFamily: featFont,
                                }}
                                className={`flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed font-medium ${
                                  isPositive ? 'text-blue-50' : 'text-slate-700'
                                }`}
                              >
                                {isPositive ? (
                                  <CheckCircle2 className="w-5 h-5 text-[#14E0B8] shrink-0 mt-0.5" />
                                ) : (
                                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                                )}
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <>
                  {/* Live multi-currency invoice visual on royal_blue flag sections */}
                  {cardStyleMode === 'compact' &&
                    isRoyal &&
                    data.items.some((i) => resolveFlagCode(i.flag, i.tag)) && (
                      <div
                        dir="ltr"
                        className="mb-6 sm:mb-8 rounded-2xl bg-white/95 text-slate-900 border border-cyan-400/35 shadow-xl p-4 sm:p-5 max-w-3xl mx-auto"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
                          <div className="flex items-center gap-2">
                            <span className="w-7 h-7 rounded-lg bg-[#059669] text-white flex items-center justify-center">
                              <FileText className="w-4 h-4" />
                            </span>
                            <span className="text-sm font-black text-slate-900">
                              Factura<span className="text-[#059669]">Go</span>
                            </span>
                            <span className="text-xs font-bold text-slate-400">· Facture PDF</span>
                          </div>
                          <span className="text-[11px] font-mono text-slate-500">
                            N° FAC-2026-001 · ATLAS PRO DISTRIB SARL
                          </span>
                        </div>
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2">
                            {data.items.map((cur) => {
                              const fc = resolveFlagCode(cur.flag, cur.tag);
                              return (
                                <span
                                  key={cur.id}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono font-bold text-slate-800"
                                >
                                  {fc && (
                                    <CountryFlagSvg code={fc} shape="rect" size="sm" />
                                  )}
                                  <span>{cur.tag}</span>
                                </span>
                              );
                            })}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-slate-500">Total TTC:</span>
                            <span className="px-3 py-1 rounded-lg bg-[#059669] text-white font-mono tabular-nums text-xs sm:text-sm font-extrabold">
                              12,450.00 {data.items[0]?.tag || 'MAD'}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                  <div className={`grid ${colsClass} ${isMobileView ? 'gap-3.5' : 'gap-4 sm:gap-5'}`}>
                    {data.items.map((item, idx) => {
                      const isDarkGlass = cardStyleMode === 'dark_glass' && isRoyal;
                      const flagCode = resolveFlagCode(item.flag, item.tag);

                      // Photo-backed card (e.g. Target Audiences — Poster 3 style)
                      if (item.imageSrc) {
                        return (
                          <div
                            key={item.id}
                            className="rounded-2xl overflow-hidden bg-white text-slate-900 border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow flex flex-col"
                          >
                            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                              <ResilientImage
                                src={item.imageSrc}
                                alt={item.title}
                                className="w-full h-full object-cover object-top block"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent" />
                              <div
                                style={{backgroundColor: data.accentColor || '#059669'}}
                                className="absolute bottom-2.5 end-2.5 w-10 h-10 rounded-xl text-white flex items-center justify-center shadow-lg ring-2 ring-white"
                              >
                                <FeatureLucideIcon icon={item.icon} className="w-5 h-5" />
                              </div>
                            </div>
                            <div className={isMobileView ? 'p-4' : 'p-4 sm:p-5'}>
                              <h4
                                style={{
                                  fontSize: getCustomFontSize(data.itemTitleSizePx, isMobileView),
                                  fontFamily: featFont,
                                }}
                                className="text-base font-extrabold text-slate-900 leading-snug"
                              >
                                {item.title}
                              </h4>
                              <p
                                style={{
                                  fontSize: getCustomFontSize(data.itemDescSizePx, isMobileView),
                                  fontFamily: featFont,
                                }}
                                className="mt-1.5 text-sm leading-relaxed text-slate-600"
                              >
                                {item.description}
                              </p>
                            </div>
                          </div>
                        );
                      }

                      // Flag-backed compact card (Languages & Countries — Poster 1 & 2 style)
                      if (cardStyleMode === 'compact' && flagCode) {
                        const isLanguageCard = flagCode === 'AR' || flagCode === 'FR' || flagCode === 'GB';
                        return (
                          <div
                            key={item.id}
                            className={`rounded-2xl bg-white text-slate-900 flex items-center gap-3.5 transition-transform hover:-translate-y-0.5 ${
                              isRoyal
                                ? 'shadow-lg border border-white/80'
                                : 'border border-slate-200 shadow-xs'
                            } ${isMobileView ? 'p-4' : 'p-4 sm:p-5'}`}
                          >
                            <CountryFlagSvg
                              code={flagCode}
                              shape={isLanguageCard ? 'circle' : 'rect'}
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <h4
                                  style={{
                                    fontSize: getCustomFontSize(data.itemTitleSizePx, isMobileView),
                                    fontFamily: featFont,
                                  }}
                                  className="text-base font-extrabold text-slate-900 truncate"
                                >
                                  {item.title}
                                </h4>
                                {!isLanguageCard && item.tag && (
                                  <span
                                    style={{backgroundColor: data.accentColor || '#059669'}}
                                    className="px-2 py-0.5 rounded-md text-[11px] font-extrabold font-mono tabular-nums text-white shrink-0"
                                  >
                                    {item.tag}
                                  </span>
                                )}
                              </div>
                              <p
                                style={{
                                  fontSize: getCustomFontSize(data.itemDescSizePx, isMobileView),
                                  fontFamily: featFont,
                                }}
                                className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600"
                              >
                                {item.description}
                              </p>
                            </div>
                          </div>
                        );
                      }

                      return (
                        <div
                          key={item.id}
                          className={`rounded-2xl transition-colors flex flex-col justify-between ${
                            isDarkGlass
                              ? 'bg-[#062259]/90 border border-cyan-400/35 text-white hover:border-[#14E0B8]/70 shadow-lg'
                              : isRoyal
                                ? 'bg-white text-slate-900 shadow-md'
                                : 'bg-white text-slate-900 border border-slate-200 shadow-xs'
                          } ${isMobileView ? 'p-4' : 'p-5'}`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              {isDarkGlass ? (
                                <div className="w-10 h-10 rounded-xl bg-[#14E0B8]/15 border border-[#14E0B8]/40 text-[#14E0B8] flex items-center justify-center shrink-0">
                                  <FeatureLucideIcon icon={item.icon} className="w-5 h-5" />
                                </div>
                              ) : cardStyleMode === 'icon_badge' ? (
                                <div
                                  style={{backgroundColor: data.accentColor || '#059669'}}
                                  className="w-10 h-10 rounded-xl text-white flex items-center justify-center shrink-0 shadow-xs"
                                >
                                  <FeatureLucideIcon icon={item.icon} className="w-5 h-5" />
                                </div>
                              ) : cardStyleMode === 'compact' ? (
                                <span
                                  style={{backgroundColor: data.accentColor || '#10B981'}}
                                  className="px-2.5 py-1 rounded-lg text-xs font-extrabold font-mono tabular-nums text-white tracking-wide"
                                >
                                  {item.tag || String(idx + 1).padStart(2, '0')}
                                </span>
                              ) : (
                                <span
                                  style={{color: data.accentColor || '#1E40AF'}}
                                  className="text-xs font-mono font-semibold tabular-nums"
                                >
                                  {String(idx + 1).padStart(2, '0')}
                                </span>
                              )}

                              {cardStyleMode === 'icon_badge' && item.tag && (
                                <span className="text-xs font-mono font-bold text-slate-500">
                                  {item.tag}
                                </span>
                              )}
                            </div>

                            <h4
                              style={{
                                fontSize: getCustomFontSize(data.itemTitleSizePx, isMobileView),
                                fontFamily: featFont,
                              }}
                              className={`mt-3.5 text-base font-bold ${
                                isDarkGlass ? 'text-white' : 'text-slate-900'
                              }`}
                            >
                              {item.title}
                            </h4>
                            <p
                              style={{
                                fontSize: getCustomFontSize(data.itemDescSizePx, isMobileView),
                                fontFamily: featFont,
                              }}
                              className={`mt-1.5 text-sm leading-relaxed ${
                                isDarkGlass ? 'text-blue-100/85' : 'text-slate-600'
                              }`}
                            >
                              {item.description}
                            </p>
                          </div>

                          {isDarkGlass && <ModuleMiniPreview icon={item.icon} />}
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </section>
        </div>
      );
    }

    case 'pricing': {
      const {data} = block;
      const pricingFont = resolveFontFamilyCss(data.fontFamily);
      const isRoyal = data.surfaceTheme === 'royal_blue';
      const isIce = data.surfaceTheme === 'ice_blue';

      const wrapperStyle = isRoyal
        ? {background: ROYAL_BLUE_BG, fontFamily: pricingFont}
        : isIce
          ? {backgroundColor: '#F0F6FF', fontFamily: pricingFont}
          : {fontFamily: pricingFont};

      const wrapperClass = isRoyal
        ? fullBleed
          ? `w-full border-b border-cyan-400/20 ${
              isMobileView ? 'py-9 px-4' : 'py-12 sm:py-16'
            }`
          : `rounded-2xl sm:rounded-3xl ${isMobileView ? 'p-4' : 'p-5 sm:p-9'}`
        : isIce
          ? fullBleed
            ? `w-full border-b border-blue-100 ${
                isMobileView ? 'py-9 px-4' : 'py-12 sm:py-16'
              }`
            : `rounded-2xl sm:rounded-3xl border border-blue-100 ${
                isMobileView ? 'p-4' : 'p-5 sm:p-9'
              }`
          : '';

      return (
        <div
          id="pricing-offer"
          dir={data.dir || 'auto'}
          className={fullBleed ? 'py-0' : getPad(data.paddingY)}
        >
          <section style={wrapperStyle} className={wrapperClass}>
            <div
              className={
                fullBleed && (isRoyal || isIce)
                  ? innerContainerClass || 'max-w-[1140px] mx-auto px-4 sm:px-8'
                  : ''
              }
            >
              {data.heading && (
                <div className={`text-center ${isMobileView ? 'mb-6' : 'mb-8 sm:mb-10'}`}>
                  <h3
                    style={{fontFamily: pricingFont}}
                    className={`font-extrabold tracking-tight text-balance ${
                      isRoyal ? 'text-white' : 'text-slate-900'
                    } ${isMobileView ? 'text-xl' : 'text-2xl sm:text-3xl lg:text-[34px]'}`}
                  >
                    {renderHighlightedText(
                      data.heading,
                      data.highlightText,
                      data.highlightColor || '#059669',
                    )}
                  </h3>
                  {data.subheading && (
                    <p
                      className={`mt-2.5 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed ${
                        isRoyal ? 'text-blue-100/90' : 'text-slate-600'
                      }`}
                    >
                      {data.subheading}
                    </p>
                  )}
                </div>
              )}

              <div
                className={`max-w-4xl mx-auto rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-white grid ${
                  isMobileView ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
                }`}
              >
                {/* Price & Action Column */}
                <div
                  style={{background: ROYAL_BLUE_BG}}
                  className={`${
                    isMobileView ? 'p-6' : 'lg:col-span-5 p-7 sm:p-9'
                  } text-white flex flex-col justify-between text-center lg:text-start`}
                >
                  <div>
                    {data.kicker && (
                      <p className="text-xs sm:text-sm font-bold text-[#14E0B8]">
                        {data.kicker}
                      </p>
                    )}

                    <div className="mt-5 flex items-baseline justify-center lg:justify-start gap-3">
                      <span
                        dir="ltr"
                        className="text-5xl sm:text-6xl font-extrabold font-mono tabular-nums tracking-tight text-white leading-none"
                      >
                        {data.price}
                      </span>
                      {data.originalPrice && (
                        <span
                          dir="ltr"
                          className="text-xl sm:text-2xl font-mono tabular-nums text-blue-200/60 line-through"
                        >
                          {data.originalPrice}
                        </span>
                      )}
                    </div>

                    <p className="mt-2.5 text-lg sm:text-xl font-extrabold text-[#14E0B8]">
                      {data.periodLabel}
                    </p>

                    {data.billingNote && (
                      <p className="mt-2 text-xs sm:text-sm text-blue-100/85 leading-relaxed">
                        {data.billingNote}
                      </p>
                    )}
                  </div>

                  <div className="mt-7 pt-6 border-t border-cyan-400/20">
                    {(() => {
                      const pricingPaymentLink =
                        data.ctaActionType === 'url'
                          ? resolvePaymentUrl(data.ctaUrl)
                          : '';
                      const pricingBtnStyle = {
                        backgroundColor: data.ctaBgColor || '#10B981',
                        color: data.ctaTextColor || '#FFFFFF',
                      };
                      const pricingBtnClass =
                        'cta-animated-btn w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full text-sm sm:text-base font-bold shadow-lg shadow-emerald-950/35 hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer';
                      return !isEditor && pricingPaymentLink ? (
                        <a
                          href={pricingPaymentLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={pricingBtnStyle}
                          onClick={() => {
                            if (data.pixelEvent && data.pixelEvent !== 'None') {
                              trackFacebookEvent(
                                activePixels,
                                data.pixelEvent,
                                data.pixelValue,
                                data.pixelCurrency,
                              );
                            }
                          }}
                          className={pricingBtnClass}
                        >
                          <span>{data.ctaLabel}</span>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          style={pricingBtnStyle}
                          onClick={() =>
                            executeAction(data.ctaActionType, {
                              url: data.ctaUrl,
                              whatsappPhone: data.whatsappPhone,
                              whatsappMessage: data.whatsappMessage,
                              phoneNumber: data.phoneNumber,
                              openInNewTab: false,
                              pixelEvent: data.pixelEvent,
                              pixelValue: data.pixelValue,
                              pixelCurrency: data.pixelCurrency,
                            })
                          }
                          className={pricingBtnClass}
                        >
                          <span>{data.ctaLabel}</span>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </button>
                      );
                    })()}
                    {data.ctaSubtext && (
                      <p className="mt-3 text-xs text-blue-100/80 text-center">
                        {data.ctaSubtext}
                      </p>
                    )}
                  </div>
                </div>

                {/* Included Features Column */}
                <div
                  className={`${
                    isMobileView ? 'p-6' : 'lg:col-span-7 p-7 sm:p-9'
                  } bg-white flex flex-col justify-between`}
                >
                  <div>
                    <h4 className="text-base sm:text-lg font-extrabold text-slate-900">
                      {data.includedHeading}
                    </h4>
                    <ul className="mt-5 space-y-3.5">
                      {(data.features || []).map((feat, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed font-medium"
                        >
                          <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {data.comparisonNote && (
                    <div className="mt-7 pt-5 border-t border-slate-200/90 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {data.comparisonNote}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>
      );
    }

    case 'form': {
      return (
        <FormBlockView
          data={block.data}
          pageId={pageId}
          effectivePixelId={effectivePixelId}
          effectivePixelIds={effectivePixelIds}
          isEditor={isEditor}
          isMobileView={isMobileView}
          fullBleed={fullBleed}
          innerContainerClass={innerContainerClass}
        />
      );
    }

    case 'faq': {
      return (
        <FaqBlockView
          data={block.data}
          effectivePixelId={effectivePixelId}
          effectivePixelIds={effectivePixelIds}
          isEditor={isEditor}
          isMobileView={isMobileView}
          fullBleed={fullBleed}
          innerContainerClass={innerContainerClass}
        />
      );
    }

    case 'video': {
      const {data} = block;
      const baseEmbedUrl = extractVideoEmbedUrl(data.url);
      const embedUrl = baseEmbedUrl
        ? `${baseEmbedUrl}${baseEmbedUrl.includes('?') ? '&' : '?'}rel=0`
        : null;
      const videoFont = resolveFontFamilyCss(data.fontFamily);
      const widthClass =
        data.maxWidth === 'medium'
          ? 'max-w-2xl mx-auto'
          : 'max-w-4xl mx-auto';
      const aspectClass =
        data.aspectRatio === '4:3' ? 'aspect-[4/3]' : 'aspect-video';
      const videoPadClass = isMobileView
        ? 'py-8'
        : data.paddingY === 'lg'
          ? 'py-11 sm:py-16'
          : PADDING_MAP[data.paddingY];

      return (
        <section
          dir={data.dir || 'auto'}
          style={{fontFamily: videoFont}}
          className={videoPadClass}
        >
          {(data.title || data.subtitle) && (
            <div className={`text-center ${isMobileView ? 'mb-6' : 'mb-8 sm:mb-10'}`}>
              {data.title && (
                <h2
                  style={{fontFamily: videoFont}}
                  className={`font-extrabold tracking-tight text-slate-900 text-balance ${
                    isMobileView
                      ? 'text-xl'
                      : 'text-2xl sm:text-3xl lg:text-[34px]'
                  }`}
                >
                  {renderHighlightedText(
                    data.title,
                    data.highlightText,
                    data.highlightColor || '#059669',
                  )}
                </h2>
              )}
              {data.subtitle && (
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
                  {data.subtitle}
                </p>
              )}
            </div>
          )}

          <div
            className={`${widthClass} overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-slate-950 shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5`}
          >
            {embedUrl ? (
              <iframe
                src={embedUrl}
                title={data.title || 'فيديو توضيحي للبرنامج'}
                className={`w-full block ${aspectClass}`}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <div
                className={`w-full ${aspectClass} flex flex-col items-center justify-center text-slate-400 p-6 bg-slate-50`}
              >
                <Video className="w-8 h-8 mb-2 text-slate-300" />
                <span className="text-xs font-medium text-slate-500">
                  رابط الفيديو غير متاح
                </span>
              </div>
            )}
          </div>
        </section>
      );
    }

    case 'spacer': {
      const {data} = block;
      const heightMap = {
        '16': 'h-4',
        '32': 'h-8',
        '48': 'h-12',
        '64': 'h-16',
        '96': 'h-24',
      }[data.height];
      return (
        <div className={`${heightMap} flex items-center`}>
          {data.showDivider && (
            <div
              style={{backgroundColor: data.dividerColor || '#E2E8F0'}}
              className="w-full h-px"
            />
          )}
        </div>
      );
    }
  }
}
