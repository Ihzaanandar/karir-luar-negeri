import type { JobListing } from "@/types/job";

/**
 * Daftar Lowongan Kerja Luar Negeri.
 *
 * ATURAN PUBLIKASI:
 * - Item dengan `publicationStatus: "draft"` TIDAK PERNAH ditampilkan ke publik.
 * - Item dengan `isReferencePreview: true` adalah contoh struktur data untuk
 *   memverifikasi pencarian, filter, dan tampilan detail sebelum SIP2MI resmi
 *   perusahaan diterbitkan. Item ini ditandai eksplisit pada UI dan tidak
 *   menghasilkan JobPosting JSON-LD.
 * - Ketika lowongan resmi perusahaan tersedia, isi `sip2miNumber`, set
 *   `isReferencePreview: false`, perbarui `lastVerifiedAt` & `validUntil`, lalu
 *   jalankan `npm run validate:content` sebelum build & deployment ulang.
 */
export const jobListings: JobListing[] = [
  {
    id: "job-ref-jp-01",
    slug: "operator-manufaktur-komponen-industri-jepang",
    title: "Operator Manufaktur Komponen Industri",
    countrySlug: "jepang",
    country: "Jepang",
    location: "Prefektur Aichi (Menunggu Konfirmasi Job Order)",
    category: "Manufaktur",
    salary: null,
    salaryRangeText: "Mengacu upah minimum prefektur setempat (menunggu kontrak resmi)",
    currency: "JPY",
    salaryPeriod: "bulan",
    positions: null,
    genderRequirement: "Terbuka sesuai kualifikasi fisik posisi",
    ageRange: "20 – 32 tahun",
    education: "Minimal SMA / SMK Sederajat",
    experience: "Diutamakan memiliki pengalaman manufaktur; terbuka bagi lulusan baru setelah pelatihan",
    languageRequirement: "Bahasa Jepang setara JLPT N4 / JFT-Basic A2",
    qualification: "SMA/SMK, Bahasa Jepang N4/JFT-A2, sehat jasmani & rohani",
    description:
      "Contoh struktur informasi lowongan sektor manufaktur di Jepang. Posisi ini mencakup pengoperasian mesin produksi, pemeriksaan kualitas dasar komponen, serta penerapan standar keselamatan kerja (K3) di lingkungan pabrik.",
    responsibilities: [
      "Mengoperasikan mesin produksi sesuai standar operasional prosedur (SOP) perusahaan.",
      "Melakukan pemeriksaan visual kualitas produk dan mencatat hasil produksi harian.",
      "Menjaga kebersihan serta ketertiban area kerja (prinsip 5S).",
      "Mematuhi seluruh instruksi keselamatan dan kesehatan kerja.",
    ],
    qualificationsList: [
      "Warga Negara Indonesia berusia minimal 20 tahun dan maksimal 32 tahun.",
      "Lulusan SMA/SMK atau sederajat (diutamakan jurusan teknik mesin/otomotif/listrik).",
      "Memiliki sertifikat kemampuan bahasa Jepang minimal JLPT N4 atau JFT-Basic A2.",
      "Sehat jasmani dan rohani berdasarkan pemeriksaan medis resmi.",
      "Memperoleh izin tertulis dari orang tua atau wali/pasangan.",
    ],
    facilities: [
      "Fasilitas mengikuti ketentuan resmi dalam Perjanjian Kerja yang telah diverifikasi.",
      "Kepesertaan asuransi kesehatan dan ketenagakerjaan sesuai hukum Jepang.",
      "Pendampingan orientasi awal sebelum dan sesudah kedatangan.",
    ],
    workingHours: "8 jam per hari / 40 jam per minggu (sesuai hukum ketenagakerjaan Jepang)",
    contractDuration: "Menunggu konfirmasi kontrak resmi (umumnya 1–3 tahun dapat diperpanjang)",
    placementCostInfo:
      "Rincian komponen biaya penempatan mengacu pada Permen P2MI/BP2MI No. 17 Tahun 2025 dan wajib dicantumkan secara tertulis dalam Perjanjian Penempatan sebelum pendaftaran resmi.",
    documents: [
      "e-KTP dan Kartu Keluarga (KK) asli yang sinkron dengan data Dukcapil",
      "Akta Kelahiran dan Ijazah pendidikan terakhir",
      "Surat Izin Keluarga bermeterai",
      "SKCK untuk keperluan kerja luar negeri",
      "Paspor RI yang masih berlaku (bila sudah memiliki)",
      "Sertifikat kemampuan bahasa & keterampilan sesuai ketentuan skema",
    ],
    sip2miNumber: null,
    validUntil: "2027-06-30",
    lastVerifiedAt: "2026-12-20",
    publishedAt: "2026-12-20",
    publicationStatus: "published",
    recruitmentStatus: "terbuka",
    isReferencePreview: true,
  },
  {
    id: "job-ref-tw-01",
    slug: "perawat-lansia-institusi-panti-taiwan",
    title: "Perawat Lansia Institusi / Panti",
    countrySlug: "taiwan",
    country: "Taiwan",
    location: "Kota Taipei & New Taipei (Menunggu Konfirmasi Job Order)",
    category: "Kesehatan & Caregiver",
    salary: null,
    salaryRangeText: "Mengacu standar upah minimum sektor formal Taiwan",
    currency: "TWD",
    salaryPeriod: "bulan",
    positions: null,
    genderRequirement: "Terbuka sesuai kebutuhan fasilitas perawatan",
    ageRange: "21 – 38 tahun",
    education: "Minimal SMP / SMA / SMK Kesehatan",
    experience: "Diutamakan memiliki pengalaman atau sertifikat pelatihan caregiver",
    languageRequirement: "Pelatihan Bahasa Mandarin dasar sebelum keberangkatan",
    qualification: "Usia 21–38 tahun, siap pelatihan Mandarin & sertifikasi caregiver",
    description:
      "Contoh struktur informasi lowongan perawatan lansia pada institusi resmi di Taiwan. Pekerjaan berfokus pada pendampingan aktivitas harian penghuni panti, pemantauan kondisi kenyamanan, dan koordinasi dengan tenaga perawat medis.",
    responsibilities: [
      "Membantu aktivitas harian penghuni lansia (mobilitas, makan, kebersihan diri).",
      "Menjaga kebersihan kamar, tempat tidur, serta perlengkapan perawatan.",
      "Melaporkan perubahan kondisi fisik atau kebutuhan penghuni kepada perawat penanggung jawab.",
      "Menerapkan prosedur keselamatan pasien dan pencegahan cedera kerja.",
    ],
    qualificationsList: [
      "Usia 21 hingga 38 tahun pada saat proses administrasi.",
      "Memiliki kesabaran, ketelitian, serta kesiapan fisik untuk mendampingi lansia.",
      "Bersedia mengikuti pelatihan bahasa Mandarin dan pembekalan teknis perawatan.",
      "Lulus pemeriksaan kesehatan lengkap sesuai standar imigrasi Taiwan.",
    ],
    facilities: [
      "Asuransi Kesehatan Nasional Taiwan (NHI) dan asuransi tenaga kerja.",
      "Ketentuan tempat tinggal dan konsumsi diatur jelas dalam kontrak kerja resmi.",
    ],
    workingHours: "Sistem shift sesuai Undang-Undang Standar Ketenagakerjaan Taiwan",
    contractDuration: "Menunggu konfirmasi kontrak resmi (umumnya hingga 3 tahun)",
    placementCostInfo:
      "Pembebanan komponen biaya mengacu pada ketentuan Permen P2MI/BP2MI No. 17 Tahun 2025 serta rincian resmi pada Perjanjian Penempatan.",
    documents: [
      "e-KTP, Kartu Keluarga, Akta Kelahiran, dan Ijazah terakhir",
      "Surat Izin Keluarga yang sah",
      "SKCK dan Paspor yang masih berlaku",
      "Sertifikat pelatihan kompetensi caregiver (bila dipersyaratkan)",
    ],
    sip2miNumber: null,
    validUntil: "2027-06-30",
    lastVerifiedAt: "2026-12-20",
    publishedAt: "2026-12-20",
    publicationStatus: "published",
    recruitmentStatus: "terbuka",
    isReferencePreview: true,
  },
  {
    id: "job-ref-kr-01",
    slug: "staf-pengolahan-makanan-dan-kemasan-korea-selatan",
    title: "Staf Pengolahan Makanan & Kemasan",
    countrySlug: "korea-selatan",
    country: "Korea Selatan",
    location: "Provinsi Gyeonggi (Informasi Referensi Skema)",
    category: "Manufaktur",
    salary: null,
    salaryRangeText: "Mengacu standar upah minimum nasional Korea Selatan",
    currency: "KRW",
    salaryPeriod: "bulan",
    positions: null,
    genderRequirement: "Terbuka sesuai syarat skema resmi",
    ageRange: "18 – 39 tahun",
    education: "Minimal SMA / Sederajat",
    experience: "Tidak wajib, melalui seleksi dan ujian resmi",
    languageRequirement: "Lulus ujian Bahasa Korea sesuai skema penempatan",
    qualification: "Usia 18–39 tahun, mengikuti jalur resmi pemerintah/skema terdaftar",
    description:
      "Contoh struktur informasi pekerjaan sektor pengolahan makanan dan pengemasan industri. Sebagai catatan edukatif, penempatan sektor manufaktur reguler ke Korea Selatan umumnya dilaksanakan melalui skema resmi antarpemerintah (G-to-G EPS).",
    responsibilities: [
      "Menjalankan proses sortasi, pengolahan bahan pangan, dan pengemasan higienis.",
      "Mematuhi standar sanitasi pabrik serta aturan keselamatan mesin.",
      "Melakukan pencatatan stok bahan dan hasil kemasan sesuai arahan supervisor.",
    ],
    qualificationsList: [
      "Memenuhi batas usia dan persyaratan resmi skema penempatan yang berlaku.",
      "Memiliki kemampuan bahasa Korea dasar dan kelulusan uji kelayakan resmi.",
      "Tidak buta warna serta lulus pemeriksaan kesehatan menyeluruh.",
    ],
    facilities: [
      "Perlindungan jaminan sosial pekerja sesuai hukum Korea Selatan.",
      "Akses layanan perlindungan konsuler melalui KBRI Seoul.",
    ],
    workingHours: "Sesuai ketentuan kontrak kerja dan undang-undang ketenagakerjaan Korea Selatan",
    contractDuration: "Mengikuti ketentuan skema resmi yang berlaku",
    placementCostInfo:
      "Skema G-to-G diselenggarakan secara resmi melalui instansi pemerintah (KP2MI) dengan struktur biaya transparan yang dipublikasikan secara resmi.",
    documents: [
      "e-KTP, KK, dan Ijazah asli",
      "Sertifikat kelulusan ujian bahasa resmi (bila skema G-to-G)",
      "Hasil Medical Check-Up, SKCK, dan Paspor",
    ],
    sip2miNumber: null,
    validUntil: "2027-05-31",
    lastVerifiedAt: "2026-12-20",
    publishedAt: "2026-12-18",
    publicationStatus: "published",
    recruitmentStatus: "seleksi",
    isReferencePreview: true,
  },
  {
    id: "job-ref-my-closed",
    slug: "teknisi-konstruksi-sipil-malaysia",
    title: "Teknisi Konstruksi Sipil & Bangunan",
    countrySlug: "malaysia",
    country: "Malaysia",
    location: "Selangor (Contoh Status Ditutup)",
    category: "Konstruksi",
    salary: null,
    salaryRangeText: "Mengacu upah minimum sektor konstruksi Malaysia",
    currency: "MYR",
    salaryPeriod: "bulan",
    positions: null,
    genderRequirement: "Sesuai spesifikasi teknis proyek",
    ageRange: "21 – 42 tahun",
    education: "Minimal SMP / SMK Teknik Bangunan",
    experience: "Berpengalaman di bidang konstruksi bangunan minimal 1 tahun",
    languageRequirement: "Bahasa Melayu / Indonesia komunikatif",
    qualification: "Berpengalaman konstruksi sipil, lulus uji keselamatan kerja",
    description:
      "Contoh entri lowongan dengan status 'Ditutup' untuk menunjukkan transparansi penutupan kuota perekrutan. Posisi ini tidak lagi menerima pendaftaran baru.",
    responsibilities: [
      "Melaksanakan pekerjaan struktur bangunan sesuai gambar kerja.",
      "Menggunakan alat pelindung diri (APD) secara penuh di area proyek.",
    ],
    qualificationsList: [
      "Memiliki pengalaman lapangan pekerjaan konstruksi.",
      "Sehat fisik dan tidak memiliki riwayat penyakit kronis yang menghambat kerja lapangan.",
    ],
    facilities: [
      "Asuransi keselamatan kerja (PERKESO) sesuai ketentuan hukum Malaysia.",
    ],
    workingHours: "Sesuai Akta Kerja 1955 Malaysia",
    contractDuration: "2 tahun (periode referensi telah ditutup)",
    placementCostInfo:
      "Perekrutan telah ditutup. Tidak menerima pendaftaran atau konsultasi penempatan baru untuk posisi ini.",
    documents: ["e-KTP, KK, Paspor, dan sertifikat pengalaman konstruksi"],
    sip2miNumber: null,
    validUntil: "2027-01-31",
    lastVerifiedAt: "2026-12-10",
    publishedAt: "2026-11-15",
    publicationStatus: "closed",
    recruitmentStatus: "ditutup",
    isReferencePreview: true,
  },
  {
    id: "job-ref-de-expired",
    slug: "asisten-layanan-perhotelan-jerman",
    title: "Staf Layanan Perhotelan & Tata Graha",
    countrySlug: "jerman",
    country: "Jerman",
    location: "Frankfurt am Main (Contoh Status Kedaluwarsa)",
    category: "Perhotelan & Kuliner",
    salary: null,
    salaryRangeText: "Mengacu standar upah sektor perhotelan Jerman",
    currency: "EUR",
    salaryPeriod: "bulan",
    positions: null,
    genderRequirement: "Terbuka untuk pria dan wanita",
    ageRange: "20 – 35 tahun",
    education: "Minimal SMK Perhotelan / D3 Pariwisata",
    experience: "Pengalaman perhotelan minimal 1 tahun",
    languageRequirement: "Bahasa Jerman sertifikat minimal B1",
    qualification: "Lulusan perhotelan, sertifikat Bahasa Jerman B1",
    description:
      "Contoh entri lowongan dengan status 'Kedaluwarsa' untuk menunjukkan pengelolaan masa berlaku dokumen perekrutan secara transparan ketika tanggal akhir penawaran telah terlewati.",
    responsibilities: [
      "Menjaga standar kebersihan, penataan kamar, serta pelayanan tamu hotel.",
      "Berkomunikasi profesional menggunakan bahasa Jerman dengan tamu dan tim.",
    ],
    qualificationsList: [
      "Memiliki latar belakang pendidikan atau pengalaman perhotelan.",
      "Mengantongi sertifikat bahasa Jerman minimal B1.",
    ],
    facilities: [
      "Jaminan asuransi kesehatan dan jaminan sosial Jerman sesuai kontrak kerja.",
    ],
    workingHours: "Sesuai ketentuan jam kerja Jerman",
    contractDuration: "Masa berlaku penawaran referensi telah berakhir",
    placementCostInfo:
      "Masa berlaku dokumen lowongan ini telah berakhir. Hubungi tim resmi untuk menanyakan ketersediaan posisi terbaru.",
    documents: ["Ijazah perhotelan, sertifikat bahasa Jerman, paspor"],
    sip2miNumber: null,
    validUntil: "2026-11-30",
    lastVerifiedAt: "2026-11-30",
    publishedAt: "2026-10-01",
    publicationStatus: "expired",
    recruitmentStatus: "kedaluwarsa",
    isReferencePreview: true,
  },
  {
    id: "job-draft-internal-01",
    slug: "internal-draft-agrikultur-jepang",
    title: "[DRAFT INTERNAL] Staf Agrikultur Rumah Kaca",
    countrySlug: "jepang",
    country: "Jepang",
    location: "Prefektur Nagano",
    category: "Agrikultur",
    salary: null,
    salaryRangeText: null,
    currency: "JPY",
    salaryPeriod: "bulan",
    positions: null,
    genderRequirement: null,
    ageRange: "20 – 30 tahun",
    education: "SMA/SMK",
    experience: null,
    languageRequirement: "JFT-Basic A2",
    qualification: "Draft internal — tidak boleh tampil di halaman publik",
    description:
      "Data draft internal untuk pengujian validasi build agar lowongan berstatus draft tidak pernah tampil pada website publik.",
    responsibilities: ["Draft internal"],
    qualificationsList: ["Draft internal"],
    facilities: ["Draft internal"],
    workingHours: null,
    contractDuration: null,
    placementCostInfo: "Menunggu verifikasi",
    documents: ["e-KTP"],
    sip2miNumber: null,
    validUntil: "2027-06-30",
    lastVerifiedAt: "2026-12-20",
    publishedAt: "2026-12-20",
    publicationStatus: "draft",
    recruitmentStatus: "terbuka",
    isReferencePreview: true,
  },
];

/**
 * Mengembalikan seluruh lowongan yang boleh diakses publik (mengecualikan status "draft").
 */
export function getPublicJobs(): JobListing[] {
  return jobListings.filter((job) => job.publicationStatus !== "draft");
}

/**
 * Mengembalikan lowongan aktif (published) untuk ditampilkan pada Homepage.
 */
export function getFeaturedJobs(limit = 3): JobListing[] {
  return getPublicJobs()
    .filter((job) => job.publicationStatus === "published")
    .slice(0, limit);
}

export function getPublicJobBySlug(slug: string): JobListing | undefined {
  return getPublicJobs().find((job) => job.slug === slug);
}

export function getPublicJobsByCountry(countrySlug: string): JobListing[] {
  return getPublicJobs().filter((job) => job.countrySlug === countrySlug);
}
