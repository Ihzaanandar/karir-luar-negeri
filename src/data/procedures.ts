export interface PlacementStep {
  stepNumber: number;
  title: string;
  summary: string;
  details: string;
  documentsOrOutput: string;
}

export interface GeneralRequirementGroup {
  title: string;
  description: string;
  items: string[];
}

export interface CostComponent {
  category: string;
  items: string;
  responsiblePartyNote: string;
}

export const placementSteps: PlacementStep[] = [
  {
    stepNumber: 1,
    title: "Konsultasi Awal & Informasi Lowongan",
    summary:
      "Memahami pilihan sektor pekerjaan, negara tujuan, serta kesesuaian kondisi pribadi dan persetujuan keluarga.",
    details:
      "Calon pekerja menghubungi kontak resmi perusahaan untuk menanyakan ketersediaan posisi yang memiliki izin perekrutan (SIP2MI) serta penjelasan umum mengenai kontrak kerja dan estimasi waktu proses.",
    documentsOrOutput: "Pemahaman awal posisi, negara, serta daftar persyaratan.",
  },
  {
    stepNumber: 2,
    title: "Pemeriksaan Persyaratan Administratif",
    summary:
      "Verifikasi kelengkapan identitas kependudukan, usia minimal, latar belakang pendidikan, dan izin keluarga.",
    details:
      "Berdasarkan UU No. 18 Tahun 2017, calon PMI wajib berusia minimal 18 tahun (atau lebih tinggi sesuai ketentuan negara tujuan), sehat jasmani dan rohani, serta melengkapi dokumen dasar yang sah.",
    documentsOrOutput: "KTP, KK, Akta Kelahiran/Ijazah, dan Surat Izin Keluarga.",
  },
  {
    stepNumber: 3,
    title: "Seleksi & Wawancara Pemberi Kerja",
    summary:
      "Penilaian keterampilan teknis, pengalaman kerja, atau wawancara langsung bersama pengguna jasa di luar negeri.",
    details:
      "Calon pekerja mengikuti seleksi administratif maupun wawancara daring/luring sesuai permintaan pemberi kerja. Tidak ada jaminan lolos sebelum proses seleksi resmi selesai.",
    documentsOrOutput: "Hasil seleksi dan persetujuan kandidat dari pemberi kerja.",
  },
  {
    stepNumber: 4,
    title: "Pelatihan Kerja & Bahasa (Bila Diperlukan)",
    summary:
      "Pembekalan keterampilan jabatan, kemampuan bahasa negara tujuan, serta sertifikasi kompetensi.",
    details:
      "Untuk skema dan negara tertentu (seperti Jepang, Taiwan, Korea Selatan, atau Jerman), calon pekerja wajib mengikuti pelatihan bahasa dan/atau uji kompetensi sebelum tahap penempatan.",
    documentsOrOutput: "Sertifikat pelatihan bahasa / uji kompetensi kerja.",
  },
  {
    stepNumber: 5,
    title: "Pemeriksaan Kesehatan (Medical Check-Up)",
    summary:
      "Pemeriksaan kesehatan jasmani, rohani, dan psikologi pada fasilitas kesehatan yang ditunjuk resmi.",
    details:
      "Hasil pemeriksaan kesehatan menentukan kelayakan medis calon pekerja sesuai standar kesehatan negara penempatan. Seluruh proses dilakukan secara objektif oleh tenaga medis berwenang.",
    documentsOrOutput: "Sertifikat hasil pemeriksaan kesehatan (Fit to Work).",
  },
  {
    stepNumber: 6,
    title: "Pengurusan Dokumen & Visa Kerja",
    summary:
      "Pengurusan paspor, SKCK, pendaftaran BPJS Ketenagakerjaan PMI, serta pengajuan visa kerja resmi.",
    details:
      "Seluruh data tercatat dalam sistem SISKOP2MI. Pengurusan visa dilakukan sesuai ketentuan kedutaan atau kantor perwakilan negara tujuan—bukan menggunakan visa kunjungan atau wisata.",
    documentsOrOutput: "Paspor, E-PMI, jaminan sosial, dan visa kerja resmi.",
  },
  {
    stepNumber: 7,
    title: "Perjanjian Kerja & Pembekalan Pra-Pemberangkatan",
    summary:
      "Pembacaan, pemahaman, dan penandatanganan Perjanjian Penempatan serta Perjanjian Kerja beserta OPP.",
    details:
      "Sebelum tanda tangan, calon pekerja berhak membaca isi kontrak dalam bahasa yang dipahami, termasuk rincian gaji, jam kerja, fasilitas, dan komponen biaya penempatan sesuai regulasi.",
    documentsOrOutput: "Perjanjian Kerja resmi dan sertifikat OPP / E-PMI.",
  },
  {
    stepNumber: 8,
    title: "Persiapan Akhir Keberangkatan",
    summary:
      "Konfirmasi jadwal penerbangan, dokumen asli perjalanan, serta koordinasi penjemputan di negara tujuan.",
    details:
      "Calon pekerja memastikan seluruh dokumen pribadi, salinan kontrak kerja, serta nomor kontak darurat KBRI/KJRI dan KP2MI tersimpan dengan baik sebelum hari keberangkatan.",
    documentsOrOutput: "Jadwal penerbangan, tiket, dan panduan kedatangan.",
  },
  {
    stepNumber: 9,
    title: "Keberangkatan & Pelaporan Kedatangan",
    summary:
      "Pemberangkatan melalui jalur resmi menuju bandara tujuan dan pelaporan kedatangan di negara penempatan.",
    details:
      "Setelah tiba, pekerja menerima penjemputan dari pihak agen mitra atau pemberi kerja serta melakukan lapor diri secara daring kepada perwakilan RI (KBRI/KJRI) melalui portal Peduli WNI.",
    documentsOrOutput: "Pencatatan kedatangan dan akses layanan pelindungan di negara tujuan.",
  },
];

export const generalRequirements: GeneralRequirementGroup[] = [
  {
    title: "Usia & Identitas",
    description:
      "Mengacu pada ketentuan minimal peraturan ketenagakerjaan Indonesia dan batas usia negara tujuan.",
    items: [
      "Berusia minimal 18 tahun pada saat pendaftaran (sejumlah negara atau sektor mensyaratkan minimal 20–21 tahun).",
      "Memiliki e-KTP dan Kartu Keluarga (KK) dengan data kependudukan yang sinkron di Dukcapil.",
      "Memiliki surat keterangan izin tertulis dari suami/istri, orang tua, atau wali yang sah.",
    ],
  },
  {
    title: "Pendidikan, Keterampilan & Bahasa",
    description:
      "Kualifikasi bergantung pada jenis pekerjaan dan skema pemerintah atau swasta di negara penempatan.",
    items: [
      "Latar belakang pendidikan minimal SMP/SMA/SMK atau Diploma/S1 sesuai posisi yang dibuka.",
      "Memiliki sertifikat keterampilan atau pengalaman kerja yang relevan apabila disyaratkan pemberi kerja.",
      "Kesediaan mengikuti pelatihan bahasa negara tujuan hingga mencapai tingkat kemampuan yang dipersyaratkan.",
    ],
  },
  {
    title: "Kesehatan & Kelayakan Kerja",
    description:
      "Kondisi fisik dan mental harus sesuai tuntutan pekerjaan dan standar medis negara tujuan.",
    items: [
      "Sehat jasmani dan rohani berdasarkan hasil Medical Check-Up di klinik/rumah sakit yang diakui resmi.",
      "Bebas dari penyakit menular tertentu sesuai ketentuan keimigrasian negara penempatan.",
      "Lulus pemeriksaan psikologi kerja bila dipersyaratkan pada skema penempatan tertentu.",
    ],
  },
  {
    title: "Dokumen Administrasi Utama",
    description:
      "Dokumen wajib disiapkan secara asli pada tahap verifikasi tatap muka, bukan diunggah ke situs publik.",
    items: [
      "e-KTP, Kartu Keluarga, Akta Kelahiran, dan Ijazah pendidikan terakhir.",
      "Surat Keterangan Catatan Kepolisian (SKCK) untuk keperluan kerja luar negeri.",
      "Paspor yang masih berlaku (atau pengurusan paspor baru melalui rekomendasi resmi LTSA/Dinas Tenaga Kerja).",
      "Surat keterangan status perkawinan (Buku Nikah/Akta Cerai bila relevan) dan Surat Izin Keluarga.",
    ],
  },
];

export const costTransparency = {
  regulationName:
    "Permen P2MI/BP2MI Nomor 17 Tahun 2025 tentang Biaya Penempatan Pekerja Migran Indonesia",
  lastReviewedAt: "2026-12-20",
  disclaimer:
    "Ketentuan pembebanan biaya sangat bergantung pada jenis jabatan, skema penempatan, serta kesepakatan dengan pemberi kerja di negara tujuan. Perusahaan tidak membuat klaim bebas biaya untuk seluruh jenis pekerjaan tanpa dasar kontrak dan regulasi yang jelas.",
  summaryPoints: [
    "Biaya Penempatan adalah biaya yang diperlukan untuk proses penempatan PMI, dan tidak mencakup kebutuhan pribadi calon PMI sebelum proses penempatan.",
    "Berdasarkan Permen P2MI/BP2MI No. 17 Tahun 2025, komponen biaya penempatan diutamakan menjadi beban Pemberi Kerja atau mitra usaha di negara penempatan.",
    "Apabila komponen biaya penempatan tidak ditanggung oleh Pemberi Kerja, biaya tersebut dapat menjadi beban PMI sesuai batasan tertinggi yang ditetapkan Menteri dan dapat memanfaatkan fasilitas pembiayaan program pemerintah (seperti KUR PMI) atau skema pembiayaan sah lainnya.",
    "Untuk PMI yang ditempatkan oleh perusahaan untuk kepentingan perusahaan sendiri (mandiri korporasi), seluruh biaya penempatan wajib ditanggung sepenuhnya oleh perusahaan tersebut.",
    "P3MI wajib mencantumkan seluruh komponen dan besaran biaya secara rinci dan transparan di dalam Perjanjian Penempatan sebelum ditandatangani calon PMI.",
  ],
  components: [
    {
      category: "Kelompok I: Biaya Persiapan Penempatan",
      items:
        "Pelatihan kerja, sertifikasi kompetensi, pemeriksaan kesehatan (medical check-up) dan psikologi, serta pengurusan dokumen persyaratan kerja.",
      responsiblePartyNote:
        "Diutamakan ditanggung Pemberi Kerja atau dirinci secara sah dalam Perjanjian Penempatan sesuai batas ketentuan pemerintah.",
    },
    {
      category: "Kelompok II: Biaya yang Berhubungan dengan Penempatan",
      items:
        "Tiket keberangkatan dan kepulangan, visa kerja, akomodasi sesuai skema, jaminan sosial PMI (BPJS Ketenagakerjaan), serta jasa perusahaan penempatan.",
      responsiblePartyNote:
        "Pembebanan merujuk pada ketentuan per negara tujuan dan kontrak resmi yang telah diverifikasi.",
    },
    {
      category: "Kebutuhan Pribadi Calon Pekerja",
      items:
        "Biaya pembuatan dokumen identitas dasar pribadi (KTP/KK), transportasi lokal selama pengurusan pribadi, serta perlengkapan pribadi.",
      responsiblePartyNote:
        "Tidak termasuk dalam komponen biaya penempatan dan menjadi tanggung jawab masing-masing calon pekerja.",
    },
  ] as CostComponent[],
  sources: [
    {
      label: "Kementerian Pelindungan Pekerja Migran Indonesia (KP2MI)",
      url: "https://kp2mi.go.id/",
    },
    {
      label: "Portal Layanan Resmi SISKOP2MI",
      url: "https://siskop2mi.bp2mi.go.id/",
    },
  ],
};
