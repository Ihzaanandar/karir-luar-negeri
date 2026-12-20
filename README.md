# Portal Informasi & Company Profile P3MI

Website Company Profile dan Informasi Lowongan Kerja Luar Negeri untuk Perusahaan Penempatan Pekerja Migran Indonesia (P3MI), dibangun dengan arsitektur **static-first** menggunakan **Next.js App Router**, **React**, **TypeScript**, **Tailwind CSS**, dan **Lucide React**.

---

## Ringkasan Fitur & Arsitektur

- **Static-First dengan Data Lokal:** Seluruh konten dikelola melalui file TypeScript di `src/data/` dan di-render statis (`SSG` & `generateStaticParams`), tanpa backend API, sistem autentikasi, CMS, ataupun database eksternal.
- **Tanpa Pengumpulan Data Pelamar:** Tidak ada fitur login, registrasi akun, formulir lamaran daring, unggah KTP/paspor, pembayaran online, atau pelacakan lamaran.
- **Komponen Interaktif Client-Side:**
  - **Hero Showcase 3-Tab:** Sorotan interaktif untuk konsultasi terbuka, 5 negara tujuan, dan edukasi perlindungan PMI.
  - **Katalog & Sorotan Lowongan:** Pencarian kata kunci, filter negara/kategori/status (`Terbuka`, `Ditutup`, `Kedaluwarsa`), sortir, serta sorotan posisi langsung.
  - **Eksplorasi Negara Tujuan:** Filter wilayah dan panel informasi budaya kerja, regulasi ketenagakerjaan, serta alamat KBRI/KDEI.
  - **Alur Penempatan Interaktif (9 Tahapan):** Stepper interaktif lengkap dengan dokumen keluaran tiap tahap dan transparansi biaya mengacu pada **Permen P2MI/BP2MI Nomor 17 Tahun 2025**.
  - **Simulasi Kesiapan Dokumen Awal:** Checklist interaktif 100% di browser tanpa menyimpan data pengguna.
  - **Galeri Dokumentasi & Lightbox:** Filter kategori/negara dan pratinjau foto keyboard-accessible (hanya menampilkan dokumentasi asli perusahaan yang telah disetujui).
  - **FAQ dengan Pencarian Langsung:** Filter 7 kategori topik dan pencarian kata kunci.

> **Penting untuk Pengelola:** Karena website menggunakan Static Site Generation (SSG) tanpa database, **setiap pembaruan status lowongan, penambahan foto galeri, atau perubahan kontak wajib diikuti build dan deployment ulang** agar tampil di produksi.

---

## Teknologi yang Digunakan

- **Framework:** Next.js `16.5.3` (App Router, Turbopack, `next/image`, `next/font/google`)
- **UI & Styling:** React `19.3.1`, TypeScript `^5`, Tailwind CSS `4.3.3`, Lucide React
- **Tipografi & Palet:** Lora & DM Sans · Forest Green (`#263B2D`), Deep Green (`#1F3327`), Warm Ivory (`#F7F4ED`), Sand Beige (`#E8E1D5`), Terracotta (`#B66B4E`)

---

## Struktur Proyek

```text
src/
  app/                        # Halaman & App Router routes (/, /tentang-kami, /lowongan, dll.)
    icon.svg                  # Ikon merek pada tab browser
    robots.ts                 # Generator /robots.txt
    sitemap.ts                # Generator /sitemap.xml (otomatis mengecualikan lowongan draft)
  components/
    countries/                # Kartu & eksplorasi negara tujuan
    faq/                      # Pencarian & accordion FAQ
    gallery/                  # Grid galeri & filter
    home/                     # Hero showcase, featured jobs, country switcher, checklist
    jobs/                     # Katalog, search/filter, dan kartu lowongan
    layout/                   # Navbar, Footer, PageHeader, FloatingWhatsApp, ScrollProgress
    procedures/               # Stepper 9 tahapan penempatan
    ui/                       # StatusBadge, Accordion, Lightbox, Breadcrumb, Reveal, EmptyState
  data/                       # Sumber data lokal utama
  lib/                        # Helper WhatsApp, SEO/JSON-LD, validasi konten, formatter
  types/                      # Definisi TypeScript
scripts/
  validate-content.mjs        # Skrip validasi pra-build
public/
  images/                     # Aset foto lokal & ikon
```

---

## Menjalankan di Lingkungan Lokal

Prasyarat: **Node.js v20+** dan **npm v10+**.

```bash
# 1. Pasang dependensi
npm install

# 2. Jalankan server pengembangan
npm run dev
```

Buka `http://localhost:3000` di browser.

### Environment Variables (`.env.local` atau Dashboard Vercel)

```env
NEXT_PUBLIC_SITE_URL=https://domain-resmi-perusahaan.co.id
NEXT_PUBLIC_WHATSAPP_NUMBER=628xxxxxxxxxx
NEXT_PUBLIC_WHATSAPP_DISPLAY=+62 8xx-xxxx-xxxx
```

- Jika `NEXT_PUBLIC_WHATSAPP_NUMBER` belum diisi, tombol WhatsApp tidak akan membuat tautan palsu dan otomatis mengarahkan pengunjung ke `/kontak`.

---

## Daftar Halaman

| Route | Halaman |
|---|---|
| `/` | Beranda |
| `/tentang-kami` | Profil Perusahaan, Visi-Misi & Dossier Legalitas |
| `/lowongan` | Katalog Lowongan Kerja Luar Negeri |
| `/lowongan/[slug]` | Detail Lowongan Kerja (`generateStaticParams`) |
| `/negara-tujuan` | Eksplorasi Negara Tujuan Penempatan |
| `/negara-tujuan/[slug]` | Detail Negara Tujuan & Perwakilan RI |
| `/prosedur-penempatan` | Prosedur 9 Tahapan, Persyaratan & Transparansi Biaya |
| `/perlindungan-pmi` | Perlindungan PMI, Pencegahan Penipuan & Pengaduan Resmi |
| `/galeri` | Galeri Dokumentasi Asli Perusahaan & Lightbox |
| `/faq` | Tanya Jawab (FAQ) |
| `/kontak` | Kontak Resmi Perusahaan |
| `/kebijakan-privasi` | Kebijakan Privasi |

---

## Panduan Pembaruan Konten

| File | Apa yang Dikelola |
|---|---|
| `src/data/site-config.ts` | Nama badan hukum, kontak, WhatsApp, jam operasional, SIP3MI, NIB, dan URL verifikasi SISKOP2MI |
| `src/data/company.ts` | Profil ringkas, sejarah, visi & misi, nilai, layanan, dan penjelasan SIP3MI/SIP2MI |
| `src/data/jobs.ts` | Daftar lowongan (`draft`, `published`, `closed`, `expired`), SIP2MI, kualifikasi, dan masa berlaku |
| `src/data/countries.ts` | Panduan negara tujuan, budaya kerja, regulasi, alamat KBRI/KDEI, dan sumber resmi |
| `src/data/procedures.ts` | 9 tahapan penempatan, persyaratan umum, dan transparansi biaya |
| `src/data/protection.ts` | Hak & kewajiban PMI, ciri penipuan, serta kontak resmi KP2MI (`0800-1000`, `0811-8080-141`) |
| `src/data/gallery.ts` | Foto dokumentasi asli kegiatan perusahaan (dilarang memakai foto stok/AI) |
| `src/data/faqs.ts` | Daftar pertanyaan dan jawaban per kategori |

---

## Skrip Validasi, Build & Kualitas Kode

```bash
# Validasi integritas data lokal (slug unik, masa berlaku, gambar lokal, HTTPS)
npm run validate:content

# Validasi mode produksi ketat (menolak entri pratinjau isReferencePreview=true)
# STRICT_VERIFIED_ONLY=true npm run validate:content

# TypeScript type-checking
npm run typecheck

# ESLint
npm run lint

# Production build (otomatis menjalankan validate:content melalui prebuild)
npm run build

# Jalankan server produksi lokal
npm run start
```

---

## Panduan Publish ke GitHub & Deploy ke Vercel

### 1. Push Kode ke GitHub
Buat repository baru di GitHub (tanpa mencentang *Initialize with README* karena `README.md` sudah tersedia), lalu jalankan di folder proyek:

```bash
git init
git add .
git commit -m "Initial commit: P3MI corporate & job information website"
git branch -M main
git remote add origin https://github.com/<username-github>/<nama-repo>.git
git push -u origin main
```

### 2. Deploy Live ke Vercel
1. Buka [vercel.com](https://vercel.com) dan login menggunakan akun GitHub Anda.
2. Pilih **Add New -> Project**, lalu **Import** repository GitHub yang baru dibuat.
3. Pertahankan pengaturan default **Next.js** (`npm run build` otomatis menjalankan `prebuild` validasi konten).
4. Tambahkan **Environment Variables** (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_WHATSAPP_DISPLAY`) bila sudah siap.
5. Klik **Deploy** — dalam ~1 menit website akan memiliki URL publik HTTPS (`https://<nama-proyek>.vercel.app`) dan dapat dihubungkan ke custom domain perusahaan.

---

## Checklist Sebelum Rilis Komersial Penuh
- [ ] Lengkapi `legalEntityName`, `sip3miNumber`, `nib`, `address`, `phone`, `email`, dan ubah `verificationStatus: "verified"` di `src/data/site-config.ts`.
- [ ] Konfigurasi `NEXT_PUBLIC_WHATSAPP_NUMBER` & `NEXT_PUBLIC_SITE_URL` di Vercel.
- [ ] Perbarui lowongan resmi di `src/data/jobs.ts` dengan nomor `sip2miNumber` terverifikasi dan `isReferencePreview: false`.
- [ ] Konfirmasi `programConfirmedByCompany: true` untuk negara penempatan aktif di `src/data/countries.ts`.
- [ ] Tambahkan foto dokumentasi asli perusahaan yang telah disetujui ke `public/images/gallery/` dan `src/data/gallery.ts`.
