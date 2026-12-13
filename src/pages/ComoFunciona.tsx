import { Link } from "react-router-dom";
import { UserPlus, Eye, QrCode, CreditCard, Mail, Heart, ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    n: "01",
    icon: UserPlus,
    title: "Regístrate y sube tu contenido",
    desc: "Crea tu cuenta en pocos segundos con tu correo electrónico. Una vez dentro, podrás subir fotografías, videos y audios de tu ser querido a un espacio privado y seguro.",
    bullets: ["Registro con correo electrónico", "Espacio personal y privado", "Sube imágenes, videos y audios"],
  },
  {
    n: "02",
    icon: Eye,
    title: "Revisa cómo quedará",
    desc: "Visualiza una vista previa completa de tu recuerdo digital. Edita, reordena o ajusta lo que quieras hasta que cada detalle refleje exactamente lo que deseas transmitir.",
    bullets: ["Vista previa en tiempo real", "Edita y reordena libremente", "Aprueba cuando estés conforme"],
  },
  {
    n: "03",
    icon: QrCode,
    title: "Elige tu diseño de QR",
    desc: "Selecciona entre cuatro formatos elegantes de código QR diseñados para diferentes superficies y estilos. Encuentra el que mejor honra la memoria de quien amas.",
    bullets: ["4 diseños exclusivos disponibles", "Acabados premium y elegantes", "Personalización a tu gusto"],
  },
  {
    n: "04",
    icon: CreditCard,
    title: "Paga y recibe tu QR",
    desc: "Finaliza con cualquier método de pago disponible. Recibirás un correo de confirmación con tu número de proceso, y comenzaremos a confeccionar tu QR físico de inmediato.",
    bullets: ["Todos los métodos de pago", "Correo con número de proceso", "Confección y envío inmediato"],
  },
];

const qrStyles = ["Clásico", "Minimal", "Floral", "Mármol"];

const ComoFunciona = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/40">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-display text-2xl">
            <Heart className="h-5 w-5 text-primary" strokeWidth={1.5} />
            <span>Memoria</span>
          </Link>
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-smooth flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" /> Volver al inicio
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <header className="pt-40 pb-20 container mx-auto px-6 text-center max-w-3xl">
        <p className="text-sm tracking-[0.3em] uppercase text-primary mb-6 animate-fade-up">Proceso paso a paso</p>
        <h1 className="font-display text-5xl md:text-7xl leading-[1.05] animate-fade-up" style={{ animationDelay: "0.15s" }}>
          Cómo <em className="text-primary font-light">funciona.</em>
        </h1>
        <p className="mt-8 text-lg md:text-xl text-muted-foreground font-light animate-fade-up" style={{ animationDelay: "0.3s" }}>
          Cuatro pasos sencillos para transformar los recuerdos de quien amas en un legado digital eterno.
        </p>
      </header>

      {/* STEPS */}
      <section className="pb-24 container mx-auto px-6 max-w-5xl">
        <div className="relative">
          <div className="absolute left-8 top-8 bottom-8 w-px bg-border hidden md:block" />

          <div className="space-y-12">
            {steps.map((s, i) => (
              <article
                key={s.n}
                className="relative md:pl-24 animate-fade-up"
                style={{ animationDelay: `${0.1 * i}s` }}
              >
                <div className="hidden md:flex absolute left-0 top-0 w-16 h-16 rounded-full gradient-soft items-center justify-center shadow-card border border-border/60">
                  <s.icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
                </div>

                <div className="p-8 md:p-10 rounded-2xl bg-card border border-border/60 shadow-card hover:shadow-soft transition-smooth">
                  <div className="flex items-start justify-between mb-4 gap-4">
                    <div className="flex items-center gap-4">
                      <div className="md:hidden w-12 h-12 rounded-full gradient-soft flex items-center justify-center">
                        <s.icon className="h-5 w-5 text-primary" strokeWidth={1.5} />
                      </div>
                      <h2 className="font-display text-3xl md:text-4xl leading-tight">{s.title}</h2>
                    </div>
                    <span className="font-display text-5xl md:text-6xl text-primary/15 leading-none">{s.n}</span>
                  </div>

                  <p className="text-muted-foreground font-light leading-relaxed mb-6 md:text-lg">{s.desc}</p>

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
                      {qrStyles.map((label, idx) => (
                        <div key={label} className="group">
                          <div className="aspect-square rounded-xl bg-foreground p-4 flex items-center justify-center shadow-card transition-smooth group-hover:scale-105">
                            <svg viewBox="0 0 100 100" className="w-full h-full text-background" fill="currentColor">
                              {Array.from({ length: 11 }).map((_, r) =>
                                Array.from({ length: 11 }).map((_, c) => {
                                  const seed = (r * (3 + idx) + c * (5 + idx)) % 5;
                                  if (seed < 2) return <rect key={`${r}-${c}`} x={c * 8 + 6} y={r * 8 + 6} width={7} height={7} rx={idx === 1 ? 0 : idx === 2 ? 3.5 : 1.5} />;
                                  return null;
                                })
                              )}
                              <rect x="4" y="4" width="22" height="22" rx={idx === 1 ? 0 : 3} fill="none" stroke="currentColor" strokeWidth="3" />
                              <rect x="11" y="11" width="8" height="8" rx={idx === 1 ? 0 : 1.5} />
                              <rect x="74" y="4" width="22" height="22" rx={idx === 1 ? 0 : 3} fill="none" stroke="currentColor" strokeWidth="3" />
                              <rect x="81" y="11" width="8" height="8" rx={idx === 1 ? 0 : 1.5} />
                              <rect x="4" y="74" width="22" height="22" rx={idx === 1 ? 0 : 3} fill="none" stroke="currentColor" strokeWidth="3" />
                              <rect x="11" y="81" width="8" height="8" rx={idx === 1 ? 0 : 1.5} />
                            </svg>
                          </div>
                          <p className="text-center mt-3 text-sm tracking-wider text-muted-foreground">{label}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {i === 3 && (
                    <div className="mt-8 flex items-center gap-3 p-4 rounded-xl gradient-soft border border-border/60">
                      <Mail className="h-5 w-5 text-primary shrink-0" strokeWidth={1.5} />
                      <p className="text-sm text-foreground/80">
                        Recibirás un correo con tu número de proceso para hacer seguimiento en todo momento.
                      </p>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl text-center p-12 md:p-20 rounded-3xl gradient-warm shadow-soft">
          <h2 className="font-display text-4xl md:text-6xl leading-tight mb-6">
            ¿Listo para comenzar<br/><em>el legado?</em>
          </h2>
          <p className="text-lg text-foreground/70 mb-10 max-w-xl mx-auto">
            Empieza hoy y conserva para siempre lo que más importa.
          </p>
          <Button size="lg" className="rounded-full px-10 h-14 text-base shadow-soft group">
            Crear Recuerdo Digital
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border/60 py-12">
        <div className="container mx-auto px-6 text-center">
          <p className="font-display text-lg italic text-muted-foreground mb-2">
            “Quienes amamos viven en cada recuerdo que decidimos guardar.”
          </p>
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Memoria. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default ComoFunciona;
