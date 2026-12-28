/* Builds the whole ARX site into dist/. No dependencies: node build.mjs */
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { products, credits } from "./products.mjs";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
/* Both languages are in the page; the reader's choice shows one of them. */
const two = ([en, fa], tag = "span", cls = "") => `<${tag}${cls && ` class="${cls}"`} lang="en">${esc(en)}</${tag}><${tag}${cls && ` class="${cls}"`} lang="fa">${esc(fa)}</${tag}>`;
const page = ({ id, title, text, body, host }) => `<!doctype html>
<html lang="en" dir="ltr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(text)}"><meta name="theme-color" content="#0a0a0a"><meta name="color-scheme" content="dark">
<link rel="canonical" href="https://${host || "arx-family.vercel.app/"}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(text)}"><meta property="og:image" content="https://arx-family.vercel.app/og.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/arx.css">
<script>try{if(localStorage.lang==="fa"||(!localStorage.lang&&navigator.language.startsWith("fa"))){document.documentElement.lang="fa";document.documentElement.dir="rtl"}}catch{}</script></head>
<body data-page="${id}"><header><a class="mark" href="https://arx-family.vercel.app/"><img src="/mark-light.svg" alt="" width="30" height="30"><b>ARX</b></a><button id="lang" type="button"><span lang="en">فارسی</span><span lang="fa">English</span></button></header>
${body}
<footer><p>${two(["Build behind walls.", "پشت دیوار خودت بساز."])}</p><a href="/credits">${two(["Credits and licences", "منابع و مجوزها"])}</a><a href="https://maddixmhn.vercel.app">Powered by Maddix</a></footer>
<script src="/arx.js" defer></script></body></html>`;

rmSync("dist", { recursive: true, force: true }); mkdirSync("dist"); cpSync("public", "dist", { recursive: true }); const put = (path, html) => { mkdirSync("dist/" + path, { recursive: true }); writeFileSync(`dist/${path}/index.html`, html); };

put("", page({ id: "home", title: "ARX: build behind walls", text: "Open tools you run yourself: an assistant, a desktop, a coding agent, a panel and the model behind them.", body: `<main class="home"><h1>${two(["Build behind walls.", "پشت دیوار خودت بساز."])}</h1><p class="sub">${two(["Eight tools you run yourself. Each one is a tower of the same fortress. You keep the keys.", "هشت ابزار که خودتان اجرا می‌کنید. هر کدام یک برج از همان دژ است. کلیدها دست شماست."])}</p>
<div class="plan"><canvas id="fort" aria-hidden="true"></canvas><nav aria-label="ARX">${products.map((p, i) => `<a href="/${p.id}" style="--i:${i}"><b dir="ltr">${p.name}</b>${two(p.line)}</a>`).join("")}</nav></div></main>` }));

products.forEach((p, i) => {
  const next = products[(i + 1) % products.length], prev = products.at(i - 1), say = [p.site && `<a class="go" href="${p.site}">${two(["Open it", "باز کردن"])}</a>`, p.repo && `<a class="${p.site ? "quiet" : "go"}" href="https://github.com/maddixmhn/${p.repo}">${two(["Get the code", "دریافت کد"])}</a>`].filter(Boolean).join("");
  put(p.id, page({ id: p.id, host: `arx-${p.id}-app.vercel.app/${p.id}`, title: `${p.name}: ${p.line[0]}`, text: p.about[0], body: `<main class="one" data-i="${i}"><canvas id="fort" aria-hidden="true"></canvas>
<section class="top"><p class="state">${two(p.state)}${p.repo ? `<span id="live" data-repo="${p.repo}"></span>` : ""}</p><h1 dir="ltr">${p.name}</h1><p class="line">${two(p.line)}</p><p class="about">${two(p.about)}</p>${say && `<div class="do">${say}</div>`}</section>
${p.start ? `<section class="start"><pre tabindex="0" dir="ltr"><code>${esc(p.start)}</code></pre><button type="button" id="copy">${two(["Copy", "رونوشت"])}</button></section>` : ""}
${p.img ? `<img class="shot" src="/img/${p.img[0]}" width="${p.img[1]}" height="${p.img[2]}" alt="${p.name}" loading="lazy">` : ""}
<dl>${p.facts.map(([a, b, c, d]) => `<div><dt>${two([a, c])}</dt><dd>${two([b, d])}</dd></div>`).join("")}</dl>
<nav class="walk" aria-label="ARX"><a href="/${prev.id}" rel="prev"><span dir="ltr">${prev.name}</span></a><a href="/${next.id}" rel="next"><span dir="ltr">${next.name}</span></a></nav></main>` }));
});
put("credits", page({ id: "credits", title: "ARX: credits and licences", text: "The open work ARX stands on.", body: `<main class="text"><h1>${two(["Credits and licences", "منابع و مجوزها"])}</h1><p>${two(["ARX stands on open work by other people. Their licences ask for this page, and they deserve it.", "ARX روی کار آزاد دیگران ایستاده است. مجوزشان این صفحه را می‌خواهد و حقشان هم هست."])}</p><table dir="ltr">${credits.map(([a, b, c, u]) => `<tr><th>${a}</th><td><a href="${u}">${b}</a></td><td>${c}</td></tr>`).join("")}</table><p>${two(["ARX is not affiliated with these projects.", "ARX وابسته به این پروژه‌ها نیست."])}</p></main>` }));
writeFileSync("dist/robots.txt", "User-agent: *\nAllow: /\nSitemap: https://arx-family.vercel.app/sitemap.xml\n"); writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${["", ...products.map((p) => p.id)].map((x) => `<url><loc>https://${x ? `arx-${x}-app.vercel.app/${x}` : "arx-family.vercel.app/"}</loc></url>`).join("")}</urlset>`);
console.log(products.length + 2, "pages");
