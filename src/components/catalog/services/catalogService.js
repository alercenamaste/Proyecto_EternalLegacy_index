import axios from "axios";

const API = "http://ec2-13-58-151-36.us-east-2.compute.amazonaws.com:8080/api/v1";

export const getFeatured = (language) => {

    return axios.post(
        API + "/catalogFeatured",
        {
            language
        }
    );

};

export const getProducts = (
    language,
    categoryId = null,
    search = "",
    orderBy = "quality",
    featuredOnly = false
) => {

    return axios.post(
        API + "/catalogProducts",
        {
            language,
            categoryId,
            search,
            orderBy,
            featuredOnly
        }
    );

};

export const getCategories = (language) => {

    return axios.post(
        API + "/catalogCategories",
        {
            language
        }
    );

};

export const getProductDetail = (productId, language) => {

    return axios.post(
        API + "/catalogProductDetail",
        {
            productId,
            language
        }
    );

};