# Punggs Cdn

Uploader + CDN bertema **neon brutal**. Jalan di **Vercel**, file & config disimpan di **GitHub**.

Fitur: 17 preset tema + 6 gaya UI, logo bisa gambar/URL, upload foto/video/audio/dokumen/JSON/ZIP, link CDN permanen (`/f/nama`), API upload, dokumentasi (`/docs`), dan dashboard admin (`/admin`) buat ubah nama web, kontak, tema, layout, CSS, serta kelola file.

## Deploy cepat
1. Buat repo GitHub **data** (private, centang README). Contoh: `punggs-cdn-data`.
2. Buat fine-grained token: hanya repo data, `Contents: Read and write`.
3. Push folder ini ke repo GitHub **kode** terpisah, lalu import ke Vercel (Framework: Other).
4. Isi Environment Variables (lihat `.env.example`): `GH_TOKEN`, `GH_REPO`, `ADMIN_PASSWORD` (opsional: `GH_BRANCH`, `SESSION_SECRET`, `UPLOAD_API_KEY`).
5. Deploy, lalu buka `/admin`.

## Catatan penting
- Maks file **100 MB**. File >3 MB dipotong otomatis per 3 MB (batas request Vercel), disimpen sebagai bagian di GitHub, lalu disatuin saat diakses.
- GitHub membatasi ~500 commit/jam, jadi 1 file 100 MB (34 bagian) menghabiskan sebagian jatah itu.
- Pakai repo data terpisah, kalau tidak Vercel akan redeploy tiap ada upload.
- Repo data bisa membengkak kalau banyak upload. Hapus file lewat admin secara berkala.
- File upload disajikan dengan CSP sandbox + `nosniff` biar aman dari script nakal.

## Struktur
```
api/        upload, file, files, config, login (+ _lib)
public/     index, admin, docs, assets/
vercel.json rewrite /f/:name -> /api/file
```
Jalan lokal: `npm i -g vercel && vercel dev`.

Kontak: wa.me/6282125774233 | t.me/CsPunggs
