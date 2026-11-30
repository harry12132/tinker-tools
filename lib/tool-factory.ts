import type { Tool } from "./tools";

type Field = { key: string; label: string; placeholder: string; type?: string };

export function defineTool(
  slug: string,
  name: string,
  category: string,
  categorySlug: string,
  description: string,
  kind: string,
  fields: readonly (readonly [string,string,string,string?])[]
): Tool {
  return {
    slug, name, category, categorySlug, description,
    seoTitle: `Free ${name} | Tinker Tools`,
    seoDescription: `Free online ${name.toLowerCase()}. ${description} Get a fast result in your browser with no account or installation required.`,
    eyebrow: category.toUpperCase(),
    keywords: [name.toLowerCase(), slug.replace(/-/g, " "), "free " + name.toLowerCase()],
    faq: [
      { question: `What does the ${name.toLowerCase()} do?`, answer: description },
      { question: "How is the result calculated?", answer: "The tool applies the standard formula or conversion for the inputs you provide." },
      { question: "Is this tool free to use?", answer: "Yes. Tinker Tools is free to use in your browser and does not require an account." }
    ],
    kind,
    fields: fields.map(([key,label,placeholder,type]) => ({key,label,placeholder,type:type ?? "number"}))
  };
}
