import fs from 'node:fs'; import path from 'node:path';
const dist='dist', base='https://tools.kixtools.com', today='2027-01-02'; // bump when site content changes; guide/legal pages use their own dates
const en=fs.readFileSync('locales/en.yml','utf8');
// parse tools section titles/descriptions (2-space tool key, 4-space fields)
const tools={}; let cur=null,inTools=false;
for(const line of en.split('\n')){
 if(/^tools:/.test(line)){inTools=true;continue}
 if(inTools&&/^\S/.test(line)) break;
 if(!inTools) continue;
 let m=line.match(/^  ([\w-]+):\s*$/); if(m){cur=m[1];tools[cur]={};continue}
 m=line.match(/^    (title|description):\s*(.+)$/); if(m&&cur) tools[cur][m[1]]=m[2].replace(/^['"]|['"]$/g,'');
}
// paths from src
const paths=[];
for(const d of fs.readdirSync('src/tools')){const f=`src/tools/${d}/index.ts`; if(!fs.existsSync(f))continue;
 const s=fs.readFileSync(f,'utf8'); const m=s.match(/path:\s*'\/([\w-]+)'/); if(!m) continue; paths.push(m[1]);
 // some tools carry name/description in index.ts instead of en.yml
 if(!tools[m[1]]?.description){const nm=s.match(/name:\s*'([^']+)'/),ds=s.match(/description:\s*'([^']+)'/);
  if(nm||ds) tools[m[1]]={title:nm?.[1],description:ds?`${ds[1].replace(/\.$/,'')}. Free, runs in your browser, no sign-up and no upload.`:undefined};}}
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
// Static prerendered body inside #app: crawlers/no-JS see full text, Vue replaces it on mount.
// Opaque skeleton overlay (same layout/colors as the app) covers the prerender while JS loads,
// so users never see the raw text flash (FOUC). Content stays in the HTML for crawlers; the
// overlay is removed together with the prerender when Vue mounts.
const skeleton=`<div class="kix-skeleton" aria-hidden="true" style="position:fixed;inset:0;z-index:9999;background:#eef6f1;font-family:system-ui,sans-serif"><style>@keyframes kixsk{0%{opacity:.55}50%{opacity:1}100%{opacity:.55}}@keyframes kixhide{to{opacity:0;visibility:hidden;pointer-events:none}}.kix-skeleton{animation:kixhide .6s ease 8s forwards}.kixsk{animation:kixsk 1.2s ease-in-out infinite;background:#d7e8dd;border-radius:12px}@media(max-width:700px){.kixside{display:none!important}}</style><div class="kixside" style="position:absolute;left:0;top:0;bottom:0;width:260px;background:linear-gradient(48deg,#25636c 0%,#3b956f 60%,#14a058 100%);padding:28px 22px;box-sizing:border-box"><div style="color:#fff;font-size:24px;font-weight:800;letter-spacing:.02em">KIX DEV TOOLS</div><div style="color:#d9f2e4;font-size:14px;margin-top:6px">Free browser developer tools</div>${'<div class="kixsk" style="height:16px;margin-top:26px;background:rgba(255,255,255,.35)"></div>'.repeat(6)}</div><div style="margin-left:260px;padding:28px" class="kixmain"><div style="background:linear-gradient(48deg,#173f35,#14532d);border-radius:16px;padding:30px 34px;color:#fff"><div style="font-size:30px;font-weight:800">Developer tools, right in your browser</div><div class="kixsk" style="height:14px;margin-top:16px;max-width:620px;background:rgba(255,255,255,.35)"></div><div class="kixsk" style="height:14px;margin-top:10px;max-width:480px;background:rgba(255,255,255,.35)"></div></div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px;margin-top:22px">${'<div class="kixsk" style="height:110px;background:#fff;border:1px solid #dcebe1"></div>'.repeat(9)}</div></div><style>@media(max-width:700px){.kixmain{margin-left:0!important;padding:16px!important}}</style></div>`;
const seo=(inner)=>`<div id="app"><noscript><style>.kix-skeleton{display:none!important}</style></noscript>${skeleton}<main style="max-width:960px;margin:0 auto;padding:24px 16px;font-family:system-ui,sans-serif;line-height:1.6">${inner}</main></div>`;
const hreflang=(url)=>`<link rel="alternate" hreflang="en" href="${url}" /><link rel="alternate" hreflang="x-default" href="${url}" />`;
// index.html metas span multiple lines, so match across whitespace; also sync twitter/itemprop copies
const setDesc=(html,desc)=>html
 .replace(/(name="description"\s+content=")[^"]*(")/,`$1${esc(desc)}$2`)
 .replace(/(itemprop="description"\s+content=")[^"]*(")/,`$1${esc(desc)}$2`)
 .replace(/(property="og:description"\s+content=")[^"]*(")/,`$1${esc(desc)}$2`)
 .replace(/(name="twitter:description"\s+content=")[^"]*(")/,`$1${esc(desc)}$2`);
const setTitleMeta=(html,title)=>html
 .replace(/(itemprop="name" content=")[^"]*(")/,`$1${esc(title)}$2`)
 .replace(/(name="twitter:title" content=")[^"]*(")/,`$1${esc(title)}$2`)
 .replace(/(property="og:title" content=")[^"]*(")/,`$1${esc(title)}$2`);
const shell=fs.readFileSync(path.join(dist,'index.html'),'utf8');
const urls=[[`${base}/`,today],[`${base}/about/`,'2026-12-26']];
const renamed=new Set(['json-prettify','jwt-parser','base64-string-converter','hash-text','uuid-generator','sql-prettify','crontab-generator','date-time-converter']);
for(const slug of paths.sort()){
 const t=tools[slug]||{}; const name=t.title||slug.replace(/-/g,' ');
 const title=`${name} Online - Free | Kix Dev Tools`;
 const desc=(t.description||`Free online ${name.toLowerCase()} tool. Runs in your browser, no sign-up and no upload.`).slice(0,155);
 const url=`${base}/${slug}/`; urls.push([url,renamed.has(slug)?today:'2026-12-28']);
 let html=shell.replace(/<title>.*?<\/title>/,`<title>${esc(title)}</title>`)
  .replace(/(<meta name="description" content=")[^"]*(")/,`$1${esc(desc)}$2`)
  .replace(/(<link rel="canonical" href=")[^"]*(")/,`$1${url}$2`)
  .replace(/(<meta property="og:url" content=")[^"]*(")/,`$1${url}$2`)
  .replace(/(<meta property="og:title" content=")[^"]*(")/,`$1${esc(title)}$2`)
  .replace(/(<meta property="og:description" content=")[^"]*(")/,`$1${esc(desc)}$2`)
  .replace('</head>',`${hreflang(url)}<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'WebApplication',name,url,description:desc,applicationCategory:'DeveloperApplication',operatingSystem:'Any',offers:{'@type':'Offer',price:'0'}})}</script></head>`)
  .replace('<div id="app"></div>',seo(`<h1>${esc(name)} Online - Free</h1><p>${esc(desc)}</p><p>This free ${esc(name.toLowerCase())} tool runs entirely in your browser. Paste or type your input, get the result instantly, and copy it back into your code, config or document. Nothing is uploaded to a server, there is no sign-up, and it works on desktop and mobile.</p><h2>How to use it</h2><ol><li>Open the tool above and paste your input.</li><li>Adjust the options if the tool offers any.</li><li>Copy the result, or download it when a download button is shown.</li></ol><h2>Privacy</h2><p>Processing happens locally with JavaScript, so tokens, passwords, keys and private data you paste here stay on your device. That makes Kix Dev Tools safe for everyday debugging work.</p><h2>More free developer tools</h2><p>${paths.filter(x=>x!==slug).slice(0,12).map(x=>`<a href="/${x}/">${esc((tools[x]||{}).title||x)}</a>`).join(' · ')}</p><p><a href="/">All 86 free online developer tools</a> · <a href="/guides/">Developer guides</a></p>`));
 fs.mkdirSync(path.join(dist,slug),{recursive:true}); fs.writeFileSync(path.join(dist,slug,'index.html'),setDesc(setTitleMeta(html,title),desc));
}
// about + 404
fs.mkdirSync(path.join(dist,'about'),{recursive:true});
fs.writeFileSync(path.join(dist,'about','index.html'),shell.replace(/<title>.*?<\/title>/,'<title>About - Kix Dev Tools</title>')
 .replace(/(<meta name="description" content=")[^"]*(")/,'$1About Kix Dev Tools: 86 free developer utilities that run locally in your browser, maintained by AI星码. No sign-up, no upload.$2')
 .replace(/(<link rel="canonical" href=")[^"]*(")/,`$1${base}/about/$2`)
 .replace(/(<meta property="og:url" content=")[^"]*(")/,`$1${base}/about/$2`)
 .replace('</head>',hreflang(`${base}/about/`)+'</head>')
 .replace('<div id="app"></div>',seo('<h1>About Kix Dev Tools</h1><p>Kix Dev Tools is a collection of 86 free online developer tools maintained by AI星码: JSON formatter and validator, Base64 encode and decode, UUID generator, JWT decoder, hash and HMAC tools, regex tester, cron expression parser, chmod calculator, SQL formatter, timestamp converter and many more.</p><p>Every tool runs locally in your browser. Your input is never uploaded, there is no account to create, and the tools work on phones as well as desktops. The site is built on open-source software released under the GNU GPL-3.0 license; the license text is kept with the source code.</p><p><a href="/">Browse all 86 tools</a> · <a href="/guides/">Read the guides</a></p>')));
// legal pages
const lsrc=fs.readFileSync('src/pages/legal.data.ts','utf8');
const legal=[...lsrc.matchAll(/slug: '([^']+)',\s*title: '([^']+)',\s*description: '([^']+)',\s*date: '([^']+)',\s*body: `([\s\S]*?)`,\n  \}/g)].map(m=>({slug:m[1],title:m[2],desc:m[3],date:m[4],body:m[5]}));
for(const l of legal){const url=`${base}/${l.slug}/`;urls.push([url,l.date]);
 const html=shell.replace(/<title>.*?<\/title>/,`<title>${esc(l.title)}</title>`)
  .replace(/(<meta name="description" content=")[^"]*(")/,`$1${esc(l.desc)}$2`)
  .replace(/(<link rel="canonical" href=")[^"]*(")/,`$1${url}$2`)
  .replace(/(<meta property="og:url" content=")[^"]*(")/,`$1${url}$2`)
  .replace(/(<meta property="og:title" content=")[^"]*(")/,`$1${esc(l.title)}$2`)
  .replace(/(<meta property="og:description" content=")[^"]*(")/,`$1${esc(l.desc)}$2`)
  .replace('</head>',hreflang(url)+'</head>')
  .replace('<div id="app"></div>',seo(`<h1>${esc(l.title.replace(' - Kix Dev Tools',''))}</h1>${l.body}`));
 fs.mkdirSync(path.join(dist,l.slug),{recursive:true});fs.writeFileSync(path.join(dist,l.slug,'index.html'),setDesc(setTitleMeta(html,l.title),l.desc));}
fs.writeFileSync(path.join(dist,'404.html'),shell.replace(/<title>.*?<\/title>/,'<title>Page not found - Kix Dev Tools</title>').replace('</head>','<meta name="robots" content="noindex" /></head>'));
// guides
const gsrc=fs.readFileSync('src/pages/guides.data.ts','utf8');
const guides=[...gsrc.matchAll(/slug: '([^']+)',\s*(?:lang: '([^']+)',\s*)?(?:pairSlug: '([^']+)',\s*)?title: '([^']+)',\s*description: '([^']+)',\s*date: '([^']+)',[\s\S]*?body: `([\s\S]*?)`,\n  \}/g)].map(m=>({slug:m[1],lang:m[2]||'en',pairSlug:m[3],title:m[4],desc:m[5],date:m[6],body:m[7]})).sort((a,b)=>b.date.localeCompare(a.date)); // newest first in noscript list + llms.txt
urls.push([`${base}/guides/`,guides[0]?.date||today]);
fs.mkdirSync(path.join(dist,'guides'),{recursive:true});
fs.writeFileSync(path.join(dist,'guides','index.html'),shell.replace(/<title>.*?<\/title>/,'<title>Guides - Kix Dev Tools</title>').replace(/(<meta name="description" content=")[^"]*(")/,'$1Practical developer guides: fix invalid JSON, check JWT expiry, solve Base64 errors, schedule cron jobs and fix chmod permissions. Free, in your browser.$2').replace(/(<link rel="canonical" href=")[^"]*(")/,`$1${base}/guides/$2`).replace(/(<meta property="og:url" content=")[^"]*(")/,`$1${base}/guides/$2`).replace('</head>',hreflang(`${base}/guides/`)+'</head>').replace('<div id="app"></div>',seo(`<h1>Developer Guides</h1><p>Practical, hands-on guides for everyday developer problems: invalid JSON, expired JWTs, Base64 errors, cron schedules and file permissions.</p>${guides.map(g=>`<p><a href="/guides/${g.slug}/">${esc(g.title)}</a> - ${esc(g.desc)}</p>`).join('')}`)));
for(const g of guides){const url=`${base}/guides/${g.slug}/`;urls.push([url,g.date]);
 const html=shell.replace(/<title>.*?<\/title>/,`<title>${esc(g.title)} | Kix Dev Tools</title>`)
  .replace(/(<meta name="description" content=")[^"]*(")/,`$1${esc(g.desc)}$2`)
  .replace(/(<link rel="canonical" href=")[^"]*(")/,`$1${url}$2`)
  .replace(/(<meta property="og:url" content=")[^"]*(")/,`$1${url}$2`)
  .replace(/(<meta property="og:title" content=")[^"]*(")/,`$1${esc(g.title)}$2`)
  .replace(/(<meta property="og:description" content=")[^"]*(")/,`$1${esc(g.desc)}$2`)
  .replace('</head>',`${g.pairSlug?`<link rel="alternate" hreflang="${g.lang==='zh'?'zh-CN':'en'}" href="${url}" /><link rel="alternate" hreflang="${g.lang==='zh'?'en':'zh-CN'}" href="${base}/guides/${g.pairSlug}/" /><link rel="alternate" hreflang="x-default" href="${base}/guides/${g.lang==='zh'?g.pairSlug:g.slug}/" />`:''}<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Article',headline:g.title,description:g.desc,inLanguage:g.lang==='zh'?'zh-CN':'en',datePublished:g.date,dateModified:g.date,mainEntityOfPage:url,author:{'@type':'Organization',name:'AI星码',url:'https://aixmb.com/'}})}</script></head>`)
  .replace('<div id="app"></div>',seo(`<h1>${esc(g.title)}</h1><p>Published ${g.date}</p>${g.body}<p><a href="/guides/">All guides</a> · <a href="/">All free developer tools</a></p>`));
 fs.mkdirSync(path.join(dist,'guides',g.slug),{recursive:true});fs.writeFileSync(path.join(dist,'guides',g.slug,'index.html'),setDesc(setTitleMeta(html,`${g.title} | Kix Dev Tools`),g.desc));}
for(const [f,t,d] of [['about/index.html','About - Kix Dev Tools','About Kix Dev Tools: 86 free developer utilities that run locally in your browser, maintained by AI星码. No sign-up, no upload.'],['guides/index.html','Guides - Kix Dev Tools','Practical developer guides: fix invalid JSON, check JWT expiry, solve Base64 errors, schedule cron jobs and fix chmod permissions. Free, in your browser.']]){
 const fp=path.join(dist,f);fs.writeFileSync(fp,setDesc(setTitleMeta(fs.readFileSync(fp,'utf8'),t),d));}
// homepage: full static body so crawlers see H1, intro and all 86 tool links without JS
const homeTools=paths.sort().map(slug=>{const t=tools[slug]||{};return `<li><a href="/${slug}/">${esc(t.title||slug)}</a> - ${esc(t.description||'Free online developer tool.')}</li>`}).join('');
const home=shell.replace('</head>',hreflang(`${base}/`)+'</head>')
 .replace('<div id="app"></div>',seo(`<h1>Free Online Developer Tools</h1><p>Kix Dev Tools gives you 86 free online developer tools that run entirely in your browser: JSON formatter, Base64 encoder, UUID generator, JWT decoder, hash calculator, regex tester, cron parser, chmod calculator, SQL formatter, timestamp converter and more. No sign-up, no upload, no install - open a tool, paste your data, copy the result.</p><h2>Why developers use Kix Dev Tools</h2><p>Everything is processed locally with JavaScript, so API tokens, passwords, private keys and customer data never leave your device. The tools are fast on desktop and mobile, work offline after the first load in most browsers, and each tool has its own page you can bookmark or share with your team.</p><h2>All 86 tools</h2><ul>${homeTools}</ul><h2>Guides</h2>${guides.slice(0,8).map(g=>`<p><a href="/guides/${g.slug}/">${esc(g.title)}</a> - ${esc(g.desc)}</p>`).join('')}<h2>Frequently asked questions</h2><h3>Are these developer tools really free?</h3><p>Yes. All 86 tools are free, with no account, no trial and no usage limit.</p><h3>Is my data uploaded?</h3><p>No. Conversion, formatting, hashing and decoding all happen in your browser. Close the tab and the data is gone.</p><h3>Can I use them on my phone?</h3><p>Yes, every tool page is responsive and works at mobile widths without horizontal scrolling.</p><p>Maintained by AI星码. Built on open-source software under the GNU GPL-3.0 license. <a href="/about/">About</a> · <a href="/guides/">Guides</a> · <a href="/privacy/">Privacy Policy</a> · <a href="/terms/">Terms of Service</a> · <a href="/contact/">Contact</a> · <a href="/cookies/">Cookie Policy</a></p>`));
fs.writeFileSync(path.join(dist,'index.html'),home);
// sitemap + llms
fs.writeFileSync(path.join(dist,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u,d])=>`  <url><loc>${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(dist,'llms.txt'),`# Kix Dev Tools\n> Free online developer tools that run in your browser: JSON, Base64, UUID, JWT, hash, regex and more. No sign-up, no upload.\n\n## Tools\n${paths.sort().map(s=>`- [${(tools[s]||{}).title||s}](${base}/${s}/)`).join('\n')}\n\n## Guides\n${guides.map(g=>`- [${g.title}](${base}/guides/${g.slug}/)`).join('\n')}\n\n## About\n- [About](${base}/about/)\n${legal.map(l=>`- [${l.title.replace(' - Kix Dev Tools','')}](${base}/${l.slug}/)`).join('\n')}\n`);
console.log(`prerendered ${paths.length} tool pages, sitemap ${urls.length}`);
