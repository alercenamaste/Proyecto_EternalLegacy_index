import { Facebook, Heart, Instagram, Mail } from "lucide-react";
import { Language, translations } from "@/content/translations";

interface FooterProps {
  lang: Language;
  variant?: "landing" | "compact";
}

export const Footer = ({ lang, variant = "landing" }: FooterProps) => {
  const t = translations[lang];
  const year = new Date().getFullYear();

  if (variant === "compact") {
    return (
      <footer className="border-t border-border/60 py-12">
        <div className="container mx-auto px-6 text-center">
          <p className="font-display text-lg italic text-muted-foreground mb-2">
            {t.footer.quote}
          </p>
          <p className="text-xs text-muted-foreground">{t.footer.copyright(year)}</p>
        </div>
      </footer>
    );
  }

  const socialItems = [
    { Icon: Instagram, label: t.footer.socialLabels.instagram },
    { Icon: Facebook, label: t.footer.socialLabels.facebook },
    { Icon: Mail, label: t.footer.socialLabels.email },
  ];

  return (
    <footer className="border-t border-border/60 py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 font-display text-2xl mb-4">
              <Heart className="h-5 w-5 text-primary shrink-0" strokeWidth={1.5} />
              <span>{t.brandName}</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              {t.footer.tagline}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
              {t.footer.contactTitle}
            </p>
            <ul className="space-y-2 text-sm">
              <li>{t.footer.contactEmail}</li>
              <li dir="ltr" className="rtl:text-right">
                {t.footer.contactPhone}
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
              {t.footer.followUsTitle}
            </p>
            <div className="flex gap-4">
              {socialItems.map(({ Icon, label }, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-smooth"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-border/60 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-display text-lg italic text-muted-foreground">
            {t.footer.quote}
          </p>
          <p className="text-xs text-muted-foreground">{t.footer.copyright(year)}</p>
        </div>
      </div>
    </footer>
  );
};
