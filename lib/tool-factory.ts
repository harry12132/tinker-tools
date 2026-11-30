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
    seoDescription: description + " Use this free browser-based tool for a quick result.",
    eyebrow: category.toUpperCase(),
    keywords: [name.toLowerCase(), slug.replace(/-/g, " "), "free " + name.toLowerCase()],
    faq: [
      { question: `What does the ${name.toLowerCase()} do?`, answer: description },
      { question: "How accurate is the result?", answer: "The result follows the standard formula or conversion for the inputs you provide. Check assumptions and units before using it for important decisions." }
    ],
    kind,
    fields: fields.map(([key,label,placeholder,type]) => ({key,label,placeholder,type:type ?? "number"}))
  };
}
