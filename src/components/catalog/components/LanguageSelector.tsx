import React, { useState, useEffect, useRef } from "react";

interface LanguageSelectorProps {
    language: string;
    setLanguage: (language: string) => void;
}

const languages = [
    {
        code: "en",
        name: "English",
        flag: "/images/flags/us.png"
    },
    {
        code: "es",
        name: "Español",
       flag: "/images/flags/es.png"
    },
    {
        code: "ru",
        name: "Русский",
        flag: "/images/flags/ru.png"
    },
    {
        code: "ar",
        name: "العربية",
        flag: "/images/flags/sa.png"
    }
];

function LanguageSelector({
    language,
    setLanguage
}: LanguageSelectorProps) {

    const [open, setOpen] = useState(false);

    const selectorRef = useRef<HTMLDivElement>(null);

    const normalizedLang = language === "sa" ? "ar" : language;

    const selectedLanguage =
        languages.find(item => item.code === normalizedLang)
        || languages[0];

    const handleSelect = (code: string) => {

        localStorage.setItem("language", code);

        setLanguage(code);

        window.dispatchEvent(
            new Event("languageChanged")
        );

        setOpen(false);
    };

    useEffect(() => {

        const handleClickOutside = (event: MouseEvent) => {

            if (
                selectorRef.current &&
                !selectorRef.current.contains(
                    event.target as Node
                )
            ) {

                setOpen(false);

            }

        };

        document.addEventListener(
            "mousedown",
            handleClickOutside
        );

        return () => {

            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );

        };

    }, []);

    return (

        <div
            className="language-selector-container"
            ref={selectorRef}
        >
    
            <button
                type="button"
                className="language-selector-button"
                onClick={() => setOpen(!open)}
            >
    
                <img
                    src={selectedLanguage.flag}
                    alt={selectedLanguage.name}
                    className="language-flag"
                />
    
                <span className="language-name">
                    {selectedLanguage.name}
                </span>
    
                <span className="language-arrow">
                    {open ? "⌃" : "⌄"}
                </span>
    
            </button>
    
            {open && (
    
                <div className="language-dropdown">
    
                    {languages.map(item => (
    
                        <button
                            key={item.code}
                            type="button"
                            className={
                                normalizedLang === item.code
                                    ? "language-option active"
                                    : "language-option"
                            }
                            onClick={() =>
                                handleSelect(item.code)
                            }
                        >
    
                            <img
                                src={item.flag}
                                alt={item.name}
                                className="language-option-flag"
                            />
    
                            <span>
                                {item.name}
                            </span>
    
                            {normalizedLang === item.code && (
                                <span className="language-check">
                                    ✓
                                </span>
                            )}
    
                        </button>
    
                    ))}
    
                </div>
    
            )}
    
        </div>
    
    );
}

export default LanguageSelector;