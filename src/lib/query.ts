import { groq } from "next-sanity";
export const allProductsQuery = groq`
*[_type == "product"]{
  _id,
  name,
  slug,
  price,
  details,
  rawprice,
  discount,
  featured,
  bestSeller,
  newArrival,
  rating,
  reviews,
  brand,
  stock,
  quantity,
  "image": image.asset->url,
  category[]->{
    _id,
    name
  }
}|order(_createdAt desc)
`
export const bestSellersQuery = groq`
*[_type == "product" && bestSeller == true]{
  _id,
  name,
  slug,
  price,
  "image": image.asset->url
}|order(_createdAt asc)
`
export const newArrivalsQuery = groq`
*[_type == "product" && newArrival == true]{
  _id,
  name,
  slug,
  price,
  "image": image.asset->url
}|order(_createdAt desc)
`
export const featuredProductsQuery = groq`
*[_type == "product" && featured == true]{
  _id,
  name,
  slug,
  price,
  "image": image.asset->url
}|order(_createdAt desc)
`
export const productsByCategoryQuery = groq`
*[_type == "product" && $categoryId in category[]._ref]{
  _id,
  name,
  slug,
  price,
  "image": image.asset->url
}
`
export const categoriesQuery = groq`
*[_type == "category"]{
  _id,
  name,
  description,
  "image": image.asset->url
}|order(name asc)
`
export const bannersQuery = groq`
*[_type == "banner"]{
  _id,
  title,
  subtitle,
  Description,
  Price,
  buttonText,
  "image": image.asset->url
}
`
export const productBySlugQuery = groq`
*[_type == "product" && slug.current == $slug][0]{
  _id,
  name,
  slug,
  price,
  rawprice,
  discount,
  details,
  rating,
  reviews,
  brand,
  stock,
  quantity,
  bestSeller,
  newArrival,
  featured,
  "image": image.asset->url,
  category[]->{
    _id,
    name
  }
}
`
export const searchProductsQuery = groq`*[_type == "product" && (
  name match $search ||
  brand match $search ||
  category[]->name match $search
)]{
  _id,
  name,
  slug,
  image,
  price
}`;
