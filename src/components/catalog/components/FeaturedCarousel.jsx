import React, { useEffect, useState } from "react";
import "../css/catalog.css";

function FeaturedCarousel({ language = "en" }) {

    const [currentSlide, setCurrentSlide] = useState(0);

    const content = {

        en: [
            {
                title: "Premium QR",
                subtitle: "Memorial Collection",
                description:
                    "Preserve memories. Share love. Keep moments alive for generations.",
                button: "Explore Collection",
                image: "/images/catalog/hero-1.jpg"
            },
            {
                title: "Luxury QR",
                subtitle: "Eternal Collection",
                description:
                    "A beautiful way to preserve the memories that matter most.",
                button: "Discover Collection",
                image: "/images/catalog/hero-2.jpg"
            },
            {
                title: "Pet Memorial",
                subtitle: "Forever Collection",
                description:
                    "Keep the memory of your beloved companion forever.",
                button: "Explore Collection",
                image: "/images/catalog/hero-3.jpg"
            }
        ],

        es: [
            {
                title: "QR Premium",
                subtitle: "Colección Memorial",
                description:
                    "Preserva recuerdos. Comparte amor. Mantén vivos los momentos para las futuras generaciones.",
                button: "Explorar colección",
                image: "/images/catalog/hero-1.jpg"
            },
            {
                title: "QR de Lujo",
                subtitle: "Colección Eterna",
                description:
                    "Una forma elegante de conservar los recuerdos que más importan.",
                button: "Descubrir colección",
                image: "/images/catalog/hero-2.jpg"
            },
            {
                title: "Memorial para Mascotas",
                subtitle: "Colección Siempre",
                description:
                    "Conserva para siempre el recuerdo de tu compañero.",
                button: "Explorar colección",
                image: "/images/catalog/hero-3.jpg"
            }
        ],

        fr: [
            {
                title: "QR Premium",
                subtitle: "Collection Mémorial",
                description:
                    "Préservez les souvenirs et gardez les moments précieux pour toujours.",
                button: "Découvrir",
                image: "/images/catalog/hero-1.jpg"
            }
        ],

        de: [
            {
                title: "Premium QR",
                subtitle: "Gedenkkollektion",
                description:
                    "Bewahren Sie Erinnerungen für kommende Generationen.",
                button: "Kollektion entdecken",
                image: "/images/catalog/hero-1.jpg"
            }
        ],

        it: [
            {
                title: "QR Premium",
                subtitle: "Collezione Memorial",
                description:
                    "Conserva i ricordi e mantieni vivi i momenti più preziosi.",
                button: "Scopri la collezione",
                image: "/images/catalog/hero-1.jpg"
            }
        ],

        pt: [
            {
                title: "QR Premium",
                subtitle: "Coleção Memorial",
                description:
                    "Preserve memórias e mantenha vivos os momentos mais importantes.",
                button: "Explorar coleção",
                image: "/images/catalog/hero-1.jpg"
            }
        ],

        ru: [
            {
                title: "Премиальный QR",
                subtitle: "Мемориальная коллекция",
                description:
                    "Сохраняйте воспоминания и самые важные моменты навсегда.",
                button: "Открыть коллекцию",
                image: "/images/catalog/hero-1.jpg"
            }
        ],

        ar: [
            {
                title: "رمز QR فاخر",
                subtitle: "المجموعة التذكارية",
                description:
                    "احفظ الذكريات واللحظات الثمينة للأجيال القادمة.",
                button: "استكشف المجموعة",
                image: "/images/catalog/hero-1.jpg"
            }
        ]

    };

    const slides = content[language] || content.en;

    useEffect(() => {

        setCurrentSlide(0);

    }, [language]);

    useEffect(() => {

        const timer = setInterval(() => {

            setCurrentSlide((previous) =>
                (previous + 1) % slides.length
            );

        }, 5000);

        return () => clearInterval(timer);

    }, [slides.length]);

    const slide = slides[currentSlide];

    const previousSlide = () => {

        setCurrentSlide((previous) =>
            previous === 0
                ? slides.length - 1
                : previous - 1
        );

    };

    const nextSlide = () => {

        setCurrentSlide((previous) =>
            (previous + 1) % slides.length
        );

    };

    return (

        <section
            className="featured-carousel"
            style={{
                backgroundImage: `url("${slide.image}")`
            }}
        >

            <div className="featured-overlay"></div>

            <button
                className="carousel-arrow carousel-prev"
                onClick={previousSlide}
            >
                ‹
            </button>

            <div className="featured-content">

                <div className="featured-line"></div>

                <h1>
                    {slide.title}
                    <br />
                    {slide.subtitle}
                </h1>

                <p>
                    {slide.description}
                </p>

                <button className="featured-button">
                    {slide.button}
                </button>

            </div>

            <button
                className="carousel-arrow carousel-next"
                onClick={nextSlide}
            >
                ›
            </button>

            <div className="carousel-indicators">

                {slides.map((_, index) => (

                    <button
                        key={index}
                        className={
                            index === currentSlide
                                ? "indicator active"
                                : "indicator"
                        }
                        onClick={() => setCurrentSlide(index)}
                    />

                ))}

            </div>

        </section>

    );

}

export default FeaturedCarousel;


/*
import React, { useEffect, useState } from "react";
import "../css/catalog.css";

const slides = [

    {
        id:1,
        image:"/images/banner1.jpg",
        title:"Premium QR Memorial Collection",
        subtitle:"Preserve memories. Share love. Keep moments alive forever.",
        button:"Explore Collection"
    },

    {
        id:2,
        image:"/images/banner2.jpg",
        title:"Luxury Copper Collection",
        subtitle:"Elegant handcrafted QR memorials made to last generations.",
        button:"View Collection"
    },

    {
        id:3,
        image:"/images/banner3.jpg",
        title:"Family Legacy",
        subtitle:"A beautiful way to preserve your family's memories.",
        button:"Discover"
    }

];

function FeaturedCarousel(){

    const[current,setCurrent]=useState(0);

    useEffect(()=>{

        const interval=setInterval(()=>{

            setCurrent(prev=>

                prev===slides.length-1 ? 0 : prev+1

            );

        },6000);

        return ()=>clearInterval(interval);

    },[]);

    const previousSlide=()=>{

        setCurrent(

            current===0 ? slides.length-1 : current-1

        );

    };

    const nextSlide=()=>{

        setCurrent(

            current===slides.length-1 ? 0 : current+1

        );

    };

    return(

        <section className="hero">

            <button
                className="hero-arrow left"
                onClick={previousSlide}
            >
                ❮
            </button>

            <img
                src={slides[current].image}
                alt=""
                className="hero-image"
            />

            <div className="hero-overlay">

                <h1>

                    {slides[current].title}

                </h1>

                <p>

                    {slides[current].subtitle}

                </p>

                <button className="hero-button">

                    {slides[current].button}

                </button>

            </div>

            <button
                className="hero-arrow right"
                onClick={nextSlide}
            >
                ❯
            </button>

            <div className="hero-dots">

                {

                    slides.map((slide,index)=>(

                        <span

                            key={slide.id}

                            className={
                                current===index
                                ?"dot active"
                                :"dot"
                            }

                            onClick={()=>setCurrent(index)}

                        />

                    ))

                }

            </div>

        </section>

    );

}

export default FeaturedCarousel;

*/