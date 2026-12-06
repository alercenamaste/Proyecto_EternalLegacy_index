import React from "react";
import "./../css/catalog.css";

const categoryIcons = {
    diamond:
        "https://contenedoreternallegacyqr.s3.us-east-2.amazonaws.com/catalog/categories/diamond.webp",

    heart:
        "https://contenedoreternallegacyqr.s3.us-east-2.amazonaws.com/catalog/categories/heart.webp",

    star:
        "https://contenedoreternallegacyqr.s3.us-east-2.amazonaws.com/catalog/categories/star.webp"
};

function CategoriesBar({
    categories = [],
    selectedCategory,
    onSelectCategory
}) {

    return (

        <div className="categories-container">

            <div className="categories-heading">

                <span className="categories-line"></span>

                <div className="categories-title">
                    Shop by Category
                </div>

                <span className="categories-line"></span>

            </div>


            <div className="categories-row">

                {categories.map((category) => (

                    <div
                        key={category.id}
                        className={
                            selectedCategory === category.id
                                ? "category-card category-selected"
                                : "category-card"
                        }
                        onClick={() => onSelectCategory(category.id)}
                    >

                        <div className="category-icon">

                            {category.icon &&
                             categoryIcons[category.icon] ? (

                                <img
                                    src={categoryIcons[category.icon]}
                                    alt={category.name}
                                    className="category-icon-image"
                                />

                            ) : (

                                "📦"

                            )}

                        </div>


                        <div className="category-name">

                            {category.name}

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );
}

export default CategoriesBar;