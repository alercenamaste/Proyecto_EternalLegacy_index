import { useEffect } from "react";
import { ArrowRight, Check, CreditCard, Eye, Mail, QrCode, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/common/Footer";
import { Navbar } from "@/components/common/Navbar";
import { triggerEternalLegacyAction } from "@/config/actions";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { DEFAULT_LANGUAGE, TRANSLATIONS } from "@/i18n/translations";
import type { Language } from "@/i18n/types";

interface ComoFuncionaProps {
  lang?: Language;
}

const STEP_ICONS = [UserPlus, Eye, QrCode, CreditCard] as const;

const ComoFunciona = ({ lang = DEFAULT_LANGUAGE }: ComoFuncionaProps) => {
  const t = TRANSLATIONS[lang];
  const page = t.howItWorksPage;
  const isArabic = lang === "ar";

  useDocumentMeta(lang, "howItWorks");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [lang]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar lang={lang} variant="howItWorks" />

      {/* HERO */}
      <header className="pt-40 pb-20 container mx-auto px-6 text-center max-w-3xl">
        <p
          className={
            isArabic
              ? "text-sm tracking-normal text-primary mb-6 animate-fade-up"
              : "text-sm tracking-[0.3em] uppercase text-primary mb-6 animate-fade-up"
          }
        >
          {page.eyebrow}
        </p>
        <h1
          className="font-display text-5xl md:text-7xl leading-[1.05] animate-fade-up"
          style={{ animationDelay: "0.15s" }}
        >
          {page.titleBefore}
          <em className="text-primary font-light">{page.titleEmphasis}</em>
        </h1>
        <p
          className="mt-8 text-lg md:text-xl text-muted-foreground font-light animate-fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          {page.subtitle}
        </p>
      </header>

      {/* STEPS */}
      <section className="pb-24 container mx-auto px-6 max-w-5xl">
        <div className="relative">
          <div className="absolute start-8 top-8 bottom-8 w-px bg-border hidden md:block" />

          <div className="space-y-12">
            {page.steps.map((s, i) => {
              const StepIcon = STEP_ICONS[i];
              return (
                <article
                  key={s.n}
                  className="relative md:ps-24 animate-fade-up"
                  style={{ animationDelay: `${0.1 * i}s` }}
                >
                  <div className="hidden md:flex absolute start-0 top-0 w-16 h-16 rounded-full gradient-soft items-center justify-center shadow-card border border-border/60">
                    <StepIcon className="h-6 w-6 text-primary" strokeWidth={1.5} />
                  </div>

                  <div className="p-8 md:p-10 rounded-2xl bg-card border border-border/60 shadow-card hover:shadow-soft transition-smooth">
                    <div className="flex items-start justify-between mb-4 gap-4">
                      <div className="flex items-center gap-4">
                        <div className="md:hidden w-12 h-12 rounded-full gradient-soft flex items-center justify-center shrink-0">
                          <StepIcon className="h-5 w-5 text-primary" strokeWidth={1.5} />
                        </div>
                        <h2 className="font-display text-3xl md:text-4xl leading-tight">{s.title}</h2>
                      </div>
                      <span className="font-display text-5xl md:text-6xl text-primary/15 leading-none shrink-0">
                        {s.n}
                      </span>
                    </div>

                    <p className="text-muted-foreground font-light leading-relaxed mb-6 md:text-lg">
                      {s.desc}
                    </p>

                    <ul className="grid sm:grid-cols-3 gap-3">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-foreground/80">
                          <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" strokeWidth={2} />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    {i === 2 && (
                      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                        {page.qrStyles.map((label, idx) => (
                          <div key={label} className="group">
                            <div className="aspect-square rounded-xl bg-foreground p-4 flex items-center justify-center shadow-card transition-smooth group-hover:scale-105">
                              <svg
                                viewBox="0 0 100 100"
                                className="w-full h-full text-background"
                                fill="currentColor"
                                role="img"
                                aria-label={label}
                              >
                                {Array.from({ length: 11 }).map((_, r) =>
                                  Array.from({ length: 11 }).map((_, c) => {
                                    const seed = (r * (3 + idx) + c * (5 + idx)) % 5;
                                    if (seed < 2) {
                                      return (
                                        <rect
                                          key={`${r}-${c}`}
                                          x={c * 8 + 6}
                                          y={r * 8 + 6}
                                          width={7}
                                          height={7}
                                          rx={idx === 1 ? 0 : idx === 2 ? 3.5 : 1.5}
                                        />
                                      );
                                    }
                                    return null;
                                  }),
                                )}
                                <rect
                                  x="4"
                                  y="4"
                                  width="22"
                                  height="22"
                                  rx={idx === 1 ? 0 : 3}
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="3"
                                />
                                <rect x="11" y="11" width="8" height="8" rx={idx === 1 ? 0 : 1.5} />
                                <rect
                                  x="74"
                                  y="4"
                                  width="22"
                                  height="22"
                                  rx={idx === 1 ? 0 : 3}
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="3"
                                />
                                <rect x="81" y="11" width="8" height="8" rx={idx === 1 ? 0 : 1.5} />
                                <rect
                                  x="4"
                                  y="74"
                                  width="22"
                                  height="22"
                                  rx={idx === 1 ? 0 : 3}
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="3"
                                />
                                <rect x="11" y="81" width="8" height="8" rx={idx === 1 ? 0 : 1.5} />
                              </svg>
                            </div>
                            <p className="text-center mt-3 text-sm tracking-wider text-muted-foreground">
                              {label}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {i === 3 && (
                      <div className="mt-8 flex items-center gap-3 p-4 rounded-xl gradient-soft border border-border/60">
                        <Mail className="h-5 w-5 text-primary shrink-0" strokeWidth={1.5} />
                        <p className="text-sm text-foreground/80">{page.trackingNote}</p>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl text-center p-12 md:p-20 rounded-3xl gradient-warm shadow-soft">
          <h2 className="font-display text-4xl md:text-6xl leading-tight mb-6">
            {page.ctaTitleLine1}
            <br />
            <em>{page.ctaTitleEmphasis}</em>
          </h2>
          <p className="text-lg text-foreground/70 mb-10 max-w-xl mx-auto">{page.ctaDescription}</p>
          <Button
            size="lg"
            className="rounded-full px-10 h-14 text-base shadow-soft group"
            onClick={() => triggerEternalLegacyAction("createMemorial")}
          >
            {page.ctaButton}
            <ArrowRight className="ms-2 h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Button>
        </div>
      </section>

      <Footer lang={lang} variant="compact" />
    </div>
  );
};

export default ComoFunciona;
