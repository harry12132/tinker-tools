import { defineTool } from "./tool-factory";

const rawTools: Parameters<typeof defineTool>[] = [
  ["electricity-cost-calculator","Electricity cost calculator","Everyday","everyday","Estimate electricity cost from power use, hours, and electricity price.","electricity",[["watts","Power (watts)","1000","number"],["hours","Hours used","5","number"],["rate","Price per kWh","0.30","number"]]],
  ["paint-coverage-calculator","Paint coverage calculator","Everyday","everyday","Estimate litres of paint needed for a wall or room.","paint",[["length","Wall length (m)","5","number"],["height","Wall height (m)","2.4","number"],["coverage","Coverage (m²/L)","10","number"],["coats","Coats","2","number"]]],
  ["flooring-calculator","Flooring calculator","Everyday","everyday","Estimate flooring area and material quantity.","flooring",[["length","Room length (m)","5","number"],["width","Room width (m)","4","number"],["waste","Waste (%)","10","number"]]],
  ["tile-calculator","Tile calculator","Everyday","everyday","Estimate tiles needed for a floor or wall.","tiles",[["length","Area length (m)","4","number"],["width","Area width (m)","3","number"],["tileLength","Tile length (cm)","30","number"],["tileWidth","Tile width (cm)","30","number"],["waste","Waste (%)","10","number"]]],
  ["concrete-calculator","Concrete calculator","Everyday","everyday","Estimate concrete volume for a slab.","concrete",[["length","Length (m)","5","number"],["width","Width (m)","3","number"],["depth","Depth (mm)","100","number"]]],
  ["mulch-calculator","Mulch calculator","Everyday","everyday","Estimate mulch volume needed for a garden bed.","mulch",[["length","Length (m)","5","number"],["width","Width (m)","2","number"],["depth","Depth (mm)","75","number"]]],
  ["gravel-calculator","Gravel calculator","Everyday","everyday","Estimate gravel volume for an area.","gravel",[["length","Length (m)","5","number"],["width","Width (m)","3","number"],["depth","Depth (mm)","50","number"]]],
  ["recipe-scaler","Recipe scaler","Everyday","everyday","Scale ingredient quantities to a different serving count.","recipe-scale",[["amount","Original ingredient amount","2","number"],["servings","Original servings","4","number"],["target","Target servings","8","number"]]],
  ["percentage-off-calculator","Percentage off calculator","Everyday","everyday","Calculate savings and final price from a percentage discount.","percent-off",[["price","Original price","80","number"],["discount","Discount (%)","25","number"]]],
  ["double-discount-calculator","Double discount calculator","Everyday","everyday","Calculate the final price after two consecutive discounts.","double-discount",[["price","Original price","100","number"],["first","First discount (%)","20","number"],["second","Second discount (%)","10","number"]]],
  ["split-bill-calculator","Split bill calculator","Everyday","everyday","Split a bill evenly between people.","split-bill",[["bill","Bill total","120","number"],["people","People","4","number"]]],
  ["tip-split-calculator","Tip split calculator","Everyday","everyday","Calculate a tipped bill split between people.","tip-split",[["bill","Bill","120","number"],["tip","Tip (%)","10","number"],["people","People","4","number"]]],
  ["fuel-efficiency-calculator","Fuel efficiency calculator","Everyday","everyday","Calculate fuel economy from distance and fuel used.","fuel-efficiency",[["distance","Distance (km)","500","number"],["litres","Fuel used (L)","40","number"]]],
  ["trip-distance-calculator","Trip distance calculator","Everyday","everyday","Estimate distance from fuel available and vehicle efficiency.","trip-distance",[["litres","Fuel available (L)","40","number"],["efficiency","Fuel use (L/100 km)","8","number"]]],
  ["running-pace-calculator","Running pace calculator","Everyday","everyday","Calculate pace from distance and elapsed time.","running-pace",[["distance","Distance (km)","5","number"],["minutes","Time (minutes)","30","number"]]],
  ["word-counter","Word counter","Text","text","Count words, characters, and lines in text.","word-count",[["text","Text","Paste text here","textarea"]]],
  ["character-counter","Character counter","Text","text","Count characters with and without spaces.","char-count",[["text","Text","Paste text here","textarea"]]],
  ["line-counter","Line counter","Text","text","Count lines in a block of text.","line-count",[["text","Text","Paste text here","textarea"]]],
  ["case-converter","Case converter","Text","text","Convert text to upper case, lower case, or title case.","case-convert",[["text","Text","Paste text here","textarea"],["case","Case","UPPER","select"]]],
  ["slug-generator","Slug generator","Text","text","Turn a title into a clean URL slug.","slug",[["text","Title","Your page title","text"]]],
  ["whitespace-cleaner","Whitespace cleaner","Text","text","Remove repeated spaces and trim unnecessary whitespace.","whitespace",[["text","Text","Paste text here","textarea"]]],
  ["duplicate-line-remover","Duplicate line remover","Text","text","Remove duplicate lines while preserving their order.","dedupe-lines",[["text","Text","Paste lines here","textarea"]]],
  ["sort-lines","Sort lines","Text","text","Sort lines alphabetically.","sort-lines",[["text","Text","Paste lines here","textarea"]]],
  ["text-reverser","Text reverser","Text","text","Reverse a string of text.","reverse-text",[["text","Text","Paste text here","textarea"]]],
  ["text-repeater","Text repeater","Text","text","Repeat a short piece of text a chosen number of times.","repeat-text",[["text","Text","Hello","text"],["count","Repeats","3","number"]]]
];

export const tools = rawTools.map(x => defineTool(...x));
