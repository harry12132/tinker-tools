export type CalcResult = { label: string; value: string; extra?: string } | null;
const n = (v: (k:string)=>string, k:string) => Number(v(k));
const num = (x:number) => new Intl.NumberFormat("en-NZ",{maximumFractionDigits:6}).format(x);
const money = (x:number) => new Intl.NumberFormat("en-NZ",{style:"currency",currency:"NZD",maximumFractionDigits:2}).format(x);
const gcd = (a:number,b:number):number => b ? gcd(b,a%b) : Math.abs(a);
const valid = (...xs:number[]) => xs.every(Number.isFinite);

const factorSets: Record<string,Record<string,number>> = {
  speed: {"m/s":1,"km/h":1/3.6,"mph":0.44704,"knots":0.514444},
  area: {"square metres":1,"square feet":0.09290304,"square yards":0.83612736,"acres":4046.8564224},
  energy: {"joules":1,"kilojoules":1000,"calories":4.184,"kilocalories":4184,"watt-hours":3600},
  power: {"watts":1,"kilowatts":1000,"megawatts":1e6,"horsepower":745.699872},
  pressure: {"Pa":1,"kPa":1000,"bar":100000,"psi":6894.757293,"atm":101325},
  "data-storage": {"B":1,"KB":1000,"MB":1e6,"GB":1e9,"TB":1e12},
  "data-rate": {"bps":1,"Kbps":1000,"Mbps":1e6,"Gbps":1e9,"B/s":8,"KB/s":8000,"MB/s":8e6},
  cooking: {"millilitres":1,"litres":1000,"cups":236.5882365,"tablespoons":14.7867648,"teaspoons":4.92892159,"fluid ounces":29.5735296},
  "time-units": {"seconds":1,"minutes":60,"hours":3600,"days":86400,"weeks":604800},
  frequency: {"Hz":1,"kHz":1000,"MHz":1e6,"GHz":1e9},
  angle: {"degrees":Math.PI/180,"radians":1,"gradians":Math.PI/200},
  force: {"N":1,"kN":1000,"lbf":4.448221615},
  torque: {"N·m":1,"lb·ft":1.355817948},
};
const convert = (value:number, from:string, to:string, set:Record<string,number>) => value*set[from]/set[to];

export function calculateAdditional(kind:string, v:(k:string)=>string):CalcResult {
  const a=n(v,"a"), b=n(v,"b"), c=n(v,"c");
  if(kind==="add") return valid(a,b)?{label:"Sum",value:num(a+b)}:null;
  if(kind==="sub") return valid(a,b)?{label:"Difference",value:num(a-b)}:null;
  if(kind==="multiply") return valid(a,b)?{label:"Product",value:num(a*b)}:null;
  if(kind==="divide") return valid(a,b)&&b!==0?{label:"Quotient",value:num(a/b)}:null;
  if(kind==="ratio") { if(!valid(a,b)||a===0||b===0)return null; const d=gcd(Math.round(a),Math.round(b)); return{label:"Simplified ratio",value:`${Math.round(a/d)} : ${Math.round(b/d)}`}; }
  if(kind==="proportion") return valid(a,b,c)&&a!==0?{label:"Missing value",value:num(b*c/a)}:null;
  if(kind==="gcd") return Number.isInteger(a)&&Number.isInteger(b)?{label:"GCD",value:num(gcd(a,b))}:null;
  if(kind==="lcm") return Number.isInteger(a)&&Number.isInteger(b)&&a&&b?{label:"LCM",value:num(Math.abs(a*b)/gcd(a,b))}:null;
  if(kind==="power") return valid(a,b)?{label:"Result",value:num(Math.pow(a,b))}:null;
  if(kind==="sqrt") return valid(a)&&a>=0?{label:"Square root",value:num(Math.sqrt(a))}:null;
  if(kind==="cbrt") return valid(a)?{label:"Cube root",value:num(Math.cbrt(a))}:null;
  if(kind==="percent-total") return valid(a,b)&&b!==0?{label:"Percentage",value:num(a/b*100)+"%"}:null;
  if(kind==="frac-dec") return valid(a,b)&&b!==0?{label:"Decimal",value:num(a/b)}:null;
  if(kind==="decimal-percent") return valid(a)?{label:"Percentage",value:num(a*100)+"%"}:null;
  if(kind==="scientific") return valid(a)?{label:"Scientific notation",value:a.toExponential(6).replace(/0+e/,"e")}:null;
  if(kind==="pythagorean") return valid(a,b)?{label:"Hypotenuse",value:num(Math.hypot(a,b))}:null;
  if(kind==="circle") return valid(a)&&a>=0?{label:"Area",value:num(Math.PI*a*a),extra:`Circumference: ${num(2*Math.PI*a)}`}:null;
  if(kind==="rectangle") return valid(a,b)&&a>=0&&b>=0?{label:"Area",value:num(a*b),extra:`Perimeter: ${num(2*(a+b))}`}:null;
  if(kind==="triangle") return valid(a,b)?{label:"Area",value:num(a*b/2)}:null;
  if(kind==="trapezoid") return valid(a,b,c)?{label:"Area",value:num((a+b)*c/2)}:null;

  if(kind==="simple-interest") {const p=n(v,"p"),r=n(v,"r")/100,t=n(v,"t");return valid(p,r,t)?{label:"Interest",value:money(p*r*t),extra:`Total: ${money(p*(1+r*t))}`}:null;}
  if(kind==="savings-growth") {const p=n(v,"p"),r=n(v,"r")/100,t=n(v,"t");return valid(p,r,t)?{label:"Future value",value:money(p*Math.pow(1+r,t))}:null;}
  if(kind==="roi") {const gain=n(v,"gain"),cost=n(v,"cost");return valid(gain,cost)&&cost!==0?{label:"ROI",value:num((gain-cost)/cost*100)+"%"}:null;}
  if(kind==="margin"||kind==="gross-margin") {const revenue=n(v,kind==="margin"?"revenue":"sales"),cost=n(v,"cost");return valid(revenue,cost)&&revenue!==0?{label:"Margin",value:num((revenue-cost)/revenue*100)+"%"}:null;}
  if(kind==="markup") {const cost=n(v,"cost"),rate=n(v,"markup")/100;return valid(cost,rate)?{label:"Selling price",value:money(cost*(1+rate)),extra:`Markup: ${money(cost*rate)}`}:null;}
  if(kind==="commission") {const sale=n(v,"sale"),rate=n(v,"rate")/100;return valid(sale,rate)?{label:"Commission",value:money(sale*rate)}:null;}
  if(kind==="breakeven-units") {const fixed=n(v,"fixed"),price=n(v,"price"),variable=n(v,"variable");const m=price-variable;return valid(fixed,price,variable)&&m>0?{label:"Break-even units",value:num(fixed/m)}:null;}
  if(kind==="breakeven-revenue") {const fixed=n(v,"fixed"),margin=n(v,"margin")/100;return valid(fixed,margin)&&margin>0?{label:"Break-even revenue",value:money(fixed/margin)}:null;}
  if(kind==="hourly-salary") {const x=n(v,"hourly"),h=n(v,"hours"),w=n(v,"weeks");return valid(x,h,w)?{label:"Annual salary",value:money(x*h*w)}:null;}
  if(kind==="salary-hourly") {const x=n(v,"salary"),h=n(v,"hours"),w=n(v,"weeks");return valid(x,h,w)&&h*w?{label:"Hourly rate",value:money(x/(h*w))}:null;}
  if(kind==="inflation") {const p=n(v,"amount"),r=n(v,"rate")/100,t=n(v,"years");return valid(p,r,t)?{label:"Future amount",value:money(p*Math.pow(1+r,t))}:null;}
  if(kind==="sales-tax") {const p=n(v,"price"),r=n(v,"rate")/100;return valid(p,r)?{label:"Total",value:money(p*(1+r)),extra:`Tax: ${money(p*r)}`}:null;}
  if(kind==="net-profit") {const r=n(v,"revenue"),e=n(v,"expenses");return valid(r,e)?{label:"Net profit",value:money(r-e)}:null;}
  if(kind==="gross-profit") {const r=n(v,"revenue"),c=n(v,"cogs");return valid(r,c)?{label:"Gross profit",value:money(r-c)}:null;}
  if(kind==="price-increase") {const p=n(v,"price"),r=n(v,"increase")/100;return valid(p,r)?{label:"New price",value:money(p*(1+r)),extra:`Increase: ${money(p*r)}`}:null;}

  const date=(k:string)=>new Date(v(k)+"T00:00:00");
  const days=(x:Date,y:Date)=>Math.round((y.getTime()-x.getTime())/86400000);
  if(kind==="business-days"){const x=date("start"),y=date("end");if(isNaN(x.getTime())||isNaN(y.getTime()))return null;let count=0,d=new Date(x);const dir=y>=x?1:-1;while((dir>0?d<=y:d>=y)){const day=d.getDay();if(day!==0&&day!==6)count+=dir;d.setDate(d.getDate()+dir)}return{label:"Business days",value:num(Math.abs(count))};}
  if(kind==="date-add"||kind==="date-sub"){const d=date("date"),x=n(v,"days");if(isNaN(d.getTime())||!Number.isFinite(x))return null;d.setDate(d.getDate()+(kind==="date-add"?x:-x));return{label:"Result date",value:d.toISOString().slice(0,10)};}
  if(kind==="weeks-between"){const x=date("start"),y=date("end");if(isNaN(x.getTime())||isNaN(y.getTime()))return null;return{label:"Weeks",value:num(Math.abs(days(x,y))/7)};}
  if(kind==="months-between"){const x=date("start"),y=date("end");if(isNaN(x.getTime())||isNaN(y.getTime()))return null;return{label:"Months",value:num(Math.abs((y.getFullYear()-x.getFullYear())*12+y.getMonth()-x.getMonth()))};}
  if(kind==="age"){const d=date("dob"),as=date("asof");if(isNaN(d.getTime())||isNaN(as.getTime()))return null;let age=as.getFullYear()-d.getFullYear();if(as.getMonth()<d.getMonth()||(as.getMonth()===d.getMonth()&&as.getDate()<d.getDate()))age--;return{label:"Age",value:num(Math.max(0,age))+" years"};}
  if(kind==="time-add"||kind==="time-sub"){const raw=v("time");if(!raw)return null;const [hh,mm]=raw.split(":").map(Number);let total=hh*60+mm+(kind==="time-add"?1:-1)*(n(v,"hours")*60+n(v,"minutes"));total=((total%1440)+1440)%1440;return{label:"Result time",value:String(Math.floor(total/60)).padStart(2,"0")+":"+String(total%60).padStart(2,"0")};}
  if(kind==="unix"){const d=new Date(v("date"));return isNaN(d.getTime())?null:{label:"Unix timestamp",value:String(Math.floor(d.getTime()/1000))};}
  if(kind==="days-until"){const target=date("date"),today=new Date();today.setHours(0,0,0,0);return isNaN(target.getTime())?null:{label:"Days until",value:num(Math.round((target.getTime()-today.getTime())/86400000))};}

  if(factorSets[kind]){const x=n(v,"value"),from=v("from"),to=v("to");return valid(x)&&factorSets[kind][from]!=null&&factorSets[kind][to]!=null?{label:"Result",value:num(convert(x,from,to,factorSets[kind]))+" "+to}:null;}
  if(kind==="temperature"){const x=n(v,"value"),from=v("from"),to=v("to");if(!valid(x))return null;let c=from==="Celsius"?x:from==="Fahrenheit"?(x-32)*5/9:x-273.15;const out=to==="Celsius"?c:to==="Fahrenheit"?c*9/5+32:c+273.15;return{label:"Result",value:num(out)+" "+to};}
  if(kind==="pace"){const x=n(v,"value"),from=v("from"),to=v("to");if(!valid(x))return null;const km=from==="min/km"?x:x/1.609344;const out=to==="min/km"?km:km*1.609344;return{label:"Pace",value:num(out)+" "+to};}

  if(kind==="electricity"){const watts=n(v,"watts"),hours=n(v,"hours"),rate=n(v,"rate");return valid(watts,hours,rate)?{label:"Estimated cost",value:money(watts/1000*hours*rate)}:null;}
  if(kind==="paint"){const l=n(v,"length"),h=n(v,"height"),cov=n(v,"coverage"),coats=n(v,"coats");return valid(l,h,cov,coats)&&cov>0?{label:"Paint needed",value:num(l*h*coats/cov)+" L"}:null;}
  if(["flooring","concrete","mulch","gravel"].includes(kind)){const l=n(v,"length"),w=n(v,"width"),d=n(v,"depth"),waste=kind==="flooring"?n(v,"waste"):0;if(!valid(l,w,d))return null;const volume=kind==="flooring"?l*w*(1+waste/100):l*w*d/1000;return{label:kind==="flooring"?"Area to order":"Volume",value:num(volume)+(kind==="flooring"?" m²":" m³")};}
  if(kind==="tiles"){const l=n(v,"length"),w=n(v,"width"),tl=n(v,"tileLength")/100,tw=n(v,"tileWidth")/100,wa=n(v,"waste")/100;return valid(l,w,tl,tw,wa)&&tl*tw?{label:"Tiles needed",value:String(Math.ceil(l*w/(tl*tw)*(1+wa)))}:null;}
  if(kind==="recipe-scale"){const amount=n(v,"amount"),s=n(v,"servings"),target=n(v,"target");return valid(amount,s,target)&&s>0?{label:"Scaled amount",value:num(amount*target/s)}:null;}
  if(kind==="percent-off"||kind==="double-discount"){const p=n(v,"price");if(!valid(p)||p<0)return null;const d=kind==="percent-off"?n(v,"discount"):(1-(1-n(v,"first")/100)*(1-n(v,"second")/100))*100;return valid(d)?{label:"Final price",value:money(p*(1-d/100)),extra:`Savings: ${money(p*d/100)}`}:null;}
  if(kind==="split-bill"){const bill=n(v,"bill"),people=n(v,"people");return valid(bill,people)&&people>0?{label:"Each person",value:money(bill/people)}:null;}
  if(kind==="tip-split"){const bill=n(v,"bill"),tip=n(v,"tip"),people=n(v,"people");return valid(bill,tip,people)&&people>0?{label:"Each person",value:money(bill*(1+tip/100)/people)}:null;}
  if(kind==="fuel-efficiency"){const d=n(v,"distance"),l=n(v,"litres");return valid(d,l)&&d>0?{label:"Fuel economy",value:num(l/d*100)+" L/100 km"}:null;}
  if(kind==="trip-distance"){const l=n(v,"litres"),e=n(v,"efficiency");return valid(l,e)&&e>0?{label:"Estimated distance",value:num(l/e*100)+" km"}:null;}
  if(kind==="running-pace"){const d=n(v,"distance"),m=n(v,"minutes");return valid(d,m)&&d>0?{label:"Pace",value:num(m/d)+" min/km"}:null;}

  const text=v("text");
  if(kind==="word-count"){const words=text.trim()?text.trim().split(/\s+/).length:0;return{label:"Words",value:String(words),extra:`${text.length} characters · ${text.split(/\n/).length} lines`};}
  if(kind==="char-count")return{label:"Characters",value:String(text.length),extra:`${text.replace(/\s/g,"").length} excluding spaces`};
  if(kind==="line-count")return{label:"Lines",value:String(text?text.split(/\n/).length:0)};
  if(kind==="case-convert"){const mode=v("case");const out=mode==="LOWER"?text.toLowerCase():mode==="TITLE"?text.toLowerCase().replace(/\b\w/g,x=>x.toUpperCase()):text.toUpperCase();return{label:"Converted text",value:out};}
  if(kind==="slug"){return{label:"Slug",value:text.trim().toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g,"").trim().replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")};}
  if(kind==="whitespace")return{label:"Cleaned text",value:text.replace(/[ \t]+/g," ").replace(/ *\n */g,"\n").trim()};
  if(kind==="dedupe-lines"){const out=[...new Set(text.split(/\n/))].join("\n");return{label:"Unique lines",value:out}};
  if(kind==="sort-lines")return{label:"Sorted lines",value:text.split(/\n/).sort((a,b)=>a.localeCompare(b)).join("\n")};
  if(kind==="reverse-text")return{label:"Reversed text",value:[...text].reverse().join("")};
  if(kind==="repeat-text"){const count=Math.max(0,Math.min(100,n(v,"count")));return Number.isFinite(count)?{label:"Repeated text",value:Array(Math.floor(count)).fill(text).join("\n")}:null;}

  if(kind==="json-format"){try{return{label:"Valid JSON",value:JSON.stringify(JSON.parse(text),null,2)}}catch{return{label:"Invalid JSON",value:"Check syntax"}}}
  if(kind==="base64-encode"){try{return{label:"Base64",value:btoa(unescape(encodeURIComponent(text)))}}catch{return null}}
  if(kind==="base64-decode"){try{return{label:"Decoded text",value:decodeURIComponent(escape(atob(text)))}}catch{return{label:"Invalid Base64",value:"Check input"}}}
  if(kind==="url-encode")return{label:"Encoded URL",value:encodeURIComponent(text)};
  if(kind==="url-decode"){try{return{label:"Decoded URL",value:decodeURIComponent(text)}}catch{return{label:"Invalid URL encoding",value:"Check input"}}}
  if(kind==="html-escape")return{label:"Escaped HTML",value:text.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")};
  if(kind==="html-unescape"){const el=document.createElement("textarea");el.innerHTML=text;return{label:"Unescaped HTML",value:el.value};}
  if(kind==="regex"){try{const re=new RegExp(v("pattern"));return{label:"Match",value:re.test(text)?"Match found":"No match"}}catch{return{label:"Invalid regex",value:"Check pattern"}}}
  if(kind==="unix-to-date"){const ts=n(v,"timestamp");if(!valid(ts))return null;return{label:"Date",value:new Date(ts*1000).toLocaleString("en-NZ")};}
  if(kind==="hex-color"){const hex=v("hex").replace("#","");if(!/^[0-9a-fA-F]{6}$/.test(hex))return null;return{label:"RGB",value:`rgb(${parseInt(hex.slice(0,2),16)}, ${parseInt(hex.slice(2,4),16)}, ${parseInt(hex.slice(4,6),16)})`};}

  if(kind==="operating-margin") {const r=n(v,"revenue"),i=n(v,"income");return valid(r,i)&&r!==0?{label:"Operating margin",value:num(i/r*100)+"%"}:null;}
  if(kind==="customer-growth") {const o=n(v,"old"),x=n(v,"new");return valid(o,x)&&o!==0?{label:"Growth",value:num((x-o)/Math.abs(o)*100)+"%"}:null;}
  if(kind==="conversion-rate") {const x=n(v,"visitors"),c=n(v,"conversions");return valid(x,c)&&x!==0?{label:"Conversion rate",value:num(c/x*100)+"%"}:null;}
  if(kind==="commission-split") {const c=n(v,"commission"),s=n(v,"share")/100;return valid(c,s)?{label:"First share",value:money(c*s),extra:`Second share: ${money(c*(1-s))}`}:null;}
  return null;
}
