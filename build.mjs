/* Builds the whole ARX site into dist/. No dependencies: node build.mjs */
import { readFileSync, cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { products, credits, more } from "./products.mjs";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
/* Both languages are in the page; the reader's choice shows one of them. */
const two = ([en, fa], tag = "span", cls = "") => `<${tag}${cls && ` class="${cls}"`} lang="en">${esc(en)}</${tag}><${tag}${cls && ` class="${cls}"`} lang="fa">${esc(fa)}</${tag}>`;
const page = ({ id, title, text, body, host }) => `<!doctype html>
<html lang="en" dir="ltr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(text)}"><meta name="theme-color" content="#0a0a0a"><meta name="color-scheme" content="dark">
<link rel="canonical" href="https://${host || "arxproman.com/"}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(text)}"><meta property="og:image" content="https://arxproman.com/og.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/arx.css">
<script>try{if(localStorage.lang==="fa"){document.documentElement.lang="fa";document.documentElement.dir="rtl"}}catch{}</script></head>
<body data-page="${id}" data-count="${products.length}"><header><a class="mark" href="/" aria-label="ARX, ARXPROMAN"><img src="/identity/mark-light.svg" alt="" width="30" height="30"></a><nav class="nav" aria-label="Pages"><a dir="ltr" href="/arx"${id === "arx" ? ' aria-current="page"' : ""}>ARX</a><a dir="ltr" href="/proman">ARXPROMAN</a><a href="/products"${id === "products" ? ' aria-current="page"' : ""}>${two(["Products","محصولات"])}</a></nav><button id="lang" type="button"><span lang="en">فارسی</span><span lang="fa">English</span></button></header>
${body}
<footer><a href="/about">${two(["About ARX","دربارهٔ ARX"])}</a><p>${two(["Build behind walls.", "پشت دیوار خودت بساز."])}</p><a href="/credits">${two(["Credits and licences", "منابع و مجوزها"])}</a></footer>
<script type="module" src="/releases.mjs"></script><script src="/arx.js" defer></script></body></html>`;

rmSync("dist", { recursive: true, force: true }); mkdirSync("dist"); cpSync("public", "dist", { recursive: true }); const put = (path, html) => { mkdirSync("dist/" + path, { recursive: true }); writeFileSync(`dist/${path}/index.html`, html); };

const groups = [
  [["Desktop","میزکار"], ["os"]],
  [["On the desktop","روی میزکار"], ["man","ai","code","agent"]],
  [["Apps and tools","برنامه‌ها و ابزارها"], ["vpn","arena","studio","plugins"]],
  [["In work","در حال کار"], ["bot","panel","model","script"]]
];
const path = groups.map(([, ids]) => ids.map(id => products.find(p => p.id === id)));
const ordered = path.flat();
const integration = {
  man:["Included","همراه میزکار"], code:["Included","همراه میزکار"],
  ai:["OS integration in work","اتصال به میزکار در حال کار است"],
  agent:["OS integration in work","اتصال به میزکار در حال کار است"]
};
/* Every product on one chessboard: the sign of ARX is a rook */
const shot = { plugins: ["plugins.webp", 1200, 630] };
const band = (p, i) => { const img = p.img || shot[p.id]; return `<li class="${i % 2 ? "w" : "b"}"><div><small>${two(p.state)}</small><h3 dir="ltr"><a data-product="${p.id}" href="/${p.id}">${p.name}</a></h3><p>${two(p.line)}</p><nav aria-label="${p.name}"><a href="/${p.id}">${two(["More","بیشتر"])}</a>${p.live ? `<a href="${esc(p.live)}">${two(["Open","باز کردن"])}</a>` : ""}${p.repo ? `<a href="https://github.com/maddixmhn/${p.repo}">${two(["Code","کد"])}</a>` : ""}</nav></div>${img ? `<a class="pic" href="/${p.id}" tabindex="-1" aria-hidden="true"><img src="/img/${img[0]}" alt="" width="${img[1]}" height="${img[2]}" loading="lazy" decoding="async"></a>` : ""}</li>`; };
const shown = ordered.filter(p => p.img || shot[p.id]), plain = ordered.filter(p => !shown.includes(p));
const board = (tag) => `<section class="bands" id="products"><${tag}>${two(["The ARX family","خانوادهٔ ARX"])}</${tag}><ul>${shown.map(band).join("")}</ul><ul class="plain">${plain.map((p) => band(p, 0)).join("")}</ul></section>
<section class="more"><h2>${two(["Also open","پروژه‌های دیگر"])}</h2><ul>${more.map(([n, u, pic, en, fa]) => `<li><a href="${u}"><img src="/img/${pic}" alt="" width="1440" height="900" loading="lazy" decoding="async"><b dir="ltr">${n}</b>${two([en, fa])}</a></li>`).join("")}</ul></section>`;
/* The front: the dark side and the white side. Both drawings are ARXProman's, one kept in ink, one turned into pencil */
put("", page({id:"home",title:"ARX and ARXPROMAN",text:"Two sides, one family of tools. ARX is the dark side, ARXPROMAN the white one.",body:`<main><h1 class="sr">ARX, ARXPROMAN</h1><nav class="sides" aria-label="Two sides"><a class="dark" href="/arx"><img src="/img/side-black.webp" alt="" width="636" height="616"><b dir="ltr">ARX</b>${two(["Tools that are built, tested and put to work.","ابزارهایی که ساخته می‌شوند، آزموده می‌شوند و کار می‌کنند."])}</a><a class="light" href="/proman"><img src="/img/side-white.webp" alt="" width="634" height="612"><b dir="ltr">ARXPROMAN</b>${two(["What is only imagined, until somebody builds it.","آنچه فقط خیال است، تا کسی بسازدش."])}</a></nav>${board("h2")}</main>`}));
put("products", page({id:"products",host:"arxproman.com/products",title:"ARX products",text:"Every ARX product on one board.",body:`<main>${board("h1")}</main>`}));
put("arx", page({id:"arx",host:"arxproman.com/arx",title:"ARX OS and its tools",text:"Explore the ARX desktop, assistants and tools.",body:`<main class="family">
<section><h1>${two(["Start with ARX OS","از ARX OS شروع کنید"])}</h1>
<p>${two(["Man and Code ship with the desktop. AI and Agent run separately while we work on adding them.","میزکار با Man و Code عرضه می‌شود. تا تکمیل اتصال، AI و Agent جدا اجرا می‌شوند."])}</p>
<canvas id="fort" aria-hidden="true"></canvas></section>
<nav aria-label="ARX">${path.map((items,i)=>`<section><h2>${two(groups[i][0])}</h2>${items.map(p=>`<a data-product="${p.id}" href="/${p.id}"><b dir="ltr">${p.name}</b>${two(integration[p.id] || (i===3 ? p.line : p.state))}</a>`).join("")}</section>`).join("")}</nav></main>`}));
const hasReleases = p => !!p.repo && p.releases !== false;
const release = p => `<div data-repo="${p.repo}" role="status">${two(["Checking GitHub Releases…","در حال بررسی نسخه‌های گیت‌هاب…"])}</div>`;
const fragment = name => readFileSync(`public/identity/${name}.html`, "utf8");
put("about",page({id:"about",host:"arxproman.com/about",title:"About ARX",text:"The ARX desktop and its tools.",body:fragment("about")}));
put("updates",page({id:"updates",host:"arxproman.com/updates",title:"ARX releases",text:"Latest public downloads from GitHub.",body:fragment("updates").replace("{{releases}}",ordered.filter(hasReleases).map(p=>`<section><h2 dir="ltr">${p.name}</h2>${release(p)}</section>`).join(""))}));

ordered.forEach((p, i) => {
  const next = ordered[(i + 1) % ordered.length], prev = ordered.at(i - 1);
  const say = [
    p.live ? `<a class="go" href="${esc(p.live)}">${two(p.open || ["Explore the live gallery", "دیدن گالری آنلاین"])}</a>` : "",
    hasReleases(p) ? release(p) : "",
    p.repo ? `<a class="quiet" href="https://github.com/maddixmhn/${p.repo}">${two(["Get the code", "دریافت کد"])}</a>` : ""
  ].join("");
  put(p.id, page({ id: p.id, host: `arxproman.com/${p.id}`, title: `${p.name}: ${p.line[0]}`, text: p.about[0], body: `<main class="one" data-i="${i}"><canvas id="fort" aria-hidden="true"></canvas>
<section class="top"><p class="state">${two(p.state)}${hasReleases(p) ? '<span id="changed"></span>' : ""}</p><h1 dir="ltr">${p.name}</h1><p class="line">${two(p.line)}</p><p class="about">${two(p.about)}</p>${say && `<div class="do">${say}</div>`}</section>
${p.img ? `<img class="shot" src="/img/${p.img[0]}" width="${p.img[1]}" height="${p.img[2]}" alt="${p.name}" loading="lazy">` : ""}
<dl>${p.facts.map(([a, b, c, d]) => `<div><dt>${two([a, c])}</dt><dd>${two([b, d])}</dd></div>`).join("")}</dl>
<nav class="walk" aria-label="ARX"><a href="/${prev.id}" rel="prev"><span dir="ltr">${prev.name}</span></a><a href="/${next.id}" rel="next"><span dir="ltr">${next.name}</span></a></nav></main>` }));
});
put("credits", page({ id: "credits", host:"arxproman.com/credits", title: "ARX: credits and licences", text: "The open work ARX stands on.", body: `<main class="text"><h1>${two(["Credits and licences", "منابع و مجوزها"])}</h1><p>${two(["ARX stands on open work by other people. Their licences ask for this page, and they deserve it.", "ARX روی کار آزاد دیگران ایستاده است. مجوزشان این صفحه را می‌خواهد و حقشان هم هست."])}</p><table dir="ltr">${credits.map(([a, b, c, u]) => `<tr><th>${a}</th><td><a href="${u}">${b}</a></td><td>${c}</td></tr>`).join("")}</table><p>${two(["ARX is not affiliated with these projects.", "ARX وابسته به این پروژه‌ها نیست."])}</p></main>` }));
writeFileSync("dist/robots.txt", "User-agent: *\nAllow: /\nSitemap: https://arxproman.com/sitemap.xml\n"); writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${["", "arx", "proman", "products", "about", "updates", "credits", ...products.map((p) => p.id)].map((x) => `<url><loc>https://${x ? `arxproman.com/${x}` : "arxproman.com/"}</loc></url>`).join("")}</urlset>`);
console.log(products.length + 6, "pages");
