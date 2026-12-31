import {header,footer,pages} from './profile.mjs';
import {sky, constellations} from './art.mjs';
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {createHash} from 'node:crypto';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const base=process.env.SITE_URL || 'https://stevenybuilder.github.io';
const cssVersion=createHash('sha256').update(readFileSync(path.join(root,'assets/site.css'))).digest('hex').slice(0,10);
const jsVersion=createHash('sha256').update(readFileSync(path.join(root,'assets/site.js'))).digest('hex').slice(0,10);
const postTitle='Changing a robot’s mind';
const subtitle='Pick It Up: Does π0.5 Have an Editable Instruction Following Circuit?';
const links=[['question','The question'],['importance','Why it matters'],['rollouts','Finding 1: Image-state control'],['language','Finding 2: Readable instructions'],['background','Background'],['geometry','Representation geometry'],['limitations','Future directions'],['appendix','Supporting figures'],['references','Code & references']];
const toc=links.map(([id,title])=>`<a href="#${id}">${title}</a>`).join('');

function version(name) {
  return createHash('sha256').update(readFileSync(path.join(root,'assets',name))).digest('hex').slice(0,10);
}
const styles = version('profile.css'), globe = version('earth.js');
function page(title,description,body,route='',nav=''){
 if(existsSync(path.join(root,'assets/data/video-hd-provenance.json'))){
  body=body.replace(/\/assets\/media\/(repair|conflict|correct|early)\.(mp4|jpg)/g,'/assets/media/$1-hd.$2');
  body=body.replace(/<video\b/g,'<video data-playback-rate="1"');
  body=body.replace('</div></div><blockquote class="code-callout">','</div></div><p class="figure-note">High-resolution reruns of the illustrated case: matching task outcomes, with up to one simulator step of timing variation.</p><blockquote class="code-callout">');
 }
 const report = route==='pick-it-up/';
 const name = nav==='home'?title:title+' — Steven Yang';
 return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${name}</title><meta name="description" content="${description}">
<link rel="canonical" href="${base}/${route}">
<meta property="og:type" content="${report?'article':'website'}">
<meta property="og:title" content="${name}"><meta property="og:description" content="${description}">
<meta property="og:url" content="${base}/${route}"><meta property="og:image" content="${base}/assets/media/${report?'position-dose.png':'paddle.jpg'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="alternate" type="application/rss+xml" title="Steven Yang — Research notes" href="/feed.xml">
${report?'<link rel="stylesheet" href="/assets/site.css">':`<script>try{document.documentElement.dataset.theme=localStorage.getItem('theme')==='light'?'light':'dark'}catch{}</script>`}
<link rel="stylesheet" href="/assets/profile.css?v=${styles}">
${nav==='home'?`<script defer src="/assets/earth.js?v=${globe}"></script>`:''}
<script defer src="/assets/site.js"></script></head>
<body class="${report?'report':'portfolio '+nav}">
<a class="skip" href="#main">Skip to content</a>
${report?'':constellations}
${header(nav,report)}
${body}
${footer}
</body></html>`;
}
function out(file,body){mkdirSync(path.dirname(path.join(root,file)),{recursive:true});writeFileSync(path.join(root,file),body.replaceAll('href="/assets/site.css"',`href="/assets/site.css?v=${cssVersion}"`).replaceAll('src="/assets/site.js"',`src="/assets/site.js?v=${jsVersion}"`))}
let article=readFileSync(path.join(root,'content/pick-it-up.html'),'utf8');
article=article.replace(/^(<figure class="figure opening-film">[\s\S]*?<\/figure>)\s*(<section id="question">[\s\S]*?<\/section>)/,'<div class="article-intro">$1$2</div>');
// Keep captions, without report-style numbering that interrupts the blog.
article=article.replace(/<b>Figure \d+\.<\/b>\s*/g,'').replace(/<span class="figure-index">\d+<\/span>/g,'').replace('used in Figure 1','used in the main dose curve');
out('pick-it-up/index.html',page(postTitle,'Broad image-state edits redirect π0.5 robot rollouts. Smaller edits struggle to reproduce the effect.',`<main id="main"><header class="post-header"><h1>${postTitle}</h1><p class="post-subtitle">${subtitle}</p><div class="post-meta"><span>Steven Yang</span><span>·</span><time datetime="2026-09-05">September 5, 2026</time></div><div class="tags"><a href="/research/#more">Robotics research</a></div><div class="post-actions"><a href="https://github.com/stevenybuilder/mechinterp-vla">Code & data ↗</a><a href="#rollouts">Watch the robots ↓</a><a href="#appendix">Supporting figures ↓</a></div></header><details class="mobile-toc"><summary>In this report</summary><nav>${toc}</nav></details><div class="post-layout"><article class="post-body">${article}</article><aside class="side-nav" aria-label="In this report"><p class="eyebrow">In this report</p>${toc}<a class="code-link" href="https://github.com/stevenybuilder/mechinterp-vla">Code & data ↗</a></aside></div></main>`,'pick-it-up/','research'));

for(const [nav,title,description,content] of pages){
 const route=nav==='home'?'':nav+'/';
 out(route+'index.html',page(title,description,`<main id="main">${content}</main>`,route,nav));
}
for(const [old,target] of [['about','/'],['writing','/research/']]){
  out(old+'/index.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Steven Yang</title><link rel="canonical" href="${base}${target}"><meta http-equiv="refresh" content="0;url=${target}"></head><body><a href="${target}">Continue to Steven Yang’s site</a></body></html>`);
}
out('assets/stars.svg',sky);
out('404.html',page('Page not found','This page could not be found.',`<main id="main" class="simple-page"><h1>Page not found</h1><p>That address doesn’t point to a page here.</p><p><a href="/">Back to the homepage →</a></p></main>`));
out('feed.xml',`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Steven Yang — Research notes</title><link>${base}/</link><description>Notes on robotics, computer vision and model training.</description><language>en</language><item><title>${postTitle}</title><link>${base}/pick-it-up/</link><guid>${base}/pick-it-up/</guid><pubDate>Sat, 05 Sep 2026 12:00:00 GMT</pubDate><description>Broad image-state edits redirect π0.5 robot rollouts. Smaller edits struggle to reproduce the effect.</description></item></channel></rss>`);
out('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['','work/','research/','pick-it-up/'].map(p=>`<url><loc>${base}/${p}</loc></url>`).join('')}</urlset>`);
out('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
out('.nojekyll','');
console.log('Built homepage, Work, Research, research report, RSS, sitemap, and 404.');
