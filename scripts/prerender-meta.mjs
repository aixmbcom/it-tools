import fs from 'node:fs'; import path from 'node:path';
const dist='dist', base='https://tools.kixtools.com', today=new Date().toISOString().slice(0,10);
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
 const s=fs.readFileSync(f,'utf8'); const m=s.match(/path:\s*'\/([\w-]+)'/); if(m) paths.push(m[1]);}
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const shell=fs.readFileSync(path.join(dist,'index.html'),'utf8');
const urls=[`${base}/`,`${base}/about`];
for(const slug of paths.sort()){
 const t=tools[slug]||{}; const name=t.title||slug.replace(/-/g,' ');
 const title=`${name} Online - Free | Kix Dev Tools`;
 const desc=(t.description||`Free online ${name.toLowerCase()} tool. Runs in your browser, no sign-up and no upload.`).slice(0,155);
 const url=`${base}/${slug}`; urls.push(url);
 let html=shell.replace(/<title>.*?<\/title>/,`<title>${esc(title)}</title>`)
  .replace(/(<meta name="description" content=")[^"]*(")/,`$1${esc(desc)}$2`)
  .replace(/(<link rel="canonical" href=")[^"]*(")/,`$1${url}$2`)
  .replace(/(<meta property="og:url" content=")[^"]*(")/,`$1${url}$2`)
  .replace(/(<meta property="og:title" content=")[^"]*(")/,`$1${esc(title)}$2`)
  .replace(/(<meta property="og:description" content=")[^"]*(")/,`$1${esc(desc)}$2`)
  .replace('</head>',`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'WebApplication',name,url,description:desc,applicationCategory:'DeveloperApplication',operatingSystem:'Any',offers:{'@type':'Offer',price:'0'}})}</script></head>`)
  .replace('<div id="app"></div>',`<div id="app"></div><noscript><h1>${esc(name)}</h1><p>${esc(desc)}</p><p>Free online developer tool by Kix Dev Tools. Enable JavaScript to use it in your browser; your input is not uploaded.</p></noscript>`);
 fs.mkdirSync(path.join(dist,slug),{recursive:true}); fs.writeFileSync(path.join(dist,slug,'index.html'),html);
}
// about + 404
fs.mkdirSync(path.join(dist,'about'),{recursive:true});
fs.writeFileSync(path.join(dist,'about','index.html'),shell.replace(/<title>.*?<\/title>/,'<title>About - Kix Dev Tools</title>').replace(/(<link rel="canonical" href=")[^"]*(")/,`$1${base}/about$2`));
fs.writeFileSync(path.join(dist,'404.html'),shell.replace(/<title>.*?<\/title>/,'<title>Page not found - Kix Dev Tools</title>').replace('</head>','<meta name="robots" content="noindex" /></head>'));
// sitemap + llms
fs.writeFileSync(path.join(dist,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(dist,'llms.txt'),`# Kix Dev Tools\n> Free online developer tools that run in your browser: JSON, Base64, UUID, JWT, hash, regex and more. No sign-up, no upload.\n\n## Tools\n${paths.sort().map(s=>`- [${(tools[s]||{}).title||s}](${base}/${s})`).join('\n')}\n`);
console.log(`prerendered ${paths.length} tool pages, sitemap ${urls.length}`);
