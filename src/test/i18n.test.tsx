import { describe, it, expect, beforeEach, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import HomeES from "@/pages/HomeES";
import HomeEN from "@/pages/HomeEN";
import HomeRU from "@/pages/HomeRU";
import HomeAR from "@/pages/HomeAR";
import ComoFunciona from "@/pages/ComoFunciona";
import NotFound from "@/pages/NotFound";

const LocationProbe = () => {
  const location = useLocation();
  return <div data-testid="current-path">{`${location.pathname}${location.hash}`}</div>;
};

function renderWithRoute(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <LocationProbe />
      <Routes>
        <Route path="/" element={<Navigate to="/es/" replace />} />
        <Route path="/como-funciona" element={<Navigate to="/es/como-funciona" replace />} />
        <Route path="/es" element={<HomeES />} />
        <Route path="/es/como-funciona" element={<ComoFunciona lang="es" />} />
        <Route path="/en" element={<HomeEN />} />
        <Route path="/en/como-funciona" element={<ComoFunciona lang="en" />} />
        <Route path="/ru" element={<HomeRU />} />
        <Route path="/ru/como-funciona" element={<ComoFunciona lang="ru" />} />
        <Route path="/ar" element={<HomeAR />} />
        <Route path="/ar/como-funciona" element={<ComoFunciona lang="ar" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("EternalLegacy internationalization", () => {
  beforeEach(() => {
    window.scrollTo = vi.fn();
    document.head.innerHTML = "";
    document.documentElement.lang = "es";
    document.documentElement.dir = "ltr";
  });

  it("redirects root path / to /es/ with LTR and Spanish metadata", () => {
    renderWithRoute("/");
    expect(screen.getByTestId("current-path")).toHaveTextContent("/es/");
    expect(document.documentElement.lang).toBe("es");
    expect(document.documentElement.dir).toBe("ltr");
    expect(document.title).toBe("EternalLegacy | Memorias que perduran");
    expect(screen.getAllByRole("button", { name: "Crear Recuerdo Digital" }).length).toBe(2);
    expect(document.head.querySelectorAll('link[rel="alternate"][hreflang]').length).toBe(5);
  });

  it("renders /en/ with English copy and LTR direction", () => {
    renderWithRoute("/en/");
    expect(document.documentElement.lang).toBe("en");
    expect(document.documentElement.dir).toBe("ltr");
    expect(document.title).toBe("EternalLegacy | Memories that endure");
    expect(screen.getByRole("link", { name: "See how it works" })).toHaveAttribute(
      "href",
      "/en/como-funciona",
    );
    expect(screen.queryByText("Cómo funciona")).not.toBeInTheDocument();
  });

  it("renders /ru/ with Russian copy and LTR direction", () => {
    renderWithRoute("/ru/");
    expect(document.documentElement.lang).toBe("ru");
    expect(document.documentElement.dir).toBe("ltr");
    expect(document.title).toBe("EternalLegacy | Воспоминания, которые остаются навсегда");
    expect(screen.getByRole("button", { name: "Начать" })).toBeInTheDocument();
    expect(screen.queryByText("Comenzar")).not.toBeInTheDocument();
  });

  it("renders /ar/ with Arabic copy and RTL direction", () => {
    renderWithRoute("/ar/");
    expect(document.documentElement.lang).toBe("ar");
    expect(document.documentElement.dir).toBe("rtl");
    expect(document.title).toBe("EternalLegacy | ذكريات تدوم إلى الأبد");
    expect(screen.getByRole("button", { name: "ابدأ الآن" })).toBeInTheDocument();
    expect(screen.queryByText("Comenzar")).not.toBeInTheDocument();
  });

  it("navigates to How It Works and preserves section when switching languages", async () => {
    renderWithRoute("/es/");

    fireEvent.click(screen.getByRole("link", { name: "Ver cómo funciona" }));
    expect(screen.getByTestId("current-path")).toHaveTextContent("/es/como-funciona");
    expect(screen.getByText("Proceso paso a paso")).toBeInTheDocument();

    const selectorTrigger = screen.getByRole("button", { name: "Seleccionar idioma" });
    fireEvent.pointerDown(selectorTrigger, { button: 0, pointerType: "mouse" });
    fireEvent.keyDown(selectorTrigger, { key: "Enter" });

    expect(await screen.findByText("English")).toBeInTheDocument();
    expect(screen.getByText("Русский")).toBeInTheDocument();
    expect(screen.getByText("العربية")).toBeInTheDocument();

    fireEvent.click(screen.getByText("العربية"));
    await waitFor(() => {
      expect(screen.getByTestId("current-path")).toHaveTextContent("/ar/como-funciona");
      expect(document.documentElement.lang).toBe("ar");
      expect(document.documentElement.dir).toBe("rtl");
    });

    fireEvent.click(screen.getByRole("link", { name: "العودة إلى الرئيسية" }));
    expect(screen.getByTestId("current-path")).toHaveTextContent("/ar/");
  });
});
