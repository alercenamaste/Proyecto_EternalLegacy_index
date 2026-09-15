import { Link } from "react-router-dom";
import { Upload, Sparkles, QrCode, ScanLine, Heart, Instagram, Facebook, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/hero.jpg";
import memory1 from "@/assets/memory1.jpg";
import memory2 from "@/assets/memory2.jpg";
import memory3 from "@/assets/memory3.jpg";
import memory4 from "@/assets/memory4.jpg";
import testimonial from "@/assets/testimonial.jpg";

const steps = [
  { icon: Upload, title: "Sube tus recuerdos", desc: "Fotografías, videos y audios familiares, todo en un lugar seguro." },
  { icon: Sparkles, title: "Crea el recuerdo digital", desc: "Personaliza una página única con la historia de quien amas." },
  { icon: QrCode, title: "Genera tu código QR", desc: "Un símbolo elegante que guarda toda una vida de momentos." },
  { icon: ScanLine, title: "Escanea y reconéctate", desc: "Accede a los recuerdos desde cualquier lugar, en segundos." },
];

const gallery = [
  { src: memory1, alt: "Manos sosteniendo fotografías familiares" },
  { src: memory3, alt: "Familia al atardecer" },
  { src: memory4, alt: "Vinilo y fotografías antiguas" },
  { src: memory2, alt: "Álbum familiar con QR" },
];

const testimonials = [
  { name: "Lucía M.", text: "Cada vez que escaneo el QR, escucho la voz de mi madre. Es como si nunca se hubiera ido.", role: "Hija" },
  { name: "Andrés R.", text: "Pude regalarle a mis hijos los recuerdos de su abuelo. Un legado que nunca se borra.", role: "Padre" },
  { name: "Carmen P.", text: "La emoción de digitalizar 40 años de fotos en una sola página fue indescriptible.", role: "Nieta" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/40">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 font-display text-2xl">
            <Heart className="h-5 w-5 text-primary" strokeWidth={1.5} />
            <span>Memoria</span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#como-funciona" className="hover:text-foreground transition-smooth">Cómo funciona</a>
            <a href="#galeria" className="hover:text-foreground transition-smooth">Galería</a>
            <a href="#testimonios" className="hover:text-foreground transition-smooth">Historias</a>
          </div>
          <Button size="sm" variant="outline" className="rounded-full">Comenzar</Button>
        </div>
      </nav>

      {/* HERO */}
      <header className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img
          src={hero}
          alt="Recuerdos familiares flotando en un paisaje al amanecer"
          width={1920}
          height={1280}
          className="absolute inset-0 w-full h-full object-cover animate-fade-in"
        />
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 bg-background/30" />

        <div className="relative container mx-auto px-6 text-center max-w-4xl pt-20">
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-6 animate-fade-up">
            Preservar · Recordar · Conectar
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.05] text-foreground animate-fade-up" style={{ animationDelay: '0.15s' }}>
            Su memoria,<br/>
            <em className="text-primary font-light">eterna</em> en un instante.
          </h1>
          <p className="mt-8 text-lg md:text-xl text-muted-foreground font-light max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: '0.3s' }}>
            Una plataforma para preservar la voz, las imágenes y los videos de quienes ya no están,
            convirtiéndolos en un legado digital al alcance de un escaneo.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: '0.45s' }}>
            <Button size="lg" className="rounded-full px-8 h-14 text-base shadow-soft group">
              Crear Recuerdo Digital
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button asChild size="lg" variant="ghost" className="rounded-full px-8 h-14 text-base">
              <Link to="/como-funciona">Ver cómo funciona</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* CÓMO FUNCIONA */}
      <section id="como-funciona" className="py-32 container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-20">
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4">Cómo funciona</p>
          <h2 className="font-display text-4xl md:text-6xl leading-tight">
            Cuatro pasos<br/><em className="text-primary/80">para guardar una vida.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div
              key={i}
              className="group relative p-8 rounded-2xl bg-card border border-border/60 hover:border-primary/40 shadow-card hover:shadow-soft transition-smooth"
            >
              <div className="absolute top-6 right-6 font-display text-5xl text-primary/15">0{i+1}</div>
              <div className="w-14 h-14 rounded-full gradient-soft flex items-center justify-center mb-6 group-hover:scale-110 transition-smooth">
                <s.icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECCIÓN EMOCIONAL */}
      <section className="py-32 gradient-soft">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img src={memory1} alt="Manos sosteniendo fotos familiares" width={1024} height={1280} loading="lazy"
              className="rounded-2xl shadow-soft w-full object-cover aspect-[4/5]" />
            <div className="absolute -bottom-8 -right-8 hidden md:block w-48 h-48 rounded-2xl overflow-hidden shadow-soft animate-float">
              <img src={memory3} alt="Familia al atardecer" width={400} height={400} loading="lazy"
                className="w-full h-full object-cover" />
            </div>
          </div>
          <div>
            <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4">Legado</p>
            <h2 className="font-display text-4xl md:text-6xl leading-tight mb-8">
              Lo que amamos<br/><em className="text-primary/80">nunca se pierde.</em>
            </h2>
            <p className="text-lg text-muted-foreground font-light leading-relaxed mb-6">
              Una voz grabada en una llamada antigua. La risa en un video familiar. Una fotografía
              guardada en un cajón. Todo eso merece vivir más allá del tiempo.
            </p>
            <p className="text-lg text-muted-foreground font-light leading-relaxed mb-10">
              Creamos un espacio íntimo y elegante donde la memoria se convierte en un puente
              entre generaciones.
            </p>
            <Button variant="outline" size="lg" className="rounded-full">Explorar ejemplos</Button>
          </div>
        </div>
      </section>

      {/* QR INTERACTIVA */}
      <section className="py-32 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          <div className="order-2 lg:order-1">
            <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4">Acceso simple</p>
            <h2 className="font-display text-4xl md:text-6xl leading-tight mb-8">
              Un escaneo,<br/><em className="text-primary/80">toda una vida.</em>
            </h2>
            <p className="text-lg text-muted-foreground font-light leading-relaxed mb-8">
              Cada recuerdo digital genera un código QR único y elegante. Imprímelo en una placa,
              llévalo en una joya o compártelo con tu familia. Un gesto que abre un mundo entero.
            </p>
            <ul className="space-y-4 text-muted-foreground">
              {["Compatible con cualquier dispositivo", "Sin necesidad de aplicaciones", "Privacidad protegida y permanente"].map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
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
                  <svg viewBox="0 0 100 100" className="w-full h-full text-background" fill="currentColor">
                    {/* Stylized decorative QR */}
                    {Array.from({ length: 13 }).map((_, r) =>
                      Array.from({ length: 13 }).map((_, c) => {
                        const seed = (r * 7 + c * 13) % 5;
                        if (seed < 2) return <rect key={`${r}-${c}`} x={c*7+4} y={r*7+4} width={6} height={6} rx={1.2} />;
                        return null;
                      })
                    )}
                    <rect x="4" y="4" width="22" height="22" rx="3" fill="none" stroke="currentColor" strokeWidth="3" />
                    <rect x="11" y="11" width="8" height="8" rx="1.5" />
                    <rect x="74" y="4" width="22" height="22" rx="3" fill="none" stroke="currentColor" strokeWidth="3" />
                    <rect x="81" y="11" width="8" height="8" rx="1.5" />
                    <rect x="4" y="74" width="22" height="22" rx="3" fill="none" stroke="currentColor" strokeWidth="3" />
                    <rect x="11" y="81" width="8" height="8" rx="1.5" />
                  </svg>
                </div>
                <p className="text-center mt-6 text-sm text-muted-foreground tracking-widest uppercase">
                  Escanéame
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
            <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4">Galería</p>
            <h2 className="font-display text-4xl md:text-6xl leading-tight">
              Momentos que <em className="text-primary/80">permanecen.</em>
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {gallery.map((g, i) => (
              <div
                key={i}
                className={`group relative overflow-hidden rounded-2xl shadow-card hover:shadow-soft transition-smooth ${
                  i % 3 === 0 ? "aspect-[3/4]" : "aspect-square"
                } ${i === 1 ? "lg:translate-y-8" : ""} ${i === 3 ? "lg:translate-y-8" : ""}`}
              >
                <img src={g.src} alt={g.alt} loading="lazy"
                  className="w-full h-full object-cover transition-smooth group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section id="testimonios" className="py-32 container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4">Historias</p>
          <h2 className="font-display text-4xl md:text-6xl leading-tight">
            Voces que <em className="text-primary/80">acompañan.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((t, i) => (
            <article key={i} className="p-8 rounded-2xl bg-card border border-border/60 shadow-card hover:shadow-soft transition-smooth">
              <div className="flex items-center gap-4 mb-6">
                <img src={testimonial} alt={t.name} loading="lazy" width={56} height={56}
                  className="w-14 h-14 rounded-full object-cover" />
                <div>
                  <p className="font-medium">{t.name}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{t.role}</p>
                </div>
              </div>
              <p className="font-display text-xl leading-relaxed italic text-foreground/80">
                “{t.text}”
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6">
        <div className="container mx-auto max-w-4xl text-center p-12 md:p-20 rounded-3xl gradient-warm shadow-soft">
          <h2 className="font-display text-4xl md:text-6xl leading-tight mb-6">
            Comienza el legado<br/><em>de quien amas.</em>
          </h2>
          <p className="text-lg text-foreground/70 mb-10 max-w-xl mx-auto">
            Crea hoy un espacio que tus seres queridos podrán visitar siempre.
          </p>
          <Button size="lg" className="rounded-full px-10 h-14 text-base shadow-soft">
            Crear Recuerdo Digital
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border/60 py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-10 mb-12">
            <div>
              <div className="flex items-center gap-2 font-display text-2xl mb-4">
                <Heart className="h-5 w-5 text-primary" strokeWidth={1.5} />
                <span>Memoria</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                Un puente entre quienes amamos y el tiempo que sigue.
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Contacto</p>
              <ul className="space-y-2 text-sm">
                <li>hola@memoria.app</li>
                <li>+34 900 000 000</li>
              </ul>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Síguenos</p>
              <div className="flex gap-4">
                {[Instagram, Facebook, Mail].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-smooth">
                    <Icon className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-border/60 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-display text-lg italic text-muted-foreground">
              “Quienes amamos viven en cada recuerdo que decidimos guardar.”
            </p>
            <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Memoria. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
