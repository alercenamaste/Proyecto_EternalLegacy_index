import React, { useState, useEffect } from "react";

import TopNavbar from "../components/TopNavbar";
import FeaturedCarousel from "../components/FeaturedCarousel";
import CategoriesBar from "../components/CategoriesBar";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";
import ProductGrid from "../components/ProductGrid";

import * as catalogService from "../services/catalogService";

function CatalogHome() {

    const [language, setLanguage] = useState(() => {
        const stored = localStorage.getItem("language");
        if (stored === "sa") return "ar";
        return stored || "en";
    });

    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [searchText, setSearchText] = useState("");
    const [featuredOnly, setFeaturedOnly] = useState(false);
    const [orderBy, setOrderBy] = useState("quality");

    useEffect(() => {
        const handleLanguageChange = () => {
            const stored = localStorage.getItem("language");
            const newLang = stored === "sa" ? "ar" : (stored || "en");
            setLanguage(newLang);
        };

        window.addEventListener("languageChanged", handleLanguageChange);
        return () => {
            window.removeEventListener("languageChanged", handleLanguageChange);
        };
    }, []);

    useEffect(() => {

        loadCategories();

    }, [language]);

    const loadCategories = async () => {

        try {

            console.log("Cargando categorías idioma:", language);

            const response = await catalogService.getCategories(language);

            setCategories(response.data);

        } catch (error) {

            console.error("Error cargando categorías:", error);

        }

    };

    return (

        <div className="catalog-home"
              dir={language === "ar" ? "rtl" : "ltr"}
        >

            <TopNavbar
                language={language}
                setLanguage={setLanguage}
            />

            <FeaturedCarousel
                language={language}
            />

            <CategoriesBar
                language={language}
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
            />

            <SearchBar
                searchText={searchText}
                setSearchText={setSearchText}
            />

            <FilterPanel
                featuredOnly={featuredOnly}
                setFeaturedOnly={setFeaturedOnly}
                orderBy={orderBy}
                setOrderBy={setOrderBy}
            />

            <ProductGrid
                language={language}
                selectedCategory={selectedCategory}
                searchText={searchText}
                featuredOnly={featuredOnly}
                orderBy={orderBy}
            />

        </div>

    );

}

export default CatalogHome;