export type Language = "es" | "en" | "ru" | "ar";

export type TextDirection = "ltr" | "rtl";

export interface LanguageOption {
  code: Language;
  label: string;
  shortLabel: string;
  dir: TextDirection;
  ogLocale: string;
}

export interface StepItem {
  title: string;
  desc: string;
}

export interface HowItWorksStepItem {
  n: string;
  title: string;
  desc: string;
  bullets: [string, string, string];
}

export interface TestimonialItem {
  name: string;
  role: string;
  text: string;
}

export interface TranslationDictionary {
  meta: {
    homeTitle: string;
    homeDescription: string;
    howItWorksTitle: string;
    howItWorksDescription: string;
    notFoundTitle: string;
  };
  brand: {
    name: string;
    homeAriaLabel: string;
  };
  nav: {
    howItWorks: string;
    gallery: string;
    stories: string;
    start: string;
    backToHome: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleEmphasis: string;
    titleAfter: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  howItWorksSection: {
    eyebrow: string;
    titleLine1: string;
    titleEmphasis: string;
    steps: [StepItem, StepItem, StepItem, StepItem];
  };
  legacySection: {
    eyebrow: string;
    titleLine1: string;
    titleEmphasis: string;
    paragraph1: string;
    paragraph2: string;
    cta: string;
    mainImageAlt: string;
    floatingImageAlt: string;
  };
  qrSection: {
    eyebrow: string;
    titleLine1: string;
    titleEmphasis: string;
    description: string;
    features: [string, string, string];
    scanLabel: string;
    qrAriaLabel: string;
  };
  gallerySection: {
    eyebrow: string;
    titleBefore: string;
    titleEmphasis: string;
    imageAlts: [string, string, string, string];
  };
  testimonialsSection: {
    eyebrow: string;
    titleBefore: string;
    titleEmphasis: string;
    items: [TestimonialItem, TestimonialItem, TestimonialItem];
  };
  finalCta: {
    titleLine1: string;
    titleEmphasis: string;
    description: string;
    button: string;
  };
  footer: {
    tagline: string;
    contactTitle: string;
    followTitle: string;
    socialAriaLabels: {
      instagram: string;
      facebook: string;
      email: string;
    };
    quote: string;
    copyright: string;
  };
  howItWorksPage: {
    eyebrow: string;
    titleBefore: string;
    titleEmphasis: string;
    subtitle: string;
    steps: [HowItWorksStepItem, HowItWorksStepItem, HowItWorksStepItem, HowItWorksStepItem];
    qrStyles: [string, string, string, string];
    trackingNote: string;
    ctaTitleLine1: string;
    ctaTitleEmphasis: string;
    ctaDescription: string;
    ctaButton: string;
  };
  notFound: {
    code: string;
    message: string;
    returnHome: string;
  };
}
