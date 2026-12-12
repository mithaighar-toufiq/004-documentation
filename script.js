"use strict";
const DOCS=[
{id:"getting-started",title:"Getting Started",body:`<p>A web page is built from three layers: <b>HTML</b> for structure, <b>CSS</b> for presentation, and <b>JavaScript</b> for behaviour. This documentation site itself is one single HTML file with inline CSS and JavaScript, so it works offline by double-clicking it.</p><p>Start every page with a doctype and a viewport meta tag so it renders correctly on phones.</p>`,code:`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>My Page</title>
</head>
<body><h1>Hello</h1></body>
</html>`},
{id:"html-structure",title:"HTML Structure",body:`<p>Use semantic elements such as <code>header</code>, <code>nav</code>, <code>main</code>, <code>section</code> and <code>footer</code>. They describe meaning, help screen readers, and make the page easier to maintain than a pile of generic <code>div</code> elements.</p><p>Every form input should have a matching <code>label</code>. Buttons that perform actions should be real <code>button</code> elements, not clickable divs.</p>`,code:`<header><h1>Site title</h1></header>
<main>
  <section><h2>Topic</h2><p>Text...</p></section>
</main>
<footer>Footer text</footer>`},
{id:"css-layout",title:"CSS Layout: Flex and Grid",body:`<p><b>Flexbox</b> lays items out in one direction (a row or a column) — good for nav bars and button groups. <b>Grid</b> lays items out in rows and columns together — good for card galleries and page layouts.</p><p>Use <code>gap</code> for spacing instead of margins on every child, and let columns collapse on small screens with a media query.</p>`,code:`.row { display: flex; gap: 12px; flex-wrap: wrap; }
.grid { display: grid; gap: 16px;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); }
@media (max-width: 700px) { .grid { grid-template-columns: 1fr; } }`},
{id:"js-variables",title:"JavaScript Variables and Types",body:`<p>Declare values with <code>const</code> by default and <code>let</code> only when the value must change. Avoid <code>var</code> in new code. Common types are strings, numbers, booleans, arrays and objects.</p><p>Template literals with backticks make string building readable.</p>`,code:`const name = "Toufiq";
let score = 0;
score += 10;
console.log(\`Hello \${name}, score is \${score}\`);`},
{id:"js-arrays",title:"JavaScript Arrays",body:`<p>Arrays hold ordered lists. <code>map</code> transforms each item, <code>filter</code> keeps matching items, <code>find</code> returns the first match, and <code>reduce</code> folds a list into one value such as a total.</p><p>These methods return new arrays instead of mutating the original, which keeps code predictable.</p>`,code:`const prices = [100, 250, 75];
const withTax = prices.map(p => p * 1.18);
const big = prices.filter(p => p > 90);
const total = prices.reduce((sum, p) => sum + p, 0);`},
{id:"js-dom",title:"DOM and Events",body:`<p>The DOM is the browser's live model of the page. Select elements with <code>querySelector</code>, change their text with <code>textContent</code> (safe against HTML injection), and react to user actions with <code>addEventListener</code>.</p><p>Prefer <code>textContent</code> over <code>innerHTML</code> whenever the text comes from a user.</p>`,code:`const btn = document.querySelector("#save");
btn.addEventListener("click", () => {
  document.querySelector("#status").textContent = "Saved";
});`},
{id:"js-storage",title:"Saving Data with localStorage",body:`<p><code>localStorage</code> stores small amounts of text in the browser, per site, and survives reloads. Save objects by converting them with <code>JSON.stringify</code> and read them back with <code>JSON.parse</code>.</p><p>Never store passwords or secrets in localStorage — any script on the page can read it. Wrap reads in try/catch in case stored data is corrupted.</p>`,code:`localStorage.setItem("todos", JSON.stringify(["read", "code"]));
let todos = [];
try { todos = JSON.parse(localStorage.getItem("todos")) || []; }
catch (e) { todos = []; }`},
{id:"forms-validation",title:"Forms and Validation",body:`<p>Validate on the client for fast feedback, but remember client validation is only a convenience — a real server must validate again. Show a specific error message next to the problem instead of a generic alert.</p><p>Trim whitespace, check required fields first, then format checks such as email shape.</p>`,code:`function validateEmail(value) {
  const v = value.trim();
  if (!v) return "Email is required";
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(v)) return "Enter a valid email";
  return "";
}`},
{id:"accessibility",title:"Accessibility Basics",body:`<p>Accessibility means everyone can use the page: sufficient colour contrast, visible focus outlines, labels on inputs, alt text on meaningful images, and full keyboard operation. Test by pressing Tab through your page.</p><p>Do not use colour alone to convey meaning — add text such as "Error:" as well.</p>`,code:`<label for="email">Email</label>
<input id="email" type="email" autocomplete="email">
<button type="submit">Subscribe</button>`},
{id:"debugging",title:"Debugging Checklist",body:`<p>When something breaks: read the first console error, check the exact line it names, log the values involved, and shrink the problem to the smallest example that still fails. Change one thing at a time and re-test.</p><p>Most beginner bugs are typos in names, missing brackets, or code running before the element exists.</p>`,code:`console.log("value is", value);
console.table(rows);
debugger; // pauses here when DevTools is open`}
];
const $=s=>document.querySelector(s);
const content=$("#content"),nav=$("#nav");
// Render sections + nav from data
DOCS.forEach(doc=>{
  const a=document.createElement("a");a.href="#"+doc.id;a.textContent=doc.title;a.dataset.id=doc.id;nav.appendChild(a);
  const sec=document.createElement("section");sec.id=doc.id;sec.dataset.title=doc.title.toLowerCase();
  const h=document.createElement("h2");h.textContent=doc.title;sec.appendChild(h);
  const div=document.createElement("div");div.className="body";div.innerHTML=doc.body;sec.appendChild(div);
  const pre=document.createElement("pre");
  const btn=document.createElement("button");btn.className="copy";btn.textContent="Copy";btn.type="button";
  btn.addEventListener("click",async()=>{
    try{await navigator.clipboard.writeText(doc.code);btn.textContent="Copied";}
    catch(e){
      const ta=document.createElement("textarea");ta.value=doc.code;document.body.appendChild(ta);
      ta.select();try{document.execCommand("copy");btn.textContent="Copied";}catch(_){btn.textContent="Copy failed";}
      ta.remove();
    }
    setTimeout(()=>btn.textContent="Copy",1600);
  });
  const code=document.createElement("code");code.textContent=doc.code;
  pre.appendChild(btn);pre.appendChild(code);sec.appendChild(pre);
  content.appendChild(sec);
});
// Search: filter sections + nav, highlight matches in body text
function clearMarks(sec){
  sec.querySelectorAll("mark").forEach(m=>{m.replaceWith(document.createTextNode(m.textContent));});
  sec.querySelector(".body").normalize();
}
function highlight(sec,query){
  const walker=document.createTreeWalker(sec.querySelector(".body"),NodeFilter.SHOW_TEXT);
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(node=>{
    const idx=node.textContent.toLowerCase().indexOf(query);
    if(idx<0)return;
    const after=node.splitText(idx);after.splitText(query.length);
    const mark=document.createElement("mark");mark.textContent=after.textContent;
    after.replaceWith(mark);
  });
}
function applySearch(){
  const q=$("#search").value.trim().toLowerCase();
  let visible=0;
  DOCS.forEach(doc=>{
    const sec=document.getElementById(doc.id);
    const link=nav.querySelector('[data-id="'+doc.id+'"]');
    clearMarks(sec);
    const hay=(doc.title+" "+sec.querySelector(".body").textContent+" "+doc.code).toLowerCase();
    const show=!q||hay.includes(q);
    sec.classList.toggle("hidden",!show);
    link.classList.toggle("hidden",!show);
    if(show){visible++;if(q.length>=2)highlight(sec,q);}
  });
  $("#noresult").style.display=visible?"none":"block";
  $("#count").textContent=q?visible+" of "+DOCS.length+" sections match":"Showing all "+DOCS.length+" sections";
}
$("#search").addEventListener("input",applySearch);
applySearch();
// Scroll-spy: highlight nav link for the section in view
const spy=('IntersectionObserver' in window)?new IntersectionObserver(entries=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      nav.querySelectorAll("a").forEach(a=>a.classList.toggle("active",a.dataset.id===en.target.id));
    }
  });
},{rootMargin:"-30% 0px -60% 0px"}):{observe(){}};
DOCS.forEach(d=>spy.observe(document.getElementById(d.id)));
$("#menuBtn").addEventListener("click",()=>$("#side").classList.toggle("open"));
nav.addEventListener("click",()=>$("#side").classList.remove("open"));
