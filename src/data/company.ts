import type { CompanyProfile } from "@/types/company";

export const companyProfile: CompanyProfile = {
  introSummary:
    "Website ini dirancang sebagai pusat informasi resmi bagi masyarakat Indonesia dan keluarga calon Pekerja Migran Indonesia (PMI) untuk memahami peluang kerja luar negeri, persyaratan administratif, negara tujuan, serta hak pelindungan hukum secara terbuka sebelum menghubungi perusahaan secara langsung.",
  businessField:
    "Penempatan Pekerja Migran Indonesia (P3MI) pada skema penempatan prosedural sesuai ketentuan perundang-undangan Republik Indonesia.",
  history: [
    "Kehadiran kanal informasi publik yang terstruktur ditujukan untuk membantu calon pekerja migran dan keluarganya memperoleh kejelasan sejak tahap awal—mulai dari pemahaman dokumen dasar, ketentuan biaya, hingga verifikasi perizinan resmi pemerintah.",
    "Profil sejarah operasional perusahaan, tahun pendirian akta notaris, serta rekam jejak penempatan aktual akan dipublikasikan pada bagian ini setelah seluruh dokumen legalitas selesai diverifikasi oleh manajemen perusahaan.",
  ],
  vision:
    "Menjadi mitra penempatan tenaga kerja Indonesia ke luar negeri yang menjunjung tinggi transparansi informasi, kepatuhan hukum, dan pelindungan martabat setiap pekerja migran.",
  mission: [
    "Menyajikan informasi lowongan kerja luar negeri yang akurat, lengkap dengan rincian persyaratan, kontrak, dan status masa berlaku.",
    "Menjalankan seluruh tahapan penempatan sesuai prosedur resmi pemerintah melalui sistem SISKOP2MI dan koordinasi instansi terkait.",
    "Memberikan edukasi terbuka kepada calon pekerja dan keluarga mengenai komponen biaya penempatan serta mekanisme pelindungan hukum.",
    "Menghindari praktik percaloan, penahanan dokumen tanpa dasar hukum, serta informasi yang menyesatkan calon pekerja.",
  ],
  values: [
    {
      title: "Transparansi Informasi",
      description:
        "Setiap syarat usia, pendidikan, kompetensi, estimasi proses, dan ketentuan pembiayaan disampaikan secara terbuka sebelum calon pekerja mengambil keputusan.",
    },
    {
      title: "Kepatuhan Regulasi",
      description:
        "Perekrutan dan penempatan hanya dapat dilaksanakan apabila perizinan badan usaha (SIP3MI) dan izin perekrutan lowongan (SIP2MI) tercatat sah pada sistem resmi.",
    },
    {
      title: "Pelindungan Manusia",
      description:
        "Kesiapan mental, keselamatan kerja, pemahaman kontrak, dan keterlibatan persetujuan keluarga dipandang sebagai bagian utama proses penempatan.",
    },
    {
      title: "Komunikasi Langsung",
      description:
        "Calon pekerja diarahkan berkonsultasi langsung dengan kontak resmi perusahaan tanpa perantara tidak sah maupun pengumpulan data sensitif melalui formulir daring.",
    },
  ],
  services: [
    {
      title: "Konsultasi Informasi Peluang Kerja Luar Negeri",
      description:
        "Penjelasan mengenai sektor pekerjaan, negara tujuan, kualifikasi dasar, serta kesesuaian profil calon pekerja dengan persyaratan pemberi kerja.",
      scopeNote: "Tanpa pungutan biaya konsultasi awal dan tanpa registrasi akun daring.",
    },
    {
      title: "Pendampingan Persiapan Dokumen & Prosedur Resmi",
      description:
        "Panduan kelengkapan identitas, pemeriksaan kesehatan di fasilitas resmi, pengurusan paspor, serta penjadwalan Orientasi Pra-Pemberangkatan (OPP).",
      scopeNote: "Mengacu pada alur resmi KP2MI / SISKOP2MI dan perwakilan RI di negara tujuan.",
    },
    {
      title: "Koordinasi Pelatihan & Uji Kompetensi",
      description:
        "Pembekalan bahasa, budaya kerja, dan kompetensi teknis melalui lembaga pelatihan terakreditasi apabila dipersyaratkan oleh jabatan dan negara penempatan.",
      scopeNote: "Disesuaikan dengan standar jabatan serta skema penempatan masing-masing negara.",
    },
    {
      title: "Fasilitasi Kontrak Kerja & Keberangkatan",
      description:
        "Penjelasan isi Perjanjian Penempatan dan Perjanjian Kerja sebelum penandatanganan serta koordinasi pelaporan keberangkatan resmi.",
      scopeNote: "Kontrak wajib dipahami oleh calon pekerja sebelum proses pemberangkatan.",
    },
  ],
  strengths: [
    {
      title: "Tanpa Akun atau Pengumpulan Dokumen Daring",
      description:
        "Website tidak meminta unggahan KTP, paspor, atau data kesehatan secara online sehingga privasi dokumen pribadi calon pekerja tetap terjaga.",
      basis: "Arsitektur website statis bebas basis data pelamar.",
    },
    {
      title: "Pemisahan Jelas antara SIP3MI dan SIP2MI",
      description:
        "Pengunjung dapat memahami perbedaan izin badan usaha penempatan (SIP3MI) dan izin perekrutan per jabatan/negara (SIP2MI) beserta tautan pengecekan mandiri.",
      basis: "Referensi regulasi resmi KemenP2MI / SISKOP2MI.",
    },
    {
      title: "Informasi Terstruktur untuk Keluarga",
      description:
        "Seluruh tahapan penempatan, hak pekerja, dan saluran pengaduan resmi pemerintah disajikan dengan bahasa yang mudah dipahami bersama keluarga.",
      basis: "Panduan UU No. 18 Tahun 2017 & kanal KP2MI.",
    },
    {
      title: "Akses Verifikasi Independen",
      description:
        "Setiap klaim legalitas perusahaan maupun lowongan diarahkan untuk dapat diperiksa ulang langsung pada direktori resmi pemerintah (siskop2mi.bp2mi.go.id).",
      basis: "Tautan verifikasi eksternal resmi domain .go.id.",
    },
  ],
  legalitasExplanation: {
    sip3miDefinition:
      "SIP3MI (Surat Izin Perusahaan Penempatan Pekerja Migran Indonesia) adalah izin usaha yang diberikan kepada badan hukum berstatus PT untuk menyelenggarakan jasa penempatan PMI ke luar negeri.",
    sip2miDefinition:
      "SIP2MI (Surat Izin Perekrutan Pekerja Migran Indonesia) adalah izin khusus yang diterbitkan per permintaan tenaga kerja (Job Order) untuk merekrut calon PMI pada jabatan dan negara tujuan tertentu.",
    verificationGuidance:
      "Calon pekerja dianjurkan selalu memeriksa kesesuaian nama PT, status aktif SIP3MI, serta nomor SIP2MI lowongan secara langsung melalui portal resmi SISKOP2MI sebelum menyerahkan dokumen asli atau menyetujui perjanjian apa pun.",
  },
};
