import type {PublicPageResponse} from '../types/builder';

/**
 * رابط صفحة الدفع (Checkout):
 * ضع رابط الدفع هنا مباشرة أو عبر متغير البيئة VITE_PAYMENT_URL في Vercel.
 */
export const PAYMENT_URL: string =
  import.meta.env.VITE_PAYMENT_URL?.trim() ||
  'https://pay.hotmart.com/F106767002N';

/**
 * معرفات Facebook Pixel (اختياري):
 * يمكنك إضافة معرف Pixel هنا أو عبر VITE_FACEBOOK_PIXEL_ID في Vercel (مفصولة بفاصلة إذا كانت متعددة).
 */
const ENV_PIXEL_IDS = (import.meta.env.VITE_FACEBOOK_PIXEL_ID || '')
  .split(/[\s,;]+/)
  .map((id: string) => id.trim())
  .filter(Boolean);

export const PIXEL_IDS: string[] = ENV_PIXEL_IDS;

export const FACTURAGO_LANDING_DATA: PublicPageResponse = {
  brandName: 'FacturaGo',
  paymentUrl: PAYMENT_URL,
  effectivePixelId: PIXEL_IDS[0] || '',
  effectivePixelIds: PIXEL_IDS,
  page: {
    id: 'facturago-landing',
    title: 'FacturaGo — إدارة تجارتك بالكامل بين يديك',
    slug: 'home',
    status: 'published',
    pixelId: PIXEL_IDS[0] || '',
    pixelIds: PIXEL_IDS,
    pixelMode: 'all',
    canvasBg: '#FFFFFF',
    maxWidth: '1140',
    fontFamily: 'ibm_plex_arabic',
    dir: 'rtl',
    seoDescription:
      'برنامج FacturaGo المتكامل لإدارة الفواتير، المخزون، المبيعات POS، العملاء والمدفوعات من الهاتف أو الحاسوب.',
    createdAt: '2026-12-13T12:24:20.549Z',
    updatedAt: '2026-12-17T00:00:00.000Z',
    blocks: [
      {
        id: 'fg-hero-1',
        type: 'hero_showcase',
        data: {
          brandName: 'FacturaGo',
          showBrandHeader: true,
          title: 'إدارة تجارتك بالكامل... بين يديك!',
          highlightText: 'بين يديك!',
          highlightColor: '#14E0B8',
          subtitle:
            'برنامج متكامل لإدارة نشاطك التجاري من الهاتف أو الحاسوب — أنشئ فواتيرك وعروض الأسعار، راقب مخزونك وتابع أرباحك في ثوانٍ.',
          theme: 'royal_blue',
          visualMode: 'app_devices',
          imageSrc: '/assets/aistudio/11_4591ca0d.png',
          imageAlt: 'واجهة نظام FacturaGo على الهاتف والحاسوب',
          desktopScreenSrc:
            '/assets/aistudio/Image_ChatGPT_13_de_c._2026__14_45_43_bd5f80e5.webp',
          mobileScreenSrc:
            '/assets/aistudio/Image_ChatGPT_13_de_c._2026__14_45_33_ebe28b03.webp',
          mockupCompany: 'ATLAS PRO DISTRIB SARL',
          mockupRevenue: '77,692.80 MAD',
          mockupExpenses: '2,570.00 MAD',
          showCta: true,
          ctaLabel: 'اضغط هنا للحصول على البرنامج',
          ctaActionType: 'url',
          ctaUrl: '',
          whatsappPhone: '',
          whatsappMessage:
            'السلام عليكم، أريد الاستفادة من عرض FacturaGo بـ 30$ مدى الحياة.',
          phoneNumber: '',
          ctaBgColor: '#10B981',
          ctaTextColor: '#FFFFFF',
          priceHighlight: '30$ فقط مدى الحياة · دفع مرة واحدة بدون اشتراك شهري',
          pixelEvent: 'InitiateCheckout',
          pixelValue: '30',
          pixelCurrency: 'USD',
          highlights: [
            {id: 'fg-hl-1', label: 'Gestion Commerciale', icon: 'chart'},
            {id: 'fg-hl-2', label: 'Application Mobile', icon: 'smartphone'},
            {id: 'fg-hl-3', label: 'Logiciel sur PC', icon: 'file'},
          ],
          fontFamily: 'ibm_plex_arabic',
          dir: 'rtl',
          paddingY: 'none',
        },
      },
      {
        id: 'fg-demo-video-1',
        type: 'video',
        data: {
          title: 'شاهد كيف يعمل FacturaGo خطوة بخطوة!',
          highlightText: 'FacturaGo',
          highlightColor: '#059669',
          subtitle:
            'فيديو توضيحي سريع يريك طريقة إنشاء الفواتير، متابعة المخزون، والعمل من الهاتف والحاسوب بكل سهولة.',
          url: 'https://www.youtube.com/watch?v=nexH_aUfnhs',
          aspectRatio: '16:9',
          maxWidth: 'full',
          fontFamily: 'ibm_plex_arabic',
          dir: 'rtl',
          paddingY: 'lg',
        },
      },
      {
        id: 'fg-compare-1',
        type: 'features',
        data: {
          heading: 'وداعاً للفوضى الورقية... انتقل إلى الحل الذكي!',
          highlightText: 'الحل الذكي!',
          highlightColor: '#059669',
          subheading:
            'الفرق بين التسيير التقليدي وتسيير تجارتك عبر FacturaGo من أول يوم.',
          columns: '2',
          surfaceTheme: 'ice_blue',
          cardStyle: 'comparison',
          accentColor: '#10B981',
          fontFamily: 'ibm_plex_arabic',
          dir: 'rtl',
          paddingY: 'none',
          items: [
            {
              id: 'fg-cmp-old',
              title: 'إدارة تقليدية؟',
              tag: 'before',
              imageSrc: '/assets/aistudio/fg_stressed_papers.jpg',
              description:
                'فواتير ورقية ضائعة وأخطاء متكررة في الحساب\nصعوبة تتبع المخزون والسلع الناقصة\nضياع الوقت في مراجعة الدفاتر والمدفوعات',
            },
            {
              id: 'fg-cmp-new',
              title: 'الحل الذكي مع FacturaGo',
              tag: 'after',
              imageSrc: '/assets/aistudio/fg_happy_owner.jpg',
              description:
                'عروض أسعار وفواتير احترافية جاهزة للتصدير PDF في ثوانٍ\nمراقبة فورية للمخزون والمبيعات من الهاتف أو الحاسوب\nلوحة تحكم دقيقة للأرباح والمصروفات أينما كنت',
            },
          ],
        },
      },
      {
        id: 'fg-cta-1',
        type: 'button',
        data: {
          label: 'اضغط هنا للحصول على البرنامج',
          actionType: 'url',
          url: '',
          whatsappPhone: '',
          whatsappMessage:
            'السلام عليكم، أريد شراء برنامج FacturaGo بـ 30$ مدى الحياة.',
          phoneNumber: '',
          openInNewTab: true,
          bgColor: '#10B981',
          textColor: '#FFFFFF',
          variant: 'solid',
          size: 'lg',
          fontFamily: 'ibm_plex_arabic',
          width: 'auto',
          align: 'center',
          radius: 'full',
          icon: 'arrow',
          animated: true,
          subtext: '30$ فقط مدى الحياة · دفع مرة واحدة بدون اشتراك شهري',
          pixelEvent: 'InitiateCheckout',
          pixelValue: '30',
          pixelCurrency: 'USD',
          paddingY: 'lg',
        },
      },
      {
        id: 'fg-modules-1',
        type: 'features',
        data: {
          heading: 'إدارة تجارتك كاملة في مكان واحد!',
          highlightText: 'في مكان واحد!',
          highlightColor: '#14E0B8',
          subheading:
            'ثماني وحدات عملية تغطي كل عمليات البيع والشراء والمخزون دون أي تعقيد.',
          columns: '4',
          surfaceTheme: 'royal_blue',
          cardStyle: 'dark_glass',
          accentColor: '#14E0B8',
          fontFamily: 'ibm_plex_arabic',
          dir: 'rtl',
          paddingY: 'none',
          items: [
            {
              id: 'fg-mod-1',
              title: 'Gestion des Clients',
              description: 'إدارة العملاء ومعاملاتهم وديونهم بوضوح.',
              icon: 'users',
            },
            {
              id: 'fg-mod-2',
              title: 'Gestion des Fournisseurs',
              description: 'تنظيم الموردين وفواتير المشتريات في مكان واحد.',
              icon: 'truck',
            },
            {
              id: 'fg-mod-3',
              title: 'Devis & Factures',
              description: 'إنشاء العروض والفواتير وتصديرها بصيغة PDF.',
              icon: 'file',
            },
            {
              id: 'fg-mod-4',
              title: 'Gestion de Stock',
              description: 'مراقبة المخزون وحركات المنتجات لحظياً.',
              icon: 'package',
            },
            {
              id: 'fg-mod-5',
              title: 'Caisse POS',
              description: 'تسجيل المبيعات بسرعة بنظام نقاط البيع.',
              icon: 'pos',
            },
            {
              id: 'fg-mod-6',
              title: 'Suivi des Paiements',
              description: 'متابعة المدفوعات والفواتير المستحقة بدقة.',
              icon: 'wallet',
            },
            {
              id: 'fg-mod-7',
              title: 'Bons de Livraison',
              description: 'إصدار سندات التسليم وتنظيم عمليات التوصيل.',
              icon: 'briefcase',
            },
            {
              id: 'fg-mod-8',
              title: 'Tableau de Bord',
              description: 'مؤشرات حية لمتابعة نمو أرباحك ومصاريفك.',
              icon: 'chart',
            },
          ],
        },
      },
      {
        id: 'fg-langs-1',
        type: 'features',
        data: {
          heading: 'واجهة متعددة اللغات تناسب فريق عملك!',
          highlightText: 'متعددة اللغات',
          highlightColor: '#0A46A3',
          subheading:
            'اختر اللغة التي ترتاح لها في التسيير وبدّل بينها في أي لحظة.',
          columns: '3',
          surfaceTheme: 'white',
          cardStyle: 'compact',
          accentColor: '#059669',
          fontFamily: 'ibm_plex_arabic',
          dir: 'rtl',
          paddingY: 'lg',
          items: [
            {
              id: 'fg-lang-ar',
              title: 'العربية',
              description: 'واجهة عربية بسيطة وواضحة لتسيير تجارتك بسلاسة.',
              tag: 'AR',
              flag: 'AR',
            },
            {
              id: 'fg-lang-fr',
              title: 'Français',
              description:
                'Une interface professionnelle en français pour gérer votre activité.',
              tag: 'FR',
              flag: 'FR',
            },
            {
              id: 'fg-lang-en',
              title: 'English',
              description:
                'Manage your invoices, stock and clients through a clean English UI.',
              tag: 'EN',
              flag: 'GB',
            },
          ],
        },
      },
      {
        id: 'fg-cta-2',
        type: 'button',
        data: {
          label: 'اضغط هنا للحصول على البرنامج',
          actionType: 'url',
          url: '',
          whatsappPhone: '',
          whatsappMessage:
            'السلام عليكم، أريد شراء برنامج FacturaGo بـ 30$ مدى الحياة.',
          phoneNumber: '',
          openInNewTab: true,
          bgColor: '#10B981',
          textColor: '#FFFFFF',
          variant: 'solid',
          size: 'lg',
          fontFamily: 'ibm_plex_arabic',
          width: 'auto',
          align: 'center',
          radius: 'full',
          icon: 'arrow',
          animated: true,
          subtext:
            'تفعيل فوري عبر البريد الإلكتروني · رخصة مدى الحياة بـ 30$',
          pixelEvent: 'InitiateCheckout',
          pixelValue: '30',
          pixelCurrency: 'USD',
          paddingY: 'md',
        },
      },
      {
        id: 'fg-currencies-1',
        type: 'features',
        data: {
          heading: 'اختر عملتك المحلية لوثائقك التجارية!',
          highlightText: 'عملتك المحلية',
          highlightColor: '#14E0B8',
          subheading:
            'مناسب لأسواق متعددة — أصدر فواتيرك بعملة بلدك أو أي عملة أخرى حسب نشاطك.',
          columns: '4',
          surfaceTheme: 'royal_blue',
          cardStyle: 'compact',
          accentColor: '#059669',
          fontFamily: 'ibm_plex_arabic',
          dir: 'rtl',
          paddingY: 'none',
          items: [
            {
              id: 'fg-cur-mad',
              title: 'المغرب',
              description: 'Dirham Marocain · الدرهم المغربي',
              tag: 'MAD',
              flag: 'MA',
            },
            {
              id: 'fg-cur-dzd',
              title: 'الجزائر',
              description: 'Dinar Algérien · الدينار الجزائري',
              tag: 'DZD',
              flag: 'DZ',
            },
            {
              id: 'fg-cur-tnd',
              title: 'تونس',
              description: 'Dinar Tunisien · الدينار التونسي',
              tag: 'TND',
              flag: 'TN',
            },
            {
              id: 'fg-cur-lbp',
              title: 'لبنان',
              description: 'Livre Libanaise · الليرة اللبنانية',
              tag: 'LBP',
              flag: 'LB',
            },
          ],
        },
      },
      {
        id: 'fg-audience-1',
        type: 'features',
        data: {
          heading: 'لمن يناسب FacturaGo؟',
          highlightText: 'FacturaGo؟',
          highlightColor: '#0A46A3',
          subheading:
            'سواء كنت تدير محلاً تجارياً أو شركة توزيع، ستوفر ساعات من العمل كل أسبوع.',
          columns: '4',
          surfaceTheme: 'ice_blue',
          cardStyle: 'icon_badge',
          accentColor: '#059669',
          fontFamily: 'ibm_plex_arabic',
          dir: 'rtl',
          paddingY: 'none',
          items: [
            {
              id: 'fg-aud-1',
              title: 'التجار وأصحاب المحلات',
              description:
                'نقطة بيع POS سريعة وجرد دقيق للمنتجات والمداخيل اليومية.',
              icon: 'store',
              imageSrc: '/assets/aistudio/fg_audience_shop.jpg',
            },
            {
              id: 'fg-aud-2',
              title: 'الشركات الصغيرة والمتوسطة',
              description:
                'فواتير رسمية وعروض أسعار احترافية تحمل هوية شركتك.',
              icon: 'briefcase',
              imageSrc: '/assets/aistudio/fg_audience_sme.jpg',
            },
            {
              id: 'fg-aud-3',
              title: 'الموزعون وتجار الجملة',
              description:
                'إصدار سندات التسليم ومتابعة طلبات الزبناء من الهاتف أثناء التنقل.',
              icon: 'truck',
              imageSrc: '/assets/aistudio/fg_audience_warehouse.jpg',
            },
            {
              id: 'fg-aud-4',
              title: 'رواد الأعمال',
              description:
                'رؤية فورية للأرباح والمصروفات لاتخاذ قرارات أسرع بثقة.',
              icon: 'chart',
              imageSrc: '/assets/aistudio/fg_audience_entrepreneur.jpg',
            },
          ],
        },
      },
      {
        id: 'fg-pricing-1',
        type: 'pricing',
        data: {
          heading: 'سعر واحد بسيط... وامتلكه مدى الحياة!',
          highlightText: 'مدى الحياة!',
          highlightColor: '#059669',
          subheading:
            'لا مزيد من الاشتراكات الشهرية المرهقة — ادفع مرة واحدة فقط واحصل على جميع المزايا والتحديثات.',
          kicker: 'عرض خاص · رخصة مدى الحياة',
          price: '$30',
          originalPrice: '$79',
          periodLabel: 'مدى الحياة',
          billingNote: 'دفع لمرة واحدة فقط — بدون رسوم شهرية أو خفية',
          includedHeading: 'ماذا يشمل عرض الـ 30$ مدى الحياة؟',
          features: [
            'استخدام كامل على الهاتف والحاسوب (Mobile & PC)',
            'فواتير، عروض أسعار وسندات تسليم PDF بلا حدود',
            'نظام الكاشير POS + إدارة المخزون والعملاء والموردين',
            'دعم 3 لغات (العربية، الفرنسية، الإنجليزية) وجميع العملات',
            'جميع التحديثات المستقبلية مجاناً مدى الحياة',
            'مواكبة ودعم فني مباشر لتشغيل نسختك في دقائق',
          ],
          comparisonNote:
            'بدلاً من دفع 15$ إلى 30$ كل شهر في برامج أخرى، ادفع 30$ مرة واحدة وامتلك FacturaGo مدى الحياة.',
          ctaLabel: 'اضغط هنا للحصول على البرنامج',
          ctaActionType: 'url',
          ctaUrl: '',
          whatsappPhone: '+212708030058',
          whatsappMessage:
            'السلام عليكم، أريد الاستفادة من عرض FacturaGo بـ 30$ مدى الحياة.',
          phoneNumber: '',
          ctaBgColor: '#10B981',
          ctaTextColor: '#FFFFFF',
          ctaSubtext: 'تفعيل فوري · دفع آمن مرة واحدة بـ 30$',
          surfaceTheme: 'white',
          pixelEvent: 'InitiateCheckout',
          pixelValue: '30',
          pixelCurrency: 'USD',
          fontFamily: 'ibm_plex_arabic',
          dir: 'rtl',
          paddingY: 'lg',
        },
      },
      {
        id: 'fg-faq-1',
        type: 'faq',
        data: {
          heading: 'الأسئلة الشائعة حول FacturaGo',
          highlightText: 'FacturaGo',
          highlightColor: '#14E0B8',
          subheading:
            'إجابات واضحة على أكثر الأسئلة التي يطرحها عملاؤنا قبل البدء.',
          items: [
            {
              id: 'fg-faq-delivery',
              question: 'كيف سأتوصّل بالبرنامج بعد الدفع؟',
              answer:
                'بعد إتمام عملية الدفع وإدخال بريدك الإلكتروني، ستتوصّل مباشرة بملف مضغوط (ZIP) يحتوي على وثيقة شرح تفعيل البرنامج خطوة بخطوة، يكفي اتباعها لتفعيل نسختك والبدء في تسيير تجارتك فوراً.',
            },
            {
              id: 'fg-faq-lifetime',
              question: 'هل البرنامج يبقى معي مدى الحياة؟',
              answer:
                'نعم، البرنامج يبقى ملكك مدى الحياة بدفعة واحدة فقط (30$)، بدون أي اشتراك شهري أو سنوي وبدون أي رسوم إضافية مستقبلاً.',
            },
            {
              id: 'fg-faq-support',
              question: 'هل يوجد دعم فني إذا واجهت أي مشكل؟',
              answer:
                'نعم بكل تأكيد! أي شيء لم تفهمه، أو إذا كانت لديك أي تساؤلات أو وقع لك أي مشكل، يمكنك مراسلتنا مباشرة على واتساب عبر الرقم +212 708 030 058 وفريقنا سيساعدك خطوة بخطوة.',
            },
          ],
          supportTitle: 'هل لديك سؤال آخر أو تحتاج مساعدة؟',
          supportNote:
            'فريق الدعم متواجد لمساعدتك مباشرة عبر واتساب في أي وقت.',
          whatsappPhone: '+212708030058',
          whatsappMessage:
            'السلام عليكم، لدي استفسار بخصوص برنامج FacturaGo.',
          whatsappLabel: 'تواصل معنا عبر واتساب',
          surfaceTheme: 'royal_blue',
          pixelEvent: 'Contact',
          fontFamily: 'ibm_plex_arabic',
          dir: 'rtl',
          paddingY: 'none',
        },
      },
      {
        id: 'fg-cta-3',
        type: 'button',
        data: {
          label: 'اضغط هنا للحصول على البرنامج',
          actionType: 'url',
          url: '',
          whatsappPhone: '+212708030058',
          whatsappMessage:
            'السلام عليكم، أريد شراء برنامج FacturaGo بـ 30$ مدى الحياة.',
          phoneNumber: '',
          openInNewTab: true,
          bgColor: '#10B981',
          textColor: '#FFFFFF',
          variant: 'solid',
          size: 'lg',
          fontFamily: 'ibm_plex_arabic',
          width: 'auto',
          align: 'center',
          radius: 'full',
          icon: 'arrow',
          animated: true,
          subtext: 'احصل على نسختك الآن بـ 30$ فقط مدى الحياة',
          pixelEvent: 'InitiateCheckout',
          pixelValue: '30',
          pixelCurrency: 'USD',
          paddingY: 'lg',
        },
      },
    ],
  },
};
