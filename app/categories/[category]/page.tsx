import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, tools } from "@/lib/tools";
import type { Metadata } from "next";

const categoryDescriptions: Record<string, string> = {
  math: "Arithmetic, percentages, fractions, geometry, statistics, and other number problems.",
  finance: "Interest, loan repayments, mortgages, savings, pricing, tax, and business finance estimates.",
  "date-time": "Date differences, business days, age calculations, time durations, and date arithmetic.",
  converters: "Convert measurements for temperature, distance, speed, area, energy, data, and more.",
  everyday: "Practical calculators for household projects, utilities, travel, and everyday costs.",
  developer: "Browser-based tools for formatting, encoding, decoding, testing, and converting developer data.",
  business: "Calculate margins, growth, conversion rates, commissions, and other business measures.",
  home: "Estimate quantities and measurements for flooring, roofing, heating, and home projects.",
  "science-engineering": "Work with electrical values, density, chemistry, power, and engineering calculations."
};

export function generateStaticParams() {
  return categories.map(category => ({ category: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const item = categories.find(categoryItem => categoryItem.slug === category);
  if (!item) return {};
  const description = categoryDescriptions[item.slug] ?? `Browse practical ${item.name.toLowerCase()} calculators and browser tools.`;
  return {
    title: `${item.name} calculators and tools`,
    description,
    alternates: { canonical: `/categories/${item.slug}` }
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const item = categories.find(categoryItem => categoryItem.slug === category);
  if (!item) notFound();

  const list = tools.filter(tool => tool.categorySlug === category);
  const description = categoryDescriptions[item.slug] ?? `Browse practical ${item.name.toLowerCase()} calculators and browser tools.`;

  return (
    <main className="site-shell">
      <header className="site-header">
        <Link className="wordmark" href="/">tinker</Link>
        <Link className="back-link" href="/">All tools</Link>
      </header>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Tinker</Link><span>/</span><span>{item.name}</span>
      </nav>
      <section className="home-intro category-intro">
        <p className="eyebrow">{item.name.toUpperCase()}</p>
        <h1>{item.name} calculators and tools</h1>
        <p className="lede">{description}</p>
      </section>
      <section className="tool-list" aria-label={`${item.name} tools`}>
        {list.map((tool, index) => (
          <Link className="tool-row" href={`/tools/${tool.slug}`} key={tool.slug}>
            <span className="tool-index">{String(index + 1).padStart(2, "0")}</span>
            <span className="tool-copy"><strong>{tool.name}</strong><span>{tool.description}</span></span>
            <span className="tool-arrow" aria-hidden>↗</span>
          </Link>
        ))}
      </section>
      <footer className="site-footer">
        <span>Tinker Tools</span>
        <span><Link href="/about">About</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></span>
      </footer>
    </main>
  );
}
