import { defineTool } from "./tool-factory";

const rawTools: Parameters<typeof defineTool>[] = [
  ["json-formatter","JSON formatter","Developer","developer","Format and validate JSON in your browser.","json-format",[["text","JSON","{\"name\":\"Tinker\"}","textarea"]]],
  ["base64-encoder","Base64 encoder","Developer","developer","Encode text as Base64.","base64-encode",[["text","Text","Hello world","textarea"]]],
  ["base64-decoder","Base64 decoder","Developer","developer","Decode Base64 text back into plain text.","base64-decode",[["text","Base64","SGVsbG8gd29ybGQ=","textarea"]]],
  ["url-encoder","URL encoder","Developer","developer","Percent-encode text for use in a URL.","url-encode",[["text","Text","hello world","textarea"]]],
  ["url-decoder","URL decoder","Developer","developer","Decode percent-encoded URL text.","url-decode",[["text","Encoded URL","hello%20world","textarea"]]],
  ["html-escape-tool","HTML escape tool","Developer","developer","Escape special characters for safe HTML text.","html-escape",[["text","Text","<div>Hello</div>","textarea"]]],
  ["html-unescape-tool","HTML unescape tool","Developer","developer","Convert HTML entities back into characters.","html-unescape",[["text","HTML","&lt;div&gt;Hello&lt;/div&gt;","textarea"]]],
  ["regex-tester","Regex tester","Developer","developer","Test a regular expression against sample text.","regex",[["pattern","Regular expression","^[A-Z]+$","text"],["text","Test text","ABC","textarea"]]],
  ["unix-timestamp-converter","Unix timestamp converter","Developer","developer","Convert a Unix timestamp into a readable date.","unix-to-date",[["timestamp","Unix timestamp","1760000000","number"]]],
  ["hex-color-converter","Hex color converter","Developer","developer","Convert a hex colour into RGB values.","hex-color",[["hex","Hex colour","#e4f222","text"]]],
  ["gross-margin-calculator","Gross margin calculator","Business","business","Calculate gross margin percentage from sales and cost.","gross-margin",[["sales","Sales","10000","number"],["cost","Cost","6000","number"]]],
  ["operating-margin-calculator","Operating margin calculator","Business","business","Calculate operating margin from revenue and operating income.","operating-margin",[["revenue","Revenue","10000","number"],["income","Operating income","2000","number"]]],
  ["customer-growth-calculator","Customer growth calculator","Business","business","Calculate customer growth percentage between two counts.","customer-growth",[["old","Previous customers","100","number"],["new","Current customers","130","number"]]],
  ["conversion-rate-calculator","Conversion rate calculator","Business","business","Calculate conversion rate from visitors and conversions.","conversion-rate",[["visitors","Visitors","1000","number"],["conversions","Conversions","75","number"]]],
  ["commission-split-calculator","Commission split calculator","Business","business","Split a commission amount between two parties.","commission-split",[["commission","Commission","5000","number"],["share","First share (%)","60","number"]]]
];

export const tools = rawTools.map(x => defineTool(...x));
