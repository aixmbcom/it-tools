import fs from 'node:fs'; import path from 'node:path';
const dist='dist', base='https://tools.kixtools.com', today='2026-12-29'; // bump when site content changes; guide/legal pages use their own dates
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
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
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
const urls=[[`${base}/`,today],[`${base}/about/`,today]];
for(const slug of paths.sort()){
 const t=tools[slug]||{}; const name=t.title||slug.replace(/-/g,' ');
 const title=`${name} Online - Free | Kix Dev Tools`;
 const desc=(t.description||`Free online ${name.toLowerCase()} tool. Runs in your browser, no sign-up and no upload.`).slice(0,155);
 const url=`${base}/${slug}/`; urls.push([url,today]);
 let html=shell.replace(/<title>.*?<\/title>/,`<title>${esc(title)}</title>`)
  .replace(/(<meta name="description" content=")[^"]*(")/,`$1${esc(desc)}$2`)
  .replace(/(<link rel="canonical" href=")[^"]*(")/,`$1${url}$2`)
  .replace(/(<meta property="og:url" content=")[^"]*(")/,`$1${url}$2`)
  .replace(/(<meta property="og:title" content=")[^"]*(")/,`$1${esc(title)}$2`)
  .replace(/(<meta property="og:description" content=")[^"]*(")/,`$1${esc(desc)}$2`)
  .replace('</head>',`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'WebApplication',name,url,description:desc,applicationCategory:'DeveloperApplication',operatingSystem:'Any',offers:{'@type':'Offer',price:'0'}})}</script></head>`)
  .replace('<div id="app"></div>',`<div id="app"></div><noscript><h1>${esc(name)}</h1><p>${esc(desc)}</p><p>Free online developer tool by Kix Dev Tools. Enable JavaScript to use it in your browser; your input is not uploaded.</p></noscript>`);
 fs.mkdirSync(path.join(dist,slug),{recursive:true}); fs.writeFileSync(path.join(dist,slug,'index.html'),setDesc(setTitleMeta(html,title),desc));
}
// about + 404
fs.mkdirSync(path.join(dist,'about'),{recursive:true});
fs.writeFileSync(path.join(dist,'about','index.html'),shell.replace(/<title>.*?<\/title>/,'<title>About - Kix Dev Tools</title>')
 .replace(/(<meta name="description" content=")[^"]*(")/,'$1About Kix Dev Tools: 86 free developer utilities that run locally in your browser, maintained by AI星码. No sign-up, no upload.$2')
 .replace(/(<link rel="canonical" href=")[^"]*(")/,`$1${base}/about/$2`)
 .replace(/(<meta property="og:url" content=")[^"]*(")/,`$1${base}/about/$2`)
 .replace('<div id="app"></div>','<div id="app"></div><noscript><h1>About Kix Dev Tools</h1><p>86 free developer tools that run locally in your browser, maintained by AI星码. No sign-up, no upload.</p></noscript>'));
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
  .replace('<div id="app"></div>',`<div id="app"></div><noscript><h1>${esc(l.title.replace(' - Kix Dev Tools',''))}</h1>${l.body}</noscript>`);
 fs.mkdirSync(path.join(dist,l.slug),{recursive:true});fs.writeFileSync(path.join(dist,l.slug,'index.html'),setDesc(setTitleMeta(html,l.title),l.desc));}
fs.writeFileSync(path.join(dist,'404.html'),shell.replace(/<title>.*?<\/title>/,'<title>Page not found - Kix Dev Tools</title>').replace('</head>','<meta name="robots" content="noindex" /></head>'));
// guides
const gsrc=fs.readFileSync('src/pages/guides.data.ts','utf8');
const guides=[...gsrc.matchAll(/slug: '([^']+)',\s*(?:lang: '([^']+)',\s*)?(?:pairSlug: '([^']+)',\s*)?title: '([^']+)',\s*description: '([^']+)',\s*date: '([^']+)',[\s\S]*?body: `([\s\S]*?)`,\n  \}/g)].map(m=>({slug:m[1],lang:m[2]||'en',pairSlug:m[3],title:m[4],desc:m[5],date:m[6],body:m[7]})).sort((a,b)=>b.date.localeCompare(a.date)); // newest first in noscript list + llms.txt
urls.push([`${base}/guides/`,today]);
fs.mkdirSync(path.join(dist,'guides'),{recursive:true});
fs.writeFileSync(path.join(dist,'guides','index.html'),shell.replace(/<title>.*?<\/title>/,'<title>Guides - Kix Dev Tools</title>').replace(/(<meta name="description" content=")[^"]*(")/,'$1Practical developer guides: fix invalid JSON, check JWT expiry, solve Base64 errors, schedule cron jobs and fix chmod permissions. Free, in your browser.$2').replace(/(<link rel="canonical" href=")[^"]*(")/,`$1${base}/guides/$2`).replace(/(<meta property="og:url" content=")[^"]*(")/,`$1${base}/guides/$2`).replace('<div id="app"></div>',`<div id="app"></div><noscript><h1>Guides</h1>${guides.map(g=>`<p><a href="/guides/${g.slug}/">${esc(g.title)}</a> - ${esc(g.desc)}</p>`).join('')}</noscript>`));
for(const g of guides){const url=`${base}/guides/${g.slug}/`;urls.push([url,g.date]);
 const html=shell.replace(/<title>.*?<\/title>/,`<title>${esc(g.title)} | Kix Dev Tools</title>`)
  .replace(/(<meta name="description" content=")[^"]*(")/,`$1${esc(g.desc)}$2`)
  .replace(/(<link rel="canonical" href=")[^"]*(")/,`$1${url}$2`)
  .replace(/(<meta property="og:url" content=")[^"]*(")/,`$1${url}$2`)
  .replace(/(<meta property="og:title" content=")[^"]*(")/,`$1${esc(g.title)}$2`)
  .replace(/(<meta property="og:description" content=")[^"]*(")/,`$1${esc(g.desc)}$2`)
  .replace('</head>',`${g.pairSlug?`<link rel="alternate" hreflang="${g.lang==='zh'?'zh-CN':'en'}" href="${url}" /><link rel="alternate" hreflang="${g.lang==='zh'?'en':'zh-CN'}" href="${base}/guides/${g.pairSlug}/" /><link rel="alternate" hreflang="x-default" href="${base}/guides/${g.lang==='zh'?g.pairSlug:g.slug}/" />`:''}<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Article',headline:g.title,description:g.desc,inLanguage:g.lang==='zh'?'zh-CN':'en',datePublished:g.date,dateModified:g.date,mainEntityOfPage:url,author:{'@type':'Organization',name:'AI星码',url:'https://aixmb.com/'}})}</script></head>`)
  .replace('<div id="app"></div>',`<div id="app"></div><noscript><h1>${esc(g.title)}</h1><p>Published ${g.date}</p>${g.body}</noscript>`);
 fs.mkdirSync(path.join(dist,'guides',g.slug),{recursive:true});fs.writeFileSync(path.join(dist,'guides',g.slug,'index.html'),setDesc(setTitleMeta(html,`${g.title} | Kix Dev Tools`),g.desc));}
for(const [f,t,d] of [['about/index.html','About - Kix Dev Tools','About Kix Dev Tools: 86 free developer utilities that run locally in your browser, maintained by AI星码. No sign-up, no upload.'],['guides/index.html','Guides - Kix Dev Tools','Practical developer guides: fix invalid JSON, check JWT expiry, solve Base64 errors, schedule cron jobs and fix chmod permissions. Free, in your browser.']]){
 const fp=path.join(dist,f);fs.writeFileSync(fp,setDesc(setTitleMeta(fs.readFileSync(fp,'utf8'),t),d));}
// sitemap + llms
fs.writeFileSync(path.join(dist,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u,d])=>`  <url><loc>${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(dist,'llms.txt'),`# Kix Dev Tools\n> Free online developer tools that run in your browser: JSON, Base64, UUID, JWT, hash, regex and more. No sign-up, no upload.\n\n## Tools\n${paths.sort().map(s=>`- [${(tools[s]||{}).title||s}](${base}/${s}/)`).join('\n')}\n\n## Guides\n${guides.map(g=>`- [${g.title}](${base}/guides/${g.slug}/)`).join('\n')}\n\n## About\n- [About](${base}/about/)\n${legal.map(l=>`- [${l.title.replace(' - Kix Dev Tools','')}](${base}/${l.slug}/)`).join('\n')}\n`);
console.log(`prerendered ${paths.length} tool pages, sitemap ${urls.length}`);
