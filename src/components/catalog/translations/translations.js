const translations = {

    en: {

        nav: {
            home: "Home",
            catalog: "Catalog",
            about: "About Us",
            how: "How It Works",
            contact: "Contact"
        },

        catalog: {
            shopByCategory: "Shop by Category",
            featuredProducts: "Featured Products",
            addToCart: "Add to Cart",
            stockAvailable: "Stock Available",
            search: "Search"
        }

    },

    es: {

        nav: {
            home: "Inicio",
            catalog: "Catálogo",
            about: "Nosotros",
            how: "Cómo funciona",
            contact: "Contacto"
        },

        catalog: {
            shopByCategory: "Comprar por categoría",
            featuredProducts: "Productos destacados",
            addToCart: "Agregar al carrito",
            stockAvailable: "Stock disponible",
            search: "Buscar"
        }

    },

    ru: {

        nav: {
            home: "Главная",
            catalog: "Каталог",
            about: "О нас",
            how: "Как это работает",
            contact: "Контакты"
        },

        catalog: {
            shopByCategory: "Покупки по категориям",
            featuredProducts: "Рекомендуемые товары",
            addToCart: "Добавить в корзину",
            stockAvailable: "В наличии",
            search: "Поиск"
        }

    },

    ar: {

        nav: {
            home: "الرئيسية",
            catalog: "الكتالوج",
            about: "من نحن",
            how: "كيف يعمل",
            contact: "اتصل بنا"
        },

        catalog: {
            shopByCategory: "تسوق حسب الفئة",
            featuredProducts: "المنتجات المميزة",
            addToCart: "أضف إلى السلة",
            stockAvailable: "المخزون المتاح",
            search: "بحث"
        }

    }

};

// Alias para compatibilidad con código "sa" si existiera en localStorage
translations.sa = translations.ar;

export default translations;