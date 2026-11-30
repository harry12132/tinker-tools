import type { Tool } from "./tools";

export function defineTool(
  slug: string,
  name: string,
  category: string,
  categorySlug: string,
  description: string,
  kind: string,
  fields: readonly (readonly [string,string,string,string?])[]
): Tool {
  const fieldList = fields.map(([key,label,placeholder,type]) => ({
    key, label, placeholder, type: type ?? "number"
  }));
  const inputSummary = fieldList.map(field => field.label.toLowerCase()).join(", ");
  const seoDescription = ` ${description} Use this free online ${name.toLowerCase()} to calculate a result from your own values.`.trim();

  return {
    slug,
    name,
    category,
    categorySlug,
    description,
    seoTitle: `Free ${name}`,
    seoDescription: seoDescription.length > 160
      ? `${description.slice(0, Math.max(0, 157 - "…".length)).trimEnd()}…`
      : seoDescription,
    eyebrow: category.toUpperCase(),
    keywords: [name.toLowerCase(), slug.replace(/-/g, " "), `free ${name.toLowerCase()}`],
    faq: [
      {
        question: `What does the ${name.toLowerCase()} calculate?`,
        answer: description
      },
      {
        question: `What information do I need?`,
        answer: fieldList.length
          ? `Enter the ${inputSummary} shown in the calculator. The required values depend on the calculation you want to make.`
          : `Enter the values requested by the calculator.`
      },
      {
        question: `How do I use this ${name.toLowerCase()}?`,
        answer: `Fill in the fields above. The result updates in your browser as you change the inputs.`
      }
    ],
    kind,
    fields: fieldList
  };
}
