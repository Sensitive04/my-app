import { client } from '../sanity/lib/client';
// Import ALL necessary queries from the query file
import {
    allProductsQuery,
    bestSellersQuery,
    newArrivalsQuery,
    featuredProductsQuery,
    productsByCategoryQuery,
    categoriesQuery,
    bannersQuery,
    productBySlugQuery,
    searchProductsQuery
} from './query';

// Setting revalidation to 0 for demonstration/development
export const revalidate = 0;



/**
 * Fetches all banner data.
 */
export const getBannerData = async () => {
    // Uses bannersQuery (no parameters needed)
    const bannerData = await client.fetch(bannersQuery);
    return bannerData;
};

// --- Product Listing Queries ---

/**
 * Fetches all products, ordered by creation date (descending).
 */
export const getAllProducts = async () => {
    // Uses allProductsQuery (no parameters needed)
    const products = await client.fetch(allProductsQuery);
    return products;
};

/**
 * Fetches products marked as Best Sellers.
 */
export const getBestSellers = async () => {
    // Uses bestSellersQuery (no parameters needed)
    const bestSellers = await client.fetch(bestSellersQuery);
    return bestSellers;
};

/**
 * Fetches products marked as New Arrivals.
 */
export const getNewArrivals = async () => {
    // Uses newArrivalsQuery (no parameters needed)
    const newArrivals = await client.fetch(newArrivalsQuery);
    return newArrivals;
};

/**
 * Fetches products marked as Featured.
 */
export const getFeaturedProducts = async () => {
    // Uses featuredProductsQuery (no parameters needed)
    const featuredProducts = await client.fetch(featuredProductsQuery);
    return featuredProducts;
};


/**
 * Fetches all category data.
 */
export const getCategories = async () => {
    // Uses categoriesQuery (no parameters needed)
    const categories = await client.fetch(categoriesQuery);
    return categories;
};