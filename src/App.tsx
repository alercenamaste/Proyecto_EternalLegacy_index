<<<<<<< HEAD
import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import HomeES from "./pages/HomeES.tsx";
import HomeEN from "./pages/HomeEN.tsx";
import HomeRU from "./pages/HomeRU.tsx";
import HomeAR from "./pages/HomeAR.tsx";
import ComoFunciona from "./pages/ComoFunciona.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollManager />
        <Routes>
          <Route path="/" element={<Navigate to="/es/" replace />} />

          <Route path="/es" element={<Navigate to="/es/" replace />} />
          <Route path="/es/" element={<HomeES />} />
          <Route path="/es/como-funciona" element={<ComoFunciona lang="es" />} />

          <Route path="/en" element={<Navigate to="/en/" replace />} />
          <Route path="/en/" element={<HomeEN />} />
          <Route path="/en/como-funciona" element={<ComoFunciona lang="en" />} />

          <Route path="/ru" element={<Navigate to="/ru/" replace />} />
          <Route path="/ru/" element={<HomeRU />} />
          <Route path="/ru/como-funciona" element={<ComoFunciona lang="ru" />} />

          <Route path="/ar" element={<Navigate to="/ar/" replace />} />
          <Route path="/ar/" element={<HomeAR />} />
          <Route path="/ar/como-funciona" element={<ComoFunciona lang="ar" />} />

          <Route path="/como-funciona" element={<Navigate to="/es/como-funciona" replace />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
=======

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { FileProvider } from './context/FileContext';
import { PrivateRoute } from './components/PrivateRoute';
import Login from './components/Login';
import Register from './components/Register';
import FileUploader from './components/FileUploader';
import Preview from './components/Preview/index';
import Sales from './components/Sales';
import CatalogHome from "./components/catalog/pages/CatalogHome.jsx";
import ProductDetail from "./components/catalog/pages/ProductDetail.jsx";
import { CartProvider } from "./components/Sales/CartContext";

export default function App() {
  return (
    <AuthProvider>
      <FileProvider>
      <CartProvider>
        <Router>
          <Routes>
            {/* Página de inicio redirige al login */}
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Rutas públicas */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Rutas privadas */}
            <Route
              path="/home"
              element={
                <PrivateRoute>
                  <FileUploader />
                </PrivateRoute>
              }
            />
            <Route
              path="/preview"
              element={
                <PrivateRoute>
                  <Preview />
                </PrivateRoute>
              }
            />
            <Route
              path="/sales"
              element={
                <PrivateRoute>
                  <Sales />
                </PrivateRoute>
              }
            />
            <Route
              path="/catalog"
              element={
                <PrivateRoute>
                  <CatalogHome />
                </PrivateRoute>
              }
            />
            <Route
              path="/product/:id"
              element={
                <PrivateRoute>
                  <ProductDetail />
                </PrivateRoute>
              }
            />
            {/* Catch-all (404) */}
            <Route path="*" element={<h2>404 - Página no encontrada</h2>} />
          </Routes>
        </Router>
        </CartProvider>
      </FileProvider>
    </AuthProvider>
  );
}
>>>>>>> 3f9a5808bf24157d15333ccf5751a0ab4ad9376b
