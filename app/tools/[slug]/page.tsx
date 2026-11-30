"use client";
import {useMemo,useState} from "react";
import {useParams} from "next/navigation";
import {ToolShell,Field,Result} from "@/components/tool-shell";
import {toolMap} from "@/lib/tools";
import {calculateAdditional} from "@/lib/calculate-tool";

const money=(n:number)=>new Intl.NumberFormat("en-NZ",{style:"currency",currency:"NZD",maximumFractionDigits:2}).format(n);
const num=(n:number)=>new Intl.NumberFormat("en-NZ",{maximumFractionDigits:6}).format(n);
const gcd=(a:number,b:number):number=>b?gcd(b,a%b):Math.abs(a);

export default function ToolPage(){
 const {slug}=useParams<{slug:string}>(); const tool=toolMap[slug as keyof typeof toolMap]; if(!tool)return null;
 const [values,setValues]=useState<Record<string,string>>({});
 const set=(key:string,value:string)=>setValues(v=>({...v,[key]:value}));
 const v=(key:string, fallback="")=>values[key]??fallback;
 const result=useMemo(()=>{
  const n=(k:string)=>Number(v(k));
  if(slug==="percentage-calculator"){const a=n("number"),p=n("percent");return Number.isFinite(a)&&Number.isFinite(p)?{label:`${p}% of ${a}`,value:num(a*p/100)}:null}
  if(slug==="percentage-change"){const a=n("original"),b=n("new");return Number.isFinite(a)&&Number.isFinite(b)&&a!==0?{label:"Percentage change",value:num((b-a)/Math.abs(a)*100)+"%"}:null}
  if(slug==="average-calculator"){const a=v("numbers").split(",").map(Number).filter(Number.isFinite);return a.length?{label:`${a.length} values`,value:num(a.reduce((x,y)=>x+y,0)/a.length)}:null}
  if(slug==="fraction-simplifier"){const a=n("numerator"),b=n("denominator");if(!Number.isInteger(a)||!Number.isInteger(b)||b===0)return null;const d=gcd(a,b);return{label:"Simplified fraction",value:`${a/d} / ${b/d}`}}
  if(slug==="discount-calculator"){const p=n("price"),d=n("discount");if(!Number.isFinite(p)||!Number.isFinite(d))return null;return{label:"Sale price",value:money(p*(1-d/100)),extra:`You save ${money(p*d/100)}`}}
  if(slug==="compound-interest-calculator"){const p=n("principal"),r=n("rate")/100,t=n("years"),c=n("compound");if(![p,r,t,c].every(Number.isFinite)||c<=0)return null;const total=p*Math.pow(1+r/c,c*t);return{label:"Future value",value:money(total),extra:`Interest earned: ${money(total-p)}`}}
  if(slug==="gst-calculator"){const p=n("price"),rate=n("rate")/100;if(!Number.isFinite(p)||!Number.isFinite(rate))return null;return{label:"GST-inclusive",value:money(p*(1+rate)),extra:`GST: ${money(p*rate)}`}}
  if(slug==="loan-payment-calculator"){const p=n("amount"),r=n("rate")/100/12,months=n("years")*12;if(![p,r,months].every(Number.isFinite)||p<0||months<=0)return null;const payment=r===0?p/months:p*r/(1-Math.pow(1+r,-months));return{label:"Estimated monthly payment",value:money(payment),extra:`Estimated total: ${money(payment*months)}`}}
  if(slug==="date-difference-calculator"){const a=new Date(v("start")+"T00:00:00"),b=new Date(v("end")+"T00:00:00");if(Number.isNaN(a.getTime())||Number.isNaN(b.getTime()))return null;return{label:"Days between dates",value:num(Math.abs(Math.round((b.getTime()-a.getTime())/86400000)))}}
  if(slug==="time-duration-calculator"){const a=v("start"),b=v("end");if(!a||!b)return null;let start=a.split(":").map(Number),end=b.split(":").map(Number);let s=start[0]*60+start[1],e=end[0]*60+end[1];if(e<s)e+=1440;return{label:"Duration",value:`${Math.floor((e-s)/60)}h ${(e-s)%60}m`}}
  if(slug==="fuel-cost-calculator"){const distance=n("distance"),eff=n("efficiency"),price=n("fuelPrice");if(![distance,eff,price].every(Number.isFinite)||eff<=0)return null;const litres=distance*eff/100;return{label:"Estimated trip cost",value:money(litres*price),extra:`Fuel used: ${num(litres)} L`}}
  if(slug==="unit-converter"){const category=v("category","length"),from=v("from","metres"),to=v("to","feet"),value=n("value");const u=units[category as keyof typeof units];if(!u||!Number.isFinite(value)||!(from in u)||!(to in u))return null;const factors=u as Record<string,number>;return{label:"Result",value:num(value*factors[from]/factors[to]),extra:to}}
  if(slug==="tip-calculator"){const bill=n("bill"),tip=n("tip"),people=n("people");if(![bill,tip,people].every(Number.isFinite)||people<=0)return null;const t=bill*tip/100,total=bill+t;return{label:"Each person",value:money(total/people),extra:`Tip ${money(t)} · Total ${money(total)}`}}
  if(tool.kind) return calculateAdditional(tool.kind,v);
  return null;
 },[slug,values,tool]);
 const input=(key:string,label:string,placeholder?:string,type="text")=><Field label={label}><input type={type} inputMode={type==="number"?"decimal":undefined} value={v(key)} placeholder={placeholder} onChange={e=>set(key,e.target.value)}/></Field>;
 return <ToolShell title={tool.name} description={tool.description} eyebrow={tool.eyebrow} slug={slug}>
   {slug==="percentage-calculator"&&<div className="field-grid">{input("number","Number","250","number")}{input("percent","Percentage","15","number")}</div>}
   {slug==="percentage-change"&&<div className="field-grid">{input("original","Original value","100","number")}{input("new","New value","125","number")}</div>}
   {slug==="average-calculator"&&input("numbers","Numbers","10, 20, 30")}
   {slug==="fraction-simplifier"&&<div className="field-grid">{input("numerator","Numerator","12","number")}{input("denominator","Denominator","18","number")}</div>}
   {slug==="discount-calculator"&&<div className="field-grid">{input("price","Original price","100","number")}{input("discount","Discount","20","number")}</div>}
   {slug==="compound-interest-calculator"&&<><div className="field-grid">{input("principal","Initial amount","1000","number")}{input("rate","Annual interest rate","5","number")}</div><div className="field-grid">{input("years","Years","10","number")}{input("compound","Compounds per year","12","number")}</div></>}
   {slug==="gst-calculator"&&<div className="field-grid">{input("price","Price before GST","100","number")}{input("rate","GST rate","15","number")}</div>}
   {slug==="loan-payment-calculator"&&<><div className="field-grid">{input("amount","Loan amount","10000","number")}{input("rate","Annual interest rate","7","number")}</div>{input("years","Loan term in years","3","number")}</>}
   {slug==="date-difference-calculator"&&<div className="field-grid">{input("start","Start date","","date")}{input("end","End date","","date")}</div>}
   {slug==="time-duration-calculator"&&<div className="field-grid">{input("start","Start time","","time")}{input("end","End time","","time")}</div>}
   {slug==="fuel-cost-calculator"&&<div className="field-grid">{input("distance","Distance (km)","100","number")}{input("efficiency","Fuel use (L/100 km)","8","number")}</div>}
   {slug==="fuel-cost-calculator"&&input("fuelPrice","Fuel price ($/L)","2.80","number")}
   {slug==="unit-converter"&&<><div className="field-grid"><Field label="Category"><select value={v("category","length")} onChange={e=>set("category",e.target.value)}><option value="length">Length</option><option value="weight">Weight</option><option value="volume">Volume</option></select></Field>{input("value","Value","10","number")}</div><div className="field-grid"><Field label="From"><select value={v("from","metres")} onChange={e=>set("from",e.target.value)}>{Object.keys(units[v("category","length") as keyof typeof units]).map(x=><option key={x}>{x}</option>)}</select></Field><Field label="To"><select value={v("to","feet")} onChange={e=>set("to",e.target.value)}>{Object.keys(units[v("category","length") as keyof typeof units]).map(x=><option key={x}>{x}</option>)}</select></Field></div></>}
   {slug==="tip-calculator"&&<div className="field-grid">{input("bill","Bill","80","number")}{input("tip","Tip percentage","10","number")}{input("people","People","2","number")}</div>}\n   {tool.kind&&<div className="field-grid">{tool.fields?.map(field=>{const options=optionsFor(tool.kind!,field.key);return <Field label={field.label} key={field.key}>{field.type==="textarea"?<textarea value={v(field.key)} placeholder={field.placeholder} onChange={e=>set(field.key,e.target.value)}/>:field.type==="select"?<select value={v(field.key,field.placeholder)} onChange={e=>set(field.key,e.target.value)}>{options.map(x=><option key={x}>{x}</option>)}</select>:<input type={field.type||"number"} inputMode={field.type==="number"?"decimal":undefined} value={v(field.key)} placeholder={field.placeholder} onChange={e=>set(field.key,e.target.value)}/>}</Field>})}</div>}
   <Result label={result?.label??"Result"} value={result?.value??"—"} emphasis={!!result}/>
   {result?.extra&&<p className="result-note">{result.extra}</p>}
   <div className="faq"><h2>Common questions</h2>{tool.faq.map(item=><div className="faq-item" key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></div>)}</div><div className="related"><h2>More {tool.category.toLowerCase()} tools</h2><div className="related-list">{Object.values(toolMap).filter(x=>x.categorySlug===tool.categorySlug&&x.slug!==tool.slug).slice(0,4).map(x=><a href={`/tools/${x.slug}`} key={x.slug}>{x.name}</a>)}</div></div><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":tool.faq.map(item=>({"@type":"Question","name":item.question,"acceptedAnswer":{"@type":"Answer","text":item.answer}}))})}} />
 </ToolShell>;
}
const units={length:{metres:1,kilometres:1000,feet:.3048,miles:1609.344,inches:.0254},weight:{grams:1,kilograms:1000,ounces:28.349523125,pounds:453.59237},volume:{millilitres:1,litres:1000,cups:236.5882365,gallons:3785.411784}} as const;

const converterOptions: Record<string,string[]> = {
 temperature:["Celsius","Fahrenheit","Kelvin"],
 speed:["m/s","km/h","mph","knots"],
 "area-convert":["square metres","square feet","square yards","acres"],
 energy:["joules","kilojoules","calories","kilocalories","watt-hours"],
 "power-convert":["watts","kilowatts","megawatts","horsepower"],
 pressure:["Pa","kPa","bar","psi","atm"],
 "data-storage":["B","KB","MB","GB","TB"],
 "data-rate":["bps","Kbps","Mbps","Gbps","B/s","KB/s","MB/s"],
 cooking:["millilitres","litres","cups","tablespoons","teaspoons","fluid ounces"],
 "time-units":["seconds","minutes","hours","days","weeks"],
 frequency:["Hz","kHz","MHz","GHz"],
 angle:["degrees","radians","gradians"],
 force:["N","kN","lbf"],
 torque:["N·m","lb·ft"],
 pace:["min/km","min/mile"]
};
function optionsFor(kind:string,key:string):string[] {
 if(kind==="case-convert"&&key==="case") return ["UPPER","LOWER","TITLE"];
 if(converterOptions[kind]&&(key==="from"||key==="to")) return converterOptions[kind];
 return [];
}
