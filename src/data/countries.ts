import type { DestinationCountry } from "@/types/country";

export const destinationCountries: DestinationCountry[] = [
  {
    slug: "jepang",
    name: "Jepang",
    officialName: "Jepang (Japan)",
    region: "Asia Timur",
    heroImage: "/images/countries/jepang.jpg",
    heroImageAlt: "Pemandangan kawasan perkotaan modern di Tokyo, Jepang",
    programConfirmedByCompany: false,
    shortDescription:
      "Negara dengan sektor manufaktur presisi, perawatan lansia (kaigo), konstruksi, dan perhotelan melalui skema resmi seperti SSW (Tokutei Ginou) dan Pemagangan.",
    description:
      "Jepang menjadi salah satu tujuan kerja formal yang memiliki kerangka hukum ketenagakerjaan ketat bagi pekerja asing. Penempatan resmi mengacu pada skema pemerintah seperti Specified Skilled Worker (SSW / Tokutei Ginou) maupun skema pemagangan terstruktur sesuai ketentuan kedua negara.",
    generalInfo: {
      capital: "Tokyo",
      language: "Bahasa Jepang",
      currency: "Yen Jepang (JPY)",
      timezone: "UTC+9 (lebih cepat 2 jam dari WIB)",
      climate: "Empat musim (semi, panas, gugur, dingin)",
    },
    jobSectors: [
      "Perawatan Lansia (Caregiver / Kaigo)",
      "Manufaktur Mesin & Komponen Industri",
      "Pengolahan Makanan & Minuman",
      "Konstruksi & Pemeliharaan Gedung",
      "Perhotelan & Kebersihan Bangunan",
    ],
    workOpportunities:
      "Permintaan tenaga kerja terampil di Jepang didorong oleh struktur demografi dan kebutuhan tenaga kerja formal. Kandidat umumnya memerlukan penguasaan bahasa Jepang dasar (JLPT N4 / JFT-Basic A2) serta sertifikat keterampilan sesuai bidang.",
    workCulture: [
      "Menjunjung tinggi ketepatan waktu, disiplin kerja, dan kepatuhan terhadap prosedur keselamatan (SOP).",
      "Komunikasi kerja mengutamakan kesantunan, tanggung jawab tim, serta pelaporan kendala sejak dini.",
      "Kepatuhan terhadap aturan tempat tinggal, pemilahan sampah, dan tata tertib lingkungan sangat diperhatikan.",
    ],
    laborRegulations: [
      "Upah minimum ditetapkan per prefektur berdasarkan undang-undang ketenagakerjaan Jepang dan berlaku setara bagi pekerja asing maupun lokal.",
      "Jam kerja standar umumnya 8 jam per hari atau 40 jam per minggu, dengan ketentuan upah lembur resmi.",
      "Pekerja formal diikutsertakan dalam asuransi kesehatan, asuransi ketenagakerjaan, dan program pensiun sesuai status visa.",
    ],
    healthAndSafety: [
      "Wajib menjalani pemeriksaan kesehatan pra-keberangkatan dan pemeriksaan berkala di tempat kerja.",
      "Pemerintah Jepang menerapkan standar Keselamatan dan Kesehatan Kerja (K3) ketat di pabrik, fasilitas perawatan, dan proyek.",
    ],
    transportation:
      "Didukung jaringan kereta api, kereta bawah tanah (subway), dan bus kota yang tepat waktu. Banyak perusahaan menyediakan tempat tinggal dekat lokasi kerja atau bantuan biaya transportasi.",
    embassyInfo: {
      name: "Kedutaan Besar Republik Indonesia (KBRI) Tokyo",
      address: "5-2-9 Higashi Gotanda, Shinagawa-ku, Tokyo 141-0022, Jepang",
      phone: null,
      website: "https://kemlu.go.id/tokyo",
    },
    officialSources: [
      {
        label: "Kementerian Pelindungan Pekerja Migran Indonesia (KP2MI)",
        url: "https://kp2mi.go.id/",
      },
      {
        label: "Portal Resmi KBRI Tokyo",
        url: "https://kemlu.go.id/tokyo",
      },
      {
        label: "Portal SISKOP2MI",
        url: "https://siskop2mi.bp2mi.go.id/",
      },
    ],
    lastReviewedAt: "2026-12-20",
  },
  {
    slug: "taiwan",
    name: "Taiwan",
    officialName: "Taiwan",
    region: "Asia Timur",
    heroImage: "/images/countries/taiwan.jpg",
    heroImageAlt: "Pemandangan kawasan kota Taipei dengan gedung Taipei 101 di Taiwan",
    programConfirmedByCompany: false,
    shortDescription:
      "Tujuan utama sektor manufaktur elektronik, permesinan, perawatan panti jompo, serta perawat rumah tangga dengan regulasi kontrak kerja terstandarisasi.",
    description:
      "Taiwan memiliki jumlah Pekerja Migran Indonesia yang besar pada sektor formal maupun perawatan. Seluruh penempatan prosedural diatur melalui perjanjian kerja tertulis, asuransi kesehatan nasional (NHI), dan pengawasan otoritas ketenagakerjaan setempat.",
    generalInfo: {
      capital: "Taipei",
      language: "Bahasa Mandarin (Hokkien di sebagian wilayah)",
      currency: "Dolar Baru Taiwan (TWD)",
      timezone: "UTC+8 (lebih cepat 1 jam dari WIB)",
      climate: "Subtropis (musim panas lembap, musim dingin sejuk)",
    },
    jobSectors: [
      "Operator Manufaktur & Elektronik",
      "Perawat Panti Jompo & Institusi Kesehatan",
      "Perawat Lansia / Keluarga (Caregiver)",
      "Konstruksi & Industri Logam",
    ],
    workOpportunities:
      "Kesempatan kerja tersedia secara berkala bagi kandidat yang memenuhi syarat usia, kesehatan, serta pembekalan bahasa Mandarin dasar. Setiap penawaran kerja wajib melewati verifikasi dokumen perwakilan RI (KDEI Taipei).",
    workCulture: [
      "Lingkungan pabrik memiliki target produksi terukur dan aturan keselamatan kerja yang tegas.",
      "Untuk sektor perawatan, kesabaran, ketelitian merawat lansia, serta komunikasi bahasa Mandarin dasar sangat menentukan kenyamanan kerja.",
    ],
    laborRegulations: [
      "Pekerja sektor formal dilindungi Undang-Undang Standar Ketenagakerjaan Taiwan termasuk ketentuan upah minimum bulanan, lembur, dan hari libur.",
      "Pekerja berhak mendapatkan jaminan asuransi kesehatan nasional (National Health Insurance / NHI) dan asuransi tenaga kerja.",
      "Tersedia layanan pengaduan ketenagakerjaan 24 jam (saluran 1955 di Taiwan) dengan layanan bahasa Indonesia.",
    ],
    healthAndSafety: [
      "Pemeriksaan kesehatan awal dan berkala di Taiwan menjadi syarat perpanjangan izin kerja.",
      "Pekerja formal diwajibkan memakai alat pelindung diri sesuai standar pabrik atau fasilitas perawatan.",
    ],
    transportation:
      "Kota-kota utama memiliki sistem MRT, kereta cepat, bus umum, dan kereta api reguler yang terintegrasi dengan kartu elektronik.",
    embassyInfo: {
      name: "Kantor Dagang dan Ekonomi Indonesia (KDEI) Taipei",
      address: "6F, No. 550, Rui Guang Road, Neihu District, Taipei 114, Taiwan",
      phone: null,
      website: "https://www.kdei-taipei.org",
    },
    officialSources: [
      {
        label: "KDEI Taipei",
        url: "https://www.kdei-taipei.org",
      },
      {
        label: "Portal SISKOP2MI",
        url: "https://siskop2mi.bp2mi.go.id/",
      },
    ],
    lastReviewedAt: "2026-12-20",
  },
  {
    slug: "korea-selatan",
    name: "Korea Selatan",
    officialName: "Republik Korea (Korea Selatan)",
    region: "Asia Timur",
    heroImage: "/images/countries/korea-selatan.jpg",
    heroImageAlt: "Arsitektur bersejarah di Seoul, Korea Selatan",
    programConfirmedByCompany: false,
    shortDescription:
      "Penempatan sektor manufaktur, perikanan, konstruksi, dan jasa dengan perlindungan undang-undang ketenagakerjaan serta standar upah minimum nasional.",
    description:
      "Penempatan tenaga kerja Indonesia ke Korea Selatan dikenal melalui skema antarpemerintah (G-to-G EPS) yang dikelola langsung oleh pemerintah serta skema khusus profesional tertentu. Informasi ini membantu calon pekerja memahami kerangka kerja dan peraturannya secara akurat.",
    generalInfo: {
      capital: "Seoul",
      language: "Bahasa Korea",
      currency: "Won Korea Selatan (KRW)",
      timezone: "UTC+9 (lebih cepat 2 jam dari WIB)",
      climate: "Empat musim dengan musim dingin bersalju",
    },
    jobSectors: [
      "Manufaktur Industri",
      "Perikanan & Kelautan",
      "Konstruksi",
      "Pertanian & Peternakan",
      "Perhotelan / Layanan (skema tertentu)",
    ],
    workOpportunities:
      "Untuk skema G-to-G EPS, proses pendaftaran dan ujian bahasa Korea (EPS-TOPIK) diselenggarakan secara resmi oleh pemerintah (KP2MI) tanpa melalui perantara swasta. Pastikan Anda memahami skema yang berlaku sebelum mendaftar.",
    workCulture: [
      "Ritme kerja cenderung cepat dan menghargai ketepatan penyelesaian tugas.",
      "Penguasaan bahasa Korea dasar dan kesadaran keselamatan kerja di pabrik sangat penting.",
    ],
    laborRegulations: [
      "Upah minimum nasional ditetapkan setiap tahun oleh pemerintah Korea Selatan dan berlaku sama bagi pekerja migran formal.",
      "Pekerja dilindungi oleh empat program jaminan sosial dan asuransi khusus pekerja asing (termasuk asuransi keberangkatan dan kepulangan).",
    ],
    healthAndSafety: [
      "Standar K3 dan pengawasan mesin industri sangat ketat.",
      "Perubahan suhu empat musim memerlukan kesiapan fisik dan perlengkapan kerja sesuai musim.",
    ],
    transportation:
      "Sistem transportasi publik seperti kereta bawah tanah, bus antarkota, dan kereta KTX sangat terjangkau dan terintegrasi.",
    embassyInfo: {
      name: "Kedutaan Besar Republik Indonesia (KBRI) Seoul",
      address: "380 Yeouidaebang-ro, Yeongdeungpo-gu, Seoul 07342, Korea Selatan",
      phone: null,
      website: "https://kemlu.go.id/seoul",
    },
    officialSources: [
      {
        label: "KBRI Seoul",
        url: "https://kemlu.go.id/seoul",
      },
      {
        label: "KP2MI — Informasi Skema Penempatan",
        url: "https://kp2mi.go.id/",
      },
    ],
    lastReviewedAt: "2026-12-20",
  },
  {
    slug: "jerman",
    name: "Jerman",
    officialName: "Republik Federal Jerman",
    region: "Eropa Barat",
    heroImage: "/images/countries/jerman.jpg",
    heroImageAlt: "Pemandangan kawasan perkotaan modern Frankfurt di Jerman",
    programConfirmedByCompany: false,
    shortDescription:
      "Peluang kerja tenaga terampil di bidang keperawatan, perhotelan, gastronomi, dan teknik melalui kualifikasi bahasa serta penyetaraan kompetensi.",
    description:
      "Jerman membuka jalur penempatan tenaga kerja terampil internasional—terutama tenaga kesehatan/perawat serta sektor jasa teknis dan perhotelan. Kandidat umumnya memerlukan pengakuan ijazah serta sertifikat bahasa Jerman (minimal level B1/B2 sesuai profesi).",
    generalInfo: {
      capital: "Berlin",
      language: "Bahasa Jerman",
      currency: "Euro (EUR)",
      timezone: "UTC+1 (musim dingin) / UTC+2 (musim panas)",
      climate: "Sedang dengan empat musim",
    },
    jobSectors: [
      "Tenaga Keperawatan & Kesehatan",
      "Perhotelan & Gastronomi",
      "Teknik & Manufaktur Terampil",
    ],
    workOpportunities:
      "Penempatan ke Jerman umumnya mensyaratkan latar belakang pendidikan vokasi/keperawatan atau pengalaman relevan, penguasaan bahasa Jerman bersertifikat (Goethe/ÖSD/telc), serta kontrak kerja yang diverifikasi otoritas ketenagakerjaan Jerman.",
    workCulture: [
      "Kemandirian kerja, ketepatan waktu, dan pemisahan jelas antara jam kerja dan waktu istirahat sangat dihormati.",
      "Komunikasi profesional dilakukan secara langsung, jelas, dan berbasis dokumentasi tertulis.",
    ],
    laborRegulations: [
      "Kontrak kerja tunduk pada hukum ketenagakerjaan Jerman termasuk hak cuti tahunan minimal, upah standar, dan jam kerja teratur.",
      "Pekerja wajib terdaftar dalam sistem asuransi kesehatan, pensiun, dan jaminan sosial Jerman.",
    ],
    healthAndSafety: [
      "Lingkungan kerja tunduk pada standar keselamatan Eropa dan jaminan perawatan kesehatan menyeluruh.",
    ],
    transportation:
      "Didukung jaringan kereta regional, S-Bahn, U-Bahn, dan trem di hampir seluruh kota besar hingga daerah penyangga.",
    embassyInfo: {
      name: "Kedutaan Besar Republik Indonesia (KBRI) Berlin",
      address: "Lehrter Straße 16–17, 10557 Berlin, Jerman",
      phone: null,
      website: "https://kemlu.go.id/berlin",
    },
    officialSources: [
      {
        label: "KBRI Berlin",
        url: "https://kemlu.go.id/berlin",
      },
      {
        label: "Portal SISKOP2MI",
        url: "https://siskop2mi.bp2mi.go.id/",
      },
    ],
    lastReviewedAt: "2026-12-20",
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    officialName: "Malaysia",
    region: "Asia Tenggara",
    heroImage: "/images/countries/malaysia.jpg",
    heroImageAlt: "Pemandangan cakrawala kota Kuala Lumpur, Malaysia",
    programConfirmedByCompany: false,
    shortDescription:
      "Negara tetangga dengan kedekatan budaya dan bahasa untuk sektor manufaktur, perkebunan, konstruksi, dan layanan jasa sesuai skema resmi.",
    description:
      "Kedekatan geografis serta kesamaan rumpun bahasa membuat Malaysia menjadi salah satu tujuan penempatan pekerja Indonesia. Namun seluruh proses tetap wajib ditempuh melalui jalur resmi berizin (SIP2MI dan visa kerja sah) guna menjamin perlindungan hak pekerja.",
    generalInfo: {
      capital: "Kuala Lumpur",
      language: "Bahasa Melayu (Bahasa Inggris digunakan luas)",
      currency: "Ringgit Malaysia (MYR)",
      timezone: "UTC+8 (sama dengan WITA)",
      climate: "Tropis lembap sepanjang tahun",
    },
    jobSectors: [
      "Manufaktur & Perakitan Elektronik",
      "Perkebunan & Agrikultur",
      "Konstruksi",
      "Perhotelan & Jasa Kebersihan",
    ],
    workOpportunities:
      "Sektor formal di Malaysia memerlukan kepatuhan terhadap kuota pekerja asing yang disetujui pemerintah Malaysia serta perjanjian kerja resmi yang disahkan sebelum keberangkatan dari Indonesia.",
    workCulture: [
      "Kemiripan bahasa mempermudah adaptasi awal, namun disiplin aturan perusahaan dan izin tinggal (PLKS) tetap wajib dipatuhi.",
    ],
    laborRegulations: [
      "Diatur di bawah Akta Kerja 1955 Malaysia termasuk ketentuan upah minimum nasional, hari rehat mingguan, dan batasan lembur.",
      "Pekerja wajib memiliki Pas Lawatan (Kerja Sementara) / PLKS yang sah serta perlindungan asuransi sosial (PERKESO).",
    ],
    healthAndSafety: [
      "Calon pekerja wajib lulus pemeriksaan kesehatan FOMEMA setelah tiba sesuai aturan imigrasi Malaysia.",
    ],
    transportation:
      "Kawasan Lembah Klang memiliki MRT, LRT, komuter, dan bus; di area industri dan perkebunan umumnya disediakan transportasi perusahaan.",
    embassyInfo: {
      name: "Kedutaan Besar Republik Indonesia (KBRI) Kuala Lumpur",
      address: "No. 233 Jalan Tun Razak, 50400 Kuala Lumpur, Malaysia",
      phone: null,
      website: "https://kemlu.go.id/kualalumpur",
    },
    officialSources: [
      {
        label: "KBRI Kuala Lumpur",
        url: "https://kemlu.go.id/kualalumpur",
      },
      {
        label: "Portal SISKOP2MI",
        url: "https://siskop2mi.bp2mi.go.id/",
      },
    ],
    lastReviewedAt: "2026-12-20",
  },
];

export function getCountryBySlug(slug: string): DestinationCountry | undefined {
  return destinationCountries.find((country) => country.slug === slug);
}
