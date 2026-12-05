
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
