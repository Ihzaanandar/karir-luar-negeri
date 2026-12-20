export interface ProtectionTopic {
  title: string;
  description: string;
  points: string[];
}

export interface OfficialChannel {
  name: string;
  role: string;
  contact: string;
  url?: string;
  notes: string;
}

export const protectionStages: ProtectionTopic[] = [
  {
    title: "Perlindungan Sebelum Bekerja (Pra-Penempatan)",
    description:
      "Menjamin calon pekerja memperoleh informasi yang jujur, pelatihan yang memadai, serta kepastian hukum sebelum meninggalkan Indonesia.",
    points: [
      "Hak memperoleh informasi pasar kerja, tata cara penempatan, dan kondisi kerja secara benar dan transparan.",
      "Hak memeriksa legalitas P3MI (SIP3MI) dan izin perekrutan lowongan (SIP2MI) melalui sistem SISKOP2MI.",
      "Hak mendapatkan pelatihan kerja dan sertifikasi kompetensi serta mengikuti Orientasi Pra-Pemberangkatan (OPP).",
      "Hak menerima dan mempelajari Perjanjian Penempatan serta Perjanjian Kerja sebelum menandatanganinya.",
    ],
  },
  {
    title: "Perlindungan Selama Bekerja (Masa Penempatan)",
    description:
      "Melindungi hak ekonomi, keselamatan kerja, jaminan sosial, serta akses pendampingan di negara penempatan.",
    points: [
      "Hak atas upah sesuai kontrak kerja, jam istirahat, cuti, dan perlakuan manusiawi tanpa diskriminasi.",
      "Hak memegang sendiri paspor dan dokumen pribadi tanpa penahanan sepihak oleh pihak mana pun.",
      "Kepesertaan Jaminan Sosial Ketenagakerjaan (BPJS Ketenagakerjaan PMI) yang mencakup risiko kecelakaan kerja, kematian, dan perlindungan hukum.",
      "Hak melakukan lapor diri serta memperoleh perlindungan konsuler dari KBRI/KJRI setempat.",
    ],
  },
  {
    title: "Perlindungan Setelah Bekerja (Purna Penempatan)",
    description:
      "Mendukung kepulangan yang aman, pemulihan hak apabila terjadi perselisihan, serta pemberdayaan pasca-bekerja.",
    points: [
      "Fasilitasi kepulangan yang aman hingga ke daerah asal setelah kontrak selesai atau dalam kondisi darurat.",
      "Pendampingan pengurusan hak gaji yang tertunda, klaim asuransi/jaminan sosial, atau penyelesaian sengketa ketenagakerjaan.",
      "Akses program pemberdayaan ekonomi dan wirausaha bagi purna PMI melalui pemerintah daerah dan KP2MI.",
    ],
  },
];

export const rightsAndObligations = {
  rights: [
    "Bekerja di luar negeri melalui jalur resmi dengan dokumen dan visa kerja yang sah.",
    "Memperoleh informasi yang benar mengenai kondisi kerja, risiko, dan penghasilan sebelum berangkat.",
    "Mendapatkan jaminan sosial, keselamatan dan kesehatan kerja (K3), serta perlindungan hukum.",
    "Menyampaikan pengaduan kepada perwakilan RI atau KP2MI apabila terjadi pelanggaran kontrak.",
  ],
  obligations: [
    "Menaati seluruh peraturan perundang-undangan baik di Indonesia maupun di negara penempatan.",
    "Menghormati adat istiadat, budaya kerja, dan perjanjian kerja yang telah disepakati.",
    "Melaporkan kedatangan, perubahan alamat, atau kepulangan kepada Perwakilan RI (KBRI/KJRI).",
    "Memberikan keterangan dan dokumen identitas yang asli dan sah selama proses penempatan.",
  ],
};

export const fraudPrevention = {
  title: "Waspada Penipuan Lowongan Kerja Luar Negeri",
  subtitle:
    "Kenali tanda-tanda penipuan perekrutan ilegal sebelum Anda menyerahkan uang atau dokumen pribadi kepada pihak mana pun.",
  redFlags: [
    {
      title: "Perekrutan Melalui Calo Perorangan atau Media Sosial Tanpa Badan Hukum",
      detail:
        "Pelaku menawarkan proses cepat lewat pesan pribadi tanpa kantor resmi atau tidak terdaftar sebagai P3MI aktif di SISKOP2MI.",
    },
    {
      title: "Keberangkatan Menggunakan Visa Kunjungan / Turis",
      detail:
        "Bekerja di luar negeri secara legal wajib menggunakan visa kerja resmi, bukan visa wisata dengan janji akan diubah di negara tujuan.",
    },
    {
      title: "Permintaan Transfer Uang ke Rekening Pribadi",
      detail:
        "Pembayaran proses yang sah selalu memiliki dasar rincian biaya tertulis dalam Perjanjian Penempatan dan bukti transaksi resmi perusahaan.",
    },
    {
      title: "Tidak Adanya Nomor SIP2MI atau Kontrak Kerja Tertulis",
      detail:
        "P3MI resmi dilarang merekrut tanpa alokasi lowongan (Job Order) dan dokumen SIP2MI yang terverifikasi perwakilan RI.",
    },
    {
      title: "Janji Gaji Sangat Tinggi Tanpa Persyaratan Bahasa atau Keterampilan",
      detail:
        "Pekerjaan formal di luar negeri selalu mensyaratkan proses seleksi, pemeriksaan medis, serta kompetensi atau bahasa yang jelas.",
    },
  ],
  checklist: [
    "Periksa nama perusahaan pada direktori resmi P3MI di siskop2mi.bp2mi.go.id.",
    "Pastikan status perusahaan tercatat Aktif (tidak dibekukan atau dicabut izinnya).",
    "Minta informasi nomor SIP2MI lowongan dan pastikan kesesuaian jabatan serta negara tujuan.",
    "Diskusikan rencana kerja bersama keluarga dan hindari keputusan tergesa-gesa.",
  ],
};

export const officialHelpChannels: OfficialChannel[] = [
  {
    name: "Kementerian Pelindungan Pekerja Migran Indonesia (KP2MI)",
    role: "Instansi pemerintah pusat penyelenggara pelindungan & penempatan PMI",
    contact: "Call Center Dalam Negeri (Bebas Pulsa): 0800-1000",
    url: "https://kp2mi.go.id/",
    notes: "Kantor Pusat: Jl. MT Haryono Kav. 52, Pancoran, Jakarta Selatan 12770 (Senin–Jumat, 08.00–16.30 WIB).",
  },
  {
    name: "Layanan Pengaduan Luar Negeri & WhatsApp Resmi KP2MI",
    role: "Pelaporan kendala kerja, penempatan ilegal, atau kasus PMI",
    contact: "Luar Negeri: +6221-29244800 | WhatsApp Pengaduan: 0811-8080-141",
    url: "https://migran-aman.kp2mi.go.id/",
    notes: "Gunakan kanal resmi berdomain .go.id untuk menyampaikan pengaduan resmi.",
  },
  {
    name: "Portal Terpadu SISKOP2MI",
    role: "Direktori P3MI resmi, informasi lowongan pemerintah/swasta, dan pengecekan status",
    contact: "siskop2mi.bp2mi.go.id",
    url: "https://siskop2mi.bp2mi.go.id/profil/lembaga/list_lembaga/p3mi",
    notes: "Pastikan status P3MI berstatus Aktif sebelum mendaftar melalui pihak mana pun.",
  },
  {
    name: "Portal Peduli WNI (Kementerian Luar Negeri RI)",
    role: "Lapor diri warga negara Indonesia dan layanan kedutaan/konsulat di luar negeri",
    contact: "peduliwni.kemlu.go.id",
    url: "https://peduliwni.kemlu.go.id/",
    notes: "Wajib digunakan saat tiba di negara penempatan untuk memudahkan bantuan KBRI/KJRI.",
  },
];

export const protectionReviewMeta = {
  lastReviewedAt: "2026-12-20",
  legalBasis: "UU Nomor 18 Tahun 2017 tentang Pelindungan Pekerja Migran Indonesia & Permen P2MI/BP2MI Nomor 17 Tahun 2025",
};
