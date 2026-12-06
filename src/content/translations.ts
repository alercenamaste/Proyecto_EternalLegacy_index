export type Language = "es" | "en" | "ru" | "ar";

export const SUPPORTED_LANGUAGES: readonly Language[] = ["es", "en", "ru", "ar"] as const;

export const LANGUAGE_OPTIONS: ReadonlyArray<{
  code: Language;
  label: string;
  dir: "ltr" | "rtl";
  ogLocale: string;
}> = [
  { code: "es", label: "Español", dir: "ltr", ogLocale: "es_ES" },
  { code: "en", label: "English", dir: "ltr", ogLocale: "en_US" },
  { code: "ru", label: "Русский", dir: "ltr", ogLocale: "ru_RU" },
  { code: "ar", label: "العربية", dir: "rtl", ogLocale: "ar_SA" },
];

export interface TranslationContent {
  lang: Language;
  dir: "ltr" | "rtl";
  brandName: string;
  languageSelectorLabel: string;
  seo: {
    homeTitle: string;
    homeDescription: string;
    howItWorksTitle: string;
    howItWorksDescription: string;
    notFoundTitle: string;
  };
  nav: {
    howItWorks: string;
    gallery: string;
    stories: string;
    getStarted: string;
    backToHome: string;
    homeAriaLabel: string;
  };
  hero: {
    imageAlt: string;
    eyebrow: string;
    titleLine1: string;
    titleHighlight: string;
    titleLine2Suffix: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  stepsSection: {
    eyebrow: string;
    titleLine1: string;
    titleHighlight: string;
    steps: Array<{
      title: string;
      desc: string;
    }>;
  };
  legacySection: {
    primaryImageAlt: string;
    secondaryImageAlt: string;
    eyebrow: string;
    titleLine1: string;
    titleHighlight: string;
    paragraph1: string;
    paragraph2: string;
    cta: string;
  };
  qrSection: {
    eyebrow: string;
    titleLine1: string;
    titleHighlight: string;
    description: string;
    features: string[];
    scanLabel: string;
    qrAriaLabel: string;
  };
  gallerySection: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    imageAlts: [string, string, string, string];
  };
  testimonialsSection: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    items: Array<{
      name: string;
      role: string;
      text: string;
    }>;
  };
  ctaSection: {
    titleLine1: string;
    titleHighlight: string;
    description: string;
    button: string;
  };
  footer: {
    tagline: string;
    contactTitle: string;
    contactEmail: string;
    contactPhone: string;
    followUsTitle: string;
    socialLabels: {
      instagram: string;
      facebook: string;
      email: string;
    };
    quote: string;
    copyright: (year: number) => string;
  };
  howItWorksPage: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    steps: Array<{
      n: string;
      title: string;
      desc: string;
      bullets: [string, string, string];
    }>;
    qrStyles: [string, string, string, string];
    processNotice: string;
    ctaTitleLine1: string;
    ctaTitleHighlight: string;
    ctaDescription: string;
    ctaButton: string;
  };
  notFound: {
    code: string;
    message: string;
    backHome: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  es: {
    lang: "es",
    dir: "ltr",
    brandName: "EternalLegacy",
    languageSelectorLabel: "Seleccionar idioma",
    seo: {
      homeTitle: "EternalLegacy | Memorias que perduran",
      homeDescription:
        "Preserva la voz, las fotografías y los videos de quienes amas en un recuerdo digital eterno accesible mediante un código QR.",
      howItWorksTitle: "Cómo funciona | EternalLegacy",
      howItWorksDescription:
        "Descubre en cuatro pasos sencillos cómo crear un recuerdo digital con código QR en EternalLegacy.",
      notFoundTitle: "Página no encontrada | EternalLegacy",
    },
    nav: {
      howItWorks: "Cómo funciona",
      gallery: "Galería",
      stories: "Historias",
      getStarted: "Comenzar",
      backToHome: "Volver al inicio",
      homeAriaLabel: "EternalLegacy, ir al inicio",
    },
    hero: {
      imageAlt: "Recuerdos familiares flotando en un paisaje al amanecer",
      eyebrow: "Preservar · Recordar · Conectar",
      titleLine1: "Su memoria,",
      titleHighlight: "eterna",
      titleLine2Suffix: " en un instante.",
      subtitle:
        "Una plataforma para preservar la voz, las imágenes y los videos de quienes ya no están, convirtiéndolos en un legado digital al alcance de un escaneo.",
      primaryCta: "Crear Recuerdo Digital",
      secondaryCta: "Ver cómo funciona",
    },
    stepsSection: {
      eyebrow: "Cómo funciona",
      titleLine1: "Cuatro pasos",
      titleHighlight: "para guardar una vida.",
      steps: [
        {
          title: "Sube tus recuerdos",
          desc: "Fotografías, videos y audios familiares, todo en un lugar seguro.",
        },
        {
          title: "Crea el recuerdo digital",
          desc: "Personaliza una página única con la historia de quien amas.",
        },
        {
          title: "Genera tu código QR",
          desc: "Un símbolo elegante que guarda toda una vida de momentos.",
        },
        {
          title: "Escanea y reconéctate",
          desc: "Accede a los recuerdos desde cualquier lugar, en segundos.",
        },
      ],
    },
    legacySection: {
      primaryImageAlt: "Manos sosteniendo fotos familiares",
      secondaryImageAlt: "Familia al atardecer",
      eyebrow: "Legado",
      titleLine1: "Lo que amamos",
      titleHighlight: "nunca se pierde.",
      paragraph1:
        "Una voz grabada en una llamada antigua. La risa en un video familiar. Una fotografía guardada en un cajón. Todo eso merece vivir más allá del tiempo.",
      paragraph2:
        "Creamos un espacio íntimo y elegante donde la memoria se convierte en un puente entre generaciones.",
      cta: "Explorar ejemplos",
    },
    qrSection: {
      eyebrow: "Acceso simple",
      titleLine1: "Un escaneo,",
      titleHighlight: "toda una vida.",
      description:
        "Cada recuerdo digital genera un código QR único y elegante. Imprímelo en una placa, llévalo en una joya o compártelo con tu familia. Un gesto que abre un mundo entero.",
      features: [
        "Compatible con cualquier dispositivo",
        "Sin necesidad de aplicaciones",
        "Privacidad protegida y permanente",
      ],
      scanLabel: "Escanéame",
      qrAriaLabel: "Código QR decorativo de ejemplo",
    },
    gallerySection: {
      eyebrow: "Galería",
      titlePrefix: "Momentos que ",
      titleHighlight: "permanecen.",
      imageAlts: [
        "Manos sosteniendo fotografías familiares",
        "Familia al atardecer",
        "Vinilo y fotografías antiguas",
        "Álbum familiar con QR",
      ],
    },
    testimonialsSection: {
      eyebrow: "Historias",
      titlePrefix: "Voces que ",
      titleHighlight: "acompañan.",
      items: [
        {
          name: "Lucía M.",
          text: "Cada vez que escaneo el QR, escucho la voz de mi madre. Es como si nunca se hubiera ido.",
          role: "Hija",
        },
        {
          name: "Andrés R.",
          text: "Pude regalarle a mis hijos los recuerdos de su abuelo. Un legado que nunca se borra.",
          role: "Padre",
        },
        {
          name: "Carmen P.",
          text: "La emoción de digitalizar 40 años de fotos en una sola página fue indescriptible.",
          role: "Nieta",
        },
      ],
    },
    ctaSection: {
      titleLine1: "Comienza el legado",
      titleHighlight: "de quien amas.",
      description: "Crea hoy un espacio que tus seres queridos podrán visitar siempre.",
      button: "Crear Recuerdo Digital",
    },
    footer: {
      tagline: "Un puente entre quienes amamos y el tiempo que sigue.",
      contactTitle: "Contacto",
      contactEmail: "EternalLegacy@gmail.com",
      contactPhone: "+56 972 150 129",
      followUsTitle: "Síguenos",
      socialLabels: {
        instagram: "Instagram de EternalLegacy",
        facebook: "Facebook de EternalLegacy",
        email: "Correo electrónico de EternalLegacy",
      },
      quote: "“Quienes amamos viven en cada recuerdo que decidimos guardar.”",
      copyright: (year) => `© ${year} EternalLegacy. Todos los derechos reservados.`,
    },
    howItWorksPage: {
      eyebrow: "Proceso paso a paso",
      titlePrefix: "Cómo ",
      titleHighlight: "funciona.",
      subtitle:
        "Cuatro pasos sencillos para transformar los recuerdos de quien amas en un legado digital eterno.",
      steps: [
        {
          n: "01",
          title: "Regístrate y sube tu contenido",
          desc: "Crea tu cuenta en pocos segundos con tu correo electrónico. Una vez dentro, podrás subir fotografías, videos y audios de tu ser querido a un espacio privado y seguro.",
          bullets: [
            "Registro con correo electrónico",
            "Espacio personal y privado",
            "Sube imágenes, videos y audios",
          ],
        },
        {
          n: "02",
          title: "Revisa cómo quedará",
          desc: "Visualiza una vista previa completa de tu recuerdo digital. Edita, reordena o ajusta lo que quieras hasta que cada detalle refleje exactamente lo que deseas transmitir.",
          bullets: [
            "Vista previa en tiempo real",
            "Edita y reordena libremente",
            "Aprueba cuando estés conforme",
          ],
        },
        {
          n: "03",
          title: "Elige tu diseño de QR",
          desc: "Selecciona entre cuatro formatos elegantes de código QR diseñados para diferentes superficies y estilos. Encuentra el que mejor honra la memoria de quien amas.",
          bullets: [
            "4 diseños exclusivos disponibles",
            "Acabados premium y elegantes",
            "Personalización a tu gusto",
          ],
        },
        {
          n: "04",
          title: "Paga y recibe tu QR",
          desc: "Finaliza con cualquier método de pago disponible. Recibirás un correo de confirmación con tu número de proceso, y comenzaremos a confeccionar tu QR físico de inmediato.",
          bullets: [
            "Todos los métodos de pago",
            "Correo con número de proceso",
            "Confección y envío inmediato",
          ],
        },
      ],
      qrStyles: ["Clásico", "Minimal", "Floral", "Mármol"],
      processNotice:
        "Recibirás un correo con tu número de proceso para hacer seguimiento en todo momento.",
      ctaTitleLine1: "¿Listo para comenzar",
      ctaTitleHighlight: "el legado?",
      ctaDescription: "Empieza hoy y conserva para siempre lo que más importa.",
      ctaButton: "Crear Recuerdo Digital",
    },
    notFound: {
      code: "404",
      message: "¡Vaya! Página no encontrada",
      backHome: "Volver al inicio",
    },
  },

  en: {
    lang: "en",
    dir: "ltr",
    brandName: "EternalLegacy",
    languageSelectorLabel: "Select language",
    seo: {
      homeTitle: "EternalLegacy | Memories That Endure",
      homeDescription:
        "Preserve the voice, photographs, and videos of those you love in an eternal digital memorial accessible with a single QR code scan.",
      howItWorksTitle: "How It Works | EternalLegacy",
      howItWorksDescription:
        "Discover in four simple steps how to create a digital memory with a QR code on EternalLegacy.",
      notFoundTitle: "Page Not Found | EternalLegacy",
    },
    nav: {
      howItWorks: "How it works",
      gallery: "Gallery",
      stories: "Stories",
      getStarted: "Get Started",
      backToHome: "Back to home",
      homeAriaLabel: "EternalLegacy, go to home",
    },
    hero: {
      imageAlt: "Family memories floating across a sunrise landscape",
      eyebrow: "Preserve · Remember · Connect",
      titleLine1: "Their memory,",
      titleHighlight: "eternal",
      titleLine2Suffix: " in an instant.",
      subtitle:
        "A platform to preserve the voice, photos, and videos of those who are no longer here, turning them into a digital legacy within reach of a scan.",
      primaryCta: "Create Digital Memory",
      secondaryCta: "See how it works",
    },
    stepsSection: {
      eyebrow: "How it works",
      titleLine1: "Four steps",
      titleHighlight: "to preserve a life.",
      steps: [
        {
          title: "Upload your memories",
          desc: "Family photographs, videos, and audio recordings, all in one secure place.",
        },
        {
          title: "Create the digital memory",
          desc: "Customize a unique page telling the story of the person you love.",
        },
        {
          title: "Generate your QR code",
          desc: "An elegant symbol that safeguards a lifetime of meaningful moments.",
        },
        {
          title: "Scan and reconnect",
          desc: "Access cherished memories from anywhere, in just seconds.",
        },
      ],
    },
    legacySection: {
      primaryImageAlt: "Hands holding family photographs",
      secondaryImageAlt: "Family at sunset",
      eyebrow: "Legacy",
      titleLine1: "What we love",
      titleHighlight: "is never lost.",
      paragraph1:
        "A voice recorded on an old phone call. Laughter captured in a family video. A photograph tucked away in a drawer. All of it deserves to live beyond time.",
      paragraph2:
        "We create an intimate, elegant space where memory becomes a bridge between generations.",
      cta: "Explore examples",
    },
    qrSection: {
      eyebrow: "Simple access",
      titleLine1: "One scan,",
      titleHighlight: "a whole lifetime.",
      description:
        "Every digital memory generates a unique, elegant QR code. Print it on a plaque, wear it in a piece of jewelry, or share it with your family. A simple gesture that opens an entire world.",
      features: [
        "Compatible with any device",
        "No apps required",
        "Protected and permanent privacy",
      ],
      scanLabel: "Scan me",
      qrAriaLabel: "Decorative sample QR code",
    },
    gallerySection: {
      eyebrow: "Gallery",
      titlePrefix: "Moments that ",
      titleHighlight: "remain.",
      imageAlts: [
        "Hands holding family photographs",
        "Family at sunset",
        "Vinyl record and vintage photographs",
        "Family photo album with QR code",
      ],
    },
    testimonialsSection: {
      eyebrow: "Stories",
      titlePrefix: "Voices that ",
      titleHighlight: "stay with us.",
      items: [
        {
          name: "Lucia M.",
          text: "Every time I scan the QR code, I hear my mother's voice. It feels as though she never left.",
          role: "Daughter",
        },
        {
          name: "Andres R.",
          text: "I was able to give my children the memories of their grandfather. A legacy that will never fade.",
          role: "Father",
        },
        {
          name: "Carmen P.",
          text: "The emotion of bringing 40 years of photographs together onto one page was indescribable.",
          role: "Granddaughter",
        },
      ],
    },
    ctaSection: {
      titleLine1: "Begin the legacy",
      titleHighlight: "of someone you love.",
      description: "Create a space today that your loved ones can always return to.",
      button: "Create Digital Memory",
    },
    footer: {
      tagline: "A bridge between those we love and the time that carries on.",
      contactTitle: "Contact",
      contactEmail: "EternalLegacy@gmail.com",
      contactPhone: "+56 972 150 129",
      followUsTitle: "Follow us",
      socialLabels: {
        instagram: "EternalLegacy Instagram",
        facebook: "EternalLegacy Facebook",
        email: "Email EternalLegacy",
      },
      quote: "“Those we love live on in every memory we choose to keep.”",
      copyright: (year) => `© ${year} EternalLegacy. All rights reserved.`,
    },
    howItWorksPage: {
      eyebrow: "Step-by-step process",
      titlePrefix: "How ",
      titleHighlight: "it works.",
      subtitle:
        "Four simple steps to transform the memories of someone you love into an eternal digital legacy.",
      steps: [
        {
          n: "01",
          title: "Sign up and upload your content",
          desc: "Create your account in seconds with your email address. Once inside, you can upload photos, videos, and audio recordings of your loved one to a private, secure space.",
          bullets: [
            "Email registration",
            "Personal and private space",
            "Upload images, videos, and audio",
          ],
        },
        {
          n: "02",
          title: "Preview how it will look",
          desc: "View a complete preview of your digital memory. Edit, reorder, or refine anything you wish until every detail reflects exactly what you want to share.",
          bullets: [
            "Real-time preview",
            "Edit and reorder freely",
            "Approve when you are happy",
          ],
        },
        {
          n: "03",
          title: "Choose your QR design",
          desc: "Select from four elegant QR code formats crafted for different surfaces and styles. Find the one that best honors the memory of the person you love.",
          bullets: [
            "4 exclusive designs available",
            "Premium, elegant finishes",
            "Customized to your taste",
          ],
        },
        {
          n: "04",
          title: "Pay and receive your QR",
          desc: "Complete your order using any available payment method. You will receive a confirmation email with your process number, and we will begin crafting your physical QR right away.",
          bullets: [
            "All payment methods accepted",
            "Email with process number",
            "Immediate crafting and shipping",
          ],
        },
      ],
      qrStyles: ["Classic", "Minimal", "Floral", "Marble"],
      processNotice:
        "You will receive an email with your process number so you can track your order at any time.",
      ctaTitleLine1: "Ready to begin",
      ctaTitleHighlight: "the legacy?",
      ctaDescription: "Start today and preserve forever what matters most.",
      ctaButton: "Create Digital Memory",
    },
    notFound: {
      code: "404",
      message: "Oops! Page not found",
      backHome: "Return to Home",
    },
  },

  ru: {
    lang: "ru",
    dir: "ltr",
    brandName: "EternalLegacy",
    languageSelectorLabel: "Выбрать язык",
    seo: {
      homeTitle: "EternalLegacy | Память, которая живёт вечно",
      homeDescription:
        "Сохраните голос, фотографии и видео близких людей в вечном цифровом мемориале, доступном по одному сканированию QR-кода.",
      howItWorksTitle: "Как это работает | EternalLegacy",
      howItWorksDescription:
        "Узнайте за четыре простых шага, как создать цифровую страницу памяти с QR-кодом в EternalLegacy.",
      notFoundTitle: "Страница не найдена | EternalLegacy",
    },
    nav: {
      howItWorks: "Как это работает",
      gallery: "Галерея",
      stories: "Истории",
      getStarted: "Начать",
      backToHome: "На главную",
      homeAriaLabel: "EternalLegacy, перейти на главную",
    },
    hero: {
      imageAlt: "Семейные воспоминания в утреннем пейзаже на рассвете",
      eyebrow: "Сохранить · Помнить · Связывать",
      titleLine1: "Их память —",
      titleHighlight: "вечная",
      titleLine2Suffix: " в одно мгновение.",
      subtitle:
        "Платформа для сохранения голоса, фотографий и видео тех, кого уже нет рядом, превращающая их в цифровое наследие, доступное по одному сканированию.",
      primaryCta: "Создать цифровую память",
      secondaryCta: "Узнать, как это работает",
    },
    stepsSection: {
      eyebrow: "Как это работает",
      titleLine1: "Четыре шага,",
      titleHighlight: "чтобы сохранить жизнь в памяти.",
      steps: [
        {
          title: "Загрузите воспоминания",
          desc: "Семейные фотографии, видео и аудиозаписи в одном надёжном месте.",
        },
        {
          title: "Создайте страницу памяти",
          desc: "Оформите уникальную страницу с историей дорогого вам человека.",
        },
        {
          title: "Сгенерируйте QR-код",
          desc: "Элегантный символ, хранящий целую жизнь памятных мгновений.",
        },
        {
          title: "Сканируйте и возвращайтесь",
          desc: "Открывайте воспоминания из любой точки мира за считанные секунды.",
        },
      ],
    },
    legacySection: {
      primaryImageAlt: "Руки, держащие семейные фотографии",
      secondaryImageAlt: "Семья на закате",
      eyebrow: "Наследие",
      titleLine1: "То, что мы любим,",
      titleHighlight: "никогда не исчезает.",
      paragraph1:
        "Голос, записанный во время старого звонка. Смех на семейном видео. Фотография, бережно хранимая в шкатулке. Всё это достойно жить вне времени.",
      paragraph2:
        "Мы создаём тёплое и элегантное пространство, где память становится мостом между поколениями.",
      cta: "Смотреть примеры",
    },
    qrSection: {
      eyebrow: "Простой доступ",
      titleLine1: "Одно сканирование —",
      titleHighlight: "целая жизнь.",
      description:
        "Каждая цифровая память получает уникальный элегантный QR-код. Нанесите его на табличку, носите в украшении или поделитесь с семьёй. Один жест открывает целый мир.",
      features: [
        "Совместимо с любыми устройствами",
        "Без установки приложений",
        "Надёжная и постоянная защита приватности",
      ],
      scanLabel: "Сканируй меня",
      qrAriaLabel: "Декоративный пример QR-кода",
    },
    gallerySection: {
      eyebrow: "Галерея",
      titlePrefix: "Мгновения, которые ",
      titleHighlight: "остаются.",
      imageAlts: [
        "Руки, держащие семейные фотографии",
        "Семья на закате",
        "Виниловая пластинка и старинные фотографии",
        "Семейный альбом с QR-кодом",
      ],
    },
    testimonialsSection: {
      eyebrow: "Истории",
      titlePrefix: "Голоса, которые ",
      titleHighlight: "всегда рядом.",
      items: [
        {
          name: "Лусия М.",
          text: "Каждый раз, когда я сканирую QR-код, я слышу голос мамы. Будто она и не уходила.",
          role: "Дочь",
        },
        {
          name: "Андрес Р.",
          text: "Я смог подарить своим детям воспоминания об их дедушке. Наследие, которое никогда не сотрётся.",
          role: "Отец",
        },
        {
          name: "Кармен П.",
          text: "Волнение от объединения 40 лет фотографий на одной странице невозможно описать словами.",
          role: "Внучка",
        },
      ],
    },
    ctaSection: {
      titleLine1: "Начните наследие",
      titleHighlight: "того, кого вы любите.",
      description: "Создайте сегодня пространство, куда ваши близкие смогут возвращаться всегда.",
      button: "Создать цифровую память",
    },
    footer: {
      tagline: "Мост между теми, кого мы любим, и временем, которое идёт дальше.",
      contactTitle: "Контакты",
      contactEmail: "EternalLegacy@gmail.com",
      contactPhone: "+56 972 150 129",
      followUsTitle: "Мы в соцсетях",
      socialLabels: {
        instagram: "Instagram EternalLegacy",
        facebook: "Facebook EternalLegacy",
        email: "Электронная почта EternalLegacy",
      },
      quote: "«Те, кого мы любим, живут в каждом воспоминании, которое мы решаем сохранить.»",
      copyright: (year) => `© ${year} EternalLegacy. Все права защищены.`,
    },
    howItWorksPage: {
      eyebrow: "Пошаговый процесс",
      titlePrefix: "Как ",
      titleHighlight: "это работает.",
      subtitle:
        "Четыре простых шага, чтобы превратить воспоминания о дорогом человеке в вечное цифровое наследие.",
      steps: [
        {
          n: "01",
          title: "Зарегистрируйтесь и загрузите материалы",
          desc: "Создайте учётную запись за несколько секунд по электронной почте. Внутри вы сможете загрузить фотографии, видео и аудиозаписи близкого человека в приватное и защищённое пространство.",
          bullets: [
            "Регистрация по электронной почте",
            "Личное и приватное пространство",
            "Загрузка фото, видео и аудио",
          ],
        },
        {
          n: "02",
          title: "Проверьте, как всё будет выглядеть",
          desc: "Просмотрите полный макет вашей цифровой страницы памяти. Редактируйте, меняйте порядок и настраивайте детали, пока всё не станет таким, как вы задумали.",
          bullets: [
            "Предпросмотр в реальном времени",
            "Свободное редактирование и сортировка",
            "Подтверждение, когда всё готово",
          ],
        },
        {
          n: "03",
          title: "Выберите дизайн QR-кода",
          desc: "Выберите один из четырёх элегантных форматов QR-кода, созданных для разных поверхностей и стилей. Найдите вариант, который лучше всего чтит память близкого человека.",
          bullets: [
            "4 эксклюзивных дизайна на выбор",
            "Премиальная и элегантная отделка",
            "Персонализация по вашему вкусу",
          ],
        },
        {
          n: "04",
          title: "Оплатите и получите QR-код",
          desc: "Завершите оформление любым доступным способом оплаты. Вы получите письмо с номером заказа, и мы сразу приступим к изготовлению физического QR-кода.",
          bullets: [
            "Все способы оплаты",
            "Письмо с номером заказа",
            "Оперативное изготовление и доставка",
          ],
        },
      ],
      qrStyles: ["Классический", "Минимал", "Флора", "Мрамор"],
      processNotice:
        "Вы получите электронное письмо с номером вашего заказа, чтобы отслеживать его на каждом этапе.",
      ctaTitleLine1: "Готовы начать",
      ctaTitleHighlight: "историю наследия?",
      ctaDescription: "Начните сегодня и сохраните навсегда то, что важнее всего.",
      ctaButton: "Создать цифровую память",
    },
    notFound: {
      code: "404",
      message: "Упс! Страница не найдена",
      backHome: "Вернуться на главную",
    },
  },

  ar: {
    lang: "ar",
    dir: "rtl",
    brandName: "EternalLegacy",
    languageSelectorLabel: "اختر اللغة",
    seo: {
      homeTitle: "EternalLegacy | ذكريات تدوم إلى الأبد",
      homeDescription:
        "احفظ صوت وصور ومقاطع فيديو من تحب في تذكار رقمي خالد يمكن الوصول إليه بمسحة واحدة لرمز QR.",
      howItWorksTitle: "كيف يعمل | EternalLegacy",
      howItWorksDescription:
        "تعرّف في أربع خطوات بسيطة على كيفية إنشاء ذكرى رقمية برمز QR عبر EternalLegacy.",
      notFoundTitle: "الصفحة غير موجودة | EternalLegacy",
    },
    nav: {
      howItWorks: "كيف يعمل",
      gallery: "المعرض",
      stories: "قصص",
      getStarted: "ابدأ الآن",
      backToHome: "العودة إلى الرئيسية",
      homeAriaLabel: "EternalLegacy، الانتقال إلى الصفحة الرئيسية",
    },
    hero: {
      imageAlt: "ذكريات عائلية تطفو في مشهد طبيعي عند الشروق",
      eyebrow: "حفظ · تذكّر · تواصل",
      titleLine1: "ذكراهم،",
      titleHighlight: "خالدة",
      titleLine2Suffix: " في لحظة واحدة.",
      subtitle:
        "منصة لحفظ صوت وصور ومقاطع فيديو من رحلوا عنّا، وتحويلها إلى إرث رقمي في متناول اليد بمسحة واحدة.",
      primaryCta: "أنشئ ذكرى رقمية",
      secondaryCta: "شاهد كيف يعمل",
    },
    stepsSection: {
      eyebrow: "كيف يعمل",
      titleLine1: "أربع خطوات",
      titleHighlight: "لحفظ سيرة حياة.",
      steps: [
        {
          title: "ارفع ذكرياتك",
          desc: "الصور العائلية ومقاطع الفيديو والتسجيلات الصوتية، كلها في مكان واحد آمن.",
        },
        {
          title: "أنشئ الذكرى الرقمية",
          desc: "خصّص صفحة فريدة تروي قصة الشخص الذي تحبه.",
        },
        {
          title: "أنشئ رمز QR الخاص بك",
          desc: "رمز أنيق يحفظ حياةً كاملة من اللحظات الثمينة.",
        },
        {
          title: "امسح الرمز وتواصل من جديد",
          desc: "تصفّح الذكريات من أي مكان وفي ثوانٍ معدودة.",
        },
      ],
    },
    legacySection: {
      primaryImageAlt: "أيدٍ تحمل صوراً عائلية",
      secondaryImageAlt: "عائلة عند غروب الشمس",
      eyebrow: "الإرث",
      titleLine1: "ما نحبّه",
      titleHighlight: "لا يضيع أبداً.",
      paragraph1:
        "صوتٌ مسجّل في مكالمة قديمة. ضحكةٌ في فيديو عائلي. صورةٌ محفوظة في درج. كل ذلك يستحق أن يعيش متجاوزاً حدود الزمن.",
      paragraph2:
        "نصنع مساحةً دافئة وأنيقة تتحول فيها الذاكرة إلى جسرٍ يربط بين الأجيال.",
      cta: "استكشف الأمثلة",
    },
    qrSection: {
      eyebrow: "وصول بسيط",
      titleLine1: "مسحة واحدة،",
      titleHighlight: "حياة كاملة.",
      description:
        "تولّد كل ذكرى رقمية رمز QR فريداً وأنيقاً. اطبعه على لوحة تذكارية، أو احمله في قطعة مجوهرات، أو شاركه مع عائلتك. لمسةٌ بسيطة تفتح عالماً كاملاً.",
      features: [
        "متوافق مع جميع الأجهزة",
        "لا يتطلب تثبيت أي تطبيقات",
        "خصوصية محمية ودائمة",
      ],
      scanLabel: "امسحني",
      qrAriaLabel: "نموذج توضيحي لرمز QR",
    },
    gallerySection: {
      eyebrow: "المعرض",
      titlePrefix: "لحظات ",
      titleHighlight: "تبقى خالدة.",
      imageAlts: [
        "أيدٍ تحمل صوراً عائلية",
        "عائلة عند غروب الشمس",
        "أسطوانة موسيقية وصور قديمة",
        "ألبوم عائلي مع رمز QR",
      ],
    },
    testimonialsSection: {
      eyebrow: "قصص",
      titlePrefix: "أصوات ",
      titleHighlight: "ترافقنا دائماً.",
      items: [
        {
          name: "لوسيا م.",
          text: "في كل مرة أمسح فيها رمز QR، أسمع صوت والدتي. وكأنها لم تغادرنا قط.",
          role: "ابنة",
        },
        {
          name: "أندريس ر.",
          text: "تمكنت من إهداء أبنائي ذكريات جدّهم. إرثٌ لا يُمحى أبداً.",
          role: "أب",
        },
        {
          name: "كارمن ب.",
          text: "كانت مشاعر جمع 40 عاماً من الصور في صفحة واحدة تفوق الوصف.",
          role: "حفيدة",
        },
      ],
    },
    ctaSection: {
      titleLine1: "ابدأ إرث",
      titleHighlight: "من تحب.",
      description: "أنشئ اليوم مساحةً يمكن لأحبائك زيارتها دائماً.",
      button: "أنشئ ذكرى رقمية",
    },
    footer: {
      tagline: "جسرٌ بين من نحبّهم والزمن الذي يمضي.",
      contactTitle: "تواصل معنا",
      contactEmail: "EternalLegacy@gmail.com",
      contactPhone: "+56 972 150 129",
      followUsTitle: "تابعنا",
      socialLabels: {
        instagram: "إنستغرام EternalLegacy",
        facebook: "فيسبوك EternalLegacy",
        email: "البريد الإلكتروني لـ EternalLegacy",
      },
      quote: "«من نحبّهم يعيشون في كل ذكرى نقرر حفظها.»",
      copyright: (year) => `© ${year} EternalLegacy. جميع الحقوق محفوظة.`,
    },
    howItWorksPage: {
      eyebrow: "خطوة بخطوة",
      titlePrefix: "كيف ",
      titleHighlight: "يعمل.",
      subtitle:
        "أربع خطوات بسيطة لتحويل ذكريات من تحب إلى إرث رقمي خالد.",
      steps: [
        {
          n: "01",
          title: "سجّل حسابك وارفع محتواك",
          desc: "أنشئ حسابك خلال ثوانٍ باستخدام بريدك الإلكتروني. وبمجرد الدخول، يمكنك رفع الصور ومقاطع الفيديو والتسجيلات الصوتية لمن تحب في مساحة خاصة وآمنة.",
          bullets: [
            "تسجيل بالبريد الإلكتروني",
            "مساحة شخصية وخاصة",
            "رفع الصور والفيديو والصوت",
          ],
        },
        {
          n: "02",
          title: "عاين كيف ستبدو الصفحة",
          desc: "شاهد معاينة كاملة لذكراك الرقمية. عدّل أو أعد ترتيب العناصر واضبط ما تشاء حتى يعكس كل تفصيل ما ترغب في إيصاله تماماً.",
          bullets: [
            "معاينة فورية ومباشرة",
            "تعديل وإعادة ترتيب بحرية",
            "اعتماد الصفحة عند رضاك التام",
          ],
        },
        {
          n: "03",
          title: "اختر تصميم رمز QR",
          desc: "اختر من بين أربعة تصاميم أنيقة لرمز QR مُعدّة لمختلف الأسطح والأساليب. اعثر على التصميم الذي يكرّم ذكرى من تحب بأجمل صورة.",
          bullets: [
            "4 تصاميم حصرية متاحة",
            "لمسات فاخرة وأنيقة",
            "تخصيص حسب ذوقك",
          ],
        },
        {
          n: "04",
          title: "ادفع واستلم رمز QR",
          desc: "أتمم الدفع بأي وسيلة متاحة. ستتلقى رسالة بريد إلكتروني تتضمن رقم طلبك، وسنبدأ في تجهيز رمز QR المادي الخاص بك فوراً.",
          bullets: [
            "جميع وسائل الدفع متاحة",
            "رسالة برقم متابعة الطلب",
            "تجهيز وشحن فوري",
          ],
        },
      ],
      qrStyles: ["كلاسيكي", "بسيط", "زهري", "رخامي"],
      processNotice:
        "ستتلقى رسالة بريد إلكتروني تحتوي على رقم طلبك لمتابعة التنفيذ في أي وقت.",
      ctaTitleLine1: "هل أنت مستعد لبدء",
      ctaTitleHighlight: "الإرث؟",
      ctaDescription: "ابدأ اليوم واحفظ إلى الأبد ما يهمك أكثر.",
      ctaButton: "أنشئ ذكرى رقمية",
    },
    notFound: {
      code: "404",
      message: "عذراً! الصفحة غير موجودة",
      backHome: "العودة إلى الرئيسية",
    },
  },
};
