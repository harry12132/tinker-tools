import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { toolMap } from "@/lib/tools";

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params; const tool=toolMap[slug as keyof typeof toolMap]; if(!tool) return {};
  return {title:`${tool.name} | Tinker Tools`,description:tool.seoDescription,keywords:tool.keywords,alternates:{canonical:`/tools/${tool.slug}`},openGraph:{title:`${tool.name} | Tinker Tools`,description:tool.seoDescription,type:"website"}};
}
export default async function ToolLayout({children,params}:{children:React.ReactNode;params:Promise<{slug:string}>}){const {slug}=await params;if(!toolMap[slug as keyof typeof toolMap])notFound();return children;}
