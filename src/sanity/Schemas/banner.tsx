import { title } from "process";
import { defineField, defineType } from "sanity";

export default defineType({
    type: "document",
    name: "banner",
    title: "Banner",
    fields: [
        defineField({
        name: "title",
        title: "Title",
        type: "string",
    }),
        defineField({
        name: "subtitle",
        title: "Subtitle",
        type: "string",
    }),
        defineField({
        name: "image",
        title: "Image",
        type: "image",
        description: "Banner image",
        validation: (Rule) => Rule.required(),
        options: { hotspot: true },
        preview: {select: {
            imageUrl: "image.asset.url",
            title: "caption",
        },
        },
    }),
        defineField({
        name: "Price",
        title: "Starting from",
        type: "number",
    }),
        defineField({
        name: "Description",
        title: "Description",   
        type: "string",
    }),
        defineField({
        name: "buttonText",
        title: "Button Text",
        type: "string",
    }),
    ],

});