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

export const placementSteps: PlacementStep[] = [
  {
    stepNumber: 1,
    title: "Konsultasi Awal & Informasi Lowongan",
    summary:
      "Memahami pilihan sektor pekerjaan, negara tujuan, serta kesesuaian kondisi pribadi dan persetujuan keluarga.",
    details:
      "Calon pekerja menghubungi kontak resmi perusahaan untuk menanyakan ketersediaan posisi serta penjelasan umum mengenai kontrak kerja dan estimasi waktu proses.",
    documentsOrOutput: "Pemahaman awal posisi, negara, serta daftar persyaratan.",
  },
  {
    stepNumber: 2,
    title: "Pemeriksaan Persyaratan Administratif",
    summary:
      "Verifikasi kelengkapan identitas kependudukan, usia 19 – 48 tahun, latar belakang pendidikan, dan izin keluarga.",
    details:
      "Calon peserta berusia 19 – 48 tahun pada saat pendaftaran (mengacu ketentuan negara tujuan), sehat jasmani dan rohani, serta memiliki e-KTP, Kartu Keluarga (KK), dan Akta Kelahiran yang sinkron di Dukcapil.",
    documentsOrOutput: "e-KTP, KK, Akta Kelahiran, dan Surat Izin Keluarga.",
  },
  {
    stepNumber: 3,
    title: "Seleksi & Wawancara Pemberi Kerja",
    summary:
      "Penilaian keterampilan teknis, pengalaman kerja, atau wawancara bersama pengguna jasa di luar negeri.",
    details:
      "Calon pekerja menghubungi kontak resmi perusahaan untuk menanyakan ketersediaan posisi dan penjelasan umum mengenai kontrak kerja dan estimasi waktu proses.",
    documentsOrOutput: "Hasil seleksi dan persetujuan kandidat dari pemberi kerja.",
  },
  {
    stepNumber: 4,
    title: "Pemeriksaan Kesehatan (Medical Check-Up)",
    summary:
      "Pemeriksaan kesehatan jasmani, rohani, dan psikologi pada fasilitas kesehatan yang ditunjuk resmi.",
    details:
      "Hasil pemeriksaan kesehatan menentukan kelayakan medis calon pekerja sesuai standar kesehatan negara penempatan. Seluruh proses dilakukan secara objektif oleh tenaga medis berwenang.",
    documentsOrOutput: "Sertifikat hasil pemeriksaan kesehatan (Fit to Work).",
  },
  {
    stepNumber: 5,
    title: "Pengurusan Paspor & Pengajuan Visa Kerja",
    summary:
      "Pengurusan paspor yang masih berlaku serta pengajuan visa kerja resmi sesuai ketentuan negara tujuan.",
    details:
      "Pengurusan paspor dan pengajuan visa kerja dilakukan sesuai ketentuan kedutaan atau kantor perwakilan negara tujuan—bukan menggunakan visa kunjungan atau wisata.",
    documentsOrOutput: "Paspor yang masih berlaku dan visa kerja resmi.",
  },
  {
    stepNumber: 6,
    title: "Perjanjian Kerja & Pembekalan Pra-Pemberangkatan",
    summary:
      "Pembacaan, pemahaman, dan penandatanganan Perjanjian Penempatan serta Perjanjian Kerja.",
    details:
      "Sebelum tanda tangan, calon pekerja berhak membaca isi kontrak dalam bahasa yang dipahami, termasuk rincian gaji, jam kerja, dan fasilitas kerja sesuai ketentuan yang berlaku.",
    documentsOrOutput: "Perjanjian Kerja resmi yang telah disepakati.",
  },
  {
    stepNumber: 7,
    title: "Persiapan Akhir Keberangkatan",
    summary:
      "Konfirmasi jadwal penerbangan, dokumen asli perjalanan, serta koordinasi kedatangan di negara tujuan.",
    details:
      "Calon pekerja memastikan seluruh dokumen pribadi, salinan kontrak kerja, serta nomor kontak darurat perwakilan RI tersimpan dengan baik sebelum hari keberangkatan.",
    documentsOrOutput: "Jadwal penerbangan, tiket, dan panduan kedatangan.",
  },
  {
    stepNumber: 8,
    title: "Keberangkatan & Pelaporan Kedatangan",
    summary:
      "Pemberangkatan melalui jalur resmi menuju bandara tujuan dan pelaporan kedatangan di negara penempatan.",
    details:
      "Pencatatan kedatangan dan kesiapan akses layanan pelindungan di negara tujuan sesuai prosedur yang berlaku.",
    documentsOrOutput: "Pencatatan kedatangan dan akses layanan pelindungan di negara tujuan.",
  },
];

export const generalRequirements: GeneralRequirementGroup[] = [
  {
    title: "Usia & Identitas",
    description:
      "Mengacu pada persyaratan peserta dan kesesuaian data kependudukan resmi.",
    items: [
      "Berusia 19 – 48 tahun pada saat pendaftaran (disesuaikan dengan ketentuan negara tujuan dan jenis pekerjaan).",
      "Memiliki e-KTP, Kartu Keluarga (KK), dan Akta Kelahiran dengan data kependudukan yang sinkron di Dukcapil.",
      "Memiliki surat keterangan izin tertulis dari suami/istri, orang tua, atau wali yang sah.",
    ],
  },
  {
    title: "Pendidikan & Pengalaman",
    description:
      "Kualifikasi bergantung pada jenis pekerjaan dan kebutuhan pemberi kerja di negara penempatan.",
    items: [
      "Latar belakang pendidikan minimal SMP/SMA/SMK atau Diploma/S1 sesuai posisi yang dibuka.",
      "Memiliki pengalaman kerja atau keahlian yang relevan apabila disyaratkan pemberi kerja.",
    ],
  },
  {
    title: "Kesehatan & Kelayakan Kerja",
    description:
      "Kondisi fisik dan mental harus sesuai tuntutan pekerjaan dan standar medis negara tujuan.",
    items: [
      "Sehat jasmani dan rohani berdasarkan hasil Medical Check-Up di klinik/rumah sakit yang diakui resmi.",
      "Bebas dari penyakit menular tertentu sesuai ketentuan keimigrasian negara penempatan.",
    ],
  },
  {
    title: "Dokumen Administrasi Utama",
    description:
      "Dokumen wajib disiapkan secara asli pada tahap verifikasi tatap muka, bukan diunggah ke situs publik.",
    items: [
      "Paspor yang masih berlaku.",
      "Surat keterangan status perkawinan (Buku Nikah / Akta Cerai bila relevan).",
    ],
  },
];
