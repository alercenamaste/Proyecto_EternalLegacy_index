import React, { useEffect, useState } from "react";
import "./../css/topnavbar.css";
import LanguageSelector from "./LanguageSelector";
import translations from "../translations/translations";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../Sales/CartContext";

import {
    FaSearch,
    FaHeart,
    FaShoppingCart,
    FaBars,
    FaTimes
} from "react-icons/fa";

function TopNavbar({ language, setLanguage }) {

    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    // Resolver idioma activo con normalización y fallback robusto
    const rawLang = language || localStorage.getItem("language") || "en";
    const currentLang = typeof rawLang === "string" ? rawLang.toLowerCase().trim() : "en";
    const normalizedLang = currentLang === "sa" ? "ar" : currentLang;

    // Obtener objeto de traducción con fallback garantizado a inglés
    const fallbackTranslations = translations.en || translations.es || {};
    const t = translations[normalizedLang]
        || translations[currentLang]
        || fallbackTranslations;

    // Garantizar que la sección nav siempre contenga textos válidos
    const nav = (t && t.nav) ? t.nav : (fallbackTranslations.nav || {
        home: "Home",
        catalog: "Catalog",
        about: "About Us",
        how: "How It Works",
        contact: "Contact"
    });

    const navigate = useNavigate();

    const { cartCount } = useCart();

    useEffect(() => {

        const handleScroll = () => {

            if (window.scrollY > 60) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }

        };

        window.addEventListener("scroll", handleScroll);

        return () =>
            window.removeEventListener("scroll", handleScroll);

    }, []);

    const handleLanguageChange = (e) => {

        const newLanguage = e.target.value;

        console.log("Idioma seleccionado:", newLanguage);

        localStorage.setItem("language", newLanguage);

        if (typeof setLanguage === "function") {
            setLanguage(newLanguage);
        }

        /*
         * Avisar a otras páginas/componentes
         * que cambió el idioma.
         */
        window.dispatchEvent(
            new Event("languageChanged")
        );

    };

    const handleCartClick = () => {

        console.log("Carrito seleccionado. Productos:", cartCount);

        navigate("/sales");

    };

    return (

        <header
            className={scrolled ? "navbar navbar-scroll" : "navbar"}
            dir={normalizedLang === "ar" ? "rtl" : "ltr"}
        >

            <div className="navbar-logo">

                <img
                    src="/images/logo.png"
                    alt="Eternal Legacy"
                />

            </div>

            <nav className={menuOpen ? "nav-menu active" : "nav-menu"}>

                <a href="/">
                    {nav.home}
                </a>

                <a href="/catalog">
                    {nav.catalog}
                </a>

                <a href="/about">
                    {nav.about}
                </a>

                <a href="/how">
                    {nav.how}
                </a>

                <a href="/contact">
                    {nav.contact}
                </a>

            </nav>

            <div className="navbar-right">

                <LanguageSelector
                    language={normalizedLang}
                    setLanguage={setLanguage}
                />

                <FaSearch className="icon" />

                <FaHeart className="icon" />

                <div
                    className="cart"
                    onClick={handleCartClick}
                    style={{ cursor: "pointer" }}
                    title="Shopping Cart"
                >

                    <FaShoppingCart className="icon" />

                    <span>{cartCount}</span>

                </div>

            </div>

            <button
                className="mobile-button"
                onClick={() => setMenuOpen(!menuOpen)}
            >

                {menuOpen ? <FaTimes /> : <FaBars />}

            </button>

        </header>

    );

}

export default TopNavbar;