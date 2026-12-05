# Form Order Video — Digitalin (Vercel)

Proyek ini sudah dimigrasikan dari Google Apps Script ke format statis + Serverless Function agar bisa langsung di-deploy ke **Vercel** tanpa error iframe/Apps Script.

## Struktur File
- `index.html` — Halaman Form Order Video (Apple-style stacking cards + kalkulator harga + modal QRIS + kirim ke WhatsApp).
- `api/order.js` — Vercel Serverless Function (`POST /api/order`) untuk menyimpan/meneruskan data order secara non-blocking.
- `vercel.json` — Konfigurasi Vercel & security headers.
- `package.json` — Metadata proyek Node ESM untuk Vercel function.

## Cara Deploy ke Vercel

### Opsi 1: Lewat GitHub (Paling Mudah)
1. Push folder ini ke repository GitHub baru.
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → pilih repo tersebut.
3. Framework Preset: **Other** (biarkan default, tidak perlu build command).
4. Klik **Deploy**.

### Opsi 2: Lewat Vercel CLI
Jalankan di terminal folder proyek:
```bash
npx vercel
```
Untuk deploy production:
```bash
npx vercel --prod
```

## (Opsional) Tetap Simpan Order ke Google Sheet
Karena UI-nya sekarang di-host di Vercel, Google Apps Script hanya perlu dipakai sebagai **endpoint database** (`doPost`) kalau masih ingin mencatat order ke Google Sheet:
1. Di Google Apps Script lama Anda, pastikan sudah di-deploy sebagai Web App (`Execute as: Me`, `Who has access: Anyone`).
2. Salin URL `/exec` dari Google Apps Script tersebut.
3. Di dashboard Vercel → **Project Settings** → **Environment Variables**, tambahkan:
   - Name: `GOOGLE_SCRIPT_WEBHOOK_URL`
   - Value: `https://script.google.com/macros/s/XXXX/exec`
4. Redeploy Vercel. Jika variable ini tidak diisi, form tetap berjalan normal dan langsung mengarahkan user ke WhatsApp.
