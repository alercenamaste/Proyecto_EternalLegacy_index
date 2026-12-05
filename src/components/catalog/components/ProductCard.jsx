import React from "react";
import { useNavigate } from "react-router-dom";

function ProductCard({product}){
    const navigate = useNavigate();

    return(

        <div className="product-card">

            <img

                src={product.image}

                alt={product.name}

                className="product-image"

            />

            <div className="product-info">

                <h3>

                    {product.name}

                </h3>

                <p className="product-description">

                    {product.shortDescription}

                </p>

                <div className="product-quality">

                    {"⭐".repeat(product.quality)}

                </div>

                <div className="product-price">

                    {product.currency}

                    {" "}

                    {product.price}

                </div>

                <button

                    className="product-button"

                    onClick={() => navigate("/product/" + product.id)}

                >

                    View Detail

                </button>

            </div>

        </div>

    );

}

export default ProductCard;