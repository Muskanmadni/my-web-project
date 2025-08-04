// schemas/product.ts
import { defineType, defineField } from 'sanity'


export const product = defineType({
    name: 'product',
    title: 'Product',
    type: 'document',


    fields: [
        defineField({
            name: 'name',
            title: 'Product Name',
            type: 'string',
            validation: (Rule) => Rule.required().min(3).max(100),
        }),

        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'name',
                maxLength: 96,
            },
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: 'category',
            title: 'Category',
            type: 'reference',
            to: [{ type: 'category' }],
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: 'image',
            title: 'Product Image',
            type: 'image',
            options: {
                hotspot: true,
            },
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: 'gallery',
            title: 'Image Gallery',
            type: 'array',
            of: [{ type: 'image', options: { hotspot: true } }],
            description: 'Additional product images',
        }),

        defineField({
            name: 'price',
            title: 'Price (USD)',
            type: 'string',
            validation: (Rule) =>
                Rule.required(),
        }),

        defineField({
            name: 'discountPrice',
            title: 'Discount Price (optional)',
            type: 'number',
            validation: (Rule) =>
                Rule.min(0).precision(2),
        }),

        defineField({
            name: 'quantity',
            title: 'Stock Quantity',
            type: 'number',
            validation: (Rule) => Rule.min(0),
        }),

        defineField({
            name: 'tags',
            title: 'Tags',
            type: 'array',
            of: [{ type: 'string' }],
            options: {
                layout: 'tags',
            },
            description: 'Helpful for filtering/search',
        }),

        defineField({
            name: 'description',
            title: 'Description',
            type: 'text',
            rows: 4,
            validation: (Rule) => Rule.required().min(10),
            description: 'Short overview of the product',
        }),

        defineField({
            name: 'features',
            title: 'Key Features',
            type: 'array',
            of: [{ type: 'string' }],
            description: 'List of selling points and features',
        }),
    ],
})
