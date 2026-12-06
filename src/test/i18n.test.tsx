import { describe, it, expect, beforeEach } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "@/App";

describe("EternalLegacy internationalization", () => {
  beforeEach(() => {
    window.history.pushState({}, "", "/");
    window.scrollTo = () => {};
    HTMLElement.prototype.scrollIntoView = () => {};
  });

  it("redirects root / to /es/ with LTR and Spanish copy", async () => {
    render(<App />);
    expect(await screen.findByText(/Su memoria,/i)).toBeInTheDocument();
    expect(window.location.pathname).toBe("/es/");
    expect(document.documentElement.lang).toBe("es");
    expect(document.documentElement.dir).toBe("ltr");
    expect(document.title).toBe("EternalLegacy | Memorias que perduran");
  });

  it("renders English route /en/ with LTR and translated copy", async () => {
    window.history.pushState({}, "", "/en/");
    render(<App />);
    expect(await screen.findByText(/Their memory,/i)).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("en");
    expect(document.documentElement.dir).toBe("ltr");
    expect(screen.getByRole("link", { name: "See how it works" })).toHaveAttribute(
      "href",
      "/en/como-funciona",
    );
  });

  it("renders Russian route /ru/ with LTR and translated copy", async () => {
    window.history.pushState({}, "", "/ru/");
    render(<App />);
    expect(await screen.findByText(/Их память —/i)).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("ru");
    expect(document.documentElement.dir).toBe("ltr");
    expect(screen.getByRole("link", { name: "Узнать, как это работает" })).toHaveAttribute(
      "href",
      "/ru/como-funciona",
    );
  });

  it("renders Arabic route /ar/ with RTL and translated copy", async () => {
    window.history.pushState({}, "", "/ar/");
    render(<App />);
    expect(await screen.findByText(/ذكراهم،/i)).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("ar");
    expect(document.documentElement.dir).toBe("rtl");
    expect(screen.getByRole("link", { name: "شاهد كيف يعمل" })).toHaveAttribute(
      "href",
      "/ar/como-funciona",
    );
  });

  it("redirects /como-funciona to /es/como-funciona and navigates back to /es/", async () => {
    window.history.pushState({}, "", "/como-funciona");
    render(<App />);
    expect(await screen.findByText(/Regístrate y sube tu contenido/i)).toBeInTheDocument();
    expect(window.location.pathname).toBe("/es/como-funciona");
    expect(screen.getByRole("link", { name: "Volver al inicio" })).toHaveAttribute("href", "/es/");
  });

  it("switches languages via LanguageSelector and preserves the Como Funciona route", async () => {
    window.history.pushState({}, "", "/es/como-funciona");
    render(<App />);

    expect(await screen.findByText(/Regístrate y sube tu contenido/i)).toBeInTheDocument();

    const trigger = screen.getByRole("button", { name: "Seleccionar idioma" });
    fireEvent.keyDown(trigger, { key: "Enter", code: "Enter" });

    const menu = await screen.findByRole("menu");
    expect(within(menu).getByText("Español")).toBeInTheDocument();
    expect(within(menu).getByText("English")).toBeInTheDocument();
    expect(within(menu).getByText("Русский")).toBeInTheDocument();
    expect(within(menu).getByText("العربية")).toBeInTheDocument();

    fireEvent.click(within(menu).getByText("العربية"));

    expect(await screen.findByText(/سجّل حسابك وارفع محتواك/i)).toBeInTheDocument();
    expect(window.location.pathname).toBe("/ar/como-funciona");
    expect(document.documentElement.lang).toBe("ar");
    expect(document.documentElement.dir).toBe("rtl");
  });

  it("sets hreflang alternate links for all four languages", async () => {
    window.history.pushState({}, "", "/en/");
    render(<App />);
    await screen.findByText(/Their memory,/i);

    for (const lang of ["es", "en", "ru", "ar", "x-default"]) {
      const link = document.head.querySelector(`link[rel="alternate"][hreflang="${lang}"]`);
      expect(link).not.toBeNull();
    }
  });

  it("shows localized 404 page when accessing unknown route under a language prefix", async () => {
    window.history.pushState({}, "", "/en/unknown-page");
    render(<App />);
    expect(await screen.findByText("Oops! Page not found")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Return to Home" })).toHaveAttribute("href", "/en/");
  });

  it.each([
    { path: "/es/", alt: "Código QR decorativo de ejemplo", scanLabel: "Escanéame" },
    { path: "/en/", alt: "Decorative sample QR code", scanLabel: "Scan me" },
    { path: "/ru/", alt: "Декоративный пример QR-кода", scanLabel: "Сканируй меня" },
    { path: "/ar/", alt: "نموذج توضيحي لرمز QR", scanLabel: "امسحني" },
  ])("renders replacement QR image with object-contain on $path", async ({ path, alt, scanLabel }) => {
    window.history.pushState({}, "", path);
    render(<App />);
    const qrImage = await screen.findByRole("img", { name: alt });
    expect(qrImage).toHaveAttribute("src", expect.stringContaining("hero-qr-reemplazo"));
    expect(qrImage).toHaveClass("object-contain");
    expect(screen.getByText(scanLabel)).toBeInTheDocument();
  });

  it("renders three distinct testimonial photos with object-cover", async () => {
    window.history.pushState({}, "", "/es/");
    render(<App />);
    const names = ["Lucía M.", "Andrés R.", "Carmen P."];
    const srcs = await Promise.all(
      names.map(async (name) => {
        const img = await screen.findByRole("img", { name });
        expect(img).toHaveClass("object-cover");
        return img.getAttribute("src");
      }),
    );
    expect(srcs[0]).toContain("testimonial.jpg");
    expect(srcs[1]).toContain("testimonial1.JPG");
    expect(srcs[2]).toContain("testimonial2.JPG");
    expect(new Set(srcs).size).toBe(3);
  });
});
