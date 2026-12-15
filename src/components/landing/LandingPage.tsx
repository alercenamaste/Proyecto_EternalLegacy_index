import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, QrCode, ScanLine, Sparkles, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/common/Footer";
import { Navbar } from "@/components/common/Navbar";
import { triggerEternalLegacyAction } from "@/config/actions";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { TRANSLATIONS } from "@/i18n/translations";
import type { Language } from "@/i18n/types";
import hero from "@/assets/hero.jpg";
import memory1 from "@/assets/memory1.jpg";
import memory2 from "@/assets/memory2.jpg";
import memory3 from "@/assets/memory3.jpg";
import memory4 from "@/assets/memory4.jpg";
import testimonial from "@/assets/testimonial.jpg";

interface LandingPageProps {
  lang: Language;
}

const STEP_ICONS = [Upload, Sparkles, QrCode, ScanLine] as const;
const GALLERY_IMAGES = [memory1, memory3, memory4, memory2] as const;

export const LandingPage = ({ lang }: LandingPageProps) => {
  const t = TRANSLATIONS[lang];
  const isArabic = lang === "ar";
  const location = useLocation();

  useDocumentMeta(lang, "home");

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location.hash, lang]);

  const eyebrowClass = isArabic
    ? "text-sm tracking-normal text-primary mb-4"
    : "text-sm tracking-[0.3em] uppercase text-primary mb-4";

  const heroEyebrowClass = isArabic
    ? "text-sm tracking-normal text-muted-foreground mb-6 animate-fade-up"
    : "text-sm tracking-[0.3em] uppercase text-muted-foreground mb-6 animate-fade-up";

  return (
    <div className="min-h-screen bg-background">
      <Navbar lang={lang} variant="home" />

      {/* HERO */}
      <header className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img
          src={hero}
          alt={t.hero.imageAlt}
          width={1920}
          height={1280}
          className="absolute inset-0 w-full h-full object-cover animate-fade-in"
        />
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 bg-background/30" />

        <div className="relative container mx-auto px-6 text-center max-w-4xl pt-20">
          <p className={heroEyebrowClass}>{t.hero.eyebrow}</p>
          <h1
            className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.05] text-foreground animate-fade-up"
            style={{ animationDelay: "0.15s" }}
          >
            {t.hero.titleLine1}
            <br />
            <em className="text-primary font-light">{t.hero.titleEmphasis}</em>
            {t.hero.titleAfter}
          </h1>
          <p
            className="mt-8 text-lg md:text-xl text-muted-foreground font-light max-w-2xl mx-auto animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            {t.hero.subtitle}
          </p>
          <div
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-fade-up"
            style={{ animationDelay: "0.45s" }}
          >
            <Button
              size="lg"
              className="rounded-full px-8 h-14 text-base shadow-soft group"
              onClick={() => triggerEternalLegacyAction("createMemorial")}
            >
              {t.hero.primaryCta}
              <ArrowRight className="ms-2 h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Button>
            <Button asChild size="lg" variant="ghost" className="rounded-full px-8 h-14 text-base">
              <Link to={`/${lang}/como-funciona`}>{t.hero.secondaryCta}</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* CÓMO FUNCIONA */}
      <section id="como-funciona" className="py-32 container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-20">
          <p className={eyebrowClass}>{t.howItWorksSection.eyebrow}</p>
          <h2 className="font-display text-4xl md:text-6xl leading-tight">
            {t.howItWorksSection.titleLine1}
            <br />
            <em className="text-primary/80">{t.howItWorksSection.titleEmphasis}</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.howItWorksSection.steps.map((s, i) => {
            const StepIcon = STEP_ICONS[i];
            return (
              <div
                key={s.title}
                className="group relative p-8 rounded-2xl bg-card border border-border/60 hover:border-primary/40 shadow-card hover:shadow-soft transition-smooth"
              >
                <div className="absolute top-6 end-6 font-display text-5xl text-primary/15">
                  0{i + 1}
                </div>
                <div className="w-14 h-14 rounded-full gradient-soft flex items-center justify-center mb-6 group-hover:scale-110 transition-smooth">
                  <StepIcon className="h-6 w-6 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl mb-3">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECCIÓN EMOCIONAL */}
      <section className="py-32 gradient-soft">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img
              src={memory1}
              alt={t.legacySection.mainImageAlt}
              width={1024}
              height={1280}
              loading="lazy"
              className="rounded-2xl shadow-soft w-full object-cover aspect-[4/5]"
            />
            <div className="absolute -bottom-8 -end-8 hidden md:block w-48 h-48 rounded-2xl overflow-hidden shadow-soft animate-float">
              <img
                src={memory3}
                alt={t.legacySection.floatingImageAlt}
                width={400}
                height={400}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div>
            <p className={eyebrowClass}>{t.legacySection.eyebrow}</p>
            <h2 className="font-display text-4xl md:text-6xl leading-tight mb-8">
              {t.legacySection.titleLine1}
              <br />
              <em className="text-primary/80">{t.legacySection.titleEmphasis}</em>
            </h2>
            <p className="text-lg text-muted-foreground font-light leading-relaxed mb-6">
              {t.legacySection.paragraph1}
            </p>
            <p className="text-lg text-muted-foreground font-light leading-relaxed mb-10">
              {t.legacySection.paragraph2}
            </p>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full"
              onClick={() => triggerEternalLegacyAction("exploreExamples")}
            >
              {t.legacySection.cta}
            </Button>
          </div>
        </div>
      </section>

      {/* QR INTERACTIVA */}
      <section className="py-32 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          <div className="order-2 lg:order-1">
            <p className={eyebrowClass}>{t.qrSection.eyebrow}</p>
            <h2 className="font-display text-4xl md:text-6xl leading-tight mb-8">
              {t.qrSection.titleLine1}
              <br />
              <em className="text-primary/80">{t.qrSection.titleEmphasis}</em>
            </h2>
            <p className="text-lg text-muted-foreground font-light leading-relaxed mb-8">
              {t.qrSection.description}
            </p>
            <ul className="space-y-4 text-muted-foreground">
              {t.qrSection.features.map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl gradient-warm blur-3xl opacity-60 animate-pulse-glow" />
              <div className="relative p-10 rounded-3xl bg-card shadow-soft border border-border/60">
                <div className="w-64 h-64 md:w-80 md:h-80 bg-foreground rounded-2xl p-5 flex items-center justify-center">
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full text-background"
                    fill="currentColor"
                    role="img"
                    aria-label={t.qrSection.qrAriaLabel}
                  >
                    {Array.from({ length: 13 }).map((_, r) =>
                      Array.from({ length: 13 }).map((_, c) => {
                        const seed = (r * 7 + c * 13) % 5;
                        if (seed < 2) {
                          return <rect key={`${r}-${c}`} x={c * 7 + 4} y={r * 7 + 4} width={6} height={6} rx={1.2} />;
                        }
                        return null;
                      }),
                    )}
                    <rect x="4" y="4" width="22" height="22" rx="3" fill="none" stroke="currentColor" strokeWidth="3" />
                    <rect x="11" y="11" width="8" height="8" rx="1.5" />
                    <rect x="74" y="4" width="22" height="22" rx="3" fill="none" stroke="currentColor" strokeWidth="3" />
                    <rect x="81" y="11" width="8" height="8" rx="1.5" />
                    <rect x="4" y="74" width="22" height="22" rx="3" fill="none" stroke="currentColor" strokeWidth="3" />
                    <rect x="11" y="81" width="8" height="8" rx="1.5" />
                  </svg>
                </div>
                <p
                  className={
                    isArabic
                      ? "text-center mt-6 text-sm text-muted-foreground"
                      : "text-center mt-6 text-sm text-muted-foreground tracking-widest uppercase"
                  }
                >
                  {t.qrSection.scanLabel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALERÍA */}
      <section id="galeria" className="py-32 gradient-soft">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <p className={eyebrowClass}>{t.gallerySection.eyebrow}</p>
            <h2 className="font-display text-4xl md:text-6xl leading-tight">
              {t.gallerySection.titleBefore}
              <em className="text-primary/80">{t.gallerySection.titleEmphasis}</em>
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {GALLERY_IMAGES.map((src, i) => (
              <div
                key={i}
                className={`group relative overflow-hidden rounded-2xl shadow-card hover:shadow-soft transition-smooth ${
                  i % 3 === 0 ? "aspect-[3/4]" : "aspect-square"
                } ${i === 1 ? "lg:translate-y-8" : ""} ${i === 3 ? "lg:translate-y-8" : ""}`}
              >
                <img
                  src={src}
                  alt={t.gallerySection.imageAlts[i]}
                  loading="lazy"
                  className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section id="testimonios" className="py-32 container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className={eyebrowClass}>{t.testimonialsSection.eyebrow}</p>
          <h2 className="font-display text-4xl md:text-6xl leading-tight">
            {t.testimonialsSection.titleBefore}
            <em className="text-primary/80">{t.testimonialsSection.titleEmphasis}</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {t.testimonialsSection.items.map((item, i) => (
            <article
              key={i}
              className="p-8 rounded-2xl bg-card border border-border/60 shadow-card hover:shadow-soft transition-smooth"
            >
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonial}
                  alt={item.name}
                  loading="lazy"
                  width={56}
                  height={56}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p
                    className={
                      isArabic
                        ? "text-xs text-muted-foreground"
                        : "text-xs text-muted-foreground uppercase tracking-wider"
                    }
                  >
                    {item.role}
                  </p>
                </div>
              </div>
              <p className="font-display text-xl leading-relaxed italic text-foreground/80">
                “{item.text}”
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6">
        <div className="container mx-auto max-w-4xl text-center p-12 md:p-20 rounded-3xl gradient-warm shadow-soft">
          <h2 className="font-display text-4xl md:text-6xl leading-tight mb-6">
            {t.finalCta.titleLine1}
            <br />
            <em>{t.finalCta.titleEmphasis}</em>
          </h2>
          <p className="text-lg text-foreground/70 mb-10 max-w-xl mx-auto">{t.finalCta.description}</p>
          <Button
            size="lg"
            className="rounded-full px-10 h-14 text-base shadow-soft group"
            onClick={() => triggerEternalLegacyAction("createMemorial")}
          >
            {t.finalCta.button}
            <ArrowRight className="ms-2 h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Button>
        </div>
      </section>

      <Footer lang={lang} variant="full" />
    </div>
  );
};
