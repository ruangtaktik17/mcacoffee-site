# MCA Coffee — Official Landing

Situs statis (HTML, CSS, JS biasa) untuk mcacoffee.id. Tanpa proses build.

## Struktur
- `index.html`: halaman (3 tampilan: Beranda, Belanja, Layanan & B2B)
- `css/style.css`: gaya
- `js/app.js`: katalog biji, keranjang, checkout, form layanan
- `js/katalog.js` dan `js/katalog-data.js`: katalog Manual Brew & Perlengkapan (42 produk) dan Menu Kedai
- `css/katalog.css`: gaya katalog dan Menu Kedai
- `images/`: foto katalog (sementara, dari listing marketplace; ganti dengan foto asli MCA)
- `js/logo3d.js`: logo 3D di hero (three.js dari CDN)

## Pasang di Cloudflare Pages
1. Buat repo GitHub dan unggah isi folder ini.
2. Cloudflare, Workers & Pages, Create, Pages, Connect to Git, pilih repo.
3. Build command: kosong. Build output directory: `/` (akar).
4. Setelah terbit, tambahkan Custom domain `mcacoffee.id` dan `www.mcacoffee.id`.

## Arahkan domain dari Rumahweb
1. Tambahkan `mcacoffee.id` ke Cloudflare (paket gratis). Cloudflare memberi dua nameserver.
2. Di area klien Rumahweb, ubah nameserver domain ke dua nameserver itu.
3. Tunggu aktif (beberapa menit sampai beberapa jam), lalu pastikan HTTPS aktif.

## Yang masih perlu diisi
- `WA_NUMBER` di `js/app.js` (nomor WhatsApp admin pusat)
- Foto asli produk, dan harga resmi untuk produk turunan
