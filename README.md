<div align="center">Portal Informasi & Company Profile P3MI
Website profil perusahaan dan informasi lowongan kerja luar negeri untuk calon Pekerja Migran Indonesia.
<p>
  <img src="https://img.shields.io/badge/Next.js-16.5.3-263B2D?logo=nextdotjs&logoColor=white" alt="Next.js 16.5.3" />
  <img src="https://img.shields.io/badge/React-19.3.1-263B2D?logo=react&logoColor=white" alt="React 19.3.1" />
  <img src="https://img.shields.io/badge/TypeScript-5-78836A?logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.3.3-B66B4E?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4.3.3" />
  <img src="https://img.shields.io/badge/Deployment-Vercel-111111?logo=vercel&logoColor=white" alt="Vercel" />
</p>
Static-first · Mobile-first · No applicant accounts · WhatsApp contact
</div>Daftar Isi
- Tentang Proyek
- Prinsip Produk
- Fitur Utama
- Arsitektur dan Teknologi
- Struktur Direktori
- Menjalankan Proyek Secara Lokal
- Environment Variables
- Mengelola Konten
- Validasi dan Quality Check
- Build dan Deployment
- Checklist Sebelum Publikasi
- Catatan Penting
Tentang Proyek
Portal Informasi & Company Profile P3MI adalah website publik yang dirancang untuk memperkenalkan perusahaan penempatan pekerja migran Indonesia, menyediakan informasi lowongan kerja luar negeri, dan membantu calon pekerja memperoleh informasi sebelum menghubungi perusahaan.

Website berfokus pada tiga hal:
1. Kredibilitas perusahaan melalui profil, legalitas, dan informasi kontak yang dapat diperiksa.
2. Kejelasan informasi pekerjaan melalui katalog lowongan, persyaratan, negara tujuan, serta status lowongan.
3. Akses komunikasi yang mudah dengan mengarahkan pengunjung ke kontak resmi perusahaan, terutama WhatsApp.
Website ini bukan portal lamaran kerja. Pengunjung tidak perlu membuat akun atau mengunggah dokumen. Seluruh konten diperbarui oleh developer berdasarkan informasi yang diberikan dan disetujui perusahaan.
Prinsip Produk
Prinsip	Penerapan
Informasi-first	Pengunjung dapat membaca profil, lowongan, prosedur, dan perlindungan PMI tanpa login.
Trust & transparency	Legalitas, informasi pekerjaan, biaya, dan kontak harus bersumber dari informasi yang telah diverifikasi.
Static-first	Konten disimpan dalam file TypeScript lokal dan dibangun menjadi halaman statis.
Developer-managed	Pembaruan konten dilakukan oleh developer, bukan melalui dashboard klien.
Mobile-first	Navigasi dan konten dirancang agar nyaman digunakan melalui smartphone.
Privacy-conscious	Website tidak mengumpulkan data pendaftaran atau dokumen pribadi calon pekerja.
Hal yang memang tidak disediakan
- Login dan registrasi calon pekerja.
- Tombol Lamar Cepat atau formulir lamaran daring.
- Unggah KTP, paspor, atau dokumen pribadi.
- Dashboard pelamar dan pelacakan lamaran.
- Dashboard admin atau CMS untuk klien.
- Database dan backend eksternal.
- Pembayaran online.
- Sinkronisasi lowongan otomatis dari SISKOP2MI.
- Halaman berita dan artikel.
Fitur Utama
1. Beranda
- Hero showcase interaktif dengan tiga tab untuk sorotan layanan, negara tujuan, dan edukasi perlindungan PMI.
- Ringkasan profil dan keunggulan perusahaan.
- Sorotan lowongan pilihan.
- Informasi negara tujuan.
- Ringkasan prosedur penempatan.
- Galeri dokumentasi pilihan.
- Informasi legalitas dan ajakan menghubungi perusahaan.
2. Profil Perusahaan
- Profil, sejarah, visi, misi, dan nilai perusahaan.
- Informasi layanan.
- Informasi legalitas dan tautan verifikasi yang telah dikonfirmasi.
3. Katalog dan Detail Lowongan
- Pencarian berdasarkan kata kunci.
- Filter negara, kategori, dan status.
- Pengurutan lowongan.
- Detail posisi, lokasi, gaji, kualifikasi, fasilitas, dan informasi relevan lainnya.
- Status Terbuka, Ditutup, atau Kedaluwarsa.
- Tanggal pembaruan dan masa berlaku.
- Tombol WhatsApp dengan pesan yang menyertakan konteks lowongan.
Lowongan yang masih berupa draft tidak ditampilkan kepada publik. Informasi hanya dipublikasikan setelah diperiksa dan disetujui perusahaan.
4. Eksplorasi Negara Tujuan
- Daftar negara tujuan yang telah dikonfirmasi perusahaan.
- Filter berdasarkan wilayah.
- Informasi umum dan budaya kerja.
- Ringkasan regulasi ketenagakerjaan yang relevan.
- Informasi KBRI/KJRI/KDEI sesuai negara tujuan.
- Tautan ke lowongan terkait.
5. Prosedur dan Persyaratan Penempatan
- Alur penempatan dalam sembilan tahapan.
- Dokumen atau keluaran yang relevan pada setiap tahap.
- Persyaratan umum dan persyaratan berdasarkan program.
- Penjelasan transparansi biaya dengan acuan regulasi yang relevan, termasuk Permen P2MI/BP2MI Nomor 17 Tahun 2025 sesuai hasil pemeriksaan dan penerapannya.
6. Simulasi Kesiapan Dokumen Awal
Checklist interaktif yang berjalan sepenuhnya di browser. Status checklist tidak dikirim atau disimpan ke server.

Fitur ini hanya membantu pengunjung meninjau kesiapan awal, bukan pengganti pemeriksaan dokumen oleh perusahaan atau instansi berwenang.
7. Perlindungan PMI
- Hak dan kewajiban pekerja migran.
- Edukasi pencegahan penipuan.
- Informasi perlindungan sebelum, selama, dan setelah bekerja.
- Tautan kanal bantuan dan pengaduan resmi.
8. Galeri Dokumentasi
- Filter berdasarkan kategori dan negara.
- Tampilan grid dan lightbox.
- Navigasi lightbox menggunakan keyboard.
- Caption dan tanggal kegiatan jika tersedia.
Catatan: Galeri keberangkatan dan kegiatan perusahaan hanya boleh memuat dokumentasi asli yang telah disetujui untuk dipublikasikan. Foto stok atau gambar AI tidak boleh digunakan seolah-olah merupakan bukti kegiatan perusahaan.
9. FAQ dan Kontak
- FAQ dengan pencarian langsung dan tujuh kategori topik.
- Informasi alamat, jam operasional, email, telepon, dan WhatsApp resmi.
- Tautan peta lokasi jika alamat telah dikonfirmasi.
- Floating WhatsApp yang mengarahkan pengunjung ke kontak perusahaan.
Peta Halaman
Route	Halaman	Isi utama
/	Beranda	Sorotan perusahaan, lowongan, negara tujuan, prosedur, dan galeri.
/tentang-kami	Tentang Kami	Profil, sejarah, visi-misi, layanan, dan legalitas.
/lowongan	Lowongan Kerja	Katalog, pencarian, filter, dan status lowongan.
/lowongan/[slug]	Detail Lowongan	Informasi pekerjaan dan CTA WhatsApp.
/negara-tujuan	Negara Tujuan	Eksplorasi negara berdasarkan wilayah.
/negara-tujuan/[slug]	Detail Negara	Informasi negara, budaya kerja, regulasi, dan perwakilan RI.
/prosedur-penempatan	Prosedur Penempatan	Sembilan tahapan, checklist dokumen, dan transparansi biaya.
/perlindungan-pmi	Perlindungan PMI	Hak pekerja, edukasi anti-penipuan, dan kanal bantuan.
/galeri	Galeri	Dokumentasi perusahaan dengan filter dan lightbox.
/faq	FAQ	Pertanyaan berdasarkan tujuh kategori.
/kontak	Kontak Kami	Kontak resmi, alamat, jam operasional, dan peta.
/kebijakan-privasi	Kebijakan Privasi	Penjelasan praktik privasi sesuai implementasi website.
Arsitektur dan Teknologi
Pendekatan arsitektur
Proyek menggunakan pendekatan static-first. Konten disimpan di dalam repository dan dirender menggunakan kemampuan static generation Next.js.
File data TypeScript/JSON
          │
          ▼
  Next.js App Router
          │
          ├── Static Site Generation (SSG)
          ├── generateStaticParams untuk halaman dinamis
          └── Client-side interaction untuk fitur interaktif
          │
          ▼
     Website statis
          │
          ▼
        Vercel
Tidak ada database, backend API, autentikasi, atau CMS eksternal. Pencarian, filter, tab, accordion, checklist, dan lightbox berjalan di sisi browser menggunakan data yang telah dibundel ke dalam website.
Stack teknologi
Bagian	Teknologi
Framework	Next.js 16.5.3 — App Router
UI Library	React 19.3.1
Bahasa	TypeScript 5
Styling	Tailwind CSS 4.3.3
Icon	Lucide React
Rendering	Static Site Generation (SSG) dan generateStaticParams
Image	next/image
Font	Lora dan DM Sans melalui next/font/google
Deployment	Vercel
Versi yang tercantum mengikuti spesifikasi proyek. package.json dan lockfile merupakan acuan akhir untuk versi dependency yang benar-benar terpasang.

Identitas visual
Website menggunakan pendekatan editorial corporate dengan fotografi natural, tipografi yang berkarakter, whitespace, dan komposisi halaman yang bervariasi.
Warna	Kode	Penggunaan
Forest Green	#263B2D	Warna identitas utama
Deep Green	#1F3327	Surface gelap dan interaksi
Muted Olive	#78836A	Aksen sekunder
Warm Ivory	#F7F4ED	Background utama
Sand Beige	#E8E1D5	Background sekunder
Terracotta	#B66B4E	Aksen terbatas
Charcoal	#292A26	Teks utama
Warna biru tidak digunakan sebagai warna identitas. Kontras teks dan komponen interaktif tetap perlu diperiksa agar mudah dibaca.
Struktur Direktori
src/
├── app/                         # Route dan halaman Next.js
│   ├── icon.svg                 # Ikon tab browser
│   ├── robots.ts                # Generator robots.txt
│   ├── sitemap.ts               # Generator sitemap.xml
│   ├── tentang-kami/
│   ├── lowongan/
│   │   └── [slug]/              # Detail lowongan
│   ├── negara-tujuan/
│   │   └── [slug]/              # Detail negara
│   ├── prosedur-penempatan/
│   ├── perlindungan-pmi/
│   ├── galeri/
│   ├── faq/
│   ├── kontak/
│   └── kebijakan-privasi/
│
├── components/
│   ├── countries/               # Kartu dan eksplorasi negara
│   ├── faq/                     # Pencarian dan accordion FAQ
│   ├── gallery/                 # Grid, filter, dan lightbox
│   ├── home/                    # Komponen beranda
│   ├── jobs/                    # Katalog dan detail lowongan
│   ├── layout/                  # Navbar, footer, dan layout
│   ├── procedures/              # Stepper prosedur penempatan
│   └── ui/                      # Komponen UI bersama
│
├── data/                        # Sumber data konten lokal
├── lib/                         # Helper, formatter, dan validasi
└── types/                       # Definisi tipe TypeScript

scripts/
└── validate-content.mjs         # Validasi konten sebelum build

public/
└── images/                      # Foto dan aset lokal
Struktur aktual dapat berkembang mengikuti implementasi. Pertahankan pemisahan antara data, komponen, helper, dan halaman agar proyek mudah dipelihara.
Menjalankan Proyek Secara Lokal
Prasyarat
- Node.js v20 atau versi yang memenuhi kebutuhan Next.js pada package.json.
- npm v10 atau versi yang kompatibel dengan lockfile proyek.
- Git (opsional, untuk version control).
Periksa versi yang terpasang:
node --version
npm --version
Instalasi
# 1. Masuk ke folder proyek
cd p3mi-company-profile

# 2. Pasang dependency
npm install

# 3. Jalankan development server
npm run dev
Buka alamat berikut di browser:
http://localhost:3000
Untuk menghentikan development server, tekan Ctrl + C pada terminal.
Environment Variables
Buat file .env.local di root project jika variabel berikut diperlukan.
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=
NEXT_PUBLIC_WHATSAPP_DISPLAY=
Variabel	Fungsi
NEXT_PUBLIC_SITE_URL	URL utama website untuk metadata, canonical URL, dan sitemap.
NEXT_PUBLIC_WHATSAPP_NUMBER	Nomor WhatsApp tujuan dalam format internasional, angka saja. Contoh format: 628xxxxxxxxxx.
NEXT_PUBLIC_WHATSAPP_DISPLAY	Format nomor WhatsApp yang ditampilkan kepada pengunjung.
Ketentuan nomor WhatsApp:
- Gunakan nomor resmi perusahaan yang telah dikonfirmasi.
- NEXT_PUBLIC_WHATSAPP_NUMBER tidak menggunakan +, spasi, atau tanda hubung.
- Jangan memasukkan nomor contoh sebagai nomor resmi.
- Jika nomor belum diatur, tombol WhatsApp harus menggunakan fallback ke halaman /kontak, sesuai implementasi aplikasi.
Jangan menyimpan password, token privat, atau secret key di variabel NEXT_PUBLIC_*. Variabel dengan awalan tersebut akan tersedia pada kode frontend.

Pastikan .env.local masuk ke .gitignore dan tidak ikut di-push ke repository publik.
Mengelola Konten
Seluruh konten diperbarui melalui file lokal di src/data/. Tidak ada dashboard admin atau CMS.
File	Konten yang dikelola
src/data/site-config.ts	Nama badan hukum, logo, kontak, WhatsApp, jam operasional, SIP3MI, NIB, dan URL verifikasi SISKOP2MI.
src/data/company.ts	Profil, sejarah, visi, misi, nilai, layanan, dan penjelasan legalitas.
src/data/jobs.ts	Lowongan, status, SIP2MI, kualifikasi, informasi pekerjaan, dan masa berlaku.
src/data/countries.ts	Negara tujuan, budaya kerja, regulasi, alamat perwakilan RI, dan sumber informasi.
src/data/procedures.ts	Sembilan tahapan penempatan, persyaratan, dan transparansi biaya.
src/data/protection.ts	Hak dan kewajiban PMI, edukasi anti-penipuan, serta kanal bantuan.
src/data/gallery.ts	Dokumentasi asli kegiatan perusahaan yang disetujui untuk publikasi.
src/data/faqs.ts	Pertanyaan dan jawaban berdasarkan kategori.
Alur pembaruan konten
1. Terima informasi atau materi dari perusahaan.
2. Periksa kelengkapan dan kebenaran informasi.
3. Minta persetujuan perusahaan sebelum publikasi.
4. Perbarui file data yang sesuai.
5. Tambahkan atau ganti aset di public/images/ jika diperlukan.
6. Jalankan validasi konten dan pemeriksaan lokal.
7. Jalankan build dan deployment ulang.
8. Periksa kembali halaman produksi setelah deployment.
Status lowongan
Status internal	Perilaku publik
draft	Tidak ditampilkan kepada pengunjung.
published	Dapat ditampilkan selama informasi dan masa berlaku masih valid.
closed	Ditampilkan sebagai lowongan yang sudah ditutup, jika konfigurasi mengizinkan.
expired	Ditandai kedaluwarsa dan tidak dipromosikan sebagai lowongan aktif.
Karena website menggunakan SSG, perubahan status tidak berjalan otomatis di server. Developer harus memperbarui data dan melakukan build/deployment ulang.
Aturan dokumentasi galeri
- Gunakan foto asli kegiatan perusahaan.
- Pastikan persetujuan publikasi telah diperoleh.
- Jangan gunakan foto stok atau gambar AI seolah-olah merupakan bukti keberangkatan.
- Samarkan atau hilangkan nomor identitas, paspor, tiket, dan data pribadi lainnya.
- Isi caption, tanggal, kategori, dan negara hanya jika informasinya benar.
Validasi dan Quality Check
Jalankan pemeriksaan berikut sebelum deployment.
Validasi konten
npm run validate:content
Skrip validasi digunakan untuk memeriksa integritas konten lokal, misalnya slug, masa berlaku, dan referensi gambar.

Untuk mode produksi ketat yang menolak entri pratinjau isReferencePreview=true:

macOS / Linux (Bash):
STRICT_VERIFIED_ONLY=true npm run validate:content
Windows PowerShell:
$env:STRICT_VERIFIED_ONLY="true"
npm run validate:content
Remove-Item Env:STRICT_VERIFIED_ONLY
Pemeriksaan kode
# TypeScript
npm run typecheck

# ESLint
npm run lint

# Production build
npm run build
Perintah npm run build menjalankan validasi konten melalui lifecycle prebuild, sesuai konfigurasi script di package.json.
Menjalankan hasil production secara lokal
npm run start
Jalankan perintah tersebut setelah production build berhasil.
Pemeriksaan browser
Sebelum publikasi, uji seluruh halaman dan interaksi menggunakan browser. Periksa:
- Tidak ada error kritis pada console.
- Tidak ada gambar atau tautan yang rusak.
- Navigasi desktop dan mobile berfungsi.
- Pencarian, filter, sorting, tab, accordion, dan checklist bekerja.
- Detail lowongan menampilkan data yang sesuai.
- Tombol WhatsApp menggunakan nomor resmi.
- Lightbox dapat dibuka dan ditutup menggunakan mouse, touchscreen, dan keyboard.
- Tidak ada konten yang keluar dari viewport.
Responsive Design
Website dirancang dengan pendekatan mobile-first dan harus diuji pada berbagai ukuran layar.
Perangkat / viewport	Resolusi pengujian
Small mobile	320 × 568
Android mobile	360 × 800
Smartphone standar	375 × 812
iPhone viewport	390 × 844
Large mobile	430 × 932
Small tablet	600 × 960
Tablet portrait	768 × 1024
Tablet landscape	1024 × 768
Laptop	1280 × 800
Desktop	1440 × 900
Large desktop	1920 × 1080
Standar responsif
- Tidak ada horizontal scrolling yang tidak diperlukan.
- Navbar berubah menjadi mobile navigation yang mudah digunakan.
- Kartu lowongan dan negara menyesuaikan jumlah kolom.
- Detail lowongan mudah dibaca tanpa tabel yang memaksa scrolling horizontal.
- Timeline berubah menjadi susunan vertikal pada layar kecil.
- Galeri dan lightbox menyesuaikan viewport.
- Tombol memiliki area sentuh yang nyaman, idealnya minimal 44 × 44 CSS pixels.
- Ukuran teks, jarak, gambar, dan komposisi berubah secara proporsional.
- Informasi penting tidak hanya tersedia melalui hover.
Uji juga orientasi portrait dan landscape, keyboard navigation, serta zoom browser hingga 200%.
Build dan Deployment
1. Persiapan repository GitHub
Buat repository baru di GitHub. Jika file README.md sudah tersedia di project lokal, tidak perlu membuat README tambahan melalui GitHub.

Jalankan perintah berikut dari root project:
git init
git add .
git commit -m "Initial commit: P3MI company profile website"
git branch -M main
git remote add origin https://github.com/<username-github>/<nama-repository>.git
git push -u origin main
Ganti <username-github> dan <nama-repository> dengan informasi repository Anda.

Jika remote origin sudah pernah ditambahkan, periksa dengan git remote -v dan jangan menjalankan git remote add origin kembali.
2. Deploy ke Vercel
1. Buka Vercel dan masuk menggunakan akun GitHub.
2. Pilih Add New → Project.
3. Import repository website dari GitHub.
4. Pastikan framework terdeteksi sebagai Next.js.
5. Periksa Build Command dan Output Settings. Gunakan konfigurasi Next.js yang sesuai; jangan mengubah output menjadi static export jika aplikasi masih memakai fitur yang memerlukan server output.
6. Tambahkan environment variables jika konfigurasi sudah tersedia.
7. Jalankan deployment.
8. Periksa website pada URL deployment yang diberikan Vercel.
9. Hubungkan custom domain perusahaan setelah domain dan DNS siap.
Setiap push ke branch yang terhubung dapat memicu deployment otomatis sesuai pengaturan Vercel.
3. Setelah deployment
- Periksa halaman utama dan seluruh route.
- Pastikan metadata dan sitemap menggunakan domain produksi.
- Pastikan nomor WhatsApp benar.
- Periksa gambar dan link eksternal.
- Uji tampilan mobile dan desktop.
- Pastikan tidak ada placeholder atau data demonstrasi yang tampil sebagai informasi resmi.
Checklist Sebelum Publikasi
Gunakan checklist ini sebelum website diumumkan kepada publik.
Identitas dan legalitas
- [ ] Nama badan hukum telah dikonfirmasi.
- [ ] Logo resmi telah diberikan.
- [ ] Dokumen perizinan telah diperiksa.
- [ ] Nomor dan status izin tidak dikarang.
- [ ] Tautan verifikasi resmi telah diuji.
Informasi perusahaan
- [ ] Sejarah, visi, dan misi telah disetujui.
- [ ] Alamat kantor benar.
- [ ] Nomor WhatsApp dan telepon benar.
- [ ] Email dan media sosial benar.
- [ ] Jam operasional telah dikonfirmasi.
Lowongan dan negara tujuan
- [ ] Setiap lowongan berasal dari informasi resmi perusahaan.
- [ ] Gaji, kualifikasi, kuota, dan fasilitas telah dikonfirmasi.
- [ ] Informasi SIP2MI terkait telah diperiksa jika relevan.
- [ ] Status dan masa berlaku lowongan benar.
- [ ] Negara tujuan telah dikonfirmasi perusahaan.
- [ ] Informasi regulasi dan biaya telah ditinjau.
Dokumentasi dan privasi
- [ ] Foto galeri merupakan dokumentasi asli.
- [ ] Persetujuan publikasi telah diperoleh.
- [ ] Tidak ada dokumen atau identitas pribadi yang terlihat.
- [ ] Kebijakan privasi sesuai implementasi aktual.
Teknis
- [ ] Validasi konten berhasil.
- [ ] TypeScript check berhasil.
- [ ] ESLint berhasil.
- [ ] Production build berhasil.
- [ ] Seluruh halaman diuji.
- [ ] Tampilan mobile dan desktop diperiksa.
- [ ] WhatsApp mengarah ke nomor resmi.
- [ ] Tidak ada broken link atau gambar.
- [ ] Domain dan metadata produksi benar.
Catatan Penting
1. Pembaruan konten memerlukan deployment ulang
Karena semua konten disimpan secara lokal dan website menggunakan SSG, perubahan pada lowongan, negara tujuan, galeri, kontak, atau informasi perusahaan perlu diikuti proses build dan deployment ulang.
2. Legalitas dan informasi pekerjaan harus diverifikasi
Informasi website bukan pengganti dokumen resmi, perjanjian kerja, atau konfirmasi dari instansi berwenang. Periksa kembali status perizinan, ketentuan biaya, persyaratan negara tujuan, serta kanal pengaduan sebelum informasi dipublikasikan.
3. Kontak bantuan pemerintah perlu diperiksa
Nomor bantuan atau pengaduan yang tersimpan dalam src/data/protection.ts harus diverifikasi kembali melalui kanal resmi sebelum dipublikasikan. Jangan menganggap nomor yang tercantum di data lama selalu aktif.
4. Placeholder tidak boleh menjadi informasi publik
Data contoh hanya digunakan untuk pengembangan dan preview. Sebelum production build, pastikan seluruh placeholder, data ilustrasi, dan dokumentasi sementara telah dihapus atau disembunyikan.
<div align="center">Built for clarity, credibility, and access to trusted information.

Portal Informasi & Company Profile P3MI
</div>
