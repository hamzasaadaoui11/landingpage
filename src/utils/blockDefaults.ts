import type {
  BlockType,
  FeatureIconName,
  FontFamilyChoice,
  PageBlock,
} from '../types/builder';

export function makeId(prefix = 'id'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function createBlock(type: BlockType): PageBlock {
  const id = makeId('blk');
  switch (type) {
    case 'hero_showcase':
      return {
        id,
        type: 'hero_showcase',
        data: {
          brandName: 'FacturaGo',
          showBrandHeader: true,
          title: 'إدارتك التجارية بالكامل... بين يديك!',
          highlightText: 'بين يديك!',
          highlightColor: '#10B981',
          subtitle:
            'أدر نشاطك التجاري من هاتفك أو حاسوبك، وتابع فواتيرك وعملاءك ومخزونك ومبيعاتك من مكان واحد.',
          theme: 'royal_blue',
          visualMode: 'app_devices',
          imageSrc: '/assets/aistudio/1_9b94a861.png',
          imageAlt: 'عرض واجهة التطبيق',
          desktopScreenSrc:
            '/assets/aistudio/Image_ChatGPT_13_de_c._2026__14_45_43_bd5f80e5.webp',
          mobileScreenSrc:
            '/assets/aistudio/Image_ChatGPT_13_de_c._2026__14_45_33_ebe28b03.webp',
          mockupCompany: 'ATLAS PRO DISTRIB SARL',
          mockupRevenue: '77,692.80 MAD',
          mockupExpenses: '2,570.00 MAD',
          showCta: true,
          ctaLabel: 'اكتشف FacturaGo الآن',
          ctaActionType: 'scroll_form',
          ctaUrl: '',
          whatsappPhone: '',
          whatsappMessage: 'السلام عليكم، أريد تجربة نظام FacturaGo.',
          phoneNumber: '',
          ctaBgColor: '#10B981',
          ctaTextColor: '#FFFFFF',
          priceHighlight: '30$ فقط مدى الحياة · دفع مرة واحدة بدون اشتراك شهري',
          pixelEvent: 'InitiateCheckout',
          pixelValue: '30',
          pixelCurrency: 'USD',
          highlights: [
            {id: makeId('hl'), label: 'Gestion Commerciale', icon: 'file'},
            {id: makeId('hl'), label: 'Application Mobile', icon: 'smartphone'},
            {id: makeId('hl'), label: 'Logiciel sur PC', icon: 'chart'},
          ],
          fontFamily: 'ibm_plex_arabic',
          dir: 'rtl',
          paddingY: 'sm',
        },
      };
    case 'heading':
      return {
        id,
        type: 'heading',
        data: {
          text: 'Votre titre principal accrocheur',
          highlightText: '',
          highlightColor: '#10B981',
          level: 'h2',
          align: 'center',
          color: '#0F172A',
          size: 'lg',
          paddingY: 'md',
        },
      };
    case 'text':
      return {
        id,
        type: 'text',
        data: {
          content:
            'Ajoutez ici votre texte de présentation, les détails de votre offre ou vos arguments clés pour convaincre vos visiteurs.',
          align: 'center',
          color: '#475569',
          size: 'md',
          maxWidth: 'medium',
          paddingY: 'sm',
        },
      };
    case 'image':
      return {
        id,
        type: 'image',
        data: {
          src: '/src/assets/images/hero_product_studio_1797164365615.jpg',
          alt: 'Image produit',
          caption: '',
          edgeToEdge: true,
          width: '100',
          widthPercent: 100,
          align: 'center',
          borderRadius: 'none',
          aspectRatio: 'auto',
          shadow: 'none',
          linkUrl: '',
          paddingY: 'none',
        },
      };
    case 'button':
      return {
        id,
        type: 'button',
        data: {
          label: 'Commander Maintenant',
          actionType: 'url',
          url: 'https://example.com',
          whatsappPhone: '',
          whatsappMessage: 'Bonjour, je souhaite commander ce produit.',
          phoneNumber: '',
          openInNewTab: true,
          bgColor: '#059669',
          textColor: '#FFFFFF',
          variant: 'solid',
          size: 'lg',
          width: 'auto',
          align: 'center',
          radius: 'full',
          icon: 'arrow',
          animated: true,
          subtext: '',
          pixelEvent: 'InitiateCheckout',
          pixelValue: '30',
          pixelCurrency: 'USD',
          paddingY: 'md',
        },
      };
    case 'split':
      return {
        id,
        type: 'split',
        data: {
          imageSrc: '/src/assets/images/split_feature_packaging_1797164367419.jpg',
          imageAlt: 'Visuel de présentation',
          imagePosition: 'left',
          title: 'Présentez votre produit en détail',
          body: 'Combinez une photo de qualité avec un message clair et un bouton d’action direct vers votre commande ou WhatsApp.',
          showButton: true,
          buttonLabel: 'Je commande',
          buttonActionType: 'scroll_form',
          buttonUrl: '',
          whatsappPhone: '',
          whatsappMessage: 'Bonjour, je suis intéressé par votre offre.',
          buttonBgColor: '#0A46A3',
          buttonTextColor: '#FFFFFF',
          pixelEvent: 'InitiateCheckout',
          paddingY: 'lg',
        },
      };
    case 'gallery':
      return {
        id,
        type: 'gallery',
        data: {
          columns: '2',
          gap: 'md',
          aspectRatio: '4:3',
          borderRadius: 'md',
          paddingY: 'md',
          items: [
            {
              id: makeId('gal'),
              src: '/src/assets/images/split_feature_packaging_1797164367419.jpg',
              alt: 'Vue produit 1',
              caption: '',
            },
            {
              id: makeId('gal'),
              src: '/src/assets/images/gallery_detail_craft_1797164365412.jpg',
              alt: 'Vue produit 2',
              caption: '',
            },
          ],
        },
      };
    case 'features':
      return {
        id,
        type: 'features',
        data: {
          heading: 'كل ما تحتاجه لإدارة تجارتك في مكان واحد!',
          highlightText: 'مكان واحد!',
          highlightColor: '#10B981',
          subheading: '',
          columns: '3',
          surfaceTheme: 'white',
          cardStyle: 'icon_badge',
          accentColor: '#10B981',
          paddingY: 'lg',
          items: [
            {
              id: makeId('feat'),
              title: 'Gestion des Clients',
              description: 'إدارة العملاء ومعاملاتهم بسهولة.',
              icon: 'users',
            },
            {
              id: makeId('feat'),
              title: 'Devis & Factures',
              description: 'إنشاء عروض الأسعار والفواتير باحترافية.',
              icon: 'file',
            },
            {
              id: makeId('feat'),
              title: 'Tableau de Bord',
              description: 'عرض مؤشرات نشاطك التجاري في لوحة تحكم موحدة.',
              icon: 'chart',
            },
          ],
        },
      };
    case 'pricing':
      return {
        id,
        type: 'pricing',
        data: {
          heading: 'عرض واحد واضح... بدون اشتراك شهري!',
          highlightText: 'بدون اشتراك شهري!',
          highlightColor: '#059669',
          subheading: 'ادفع مرة واحدة فقط واحصل على النسخة الكاملة من FacturaGo مدى الحياة.',
          kicker: 'رخصة كاملة · دفع مرة واحدة',
          price: '$30',
          originalPrice: '$79',
          periodLabel: 'مدى الحياة',
          billingNote: 'دفع لمرة واحدة فقط — بدون رسوم شهرية أو سنوية',
          includedHeading: 'كل ما تحصل عليه مع نسختك الكاملة:',
          features: [
            'تطبيق كامل للهاتف والحاسوب (Mobile & PC)',
            'فواتير وعروض أسعار وسندات تسليم PDF بلا حدود',
            'نقطة بيع POS + إدارة المخزون والعملاء والموردين',
            'دعم 3 لغات (العربية، الفرنسية، الإنجليزية) وعملتك المحلية',
            'جميع التحديثات المستقبلية مجاناً مدى الحياة',
            'دعم فني مباشر لتثبيت البرنامج وتشغيله في دقائق',
          ],
          comparisonNote:
            'بدلاً من دفع اشتراكات شهرية متكررة، امتلك FacturaGo بالكامل بدفعة واحدة فقط قيمتها 30$.',
          ctaLabel: 'احجز نسختك الآن بـ $30',
          ctaActionType: 'scroll_form',
          ctaUrl: '',
          whatsappPhone: '',
          whatsappMessage: 'السلام عليكم، أريد الاستفادة من عرض FacturaGo بـ 30$ مدى الحياة.',
          phoneNumber: '',
          ctaBgColor: '#10B981',
          ctaTextColor: '#FFFFFF',
          ctaSubtext: 'تفعيل سريع · بدون تجديد تلقائي',
          surfaceTheme: 'white',
          pixelEvent: 'InitiateCheckout',
          pixelValue: '30',
          pixelCurrency: 'USD',
          fontFamily: 'ibm_plex_arabic',
          dir: 'rtl',
          paddingY: 'lg',
        },
      };
    case 'form':
      return {
        id,
        type: 'form',
        data: {
          heading: 'حان الوقت لتطوير إدارة تجارتك!',
          highlightText: 'إدارة تجارتك!',
          highlightColor: '#10B981',
          subheading: 'أدخل معلوماتك وسنتواصل معك فوراً لتفعيل نسختك.',
          offerSummaryLabel: 'النسخة الكاملة مدى الحياة',
          offerSummaryPrice: '$30',
          offerSummaryNote: 'دفع مرة واحدة · بدون اشتراك',
          surfaceTheme: 'royal_blue',
          showName: true,
          showPhone: true,
          showCity: true,
          showEmail: false,
          showNote: false,
          submitLabel: 'تأكيد الطلب — $30 مدى الحياة',
          submitBgColor: '#10B981',
          submitTextColor: '#FFFFFF',
          successMessage: 'شكراً لك! تم تسجيل طلبك بنجاح وسنتواصل معك في أقرب وقت.',
          pixelEvent: 'Purchase',
          pixelValue: '30',
          pixelCurrency: 'USD',
          paddingY: 'lg',
        },
      };
    case 'faq':
      return {
        id,
        type: 'faq',
        data: {
          heading: 'الأسئلة الشائعة',
          highlightText: 'الشائعة',
          highlightColor: '#059669',
          subheading: 'كل الإجابات الواضحة حول استلام البرنامج، التفعيل مدى الحياة، والدعم الفني.',
          items: [
            {
              id: makeId('faq'),
              question: 'كيف سأتوصّل بالبرنامج بعد الدفع؟',
              answer:
                'بعد إتمام عملية الدفع وكتابة بريدك الإلكتروني، ستتوصّل مباشرة بملف مضغوط (ZIP) يحتوي على وثيقة شرح تفعيل البرنامج خطوة بخطوة، يكفي اتباعها لتفعيل نسختك والبدء في الاستخدام فوراً.',
            },
            {
              id: makeId('faq'),
              question: 'هل البرنامج يبقى معي مدى الحياة؟',
              answer:
                'نعم، البرنامج يبقى معك مدى الحياة بدفعة واحدة فقط (30$) بدون أي اشتراك شهري أو سنوي أو رسوم تجديد مخفية.',
            },
            {
              id: makeId('faq'),
              question: 'هل يوجد دعم فني إذا احتجت مساعدة؟',
              answer:
                'نعم بكل تأكيد! أي شيء لم تفهمه، أو إذا كانت لديك أي تساؤلات أو واجهك أي مشكل أثناء التفعيل أو الاستخدام، يمكنك مراسلتنا مباشرة على واتساب على الرقم +212 708 030 058 وسنساعدك فوراً.',
            },
          ],
          supportTitle: 'هل لديك سؤال آخر أو تحتاج مساعدة فورية؟',
          supportNote: 'تواصل معنا مباشرة عبر واتساب وسنجيبك في أسرع وقت.',
          whatsappPhone: '+212708030058',
          whatsappMessage: 'السلام عليكم، لدي استفسار حول برنامج FacturaGo.',
          whatsappLabel: 'راسلنا على واتساب',
          surfaceTheme: 'ice_blue',
          pixelEvent: 'Contact',
          fontFamily: 'ibm_plex_arabic',
          dir: 'rtl',
          paddingY: 'none',
        },
      };
    case 'video':
      return {
        id,
        type: 'video',
        data: {
          title: 'Découvrir en vidéo',
          url: '',
          aspectRatio: '16:9',
          maxWidth: 'medium',
          paddingY: 'md',
        },
      };
    case 'spacer':
      return {
        id,
        type: 'spacer',
        data: {
          height: '32',
          showDivider: false,
          dividerColor: '#E2E8F0',
        },
      };
  }
}

export function createFacturaGoBlocks(): PageBlock[] {
  return [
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
        ctaLabel: 'احصل على نسختك بـ $30 مدى الحياة',
        ctaActionType: 'scroll_form',
        ctaUrl: '',
        whatsappPhone: '',
        whatsappMessage: 'السلام عليكم، أريد الاستفادة من عرض FacturaGo بـ 30$ مدى الحياة.',
        phoneNumber: '',
        ctaBgColor: '#10B981',
        ctaTextColor: '#FFFFFF',
        priceHighlight: 'دفع مرة واحدة فقط · بدون اشتراك شهري أو سنوي',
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
      id: 'fg-compare-1',
      type: 'features',
      data: {
        heading: 'وداعاً للفوضى الورقية... انتقل إلى الحل الذكي!',
        highlightText: 'الحل الذكي!',
        highlightColor: '#059669',
        subheading: 'الفرق بين التسيير التقليدي وتسيير تجارتك عبر FacturaGo من أول يوم.',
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
      id: 'fg-modules-1',
      type: 'features',
      data: {
        heading: 'إدارة تجارتك كاملة في مكان واحد!',
        highlightText: 'في مكان واحد!',
        highlightColor: '#14E0B8',
        subheading: 'ثماني وحدات عملية تغطي كل عمليات البيع والشراء والمخزون دون أي تعقيد.',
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
        subheading: 'اختر اللغة التي ترتاح لها في التسيير وبدّل بينها في أي لحظة.',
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
            description: 'Une interface professionnelle en français pour gérer votre activité.',
            tag: 'FR',
            flag: 'FR',
          },
          {
            id: 'fg-lang-en',
            title: 'English',
            description: 'Manage your invoices, stock and clients through a clean English UI.',
            tag: 'EN',
            flag: 'GB',
          },
        ],
      },
    },
    {
      id: 'fg-currencies-1',
      type: 'features',
      data: {
        heading: 'اختر عملتك المحلية لوثائقك التجارية!',
        highlightText: 'عملتك المحلية',
        highlightColor: '#14E0B8',
        subheading: 'مناسب لأسواق متعددة — أصدر فواتيرك بعملة بلدك أو أي عملة أخرى حسب نشاطك.',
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
        subheading: 'سواء كنت تدير محلاً تجارياً أو شركة توزيع، ستوفر ساعات من العمل كل أسبوع.',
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
            description: 'نقطة بيع POS سريعة وجرد دقيق للمنتجات والمداخيل اليومية.',
            icon: 'store',
            imageSrc: '/assets/aistudio/fg_audience_shop.jpg',
          },
          {
            id: 'fg-aud-2',
            title: 'الشركات الصغيرة والمتوسطة',
            description: 'فواتير رسمية وعروض أسعار احترافية تحمل هوية شركتك.',
            icon: 'briefcase',
            imageSrc: '/assets/aistudio/fg_audience_sme.jpg',
          },
          {
            id: 'fg-aud-3',
            title: 'الموزعون وتجار الجملة',
            description: 'إصدار سندات التسليم ومتابعة طلبات الزبناء من الهاتف أثناء التنقل.',
            icon: 'truck',
            imageSrc: '/assets/aistudio/fg_audience_warehouse.jpg',
          },
          {
            id: 'fg-aud-4',
            title: 'رواد الأعمال',
            description: 'رؤية فورية للأرباح والمصروفات لاتخاذ قرارات أسرع بثقة.',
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
        ctaLabel: 'اطلب نسختك الآن بـ $30',
        ctaActionType: 'scroll_form',
        ctaUrl: '',
        whatsappPhone: '',
        whatsappMessage: 'السلام عليكم، أريد الاستفادة من عرض FacturaGo بـ 30$ مدى الحياة.',
        phoneNumber: '',
        ctaBgColor: '#10B981',
        ctaTextColor: '#FFFFFF',
        ctaSubtext: 'تفعيل فوري · بدون تجديد تلقائي',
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
      id: 'fg-form-1',
      type: 'form',
      data: {
        heading: 'حان الوقت لتطوير إدارة تجارتك!',
        highlightText: 'إدارة تجارتك!',
        highlightColor: '#14E0B8',
        subheading:
          'أدخل معلوماتك الآن وسيتواصل معك فريقنا لتفعيل نسختك الكاملة من FacturaGo على الهاتف والحاسوب.',
        offerSummaryLabel: 'النسخة الكاملة مدى الحياة',
        offerSummaryPrice: '$30',
        offerSummaryNote: 'دفع مرة واحدة · بدون اشتراك شهري',
        surfaceTheme: 'royal_blue',
        visualImageSrc: '/assets/aistudio/fg_happy_owner.jpg',
        fontFamily: 'ibm_plex_arabic',
        dir: 'rtl',
        showName: true,
        showPhone: true,
        showCity: true,
        showEmail: false,
        showNote: true,
        submitLabel: 'تأكيد الطلب — $30 مدى الحياة',
        submitBgColor: '#10B981',
        submitTextColor: '#FFFFFF',
        successMessage: 'شكراً لك! تم تسجيل طلبك بنجاح، سيتواصل معك فريقنا في أقرب وقت.',
        pixelEvent: 'Purchase',
        pixelValue: '30',
        pixelCurrency: 'USD',
        trustItems: [
          'دفع مرة واحدة 30$ مدى الحياة',
          'تطبيق للهاتف والحاسوب',
          'ثلاث لغات للاستخدام',
          'مرونة في العملة',
        ],
        paddingY: 'none',
      },
    },
    {
      id: 'fg-faq-1',
      type: 'faq',
      data: {
        heading: 'الأسئلة الشائعة حول FacturaGo',
        highlightText: 'FacturaGo',
        highlightColor: '#059669',
        subheading: 'إجابات واضحة على أكثر الأسئلة التي يطرحها عملاؤنا قبل البدء.',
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
        supportNote: 'فريق الدعم متواجد لمساعدتك مباشرة عبر واتساب في أي وقت.',
        whatsappPhone: '+212708030058',
        whatsappMessage: 'السلام عليكم، لدي استفسار بخصوص برنامج FacturaGo.',
        whatsappLabel: 'تواصل معنا عبر واتساب',
        surfaceTheme: 'ice_blue',
        pixelEvent: 'Contact',
        fontFamily: 'ibm_plex_arabic',
        dir: 'rtl',
        paddingY: 'none',
      },
    },
  ];
}

export function isSafeUrl(url: string): boolean {
  const trimmed = (url || '').trim();
  if (!trimmed) {
    return false;
  }
  if (
    trimmed.startsWith('/uploads/') ||
    trimmed.startsWith('/src/assets/') ||
    trimmed.startsWith('/assets/aistudio/')
  ) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return (
      parsed.protocol === 'http:' ||
      parsed.protocol === 'https:' ||
      parsed.protocol === 'tel:' ||
      parsed.protocol === 'mailto:'
    );
  } catch {
    return false;
  }
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = (phone || '').replace(/[^\d]/g, '');
  if (!digits) {
    return '';
  }
  const encoded = encodeURIComponent(message || '');
  return `https://wa.me/${digits}${encoded ? `?text=${encoded}` : ''}`;
}

export function extractVideoEmbedUrl(rawUrl: string): string | null {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) {
    return null;
  }
  try {
    const parsed = new URL(trimmed);
    if (
      parsed.hostname === 'www.youtube.com' ||
      parsed.hostname === 'youtube.com' ||
      parsed.hostname === 'm.youtube.com'
    ) {
      const videoId = parsed.searchParams.get('v');
      if (videoId && /^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
        return `https://www.youtube.com/embed/${videoId}`;
      }
      const shortsMatch = parsed.pathname.match(/^\/shorts\/([a-zA-Z0-9_-]{6,20})/);
      if (shortsMatch) {
        return `https://www.youtube.com/embed/${shortsMatch[1]}`;
      }
    }
    if (parsed.hostname === 'youtu.be') {
      const videoId = parsed.pathname.slice(1).split('/')[0];
      if (videoId && /^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
        return `https://www.youtube.com/embed/${videoId}`;
      }
    }
    if (parsed.hostname === 'vimeo.com' || parsed.hostname === 'www.vimeo.com') {
      const vimeoId = parsed.pathname.slice(1).split('/')[0];
      if (vimeoId && /^\d{5,15}$/.test(vimeoId)) {
        return `https://player.vimeo.com/video/${vimeoId}`;
      }
    }
  } catch {
    return null;
  }
  return null;
}

export const BLOCK_CATALOG: Array<{
  type: BlockType;
  label: string;
  description: string;
}> = [
  {type: 'image', label: 'Image', description: 'Photo ou bannière'},
  {type: 'button', label: 'Bouton', description: 'Bouton CTA + Pixel'},
  {type: 'heading', label: 'Titre', description: 'Grand titre + mot coloré'},
  {type: 'text', label: 'Texte', description: 'Paragraphe descriptif'},
  {type: 'form', label: 'Formulaire', description: 'Commande / Lead + Pixel'},
  {type: 'split', label: 'Image + Texte', description: 'Bloc 2 colonnes'},
  {type: 'gallery', label: 'Galerie', description: 'Grille de photos'},
  {type: 'features', label: 'Grille / Cartes', description: 'Avantages & points clés'},
  {type: 'pricing', label: 'Tarif / Offre', description: 'Prix unique & avantages'},
  {type: 'faq', label: 'FAQ / Questions', description: 'Questions & réponses + WhatsApp'},
  {type: 'video', label: 'Vidéo', description: 'YouTube ou Vimeo'},
  {type: 'spacer', label: 'Espace', description: 'Marge ou séparateur'},
];

export const FEATURE_ICON_OPTIONS: Array<{
  value: FeatureIconName;
  label: string;
}> = [
  {value: 'users', label: 'Clients (Users)'},
  {value: 'file', label: 'Devis & Factures'},
  {value: 'pos', label: 'Caisse POS'},
  {value: 'truck', label: 'Livraison'},
  {value: 'package', label: 'Stock'},
  {value: 'wallet', label: 'Paiements'},
  {value: 'chart', label: 'Tableau de bord'},
  {value: 'globe', label: 'Langues / Pays'},
  {value: 'store', label: 'Commerçants'},
  {value: 'briefcase', label: 'Entreprises / Fournisseurs'},
  {value: 'smartphone', label: 'Mobile'},
  {value: 'clock', label: 'Gain de temps'},
  {value: 'shield', label: 'Sécurité'},
  {value: 'check', label: 'Validation'},
];

export const COLOR_SWATCHES = [
  '#0F172A',
  '#0A46A3',
  '#10B981',
  '#059669',
  '#DC2626',
  '#D97706',
  '#FFFFFF',
];

export const FONT_FAMILY_OPTIONS: Array<{
  value: FontFamilyChoice;
  label: string;
}> = [
  {value: 'auto', label: 'Auto (Latin + Arabe Pro)'},
  {value: 'ibm_plex_arabic', label: 'IBM Plex Arabic (Pro & Simple)'},
  {value: 'tajawal', label: 'Tajawal (Arabe Simple & Doux)'},
  {value: 'cairo', label: 'Cairo (Arabe Moderne)'},
  {value: 'jakarta', label: 'Plus Jakarta Sans'},
];

export function resolveFontFamilyCss(choice?: FontFamilyChoice): string | undefined {
  switch (choice) {
    case 'ibm_plex_arabic':
      return "'IBM Plex Sans Arabic', 'DM Sans', system-ui, sans-serif";
    case 'tajawal':
      return "'Tajawal', 'DM Sans', system-ui, sans-serif";
    case 'cairo':
      return "'Cairo', 'DM Sans', system-ui, sans-serif";
    case 'jakarta':
      return "'Plus Jakarta Sans', 'IBM Plex Sans Arabic', system-ui, sans-serif";
    default:
      return undefined;
  }
}

export function isFullBleedBlock(block?: PageBlock): boolean {
  if (!block) {
    return false;
  }
  if (block.type === 'image') {
    return Boolean(block.data.edgeToEdge);
  }
  if (block.type === 'hero_showcase') {
    return true;
  }
  if (block.type === 'features' || block.type === 'pricing' || block.type === 'faq') {
    return (
      block.data.surfaceTheme === 'royal_blue' ||
      block.data.surfaceTheme === 'ice_blue'
    );
  }
  if (block.type === 'form') {
    return block.data.surfaceTheme === 'royal_blue';
  }
  return false;
}

