import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import * as catalogService from "../services/catalogService";

import { useCart } from "../../Sales/CartContext";

import "../css/catalog.css";

function ProductDetail() {

    const { id } = useParams();

    const navigate = useNavigate();

    const { addItem } = useCart();


    /*
     * Obtener idioma actual desde localStorage
     */
    const [language, setLanguage] = useState(
        localStorage.getItem("language") || "en"
    );


    const [product, setProduct] = useState(null);

    const [selectedImage, setSelectedImage] = useState("");

    const [loading, setLoading] = useState(true);

    const [showCartModal, setShowCartModal] = useState(false);


    /*
     * Cargar producto cuando cambia:
     *
     * - producto
     * - idioma
     */
    useEffect(() => {

        loadProduct();

    }, [id, language]);


    /*
     * Escuchar cambios de idioma
     *
     * Esto permite que ProductDetail
     * reaccione si el idioma cambia.
     */
    useEffect(() => {

        const handleLanguageChange = () => {

            const currentLanguage =
                localStorage.getItem("language") || "en";

            setLanguage(currentLanguage);

        };


        window.addEventListener(
            "languageChanged",
            handleLanguageChange
        );


        return () => {

            window.removeEventListener(
                "languageChanged",
                handleLanguageChange
            );

        };

    }, []);


    const loadProduct = async () => {

        try {

            setLoading(true);

            console.log(
                "Cargando producto:",
                id,
                "idioma:",
                language
            );


            const response =
                await catalogService.getProductDetail(
                    id,
                    language
                );


            setProduct(response.data);


            if (
                response.data.images &&
                response.data.images.length > 0
            ) {

                setSelectedImage(
                    response.data.images[0].imageUrl
                );

            }

        } catch (error) {

            console.error(
                "Error cargando producto:",
                error
            );

        } finally {

            setLoading(false);

        }

    };


    const handleAddToCart = () => {

        if (!product) {

            return;

        }


        const cartItem = {

            id: `catalog-${product.id}`,

            productId: Number(product.id),

            productCode: product.productCode || product.code || `QR00${product.id}`,

            name: product.productName,

            price: Number(product.price),

            quantity: 1,

            image: selectedImage,

            description: product.longDescription,

            productType: 'PHYSICAL',

            currency: product.currency || 'USD'

        };


        addItem(cartItem);


        console.log(
            "Producto agregado al carrito:",
            cartItem
        );


        setShowCartModal(true);

    };


    const handleContinueShopping = () => {

        setShowCartModal(false);

        navigate("/catalog");

    };


    const handleViewCart = () => {

        setShowCartModal(false);

        navigate("/sales");

    };


    if (loading) {

        return (

            <div className="catalog-loading">

                Loading product...

            </div>

        );

    }


    if (!product) {

        return (

            <div className="catalog-empty">

                <p>Product not found.</p>

                <button
                    onClick={() => navigate("/catalog")}
                    className="cart-continue-button"
                    style={{
                        marginTop: "15px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "10px 18px",
                        borderRadius: "8px",
                        fontWeight: "600",
                        cursor: "pointer",
                        border: "none"
                    }}
                >
                    ← Volver al catálogo
                </button>

            </div>

        );

    }


    return (

        <div
            className="product-detail-container"
            style={{ padding: "30px 40px", maxWidth: "1200px", margin: "0 auto" }}
            dir={language === "ar" ? "rtl" : "ltr"}
        >

            <button
                onClick={() => navigate("/catalog")}
                className="cart-continue-button"
                style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "20px",
                    padding: "10px 18px",
                    borderRadius: "8px",
                    fontWeight: "600",
                    cursor: "pointer",
                    border: "none"
                }}
            >
                ← Volver al catálogo
            </button>

            <div
                className="product-detail"
            >


            <div className="product-gallery">

                <img
                    src={selectedImage}
                    alt={product.productName}
                    className="product-main-image"
                />


                <div className="thumbnail-container">

                    {product.images &&
                        product.images.map(image => (

                            <img
                                key={image.id}
                                src={image.imageUrl}
                                alt=""
                                className="thumbnail"
                                onClick={() =>
                                    setSelectedImage(
                                        image.imageUrl
                                    )
                                }
                            />

                        ))
                    }

                </div>

            </div>


            <div className="product-detail-info">

                <h1>

                    {product.productName}

                </h1>


                <h2>

                    {product.currency}{" "}

                    {product.price}

                </h2>


                <div className="quality-stars">

                    {"⭐".repeat(
                        product.quality
                    )}

                </div>


                <p>

                    {product.longDescription}

                </p>


                <div className="stock-box">

                    Stock Available:

                    <strong>

                        {" "}
                        {product.stock}

                    </strong>

                </div>


                <button
                    className="buy-button"
                    onClick={handleAddToCart}
                    disabled={
                        !product.stock ||
                        product.stock <= 0
                    }
                >

                    Add to Cart

                </button>

            </div>


            {showCartModal && (

                <div className="cart-modal-overlay">

                    <div className="cart-modal">

                        <div className="cart-modal-icon">

                            ✓

                        </div>


                        <h2>

                            Product added to cart

                        </h2>


                        <p>

                            <strong>
                                {product.productName}
                            </strong>

                            {" "}has been added
                            to your shopping cart.

                        </p>


                        <p className="cart-modal-question">

                            What would you like to do?

                        </p>


                        <div className="cart-modal-buttons">

                            <button
                                className="cart-continue-button"
                                onClick={
                                    handleContinueShopping
                                }
                            >

                                Continue Shopping

                            </button>


                            <button
                                className="cart-view-button"
                                onClick={
                                    handleViewCart
                                }
                            >

                                View Cart

                            </button>

                        </div>

                    </div>

                </div>

            )}

            </div>

        </div>

    );

}


export default ProductDetail;