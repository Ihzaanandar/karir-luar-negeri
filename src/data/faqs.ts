import type { FaqItem } from "@/types/faq";

export const faqItems: FaqItem[] = [
  {
    id: "faq-perusahaan-1",
    category: "Perusahaan",
    question: "Bagaimana cara memastikan legalitas sebuah P3MI sebelum mendaftar?",
    answer:
      "Anda dapat memeriksa nama perusahaan dan status izinnya (SIP3MI) secara mandiri melalui portal resmi pemerintah di siskop2mi.bp2mi.go.id pada menu Direktori Lembaga P3MI. Pastikan status perusahaan tercatat 'Aktif', bukan dibekukan atau dicabut.",
    sourceLabel: "Direktori Lembaga P3MI SISKOP2MI",
    sourceUrl: "https://siskop2mi.bp2mi.go.id/profil/lembaga/list_lembaga/p3mi",
  },
  {
    id: "faq-perusahaan-2",
    category: "Perusahaan",
    question: "Apa perbedaan antara SIP3MI dan SIP2MI?",
    answer:
      "SIP3MI adalah Surat Izin Perusahaan Penempatan Pekerja Migran Indonesia yang menjadi izin operasional badan usaha P3MI. Sedangkan SIP2MI adalah Surat Izin Perekrutan Pekerja Migran Indonesia yang diterbitkan khusus per permintaan tenaga kerja (Job Order) untuk jabatan dan negara penempatan tertentu.",
  },
  {
    id: "faq-lowongan-1",
    category: "Lowongan",
    question: "Mengapa tidak ada tombol 'Lamar Cepat' atau formulir unggah dokumen di website ini?",
    answer:
      "Website ini dirancang khusus sebagai pusat informasi transparan dan tidak mengumpulkan data pribadi maupun dokumen sensitif (seperti KTP, paspor, atau hasil medis) secara daring. Calon pekerja diarahkan untuk berkonsultasi langsung melalui kanal resmi atau mengunjungi kantor perusahaan.",
  },
  {
    id: "faq-lowongan-2",
    category: "Lowongan",
    question: "Apa arti status Terbuka (Published), Ditutup (Closed), dan Kedaluwarsa (Expired) pada lowongan?",
    answer:
      "Status 'Terbuka' menandakan masa berlaku lowongan masih aktif dan informasi telah diperiksa. Status 'Ditutup' berarti kuota atau periode perekrutan telah ditutup oleh perusahaan. Status 'Kedaluwarsa' berarti masa berlaku dokumen penawaran lowongan telah melewati tanggal akhir yang tercantum.",
  },
  {
    id: "faq-persyaratan-1",
    category: "Persyaratan",
    question: "Berapa batas usia minimal untuk bekerja ke luar negeri sebagai PMI?",
    answer:
      "Mengacu pada Undang-Undang Nomor 18 Tahun 2017 tentang Pelindungan Pekerja Migran Indonesia, usia minimal calon PMI adalah 18 tahun pada saat mendaftar. Namun, beberapa negara tujuan atau jenis pekerjaan tertentu dapat menetapkan batas usia minimal lebih tinggi (misalnya 20 atau 21 tahun).",
  },
  {
    id: "faq-persyaratan-2",
    category: "Persyaratan",
    question: "Apakah seluruh posisi pekerjaan mewajibkan sertifikat bahasa asing?",
    answer:
      "Persyaratan bahasa bergantung pada negara tujuan dan jenis pekerjaan. Misalnya, skema penempatan ke Jepang, Korea Selatan, atau Jerman umumnya mensyaratkan tingkat kemampuan bahasa resmi negara tersebut melalui pelatihan dan ujian sebelum keberangkatan.",
  },
  {
    id: "faq-prosedur-1",
    category: "Prosedur",
    question: "Berapa lama proses penempatan hingga keberangkatan berlangsung?",
    answer:
      "Durasi proses sangat bervariasi tergantung kelengkapan dokumen pribadi, jadwal seleksi pemberi kerja, kebutuhan pelatihan bahasa/kompetensi, hasil pemeriksaan kesehatan, serta waktu penerbitan visa oleh otoritas negara tujuan. Perusahaan tidak menjanjikan keberangkatan instan tanpa melalui tahapan resmi.",
  },
  {
    id: "faq-prosedur-2",
    category: "Prosedur",
    question: "Apakah visa kerja dapat diganti setelah tiba menggunakan visa turis?",
    answer:
      "Tidak. Keberangkatan PMI prosedural wajib menggunakan visa kerja yang sah sejak dari Indonesia. Tawaran berangkat menggunakan visa kunjungan atau turis dengan janji pengurusan di negara tujuan merupakan indikasi penempatan non-prosedural yang berisiko hukum.",
  },
  {
    id: "faq-biaya-1",
    category: "Biaya",
    question: "Apakah seluruh pekerjaan luar negeri bebas biaya penempatan?",
    answer:
      "Tidak selalu. Berdasarkan Permen P2MI/BP2MI Nomor 17 Tahun 2025, biaya penempatan diutamakan menjadi beban pemberi kerja di negara tujuan. Namun bila tidak ditanggung pemberi kerja, komponen biaya tertentu dapat menjadi beban PMI sesuai batasan maksimal pemerintah dan wajib dirinci secara tertulis dalam Perjanjian Penempatan.",
    sourceLabel: "KP2MI",
    sourceUrl: "https://kp2mi.go.id/",
  },
  {
    id: "faq-biaya-2",
    category: "Biaya",
    question: "Ke mana calon pekerja harus memeriksa rincian biaya resmi?",
    answer:
      "Seluruh komponen biaya yang berlaku untuk posisi yang Anda minati wajib dijelaskan sebelum proses dan dicantumkan di dalam Perjanjian Penempatan. Hindari pembayaran tanpa kuitansi resmi perusahaan atau transfer ke rekening perorangan.",
  },
  {
    id: "faq-perlindungan-1",
    category: "Perlindungan",
    question: "Bagaimana jika terjadi kendala atau indikasi penipuan selama proses atau saat bekerja?",
    answer:
      "Anda atau keluarga dapat menghubungi layanan pengaduan resmi pemerintah (Kementerian Pelindungan Pekerja Migran Indonesia / KP2MI) melalui Call Center Bebas Pulsa 0800-1000 (dalam negeri), +6221-29244800 (luar negeri), WhatsApp pengaduan 0811-8080-141, atau portal migran-aman.kp2mi.go.id.",
    sourceLabel: "Portal Pengaduan KP2MI",
    sourceUrl: "https://migran-aman.kp2mi.go.id/",
  },
  {
    id: "faq-kontak-1",
    category: "Kontak",
    question: "Bagaimana cara menghubungi perusahaan untuk konsultasi lebih lanjut?",
    answer:
      "Anda dapat menggunakan tombol Hubungi via WhatsApp atau mengakses halaman Kontak Kami apabila nomor dan alamat resmi perusahaan telah dikonfirmasi dan dipublikasikan. Pastikan selalu berkomunikasi hanya dengan kontak resmi yang tercantum pada website ini.",
  },
];
