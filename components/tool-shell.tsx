import Link from "next/link";
import type { ReactNode } from "react";

export function ToolShell({title,description,eyebrow,children,slug}:{title:string;description:string;eyebrow:string;children:ReactNode;slug:string}) {
  return <main className="site-shell tool-shell">
    <header className="site-header"><Link className="wordmark" href="/">tinker</Link><Link className="back-link" href="/">All tools</Link></header>
    <section className="tool-heading"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{description}</p></section>
    <section className="tool-panel">{children}</section>
    <section className="tool-copy-section">
      <h2>How it works</h2><p>{description} Enter your values above and Tinker calculates the result instantly in your browser.</p>
    </section>
  </main>
}

export function Field({label,children}:{label:string;children:ReactNode}) {
  return <label className="field"><span>{label}</span>{children}</label>
}
export function Result({label,value,emphasis=false}:{label:string;value:string;emphasis?:boolean}) {
  return <div className={emphasis?"result result-emphasis":"result"}><span>{label}</span><strong>{value.replaceAll("\\n","\n")}</strong></div>
}
