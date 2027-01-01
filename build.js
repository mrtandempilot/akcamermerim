// node build.js  ->  yayin/ (yayına hazır sayfalar) ve onizleme/ (tek sayfalık önizleme)
const fs = require('fs'), path = require('path');
const { kur, FIRMA } = require('./src/site.js');
const R = JSON.parse(fs.readFileSync('colors.json', 'utf8'));
const ALAN = 'https://akcamermer.com/';
const FONT = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600&display=swap">';
const SURUM = require('crypto').createHash('sha1').update(['src/site.css', 'src/site.js', 'colors.json'].map(f => fs.readFileSync(f)).join('')).digest('hex').slice(0, 8);
const kac = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
for (const d of ['yayin/img', 'onizleme']) { fs.rmSync(d.split('/')[0], { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true }); }

// 1) Yayına hazır sayfalar
const ORTAM_YAYIN = `{url:y=>(y||'index')+'.html',img:(i,k,a,h)=>'<img src="img/'+i+'-'+k+'.webp" alt="'+a+'"'+(h?'':' loading="lazy"')+'>',sakla:d=>{try{sessionStorage.akca=JSON.stringify(d)}catch{}}}`;
const ort = eval('(' + ORTAM_YAYIN + ')');
ort.harita = '<iframe title="Akça Mermer konumu" loading="lazy" src="https://www.google.com/maps?q=41.0020271,28.8357972&z=16&hl=tr&output=embed"></iframe>';
const s = kur(R, ort);
const isletme = JSON.stringify({ '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', name: FIRMA.tamAd, url: ALAN, telephone: FIRMA.telUl, address: { '@type': 'PostalAddress', streetAddress: FIRMA.adres[0], postalCode: '34520', addressLocality: 'Bahçelievler', addressRegion: 'İstanbul', addressCountry: 'TR' }, geo: { '@type': 'GeoCoordinates', latitude: 41.0020271, longitude: 28.8357972 }, hasMap: FIRMA.harita });
for (const y of s.yollar) {
  const p = s.sayfa(y), dosya = (y || 'index') + '.html', g = y.startsWith('renk-') ? y.slice(5) + '-l' : 'maxton-verde-luna-h';
  fs.writeFileSync('yayin/' + dosya, `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${p.baslik}</title>
<meta name="description" content="${kac(p.ozet)}"><link rel="canonical" href="${ALAN}${y ? dosya : ''}"><meta property="og:title" content="${kac(p.baslik)}"><meta property="og:description" content="${kac(p.ozet)}"><meta property="og:image" content="${ALAN}img/${g}.webp"><meta property="og:locale" content="tr_TR">
${FONT}<link rel="stylesheet" href="site.css?v=${SURUM}">${y ? '' : `<script type="application/ld+json">${isletme}</script>`}</head><body>
${p.html}
<script src="renkler.js?v=${SURUM}"></script><script src="site.js?v=${SURUM}"></script><script>{const s=kur(RENKLER,${ORTAM_YAYIN}),b=s.bagla(document.body);let d;try{d=JSON.parse(sessionStorage.akca||'null')}catch{}
if(d){b.yukle(d);if(document.getElementById('filtre')||document.getElementById('teklif')){const g=document.querySelector('.adres iframe')?.outerHTML;document.getElementById('icerik').innerHTML=new DOMParser().parseFromString(s.sayfa(${JSON.stringify(y)}).html,'text/html').getElementById('icerik').innerHTML;if(g)document.querySelector('.adres').insertAdjacentHTML('beforeend',g)}}b.formYaz();b.kaydir()}</script></body></html>`);
}
fs.writeFileSync('yayin/renkler.js', 'const RENKLER=' + JSON.stringify(R) + ';');
for (const f of ['site.js', 'site.css']) { fs.copyFileSync('src/' + f, 'yayin/' + f); fs.copyFileSync('src/' + f, 'onizleme/' + f); }
for (const f of fs.readdirSync('img')) fs.copyFileSync('img/' + f, 'yayin/img/' + f);
fs.writeFileSync('yayin/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${s.yollar.map(y => `<url><loc>${ALAN}${y ? y + '.html' : ''}</loc></url>`).join('')}</urlset>`);
fs.writeFileSync('yayin/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${ALAN}sitemap.xml\n`);

// 2) Önizleme: görseller marka marka JSON paketlerinde
const uri = f => 'data:image/webp;base64,' + fs.readFileSync('img/' + f).toString('base64');
const harita = {}; let n = 0, paket = {}, boy = 0;
const yaz = ad => { fs.writeFileSync(`onizleme/${ad}.json`, JSON.stringify(paket)); paket = {}; boy = 0; };
for (const b of [...new Set(R.map(r => r.b))]) { for (const r of R.filter(r => r.b === b)) { paket[r.id + '-t'] = uri(r.id + '-t.webp'); harita[r.id + '-t'] = 't-' + b.toLowerCase(); } yaz('t-' + b.toLowerCase()); }
const kaynak = fs.readFileSync('src/site.js', 'utf8'), one = new Set([...kaynak.matchAll(/'((?:maxton|belenco)-[a-z-]+)'/g)].map(m => m[1]));
for (const oncelik of [true, false]) { for (const r of R.filter(r => one.has(r.id) === oncelik)) {
  for (const k of ['l', ...Array.from({ length: r.sc }, (_, i) => 's' + (i + 1)), ...(fs.existsSync(`img/${r.id}-h.webp`) ? ['h'] : [])]) { const u = uri(`${r.id}-${k}.webp`); paket[`${r.id}-${k}`] = u; harita[`${r.id}-${k}`] = 'd-' + n; boy += u.length; }
  if (boy > 9e5) yaz('d-' + n++);
} if (boy) yaz('d-' + n++); }
fs.writeFileSync('onizleme/renkler.js', 'const RENKLER=' + JSON.stringify(R) + ';\nconst PAKET=' + JSON.stringify(harita) + ';');
fs.writeFileSync('onizleme/index.html', `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>Akça Mermer</title>
<meta name="claude:search" content="Akça Mermer web sitesi önizlemesi. Mutfak ve banyo tezgahı atölyesi için ana sayfa, filtrelenebilir kuvars ve porselen renk kataloğu, hizmetler ve WhatsApp teklif formu. Açık taş rengi zemin, büyük mutfak fotoğrafları.">
<meta name="viewport" content="width=device-width,initial-scale=1">${FONT}<link rel="stylesheet" href="site.css"></head><body><div id="kok"><header class="ust"><span class="logo">Akça Mermer</span></header></div>
<script src="renkler.js"></script><script src="site.js"></script><script>{
const kok=document.getElementById('kok'),bellek={},al=p=>bellek[p]??=fetch(p+'.json').then(r=>r.json()).catch(()=>{delete bellek[p];return {}});
const bos='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
const goz=new IntersectionObserver(l=>l.forEach(e=>{if(!e.isIntersecting)return;goz.unobserve(e.target);const i=e.target.dataset.i;al(PAKET[i]).then(p=>{if(p[i])e.target.src=p[i]})}),{rootMargin:'400px'});
const resimle=k=>k.querySelectorAll('img[data-i]').forEach(x=>goz.observe(x));
const s=kur(RENKLER,{url:y=>'#'+(y||'ana-sayfa'),img:(i,k,a)=>'<img src="'+bos+'" data-i="'+i+'-'+k+'" alt="'+a+'">'});
const b=s.bagla(kok,resimle);let ilk=true;
const ciz=()=>{const y=location.hash.slice(1);if(!ilk&&y==='icerik')return;const p=s.sayfa(y==='ana-sayfa'?'':y);kok.innerHTML=p.html;b.formYaz();resimle(kok);b.kaydir();if(!ilk)scrollTo(0,0);ilk=false};
addEventListener('hashchange',ciz);
const h=window.claude?.hot;h?.snapshot?.(()=>b.durum());const basla=d=>{b.yukle(d);ciz()};h?.ready?h.ready(basla):basla(h?.data);
}</script></body></html>`);
console.log(s.yollar.length, 'sayfa,', fs.readdirSync('onizleme').length, 'önizleme dosyası');
