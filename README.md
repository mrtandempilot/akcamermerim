# Akça Mermer web sitesi

- `yayin/`: barındırmaya yüklenecek hazır site (HTML, CSS, JS, görseller).
- `src/`: sayfa içerikleri (`site.js`) ve görünüm (`site.css`).
- `colors.json`, `img/`: renk listesi ve görselleri.
- `build.js`: `node build.js` komutu `yayin/` klasörünü yeniden üretir.
- `extract.py`: renkleri marka kataloglarından çıkaran betik (katalog PDF'leri depoda yok).

Bir markayı kaldırmak için `src/site.js` içindeki `MARKALAR` listesinden satırını silip `node build.js` çalıştırın.
Ürün görselleri ilgili markalara aittir.
