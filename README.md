# Company Profile: Rakit Digital

Website company profile dengan **React** dan **Tailwind CSS v4** (Vite). Halaman: **Home**, **About**, **Contact Us**.

> "Rakit Digital" dan seluruh isinya adalah contoh fiktif. Ganti di `src/data/company.js`.
> Teks Visi/Misi ada di `src/pages/About.jsx`; judul tab dan deskripsi ada di `index.html`.

## Menjalankan

Butuh Node.js 20.19+ atau 22.12+.

```bash
npm install      # sekaligus mengaktifkan git hooks
npm run dev      # buka alamat yang tampil, biasanya http://localhost:5173
npm run build    # hasil produksi di folder dist/
```

Setelah `npm install` pertama, commit `package-lock.json` di branch `dev`.

## Upload ke GitHub (pertama kali)

1. Di GitHub, buat repository **kosong** (tanpa README, .gitignore, atau license). Pilih **Public** jika memakai akun Free.
2. Buka **Settings > Pages**, pada **Source** pilih **GitHub Actions**.
3. Di folder project, ganti `USERNAME` dengan akun Anda:

```bash
npm install
git remote add origin https://github.com/USERNAME/company-profile.git
git push -u origin main
git push -u origin dev
git push origin --tags
```

Jika `npm install` membuat `package-lock.json`, commit file itu di `dev` setelah push pertama.
Website akan tampil di `https://USERNAME.github.io/company-profile/` setelah workflow selesai
(cek tab **Actions**). Jadikan `main` sebagai default branch di **Settings > General**.

## Alur kerja Git

| Branch | Fungsi | Pesan commit |
|---|---|---|
| `dev` | Tempat mengerjakan perubahan | Bebas (disarankan `feat:`, `fix:`, `docs:`) |
| `main` | Versi rilis, yang di-deploy | Hanya `v1.x` (`v1.0`, `v1.1`, `v1.12`) |

```bash
git switch dev
# ...ubah kode...
git add .
git commit -m "feat: tambah halaman layanan"
git push origin dev

npm run release -- v1.2          # ganti dengan nomor berikutnya
git push origin main v1.2
```

`release` menyalin isi `dev` ke `main` sebagai satu commit `v1.x`, lalu membuat tag.
Riwayat `main` tetap bersih dan rilis berikutnya tidak menimbulkan konflik.

**Jangan** memakai `git merge dev` di `main` atau tombol merge pull request. Fast-forward
akan membawa commit `dev` ke `main`, dan pesan bawaan GitHub tidak berformat `v1.x`.

## Penegakan aturan v1.x

Judul (baris pertama) commit harus tepat `v1.<angka>`. Keterangan boleh ditulis di isi pesan.

| Lapisan | Kapan | Sifat |
|---|---|---|
| `.githooks/commit-msg` | Saat commit di `main` | Mencegah, di komputer lokal |
| `.githooks/pre-push` | Saat push ke `main` | Mencegah, termasuk hasil fast-forward |
| GitHub Actions | Setelah push / saat pull request | Mendeteksi; deploy dibatalkan jika melanggar |

Hooks bisa dilewati (`--no-verify`, edit lewat web GitHub, atau komputer tanpa `npm install`),
dan GitHub Actions tidak membatalkan push yang sudah masuk. Untuk menolak di server:
**Settings > Rules > Rulesets > New branch ruleset**, targetkan `main`, aktifkan
*Block force pushes* dan *Restrict deletions*. Jika opsi **Restrict commit metadata**
tersedia di akun Anda, tambahkan syarat pada commit message dengan regex:

```
^v1\.[0-9]+(\r?\n|$)
```

Ketersediaan opsi ini bergantung pada paket/jenis akun GitHub.
