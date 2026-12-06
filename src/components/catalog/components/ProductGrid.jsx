import React,{useEffect,useState} from "react";

import ProductCard from "./ProductCard";

import {getProducts} from "../services/catalogService";

function ProductGrid({

    language,

    selectedCategory,

    searchText,

    featuredOnly,

    orderBy

}){

    const [products,setProducts]=useState([]);

    useEffect(()=>{

        loadProducts();

    },[

        language,

        selectedCategory,

        searchText,

        featuredOnly,

        orderBy

    ]);

    const loadProducts=()=>{

        getProducts(

            language,

            selectedCategory,

            searchText,

            orderBy,

            featuredOnly

        )

        .then((response)=>{

            setProducts(response.data);

        })
        .catch((error)=>{

            console.log(error);

        });

    };

    return(

        <div className="product-grid">

            {

                products.map(product=>

                    <ProductCard

                        key={product.id}

                        product={product}

                    />

                )

            }

        </div>

    );

}

export default ProductGrid;