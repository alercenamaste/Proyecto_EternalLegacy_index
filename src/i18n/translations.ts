import type { Language, LanguageOption, TranslationDictionary } from "./types";

export const DEFAULT_LANGUAGE: Language = "es";

export const SUPPORTED_LANGUAGES: readonly LanguageOption[] = [
  { code: "es", label: "Español", shortLabel: "ES", dir: "ltr", ogLocale: "es_ES" },
  { code: "en", label: "English", shortLabel: "EN", dir: "ltr", ogLocale: "en_US" },
  { code: "ru", label: "Русский", shortLabel: "RU", dir: "ltr", ogLocale: "ru_RU" },
  { code: "ar", label: "العربية", shortLabel: "AR", dir: "rtl", ogLocale: "ar_AR" },
] as const;

export function getLanguageOption(lang: Language): LanguageOption {
  return SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0];
}

export function isSupportedLanguage(value: string | undefined): value is Language {
  return value === "es" || value === "en" || value === "ru" || value === "ar";
}

export function detectLanguageFromPath(pathname: string): Language {
  const segment = pathname.split("/").filter(Boolean)[0];
  return isSupportedLanguage(segment) ? segment : DEFAULT_LANGUAGE;
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  es: {
    meta: {
      homeTitle: "EternalLegacy | Memorias que perduran",
      homeDescription:
        "Una plataforma para preservar la voz, las imágenes y los videos de quienes amas en un legado digital accesible mediante código QR.",
      howItWorksTitle: "Cómo funciona | EternalLegacy",
      howItWorksDescription:
        "Cuatro pasos sencillos para transformar los recuerdos de quien amas en un legado digital eterno con código QR.",
      notFoundTitle: "Página no encontrada | EternalLegacy",
    },
    brand: {
      name: "EternalLegacy",
      homeAriaLabel: "EternalLegacy, ir al inicio",
    },
    nav: {
      howItWorks: "Cómo funciona",
      gallery: "Galería",
      stories: "Historias",
      start: "Comenzar",
      backToHome: "Volver al inicio",
      languageLabel: "Seleccionar idioma",
    },
    hero: {
      eyebrow: "Preservar · Recordar · Conectar",
      titleLine1: "Su memoria,",
      titleEmphasis: "eterna",
      titleAfter: " en un instante.",
      subtitle:
        "Una plataforma para preservar la voz, las imágenes y los videos de quienes ya no están, convirtiéndolos en un legado digital al alcance de un escaneo.",
      primaryCta: "Crear Recuerdo Digital",
      secondaryCta: "Ver cómo funciona",
      imageAlt: "Recuerdos familiares flotando en un paisaje al amanecer",
    },
    howItWorksSection: {
      eyebrow: "Cómo funciona",
      titleLine1: "Cuatro pasos",
      titleEmphasis: "para guardar una vida.",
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
      eyebrow: "Legado",
      titleLine1: "Lo que amamos",
      titleEmphasis: "nunca se pierde.",
      paragraph1:
        "Una voz grabada en una llamada antigua. La risa en un video familiar. Una fotografía guardada en un cajón. Todo eso merece vivir más allá del tiempo.",
      paragraph2:
        "Creamos un espacio íntimo y elegante donde la memoria se convierte en un puente entre generaciones.",
      cta: "Explorar ejemplos",
      mainImageAlt: "Manos sosteniendo fotos familiares",
      floatingImageAlt: "Familia al atardecer",
    },
    qrSection: {
      eyebrow: "Acceso simple",
      titleLine1: "Un escaneo,",
      titleEmphasis: "toda una vida.",
      description:
        "Cada recuerdo digital genera un código QR único y elegante. Imprímelo en una placa, llévalo en una joya o compártelo con tu familia. Un gesto que abre un mundo entero.",
      features: [
        "Compatible con cualquier dispositivo",
        "Sin necesidad de aplicaciones",
        "Privacidad protegida y permanente",
      ],
      scanLabel: "Escanéame",
      qrAriaLabel: "Código QR decorativo de EternalLegacy",
    },
    gallerySection: {
      eyebrow: "Galería",
      titleBefore: "Momentos que ",
      titleEmphasis: "permanecen.",
      imageAlts: [
        "Manos sosteniendo fotografías familiares",
        "Familia al atardecer",
        "Vinilo y fotografías antiguas",
        "Álbum familiar con QR",
      ],
    },
    testimonialsSection: {
      eyebrow: "Historias",
      titleBefore: "Voces que ",
      titleEmphasis: "acompañan.",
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
    finalCta: {
      titleLine1: "Comienza el legado",
      titleEmphasis: "de quien amas.",
      description: "Crea hoy un espacio que tus seres queridos podrán visitar siempre.",
      button: "Crear Recuerdo Digital",
    },
    footer: {
      tagline: "Un puente entre quienes amamos y el tiempo que sigue.",
      contactTitle: "Contacto",
      followTitle: "Síguenos",
      socialAriaLabels: {
        instagram: "Instagram de EternalLegacy",
        facebook: "Facebook de EternalLegacy",
        email: "Correo electrónico de EternalLegacy",
      },
      quote: "“Quienes amamos viven en cada recuerdo que decidimos guardar.”",
      copyright: "EternalLegacy. Todos los derechos reservados.",
    },
    howItWorksPage: {
      eyebrow: "Proceso paso a paso",
      titleBefore: "Cómo ",
      titleEmphasis: "funciona.",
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
      trackingNote:
        "Recibirás un correo con tu número de proceso para hacer seguimiento en todo momento.",
      ctaTitleLine1: "¿Listo para comenzar",
      ctaTitleEmphasis: "el legado?",
      ctaDescription: "Empieza hoy y conserva para siempre lo que más importa.",
      ctaButton: "Crear Recuerdo Digital",
    },
    notFound: {
      code: "404",
      message: "¡Vaya! No pudimos encontrar esta página.",
      returnHome: "Volver al inicio",
    },
  },

  en: {
    meta: {
      homeTitle: "EternalLegacy | Memories that endure",
      homeDescription:
        "A platform to preserve the voice, photos, and videos of your loved ones in a digital legacy accessible with a single QR scan.",
      howItWorksTitle: "How It Works | EternalLegacy",
      howItWorksDescription:
        "Four simple steps to turn the memories of someone you love into an enduring digital legacy with a QR code.",
      notFoundTitle: "Page not found | EternalLegacy",
    },
    brand: {
      name: "EternalLegacy",
      homeAriaLabel: "EternalLegacy, go to home",
    },
    nav: {
      howItWorks: "How it works",
      gallery: "Gallery",
      stories: "Stories",
      start: "Get Started",
      backToHome: "Back to home",
      languageLabel: "Select language",
    },
    hero: {
      eyebrow: "Preserve · Remember · Connect",
      titleLine1: "Their memory,",
      titleEmphasis: "eternal",
      titleAfter: " in an instant.",
      subtitle:
        "A platform to preserve the voice, photos, and videos of those no longer with us, turning them into a digital legacy just one scan away.",
      primaryCta: "Create Digital Memorial",
      secondaryCta: "See how it works",
      imageAlt: "Family memories floating over a sunrise landscape",
    },
    howItWorksSection: {
      eyebrow: "How it works",
      titleLine1: "Four steps",
      titleEmphasis: "to preserve a lifetime.",
      steps: [
        {
          title: "Upload your memories",
          desc: "Family photos, videos, and audio recordings, all in one secure place.",
        },
        {
          title: "Create the digital memorial",
          desc: "Personalize a unique page with the story of someone you love.",
        },
        {
          title: "Generate your QR code",
          desc: "An elegant symbol that holds a lifetime of cherished moments.",
        },
        {
          title: "Scan and reconnect",
          desc: "Access your memories from anywhere, in just seconds.",
        },
      ],
    },
    legacySection: {
      eyebrow: "Legacy",
      titleLine1: "What we love",
      titleEmphasis: "is never lost.",
      paragraph1:
        "A voice recorded on an old phone call. Laughter captured in a family video. A photograph tucked away in a drawer. All of it deserves to live beyond time.",
      paragraph2:
        "We create an intimate, refined space where memory becomes a bridge between generations.",
      cta: "Explore examples",
      mainImageAlt: "Hands holding family photographs",
      floatingImageAlt: "Family at sunset",
    },
    qrSection: {
      eyebrow: "Simple access",
      titleLine1: "One scan,",
      titleEmphasis: "an entire lifetime.",
      description:
        "Every digital memorial generates a unique, elegant QR code. Engrave it on a plaque, carry it in jewelry, or share it with family. One gesture that opens an entire world.",
      features: [
        "Compatible with any device",
        "No apps required",
        "Protected and lasting privacy",
      ],
      scanLabel: "Scan me",
      qrAriaLabel: "Decorative EternalLegacy QR code",
    },
    gallerySection: {
      eyebrow: "Gallery",
      titleBefore: "Moments that ",
      titleEmphasis: "remain.",
      imageAlts: [
        "Hands holding family photographs",
        "Family at sunset",
        "Vinyl record and vintage photographs",
        "Family album with QR code",
      ],
    },
    testimonialsSection: {
      eyebrow: "Stories",
      titleBefore: "Voices that ",
      titleEmphasis: "stay with us.",
      items: [
        {
          name: "Lucia M.",
          text: "Every time I scan the QR code, I hear my mother's voice. It feels as if she never left.",
          role: "Daughter",
        },
        {
          name: "Andrew R.",
          text: "I was able to give my children their grandfather's memories. A legacy that will never fade.",
          role: "Father",
        },
        {
          name: "Claire P.",
          text: "The emotion of preserving 40 years of photos on a single page was beyond words.",
          role: "Granddaughter",
        },
      ],
    },
    finalCta: {
      titleLine1: "Begin the legacy",
      titleEmphasis: "of someone you love.",
      description: "Create a space today that your loved ones can always return to.",
      button: "Create Digital Memorial",
    },
    footer: {
      tagline: "A bridge between those we love and the time that moves forward.",
      contactTitle: "Contact",
      followTitle: "Follow us",
      socialAriaLabels: {
        instagram: "EternalLegacy on Instagram",
        facebook: "EternalLegacy on Facebook",
        email: "Email EternalLegacy",
      },
      quote: "“Those we love live on in every memory we choose to keep.”",
      copyright: "EternalLegacy. All rights reserved.",
    },
    howItWorksPage: {
      eyebrow: "Step-by-step process",
      titleBefore: "How ",
      titleEmphasis: "it works.",
      subtitle:
        "Four simple steps to transform the memories of someone you love into an eternal digital legacy.",
      steps: [
        {
          n: "01",
          title: "Sign up and upload your content",
          desc: "Create your account in seconds using your email address. Once inside, you can upload photos, videos, and audio recordings of your loved one to a private, secure space.",
          bullets: [
            "Email registration",
            "Personal and private space",
            "Upload images, videos, and audio",
          ],
        },
        {
          n: "02",
          title: "Preview how it will look",
          desc: "View a full preview of your digital memorial. Edit, reorder, or refine anything you like until every detail reflects exactly what you wish to share.",
          bullets: [
            "Real-time preview",
            "Edit and reorder freely",
            "Approve when you are satisfied",
          ],
        },
        {
          n: "03",
          title: "Choose your QR design",
          desc: "Select from four elegant QR code formats crafted for different surfaces and styles. Find the one that best honors the memory of someone you love.",
          bullets: [
            "4 exclusive designs available",
            "Premium, refined finishes",
            "Tailored to your preference",
          ],
        },
        {
          n: "04",
          title: "Pay and receive your QR",
          desc: "Complete your order with any available payment method. You will receive a confirmation email with your process number, and we will begin crafting your physical QR right away.",
          bullets: [
            "All payment methods accepted",
            "Email with tracking number",
            "Immediate crafting and shipping",
          ],
        },
      ],
      qrStyles: ["Classic", "Minimal", "Floral", "Marble"],
      trackingNote:
        "You will receive an email with your process number so you can track every step at any time.",
      ctaTitleLine1: "Ready to begin",
      ctaTitleEmphasis: "their legacy?",
      ctaDescription: "Start today and preserve what matters most forever.",
      ctaButton: "Create Digital Memorial",
    },
    notFound: {
      code: "404",
      message: "Oops! Page not found.",
      returnHome: "Return to Home",
    },
  },

  ru: {
    meta: {
      homeTitle: "EternalLegacy | Воспоминания, которые остаются навсегда",
      homeDescription:
        "Платформа для сохранения голоса, фотографий и видео близких людей в цифровом наследии, доступном по QR-коду.",
      howItWorksTitle: "Как это работает | EternalLegacy",
      howItWorksDescription:
        "Четыре простых шага, чтобы превратить воспоминания о дорогом человеке в вечное цифровое наследие с QR-кодом.",
      notFoundTitle: "Страница не найдена | EternalLegacy",
    },
    brand: {
      name: "EternalLegacy",
      homeAriaLabel: "EternalLegacy, на главную",
    },
    nav: {
      howItWorks: "Как это работает",
      gallery: "Галерея",
      stories: "Истории",
      start: "Начать",
      backToHome: "На главную",
      languageLabel: "Выбрать язык",
    },
    hero: {
      eyebrow: "Сохранить · Помнить · Связать",
      titleLine1: "Их память,",
      titleEmphasis: "вечная",
      titleAfter: " в одно мгновение.",
      subtitle:
        "Платформа для сохранения голоса, фотографий и видео тех, кого уже нет рядом, превращающая их в цифровое наследие, доступное в одно сканирование.",
      primaryCta: "Создать цифровой мемориал",
      secondaryCta: "Как это работает",
      imageAlt: "Семейные воспоминания на фоне рассветного пейзажа",
    },
    howItWorksSection: {
      eyebrow: "Как это работает",
      titleLine1: "Четыре шага,",
      titleEmphasis: "чтобы сохранить целую жизнь.",
      steps: [
        {
          title: "Загрузите воспоминания",
          desc: "Семейные фотографии, видео и аудиозаписи в одном надёжном месте.",
        },
        {
          title: "Создайте цифровой мемориал",
          desc: "Оформите уникальную страницу с историей близкого человека.",
        },
        {
          title: "Создайте ваш QR-код",
          desc: "Элегантный символ, хранящий целую жизнь драгоценных мгновений.",
        },
        {
          title: "Сканируйте и прикасайтесь к памяти",
          desc: "Открывайте воспоминания из любой точки мира за считанные секунды.",
        },
      ],
    },
    legacySection: {
      eyebrow: "Наследие",
      titleLine1: "То, что мы любим,",
      titleEmphasis: "никогда не исчезает.",
      paragraph1:
        "Голос, записанный во время давнего звонка. Смех на семейном видео. Фотография, бережно хранимая в ящике стола. Всё это достойно жить вне времени.",
      paragraph2:
        "Мы создаём тёплое и элегантное пространство, где память становится мостом между поколениями.",
      cta: "Посмотреть примеры",
      mainImageAlt: "Руки, держащие семейные фотографии",
      floatingImageAlt: "Семья на закате",
    },
    qrSection: {
      eyebrow: "Простой доступ",
      titleLine1: "Одно сканирование —",
      titleEmphasis: "целая жизнь.",
      description:
        "Каждый цифровой мемориал создаёт уникальный и элегантный QR-код. Выгравируйте его на табличке, носите в украшении или поделитесь с семьёй. Один жест открывает целый мир.",
      features: [
        "Совместим с любым устройством",
        "Не требует установки приложений",
        "Защищённая и постоянная приватность",
      ],
      scanLabel: "Отсканируй меня",
      qrAriaLabel: "Декоративный QR-код EternalLegacy",
    },
    gallerySection: {
      eyebrow: "Галерея",
      titleBefore: "Мгновения, которые ",
      titleEmphasis: "остаются.",
      imageAlts: [
        "Руки, держащие семейные фотографии",
        "Семья на закате",
        "Виниловая пластинка и старинные фотографии",
        "Семейный альбом с QR-кодом",
      ],
    },
    testimonialsSection: {
      eyebrow: "Истории",
      titleBefore: "Голоса, которые ",
      titleEmphasis: "рядом с нами.",
      items: [
        {
          name: "Мария К.",
          text: "Каждый раз, когда я сканирую QR-код, я слышу голос мамы. Кажется, будто она никогда не уходила.",
          role: "Дочь",
        },
        {
          name: "Андрей Р.",
          text: "Я смог подарить детям воспоминания об их дедушке. Наследие, которое никогда не сотрётся.",
          role: "Отец",
        },
        {
          name: "Елена П.",
          text: "Эмоции от оцифровки 40 лет семейных фотографий на одной странице невозможно описать словами.",
          role: "Внучка",
        },
      ],
    },
    finalCta: {
      titleLine1: "Начните наследие",
      titleEmphasis: "того, кого любите.",
      description: "Создайте сегодня пространство, куда ваши близкие смогут возвращаться всегда.",
      button: "Создать цифровой мемориал",
    },
    footer: {
      tagline: "Мост между теми, кого мы любим, и временем, которое идёт вперёд.",
      contactTitle: "Контакты",
      followTitle: "Мы в соцсетях",
      socialAriaLabels: {
        instagram: "EternalLegacy в Instagram",
        facebook: "EternalLegacy в Facebook",
        email: "Написать в EternalLegacy",
      },
      quote: "«Те, кого мы любим, живут в каждом воспоминании, которое мы решаем сохранить.»",
      copyright: "EternalLegacy. Все права защищены.",
    },
    howItWorksPage: {
      eyebrow: "Пошаговый процесс",
      titleBefore: "Как ",
      titleEmphasis: "это работает.",
      subtitle:
        "Четыре простых шага, чтобы превратить воспоминания о близком человеке в вечное цифровое наследие.",
      steps: [
        {
          n: "01",
          title: "Зарегистрируйтесь и загрузите материалы",
          desc: "Создайте аккаунт за несколько секунд с помощью электронной почты. Внутри вы сможете загрузить фотографии, видео и аудиозаписи близкого человека в приватное и защищённое пространство.",
          bullets: [
            "Регистрация по электронной почте",
            "Личное и приватное пространство",
            "Загрузка фото, видео и аудио",
          ],
        },
        {
          n: "02",
          title: "Проверьте, как будет выглядеть страница",
          desc: "Откройте полный предпросмотр вашего цифрового мемориала. Редактируйте, меняйте порядок и настраивайте детали, пока страница не передаст именно то, что вы хотите сохранить.",
          bullets: [
            "Предпросмотр в реальном времени",
            "Свободное редактирование и сортировка",
            "Подтвердите, когда всё готово",
          ],
        },
        {
          n: "03",
          title: "Выберите дизайн QR-кода",
          desc: "Выберите один из четырёх элегантных форматов QR-кода, созданных для разных поверхностей и стилей. Найдите вариант, который достойно почтит память любимого человека.",
          bullets: [
            "4 эксклюзивных дизайна на выбор",
            "Премиальная и изящная отделка",
            "Индивидуальная настройка",
          ],
        },
        {
          n: "04",
          title: "Оплатите и получите ваш QR-код",
          desc: "Завершите заказ любым удобным способом оплаты. Вы получите письмо с подтверждением и номером заказа, а мы сразу приступим к изготовлению физического QR-кода.",
          bullets: [
            "Все способы оплаты",
            "Письмо с номером заказа",
            "Быстрое изготовление и доставка",
          ],
        },
      ],
      qrStyles: ["Классический", "Минимал", "Цветочный", "Мрамор"],
      trackingNote:
        "Вы получите письмо с номером вашего заказа, чтобы отслеживать процесс в любой момент.",
      ctaTitleLine1: "Готовы начать",
      ctaTitleEmphasis: "историю наследия?",
      ctaDescription: "Начните сегодня и сохраните навсегда то, что важнее всего.",
      ctaButton: "Создать цифровой мемориал",
    },
    notFound: {
      code: "404",
      message: "К сожалению, эта страница не найдена.",
      returnHome: "Вернуться на главную",
    },
  },

  ar: {
    meta: {
      homeTitle: "EternalLegacy | ذكريات تدوم إلى الأبد",
      homeDescription:
        "منصة لحفظ أصوات وصور ومقاطع فيديو من تحب في إرث رقمي يمكن الوصول إليه بمسحة واحدة عبر رمز الاستجابة السريعة QR.",
      howItWorksTitle: "كيف يعمل | EternalLegacy",
      howItWorksDescription:
        "أربع خطوات بسيطة لتحويل ذكريات من تحب إلى إرث رقمي خالد عبر رمز الاستجابة السريعة QR.",
      notFoundTitle: "الصفحة غير موجودة | EternalLegacy",
    },
    brand: {
      name: "EternalLegacy",
      homeAriaLabel: "EternalLegacy، الانتقال إلى الرئيسية",
    },
    nav: {
      howItWorks: "كيف يعمل",
      gallery: "المعرض",
      stories: "قصص",
      start: "ابدأ الآن",
      backToHome: "العودة إلى الرئيسية",
      languageLabel: "اختر اللغة",
    },
    hero: {
      eyebrow: "حفظ · تذكّر · تواصل",
      titleLine1: "ذكراهم،",
      titleEmphasis: "خالدة",
      titleAfter: " في لحظة واحدة.",
      subtitle:
        "منصة لحفظ أصوات وصور ومقاطع فيديو من رحلوا عنا، وتحويلها إلى إرث رقمي في متناول مسحة واحدة.",
      primaryCta: "إنشاء ذكرى رقمية",
      secondaryCta: "شاهد كيف يعمل",
      imageAlt: "ذكريات عائلية تطفو فوق مشهد طبيعي عند شروق الشمس",
    },
    howItWorksSection: {
      eyebrow: "كيف يعمل",
      titleLine1: "أربع خطوات",
      titleEmphasis: "لحفظ سيرة حياة كاملة.",
      steps: [
        {
          title: "ارفع ذكرياتك",
          desc: "الصور ومقاطع الفيديو والتسجيلات الصوتية العائلية، كلها في مكان واحد آمن.",
        },
        {
          title: "صمّم الذكرى الرقمية",
          desc: "خصّص صفحة فريدة تروي قصة من تحب.",
        },
        {
          title: "أنشئ رمز QR الخاص بك",
          desc: "رمز أنيق يحفظ حياةً كاملة من اللحظات الثمينة.",
        },
        {
          title: "امسح الرمز وتواصل مجدداً",
          desc: "تصفح الذكريات من أي مكان وفي ثوانٍ معدودة.",
        },
      ],
    },
    legacySection: {
      eyebrow: "الإرث",
      titleLine1: "ما نحبه",
      titleEmphasis: "لا يضيع أبداً.",
      paragraph1:
        "صوت مسجّل في مكالمة قديمة. ضحكة في مقطع فيديو عائلي. صورة محفوظة في درج. كل ذلك يستحق أن يعيش إلى ما بعد الزمن.",
      paragraph2:
        "نُنشئ مساحة دافئة وأنيقة تتحول فيها الذاكرة إلى جسر يربط بين الأجيال.",
      cta: "استكشف الأمثلة",
      mainImageAlt: "يدان تحملان صوراً عائلية",
      floatingImageAlt: "عائلة عند غروب الشمس",
    },
    qrSection: {
      eyebrow: "وصول سهل",
      titleLine1: "مسحة واحدة،",
      titleEmphasis: "وحياةٌ كاملة.",
      description:
        "تُنشئ كل ذكرى رقمية رمز QR فريداً وأنيقاً. اطبعه على لوحة تذكارية، أو احمله في قطعة مجوهرات، أو شاركه مع عائلتك. لفتة بسيطة تفتح عالماً بأكمله.",
      features: [
        "متوافق مع جميع الأجهزة",
        "دون الحاجة إلى تثبيت تطبيقات",
        "خصوصية محمية ودائمة",
      ],
      scanLabel: "امسحني",
      qrAriaLabel: "رمز استجابة سريعة تذكاري من EternalLegacy",
    },
    gallerySection: {
      eyebrow: "المعرض",
      titleBefore: "لحظاتٌ ",
      titleEmphasis: "تبقى خالدة.",
      imageAlts: [
        "يدان تحملان صوراً عائلية",
        "عائلة عند غروب الشمس",
        "أسطوانة فينيل وصور قديمة",
        "ألبوم عائلي مع رمز QR",
      ],
    },
    testimonialsSection: {
      eyebrow: "قصص",
      titleBefore: "أصواتٌ ",
      titleEmphasis: "ترافقنا دائماً.",
      items: [
        {
          name: "ليلى م.",
          text: "في كل مرة أمسح فيها رمز QR، أسمع صوت والدتي. أشعر وكأنها لم تغادرنا أبداً.",
          role: "ابنة",
        },
        {
          name: "أحمد ر.",
          text: "استطعت أن أهدي أطفالي ذكريات جدهم. إرثٌ لا يُمحى أبداً.",
          role: "أب",
        },
        {
          name: "سلمى ع.",
          text: "كان الشعور بحفظ صور أربعين عاماً في صفحة واحدة لا يُوصف.",
          role: "حفيدة",
        },
      ],
    },
    finalCta: {
      titleLine1: "ابدأ إرث",
      titleEmphasis: "من تحب.",
      description: "أنشئ اليوم مساحة يمكن لأحبائك زيارتها في كل وقت.",
      button: "إنشاء ذكرى رقمية",
    },
    footer: {
      tagline: "جسر يربط بين من نحب والزمن الذي يمضي.",
      contactTitle: "التواصل",
      followTitle: "تابعنا",
      socialAriaLabels: {
        instagram: "حساب EternalLegacy على إنستغرام",
        facebook: "صفحة EternalLegacy على فيسبوك",
        email: "البريد الإلكتروني لـ EternalLegacy",
      },
      quote: "«من نحبهم يعيشون في كل ذكرى نختار أن نحفظها.»",
      copyright: "EternalLegacy. جميع الحقوق محفوظة.",
    },
    howItWorksPage: {
      eyebrow: "الخطوات بالتفصيل",
      titleBefore: "كيف ",
      titleEmphasis: "يعمل.",
      subtitle:
        "أربع خطوات بسيطة لتحويل ذكريات من تحب إلى إرث رقمي أبدي.",
      steps: [
        {
          n: "01",
          title: "سجّل حسابك وارفع المحتوى",
          desc: "أنشئ حسابك في ثوانٍ معدودة عبر بريدك الإلكتروني. وبمجرد الدخول، يمكنك رفع الصور ومقاطع الفيديو والتسجيلات الصوتية لمن تحب في مساحة خاصة وآمنة.",
          bullets: [
            "التسجيل بالبريد الإلكتروني",
            "مساحة شخصية وخاصة",
            "رفع الصور والفيديو والصوت",
          ],
        },
        {
          n: "02",
          title: "عاين كيف ستبدو الصفحة",
          desc: "استعرض معاينة كاملة لذكراك الرقمية. عدّل ورتّب وأضف ما تشاء حتى يعكس كل تفصيل ما تود نقله تماماً.",
          bullets: [
            "معاينة فورية ومباشرة",
            "تعديل وترتيب بكل حرية",
            "اعتمد الصفحة عندما تكون راضياً",
          ],
        },
        {
          n: "03",
          title: "اختر تصميم رمز QR",
          desc: "اختر من بين أربعة تصاميم أنيقة لرمز QR مصممة لتناسب مختلف الأسطح والأساليب. اعثر على التصميم الذي يكرّم ذكرى من تحب بأجمل صورة.",
          bullets: [
            "4 تصاميم حصرية متاحة",
            "تشطيبات فاخرة وأنيقة",
            "تخصيص حسب ذوقك",
          ],
        },
        {
          n: "04",
          title: "أتمم الدفع واستلم رمز QR",
          desc: "أكمل الطلب بأي وسيلة دفع متاحة. ستصلك رسالة تأكيد عبر البريد الإلكتروني تتضمن رقم الطلب، وسنبدأ فوراً في تجهيز رمز QR الفعلي الخاص بك.",
          bullets: [
            "جميع وسائل الدفع متاحة",
            "بريد إلكتروني برقم المتابعة",
            "تجهيز وشحن فوري",
          ],
        },
      ],
      qrStyles: ["كلاسيكي", "بسيط", "زهري", "رخامي"],
      trackingNote:
        "ستصلك رسالة بريد إلكتروني تتضمن رقم الطلب لمتابعة حالة التنفيذ في أي وقت.",
      ctaTitleLine1: "هل أنت مستعد لبدء",
      ctaTitleEmphasis: "الإرث الخالد؟",
      ctaDescription: "ابدأ اليوم واحفظ إلى الأبد ما هو أغلى ما لديك.",
      ctaButton: "إنشاء ذكرى رقمية",
    },
    notFound: {
      code: "404",
      message: "عذراً، تعذّر العثور على هذه الصفحة.",
      returnHome: "العودة إلى الرئيسية",
    },
  },
};
