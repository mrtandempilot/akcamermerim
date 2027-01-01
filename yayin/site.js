// Akça Mermer: bütün sayfaların içeriği ve davranışı.
// Aynı dosya hem tek sayfalık önizlemede hem de yayına hazır HTML sayfalarında kullanılır.
const FIRMA = {
  ad: 'Akça Mermer',
  tamAd: 'Akça Mermer Mutfak ve Banyo Tezgahları',
  tel: '0537 593 91 35',
  telUl: '+905375939135',
  adres: ['Zafer, Yenibosna Kavşağı No:8', '34520 Bahçelievler/İstanbul'],
  harita: 'https://www.google.com/maps?cid=15723043844054368396',
};

// Bir markayı siteden çıkarmak için satırını silmek yeterlidir.
const MARKALAR = {
  Maxton: { m: 'Porselen', not: 'BIQSLAB Maxton genel kataloğu' },
  Coante: { m: 'Kuvars', not: 'Coante The Prestige kataloğu' },
  Belenco: { m: 'Kuvars', not: 'Belenco 2026 kataloğu' },
  Lamar: { m: 'Porselen', not: 'Lamar 2026 kataloğu' },
  Florim: { m: 'Porselen', not: 'Florim Stone 2025 yeni renkleri' },
};
const TONLAR = ['Beyaz', 'Bej ve krem', 'Gri', 'Siyah', 'Kahve', 'Renkli'];
const YUZEYLER = ['Parlak', 'Mat', 'İpeksi'];
const VITRIN = ['maxton-verde-luna', 'maxton-lemurian-blue', 'maxton-taj-mahal', 'maxton-golden-dust', 'maxton-black-calacatta', 'maxton-lustre', 'maxton-patagonia', 'maxton-traverten-beige'];
// Ana sayfada kayan mermer sırası: önce vitrin, sonra bunlar (hepsinin mekan fotoğrafı olmalı)
const SIRA = [...VITRIN, 'maxton-calacatta-oro', 'lamar-marquina', 'maxton-sunray', 'coante-blue-mountain', 'maxton-terra-nova-noche', 'belenco-calacatta-alya', 'maxton-rav', 'lamar-cappuccino-mist', 'maxton-port-laurent', 'coante-calacatta-edera', 'maxton-traverten-desert', 'belenco-babilon', 'maxton-statuario-luxe', 'lamar-versace-gold', 'maxton-corten', 'maxton-silver-cloud'];

// Telefonda ana sayfanın üstünde kayan şerit
const SERIT = ['maxton-calacatta-oro', 'coante-blue-mountain', 'maxton-lemurian-blue', 'lamar-crema-nova', 'belenco-calacatta-atlas', 'maxton-verde-luna', 'lamar-sahara-noir', 'florim-marble-mahal', 'maxton-golden-dust', 'coante-arte-black', 'maxton-traverten-beige', 'lamar-versace-gold', 'maxton-patagonia', 'belenco-montana', 'maxton-lustre', 'coante-orange-bourbon'];

const ISLER = [
  { ad: 'Mutfak tezgahı', g: ['maxton-calacatta-oro', 1], y: 'Tezgah, ada ve tezgah arası. Eviye ve ocak yerleri ölçünüze göre açılır.', s: 'Dolapların yerleşimi, eviye ve ocak modeli' },
  { ad: 'Banyo tezgahı', g: ['maxton-ordesa', 1], y: 'Lavabo tezgahı, ayna altı ve duvar kaplaması. Lavabo tezgahın üstüne ya da altına gelebilir.', s: 'Lavabo tipi, dolap genişliği ve derinliği' },
  { ad: 'Merdiven', g: ['maxton-sahara-noir', 1], y: 'Basamak, rıht ve sahanlık. Aynı taşı basamakta ve duvarda birlikte kullanabilirsiniz.', s: 'Basamak sayısı, genişliği ve yüksekliği' },
  { ad: 'Zemin', g: ['belenco-calacatta-atlas', 1], y: 'İç mekan zemini ve eşikler. Yoğun kullanılan yerlerde mat yüzey daha az kaydırır.', s: 'Metrekare ve mevcut zeminin durumu' },
  { ad: 'Duvar ve cephe', g: ['maxton-roccia-deserto', 1], y: 'Şömine, televizyon duvarı ve cephe kaplaması. Büyük plakalar derz sayısını azaltır.', s: 'Duvarın eni, boyu ve bir fotoğrafı' },
];

const svg = (ic, ek = '') => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${ek}>${ic}</svg>`;
const IK = {
  ok: svg('<path d="M4 12h16M14 6l6 6-6 6"/>'),
  geri: svg('<path d="M20 12H4M10 6l-6 6 6 6"/>'),
  tel: svg('<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>'),
  wa: svg('<path d="M3.5 20.5l1.3-4.6a8.5 8.5 0 1 1 3.3 3.3zM9 8.5c0 3.5 3 6.5 6.5 6.500l1-1.8-2-1-1 .9a5 5 0 0 1-2.6-2.600l.9-1-1-2z"/>'),
  kare: svg('<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>'),
};
// Geçici işaret: gerçek logo gelince burası değişir
const ISARET = '<svg class="isaret" viewBox="0 0 44 36" width="40" height="33" aria-hidden="true"><path fill="currentColor" d="M17 1h9l17 34h-10z"/><path class="yesil" d="M15 5l5 10-10 20H1z"/><path class="yesil" d="M16 27l4-8 4 8z"/></svg>';
const LOGO = `${ISARET}<span>${FIRMA.ad}</span>`;

const kac = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const kucuk = s => s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');

function kur(RENKLER, ORTAM) {
  const R = RENKLER.filter(r => MARKALAR[r.b]);
  const bul = id => R.find(r => r.id === id);
  const { url, img } = ORTAM;
  const wa = metin => `https://wa.me/${FIRMA.telUl.slice(1)}?text=${encodeURIComponent(metin)}`;
  const dis = 'target="_blank" rel="noopener"';
  const tam = r => `${r.b} ${r.n}${r.c ? ' ' + r.c : ''}`;
  const yuzey = r => r.f.length ? r.f.join(', ') : r.b === 'Belenco' ? 'Parlak veya Seta (mat), renge göre sorun' : 'Parlak veya dokulu, renge göre sorun';

  const kart = r => `<a class="kart" href="${url('renk-' + r.id)}">${img(r.id, 't', '')}<b>${kac(r.n)}</b><span>${r.b}${r.c ? ' ' + r.c : ''}, ${MARKALAR[r.b].m.toLowerCase()}</span></a>`;

  // İkinci kopya aynalanıp sola eklenir: yazının arkası düz siyah kalmaz
  const buyuk = r => { const k = VITRIN.includes(r.id) ? 'h' : 's1'; return img(r.id, k, `${tam(r)} uygulama görseli`, 1) + img(r.id, k, '', 1); };

  const ust = aktif => `<header class="ust${aktif ? '' : ' saydam'}"><a class="logo" href="${url('')}">${LOGO}</a>
<nav aria-label="Ana menü">${[['katalog', 'Renkler'], ['hizmetler', 'Hizmetler'], ['iletisim', 'İletişim']].map(([r, a]) => `<a href="${url(r)}"${r === aktif ? ' aria-current="page"' : ''}>${a}</a>`).join('')}</nav>
<a class="ara" href="tel:${FIRMA.telUl}">${IK.tel}${FIRMA.tel}</a><a class="dugme kisa" href="${url('iletisim')}">Teklif Al ${IK.ok}</a></header>`;

  const alt = () => `<footer class="alt"><div><p class="logo">${LOGO}</p><p>Mutfak ve banyo tezgahları</p></div>
<div><p>${FIRMA.adres.join('<br>')}</p><p><a href="${FIRMA.harita}" ${dis}>Yol tarifi al</a></p></div>
<div><p><a href="tel:${FIRMA.telUl}">${FIRMA.tel}</a></p><p><a href="${wa('Merhaba, tezgah için bilgi almak istiyorum.')}" ${dis}>WhatsApp'tan yazın</a></p></div>
<p class="ince">Ürün görselleri ilgili markaların kataloglarından alınmıştır. Ekrandaki renk gerçeğinden farklı görünebilir.</p></footer>
<div class="cubuk"><a href="tel:${FIRMA.telUl}">Ara</a><a class="dolu" href="${wa('Merhaba, tezgah için teklif almak istiyorum.')}" ${dis}>WhatsApp'tan teklif al</a></div>`;

  const cagri = () => `<section class="cagri"><h2>Ölçünüzü yazın, teklifinizi WhatsApp'tan alın</h2>
<p>Kesin ölçü şart değil. Yaklaşık en ve boy ile mutfağın bir fotoğrafı ilk fiyat için yeterli.</p>
<a class="dugme acik" href="${url('iletisim')}">Teklif formunu aç</a></section>`;

  function anaSayfa() {
    const v = SIRA.map(bul).filter(Boolean), h = v[0];
    const say = a => R.filter(a).length;
    const oge = (r, kopya) => `<a href="${url('renk-' + r.id)}"${kopya ? ' tabindex="-1" aria-hidden="true"' : ''}>${img(r.id, 't', '')}<span>${kac(r.n)}</span></a>`;
    const serit = SERIT.map(bul).filter(Boolean);
    return `<section class="serit" aria-label="Renk kataloğundan"><p><b>Renk kataloğu</b><a href="${url('katalog')}">${R.length} rengin tümü</a></p>
<div class="akan">${serit.map(r => oge(r)).join('')}${serit.map(r => oge(r, 1)).join('')}</div></section>
<section class="kahraman"><div class="sahne" id="sahne">${buyuk(h)}</div>
<div class="levha"><p class="ust-yazi">Doğallığın zarafeti</p><h1>Mutfak ve <br>banyo tezgahı, <br><em>ölçünüze göre</em></h1>
<p>Bahçelievler'deki atölyemizde kesiyor, evinize monte ediyoruz.</p>
<div class="sira"><a class="dugme" href="${wa('Merhaba, tezgah için teklif almak istiyorum.')}" ${dis}>${IK.wa}WhatsApp'tan Teklif Al ${IK.ok}</a><a class="dugme cam" href="${url('katalog')}">${IK.kare}Renkleri Keşfet ${IK.ok}</a></div>
<p id="sahneAd"><span>Mutfakta görmek için bir taş seçin:</span> <a href="${url('renk-' + h.id)}">${kac(tam(h))}</a></p></div></section>
<section class="raf" aria-label="Taş seçin, mutfakta görün"><div class="raf-ad"><h2>Mermer Renkleri</h2><p>Zamansız desenler, modern yaşam alanları için.</p></div>
<div class="plakalar">${[0, 1].map(kopya => v.map((r, i) => `<button type="button" data-v="${r.id}" aria-pressed="${!i}" ${kopya ? 'tabindex="-1" aria-hidden="true"' : `aria-label="${kac(tam(r))}"`} title="${kac(tam(r))}">${img(r.id, 't', '', 1)}</button>`).join('')).join('')}</div>
<div class="oklar"><button type="button" data-adim="-1" aria-label="Önceki taş">${IK.geri}</button><button type="button" data-adim="1" aria-label="Sonraki taş">${IK.ok}</button></div></section>
<section class="bant"><h2>Rengine göre seçin</h2><div class="tonlar">${TONLAR.map(t => {
      const o = { Beyaz: 'maxton-statuario', 'Bej ve krem': 'maxton-beige-onyx', Gri: 'maxton-mystic-gold', Siyah: 'maxton-sahara-noir', Kahve: 'maxton-terra-nova-noche', Renkli: 'maxton-sunray' }[t];
      const r = bul(o) || R.find(x => x.t === t); return r ? `<a href="${url('katalog')}" data-ton="${t}">${img(r.id, 'l', '')}<span><b>${t}</b>${say(x => x.t === t)} renk</span></a>` : ''; }).join('')}</div></section>
<section class="bant koyu"><h2>Kuvars mı, porselen mi?</h2><div class="iki">
<div><h3>Kuvars</h3><p>Doğal kuvarsın reçineyle birleşmesinden oluşur. Gözeneksizdir, leke tutmaz ve cila istemez. Sıcak tencerenin altına nihale koyun, güneş alan dış mekanda kullanmayın.</p><p>Belenco'da 20 ve 30 mm kalınlık. ${Object.keys(MARKALAR).filter(b => MARKALAR[b].m === 'Kuvars').join(', ')}.</p><a href="${url('katalog')}" data-mal="Kuvars">${say(r => MARKALAR[r.b].m === 'Kuvars')} kuvars rengi</a></div>
<div><h3>Porselen</h3><p>Yüksek ısıda pişirilen büyük plakalardır. Isıya ve güneşe dayanır, bu yüzden dış mutfak ve cephede de kullanılır. Kenarları sert darbeden korunmalıdır.</p><p>Çoğunlukla 12 mm kalınlık. ${Object.keys(MARKALAR).filter(b => MARKALAR[b].m === 'Porselen').join(', ')}.</p><a href="${url('katalog')}" data-mal="Porselen">${say(r => MARKALAR[r.b].m === 'Porselen')} porselen rengi</a></div></div></section>
<section class="bant"><h2>Nerelerde çalışıyoruz</h2><div class="isler">${ISLER.map(i => `<a href="${url('hizmetler')}">${img(i.g[0], 's' + i.g[1], '')}<b>${i.ad}</b></a>`).join('')}</div></section>${cagri()}`;
  }

  // Katalog filtreleri
  const F = { q: '', mal: '', b: '', t: '', f: '' };
  const uyan = () => { const q = kucuk(F.q.trim()); return R.filter(r => (!F.mal || MARKALAR[r.b].m === F.mal) && (!F.b || r.b === F.b) && (!F.t || r.t === F.t) && (!F.f || r.f.some(y => kucuk(y).includes(kucuk(F.f)))) && (!q || kucuk(tam(r) + ' ' + r.g).includes(q))); };
  const secim = (id, ad, liste) => `<label for="${id}">${ad}<select id="${id}"><option value="">Hepsi</option>${liste.map(x => `<option${F[id.slice(2)] === x ? ' selected' : ''}>${x}</option>`).join('')}</select></label>`;
  const izgara = () => { const l = uyan(); return `<p class="sayi" role="status">${l.length} renk${F.f ? '. Belenco ve Coante katalogları yüzeyi renk renk yazmadığı için bu filtrede görünmez.' : ''}</p>${l.length ? `<div class="izgara">${l.map(kart).join('')}</div>` : `<p class="bos">Bu seçimle eşleşen renk yok. Filtrelerden birini kaldırın ya da aradığınız rengi <a href="${wa('Merhaba, sitede bulamadığım bir renk var: ')}" ${dis}>WhatsApp'tan sorun</a>.</p>`}`; };
  const katalog = () => `<section class="bant"><h1>Renkler</h1>
<p class="giris">${Object.keys(MARKALAR).length} markanın kataloğundan ${R.length} renk. Stok ve fiyat için beğendiğiniz rengi bize sorun.</p>
<form class="filtre" id="filtre"><label for="f_q">Renk adı veya kodu<input id="f_q" type="search" value="${kac(F.q)}" autocomplete="off"></label>
${secim('f_mal', 'Malzeme', ['Kuvars', 'Porselen'])}${secim('f_b', 'Marka', Object.keys(MARKALAR))}${secim('f_t', 'Renk tonu', TONLAR)}${secim('f_f', 'Yüzey', YUZEYLER)}<button type="reset">Temizle</button></form>
<div id="sonuc">${izgara()}</div></section>`;

  function renk(r) {
    const benzer = R.filter(x => x !== r && x.t === r.t).sort((a, b) => (b.g === r.g) - (a.g === r.g) || (a.b === r.b) - (b.b === r.b)).slice(0, 6);
    const sat = [['Marka', r.b], ['Malzeme', MARKALAR[r.b].m], r.c && ['Kod', r.c], ['Seri', r.g], ['Yüzey', yuzey(r)], ['Plaka', r.z.join(', ')], ['Kalınlık', r.k.length ? r.k.join(', ') : 'Bize sorun'], r.bm && ['Simetrik desen', 'Bookmatch seçeneği var']].filter(Boolean);
    return `<section class="bant renk"><p class="yol"><a href="${url('katalog')}">Renkler</a> / ${r.b}</p>
<div class="detay"><div class="plaka">${img(r.id, 'l', `${tam(r)} plaka görünümü`, 1)}</div>
<div class="bilgi"><h1>${kac(r.n)}</h1><dl>${sat.map(([a, b]) => `<dt>${a}</dt><dd>${kac(b)}</dd>`).join('')}</dl>
<div class="sira"><a class="dugme" href="${wa(`Merhaba, ${tam(r)} için teklif almak istiyorum.`)}" ${dis}>Bu renk için teklif al</a><a class="dugme cizgi" href="${url('iletisim')}" data-renk="${kac(tam(r))}">Ölçüyle iste</a></div>
<p class="ince">Bilgi ve görsel: ${MARKALAR[r.b].not}.</p></div>
${r.sc ? `<div class="mekan n${r.sc}">${Array.from({ length: r.sc }, (_, i) => img(r.id, 's' + (i + 1), `${tam(r)} uygulama görseli`)).join('')}</div>` : ''}</div></section>
<section class="bant"><h2>Yakın tonlar</h2><div class="izgara">${benzer.map(kart).join('')}</div></section>`;
  }

  const hizmetler = () => `<section class="bant"><h1>Hizmetler</h1><p class="giris">Ölçü, kesim ve montajı tek elden yapıyoruz. Teklif isterken aşağıdaki bilgileri yazarsanız daha hızlı dönebiliriz.</p>
${ISLER.map(i => `<article class="is">${img(i.g[0], 's' + i.g[1], '')}<div><h2>${i.ad}</h2><p>${i.y}</p><p class="gerek"><b>Teklif için gerekenler:</b> ${i.s}.</p><a href="${url('iletisim')}" data-is="${i.ad}">Teklif iste</a></div></article>`).join('')}</section>
<section class="bant koyu"><h2>İş nasıl ilerler</h2><ol class="adim">${[['Yazın', 'Yaklaşık ölçüyü ve beğendiğiniz rengi gönderin.'], ['Ölçü', 'Yerinde kesin ölçü alınır, eviye ve ocak yerleri belirlenir.'], ['Kesim', 'Plaka atölyede kesilir, kenarları işlenir.'], ['Montaj', 'Tezgah yerine takılır, birleşim yerleri kapatılır.']].map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('')}</ol></section>${cagri()}`;

  // Teklif formu
  const T = { ad: '', is: ISLER[0].ad, renk: '', en: '', boy: '', ilce: '', not: '' };
  const mesaj = () => ['Merhaba, teklif almak istiyorum.', T.ad && `Ad: ${T.ad}`, `İş: ${T.is}`, T.renk && `Renk: ${T.renk}`, (T.en || T.boy) && `Ölçü: ${T.en || '?'} × ${T.boy || '?'} cm`, T.ilce && `İlçe: ${T.ilce}`, T.not && `Not: ${T.not}`].filter(Boolean).join('\n');
  const alan = (k, ad, ek = '') => `<label for="t_${k}">${ad}<input id="t_${k}" value="${kac(T[k])}" ${ek}></label>`;
  const iletisim = () => `<section class="bant"><h1>Teklif ve iletişim</h1><div class="iki form"><form id="teklif">
${alan('ad', 'Adınız', 'autocomplete="name"')}
<label for="t_is">Yapılacak iş<select id="t_is">${ISLER.map(i => `<option${i.ad === T.is ? ' selected' : ''}>${i.ad}</option>`).join('')}</select></label>
${alan('renk', 'Renk (biliyorsanız)', 'list="renkler" autocomplete="off"')}<datalist id="renkler">${R.map(r => `<option value="${kac(tam(r))}">`).join('')}</datalist>
<div class="yan">${alan('en', 'Uzunluk (cm)', 'inputmode="decimal"')}${alan('boy', 'Derinlik (cm)', 'inputmode="decimal"')}</div>
${alan('ilce', 'İlçe', 'autocomplete="address-level2"')}
<label for="t_not">Not<textarea id="t_not" rows="3">${kac(T.not)}</textarea></label>
<div class="onizle"><b>Gidecek mesaj</b><pre id="metin"></pre></div>
<a class="dugme" id="gonder" href="#" ${dis}>WhatsApp'ta aç</a>
<p class="ince">Mesaj WhatsApp'ta hazır açılır, siz gönderirsiniz. Fotoğraf veya planı aynı sohbete ekleyebilirsiniz.</p></form>
<div class="adres"><h2>Atölye</h2><p>${FIRMA.adres.join('<br>')}</p><p><a class="dugme cizgi" href="${FIRMA.harita}" ${dis}>Yol tarifi al</a></p>
<h2>Telefon ve WhatsApp</h2><p class="buyuk"><a href="tel:${FIRMA.telUl}">${FIRMA.tel}</a></p>${ORTAM.harita || img('maxton-calacatta-miele', 's1', '')}</div></div></section>`;

  function sayfa(yol) {
    const r = yol.startsWith('renk-') && bul(yol.slice(5));
    const [ic, baslik, ozet] = r ? [renk(r), `${tam(r)} ${MARKALAR[r.b].m.toLowerCase()} tezgah`, `${tam(r)} ${MARKALAR[r.b].m.toLowerCase()} plaka: ${r.z.join(', ')}. Mutfak ve banyo tezgahı için teklif alın.`]
      : yol === 'katalog' ? [katalog(), 'Kuvars ve porselen tezgah renkleri', `${R.length} kuvars ve porselen tezgah rengi: ${Object.keys(MARKALAR).join(', ')}.`]
      : yol === 'hizmetler' ? [hizmetler(), 'Tezgah, merdiven, zemin ve cephe işleri', 'Mutfak ve banyo tezgahı, merdiven, zemin ve duvar kaplama. Ölçü, kesim ve montaj.']
      : yol === 'iletisim' ? [iletisim(), 'Teklif ve iletişim', `${FIRMA.adres.join(', ')}. Telefon ve WhatsApp ${FIRMA.tel}.`]
      : [anaSayfa(), 'Bahçelievler mutfak ve banyo tezgahı', 'Bahçelievler, İstanbul. Ölçüye göre kuvars ve porselen mutfak ve banyo tezgahı. WhatsApp\'tan teklif alın.'];
    return { baslik: `${baslik} | ${FIRMA.ad}`, ozet, html: `${ust(r ? 'katalog' : yol)}<main id="icerik">${ic}</main>${alt()}` };
  }

  // Tarayıcıda çalışan kısım
  function bagla(kok, resimle = () => {}) {
    const $ = s => kok.querySelector(s);
    const formYaz = () => { const g = $('#gonder'); if (g) { $('#metin').textContent = mesaj(); g.href = wa(mesaj()); } };
    kok.addEventListener('click', e => {
      const ok = e.target.closest('[data-adim]');
      if (ok) {
        const l = [...kok.querySelectorAll('[data-v]')], n = l.length / 2, i = (l.findIndex(b => b.getAttribute('aria-pressed') === 'true') + +ok.dataset.adim + n) % n;
        l[i].click(); const s = l[0].parentElement, yari = l[n].offsetLeft - l[0].offsetLeft;
        // Seçilen taş ortaya gelsin; iki kopyadan yakın olanına git
        let x = l[i].offsetLeft - l[0].offsetLeft - (s.clientWidth - l[i].offsetWidth) / 2; if (x < 0 || x + yari - s.scrollLeft < s.scrollLeft - x) x += yari;
        s.dispatchEvent(new Event('bekle')); s.scrollTo({ left: x, behavior: 'smooth' }); return;
      }
      const a = e.target.closest('[data-ton],[data-mal],[data-renk],[data-is],[data-v]'); if (!a) return;
      const d = a.dataset;
      if (d.v) {
        const r = bul(d.v); kok.querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === d.v));
        $('#sahne').innerHTML = buyuk(r); resimle($('#sahne'));
        const l = $('#sahneAd a'); l.textContent = tam(r); l.href = url('renk-' + r.id);
        if (innerWidth <= 640) $('.raf').scrollIntoView({ block: 'end', behavior: 'smooth' }); // telefonda görsel ekranda kalsın
        return;
      }
      if (d.ton || d.mal) { Object.assign(F, { q: '', b: '', f: '', t: d.ton || '', mal: d.mal || '' }); }
      if (d.renk) T.renk = d.renk;
      if (d.is) T.is = d.is;
      ORTAM.sakla?.({ F, T });
    });
    const degis = e => {
      const [on, k] = e.target.id.split('_');
      if (on === 'f' && k in F) { F[k] = e.target.value; $('#sonuc').innerHTML = izgara(); resimle($('#sonuc')); }
      else if (on === 't' && k in T) { T[k] = e.target.value; formYaz(); } else return;
      ORTAM.sakla?.({ F, T });
    };
    kok.addEventListener('input', degis);
    kok.addEventListener('submit', e => { e.preventDefault(); });
    kok.addEventListener('reset', () => { for (const k in F) F[k] = ''; ORTAM.sakla?.({ F, T }); kok.querySelectorAll('#filtre option').forEach(o => o.defaultSelected = !o.value); const q = $('#f_q'); q.defaultValue = ''; $('#sonuc').innerHTML = izgara(); resimle($('#sonuc')); });
    // Taş sıraları kendiliğinden ve durmadan kayar. Fare üstündeyken bekler, dokununca birkaç saniye sonra devam eder.
    const kaydir = () => {
      if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
      for (const s of kok.querySelectorAll('.akan,.plakalar')) {
        if (!s.offsetWidth) continue;
        let x = 0, once = 0, bekle = 0, ustte = false;
        const dur = () => { bekle = performance.now() + 4000; };
        for (const o of ['pointerdown', 'touchstart', 'touchmove', 'wheel', 'bekle']) s.addEventListener(o, dur, { passive: true });
        s.addEventListener('pointerenter', e => { ustte = e.pointerType === 'mouse'; });
        s.addEventListener('pointerleave', () => { ustte = false; });
        const adim = t => {
          if (!s.isConnected) return;
          const yari = s.children[s.children.length / 2].offsetLeft - s.children[0].offsetLeft;
          if (ustte || t < bekle || s.querySelector(':focus-visible')) x = s.scrollLeft;
          else { x += Math.min(t - (once || t), 50) * .035; if (x >= yari) x -= yari; s.scrollLeft = x; }
          once = t; requestAnimationFrame(adim);
        };
        requestAnimationFrame(adim);
      }
    };
    return { kaydir, formYaz, yukle: d => { Object.assign(F, d?.F); Object.assign(T, d?.T); }, durum: () => ({ F, T }) };
  }
  return { sayfa, bagla, yollar: ['', 'katalog', 'hizmetler', 'iletisim', ...R.map(r => 'renk-' + r.id)], R };
}
if (typeof module !== 'undefined') module.exports = { kur, FIRMA };
