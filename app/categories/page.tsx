import Link from "next/link";
import { categories } from "@/lib/tools";

const descriptions: Record<string, string> = {
  math: "Arithmetic, percentages, fractions, geometry, and statistics.",
  finance: "Loans, mortgages, interest, savings, prices, and tax.",
  "date-time": "Date calculations, working days, ages, and time durations.",
  converters: "Measurement conversions for everyday and technical units.",
  everyday: "Household, travel, energy, and practical cost estimates.",
  developer: "Formatting, encoding, decoding, and data utilities for developers.",
  business: "Margins, customer growth, conversion rates, and commissions.",
  home: "Measurements and material estimates for home projects.",
  "science-engineering": "Electrical, physics, chemistry, and engineering calculations."
};

export const metadata = {
  title: "Browse calculator and tool categories",
  description: "Find free online calculators and utilities by subject, from finance and maths to developer and home project tools."
};

export default function Categories() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <Link className="wordmark" href="/">tinker</Link>
        <Link className="back-link" href="/">Home</Link>
      </header>
      <section className="home-intro">
        <p className="eyebrow">CATEGORIES</p>
        <h1>Find the tool you need.</h1>
        <p className="lede">Browse calculators and utilities by subject.</p>
      </section>
      <section className="tool-list" aria-label="Tool categories">
        {categories.map((category, index) => (
          <Link className="tool-row" href={`/categories/${category.slug}`} key={category.slug}>
            <span className="tool-index">{String(index + 1).padStart(2, "0")}</span>
            <span className="tool-copy">
              <strong>{category.name}</strong>
              <span>{descriptions[category.slug] ?? `Browse ${category.name.toLowerCase()} calculators and tools.`}</span>
            </span>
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
