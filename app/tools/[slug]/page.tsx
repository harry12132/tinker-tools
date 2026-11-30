import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { tools, toolMap } from "@/lib/tools";
import ToolCalculator from "@/components/tool-calculator";

export function generateStaticParams(){return tools.map(tool=>({slug:tool.slug}));}

const baseFormula:Record<string,string>={
"percentage-calculator":"percentage = (part ÷ whole) × 100",
"percentage-change":"percentage change = ((new value − original value) ÷ original value) × 100",
"average-calculator":"average = sum of values ÷ number of values",
"fraction-simplifier":"divide the numerator and denominator by their greatest common divisor",
"discount-calculator":"discount = original price × discount rate; sale price = original price − discount",
"compound-interest-calculator":"A = P(1 + r/n)^(nt)",
"gst-calculator":"GST-inclusive price = GST-exclusive price × (1 + GST rate)",
"loan-payment-calculator":"M = P × r × (1 + r)^n ÷ ((1 + r)^n − 1)",
"date-difference-calculator":"elapsed days = end date − start date",
"time-duration-calculator":"elapsed time = end time − start time",
"fuel-cost-calculator":"fuel used = distance × fuel economy ÷ 100; cost = fuel used × price per litre",
"unit-converter":"converted value = input × source-unit factor ÷ target-unit factor",
"tip-calculator":"tip = bill × tip rate; total = bill + tip; per person = total ÷ people"
};

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
const {slug}=await params;const tool=toolMap[slug];if(!tool)return{};
return{title:tool.seoTitle??`Free ${tool.name} | Tinker Tools`,description:tool.seoDescription,keywords:tool.keywords,alternates:{canonical:`/tools/${tool.slug}`},openGraph:{title:tool.seoTitle??`Free ${tool.name} | Tinker Tools`,description:tool.seoDescription,type:"website"}};
}

export default async function ToolPage({params}:{params:Promise<{slug:string}>}){
const {slug}=await params;const tool=toolMap[slug];if(!tool)notFound();
const formula=tool.formula??baseFormula[tool.slug];
const fields=(tool.fields??[]).filter(f=>f.placeholder).slice(0,3);
const example=fields.length?fields.map(f=>`${f.label}: ${f.placeholder}`).join(" · "):"Enter your values above and the result updates instantly.";
const related=tools.filter(x=>x.categorySlug===tool.categorySlug&&x.slug!==tool.slug).slice(0,6);
const base=process.env.NEXT_PUBLIC_SITE_URL??"https://tinker.tools";
const jsonLd={"@context":"https://schema.org","@type":"WebApplication","name":tool.name,"url":`${base}/tools/${tool.slug}`,"description":tool.seoDescription,"applicationCategory":"UtilitiesApplication","operatingSystem":"Web","isAccessibleForFree":true};
return <main className="site-shell tool-shell">
<header className="site-header"><Link className="wordmark" href="/">tinker</Link><Link className="back-link" href={`/categories/${tool.categorySlug}`}>{tool.category}</Link></header>
<nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Tinker</Link><span>/</span><Link href={`/categories/${tool.categorySlug}`}>{tool.category}</Link><span>/</span><span>{tool.name}</span></nav>
<section className="tool-heading"><p className="eyebrow">{tool.eyebrow}</p><h1>{tool.name}</h1><p>{tool.description}</p></section>
<ToolCalculator tool={tool}/>
<article className="tool-copy-section"><h2>About this {tool.name.toLowerCase()}</h2><p>{tool.description} This free browser-based tool works without an account or installation.</p>{formula&&<><h2 className="subheading">Formula</h2><p className="formula">{formula}</p></>}<h2 className="subheading">Example</h2><p>{example}</p></article>
<section className="faq" aria-labelledby="faq-heading"><h2 id="faq-heading">Common questions</h2>{tool.faq.map(item=><div className="faq-item" key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></div>)}</section>
{related.length>0&&<section className="related" aria-labelledby="related-heading"><h2 id="related-heading">Related {tool.category.toLowerCase()} tools</h2><div className="related-list">{related.map(x=><Link href={`/tools/${x.slug}`} key={x.slug}>{x.name}</Link>)}</div></section>}
<footer className="site-footer"><span>Tinker Tools</span><span><Link href="/about">About</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></span></footer>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/>
</main>;
}