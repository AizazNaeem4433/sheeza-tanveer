import { defineField, defineType } from "sanity";

export const certification = defineType({
    name: "certification",
    title: "Certifications",
    type: "document",
    fields: [
        defineField({
            name: "title",
            title: "Certificate Title",
            type: "string",
            validation: (Rule) => Rule.required().max(120),
        }),
        defineField({
            name: "organization",
            title: "Issuing Organization",
            type: "string",
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: "date",
            title: "Date Issued",
            type: "date",
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: "credentialUrl",
            title: "Credential / Verify URL",
            type: "url",
            description: "Optional link to verify the certificate",
        }),
        defineField({
            name: "badgeColor",
            title: "Badge Accent Color",
            type: "string",
            description: "e.g. #7c3aed or violet — used for the card glow",
            initialValue: "#7c3aed",
        }),
        defineField({
            name: "order",
            title: "Display Order",
            type: "number",
            description: "Lower number = shown first",
            initialValue: 99,
        }),
    ],
    orderings: [
        {
            title: "Display Order",
            name: "orderAsc",
            by: [{ field: "order", direction: "asc" }],
        },
        {
            title: "Date (Newest First)",
            name: "dateDesc",
            by: [{ field: "date", direction: "desc" }],
        },
    ],
    preview: {
        select: {
            title: "title",
            subtitle: "organization",
            date: "date",
        },
        prepare({ title, subtitle, date }) {
            return {
                title,
                subtitle: `${subtitle} — ${date ?? ""}`,
            };
        },
    },
});
