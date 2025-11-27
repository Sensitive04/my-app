import { defineType, defineField } from "sanity";
export default defineType({
    type: "document",
    name: "product",
    title: "Product",
    fields: [
        defineField({
        name: "name",
        title: "Name",
        description: "Product name",
        type: "string",
    }),
        defineField({
        name: "slug",
        title: "Slug",
        type: "slug",
        validation: (Rule) => Rule.required(),
        options: {
            source: "name",
            maxLength: 96,
        },
    }),
        defineField({
        name: "image",
        title: "Image",
        type: "image",
        description: "Product image",
        validation: (Rule) => Rule.required(),
        options: { hotspot: true },
        preview: {select: {
            imageUrl: "image.asset.url",
            title: "caption",
        },
        },
    }),
        defineField({
        name: "price",
        validation: (Rule) => Rule.required(),
        title: "Price",
        type: "number",
    }),
        defineField({
        name: "details",
        title: "Details",   
        type: "string",
    }),
        defineField({
        name: "category",
        title: "Category",  
        type: "array",
        of: [{ type: "reference", to: { type: "category" } }],  
        validation: (Rule) => Rule.required(),
    }),
        defineField({
        name: "featured",
        title: "Featured",
        type: "boolean",
    }),
        defineField({
            name: "rawprice",
            title: "Raw Price",
            type: "number",
        }),
        defineField({
            name: "discount",
            title: "Discount",
            type: "number",
        }),
        defineField({
            name: "bestSeller",
            title: "Best Seller",
            type: "boolean",
        }),
        defineField({
            name: "newArrival",
            title: "New Arrival",
            type: "boolean",
        }),
        defineField({
            name: "rating",
            title: "Rating",
            type: "number",
            description: "Rating out of 5",
        }),
        defineField({
            name: "reviews",
            title: "Reviews",
            type: "number",
            description: "Number of reviews",
        }),
        defineField({
            name: "brand",
            title: "Brand",
            type: "string",
        }),
        defineField({
            name: "stock",
            title: "Stock",
            type: "number",
        }),
        defineField({
            name: "quantity",
            title: "Quantity",
            type: "number",
        }),
            
    ],
});