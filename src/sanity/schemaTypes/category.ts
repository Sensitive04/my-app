import { defineField, defineType } from "sanity";
export default defineType({
    type: "document",
    name: "category",
    title: "Category",
    fields: [
        defineField(
        {
            name: "name",
            title: "Name",
            type: "string",
        }),
        defineField(
        {
            name: "description",
            title: "Description",
            type: "string",
        }),
        defineField(
        {
            name: "image", 
            title: "Image",
            type: "image",
            description: "Category image",
            options: { hotspot: true },
            preview: {select: {
                imageUrl: "image.asset.url",
                title: "caption",
            },
            },
        }),
    ],
});