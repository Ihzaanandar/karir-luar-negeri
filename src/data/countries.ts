import type { DestinationCountry } from "@/types/country";

export const destinationCountries: DestinationCountry[] = [
  {
    slug: "eropa-barat-uk",
    name: "Eropa Barat & UK",
    officialName: "Eropa Barat & Inggris (UK, Belanda, Jerman)",
    region: "Eropa Barat",
    heroImage: "/images/countries/jerman.jpg",
    heroImageAlt:
      "Pemandangan kawasan kota modern di Eropa Barat (Jerman, Belanda, dan Inggris)",
    programConfirmedByCompany: true,
    shortDescription:
      "Cakupan penempatan meliputi Inggris (UK), Belanda, dan Jerman pada bidang General Worker, Skilled Worker, dan Plantation.",
    description:
      "Wilayah Eropa Barat termasuk Inggris (UK), Belanda, dan Jerman menawarkan peluang kerja terstruktur pada sektor General Worker, Skilled Worker, serta Plantation (perkebunan/agrikultur). Setiap penempatan mengikuti ketentuan visa kerja resmi serta standar keselamatan dan jam kerja Eropa.",
    generalInfo: {
      capital: "London / Amsterdam / Berlin",
      language: "Bahasa Inggris / Belanda / Jerman",
      currency: "GBP (Pound Sterling) & EUR (Euro)",
      timezone: "UTC+0 hingga UTC+1",
      climate: "Sedang dengan empat musim",
    },
    jobSectors: [
      "General Worker",
      "Skilled Worker",
      "Plantation",
    ],
    workOpportunities:
      "Kesempatan kerja terbuka untuk tenaga kerja umum (General Worker), tenaga terampil bersertifikat/berpengalaman (Skilled Worker), serta sektor perkebunan dan pertanian modern (Plantation) di Inggris, Belanda, dan Jerman.",
    workCulture: [
      "Ketepatan waktu, disiplin keselamatan kerja, dan pemisahan jelas antara jam kerja dan waktu istirahat sangat dihargai.",
      "Komunikasi kerja berlangsung profesional, langsung, dan mengacu pada kontrak tertulis.",
    ],
    laborRegulations: [
      "Upah, jam kerja mingguan, dan hak cuti mengikuti undang-undang ketenagakerjaan masing-masing negara di Eropa Barat dan Inggris.",
      "Peserta bekerja menggunakan visa kerja resmi dan kontrak yang disepakati sebelum keberangkatan.",
    ],
    healthAndSafety: [
      "Lingkungan kerja mematuhi standar Keselamatan dan Kesehatan Kerja (K3) Eropa serta perlindungan medis sesuai ketentuan negara penempatan.",
    ],
    transportation:
      "Didukung jaringan kereta regional, bus antarwilayah, dan transportasi umum yang tertata baik.",
    embassyInfo: {
      name: "Perwakilan RI (KBRI London / Den Haag / Berlin)",
      address: "Lehrter Straße 16–17, 10557 Berlin, Jerman (KBRI Berlin)",
      phone: null,
      website: "https://kemlu.go.id/berlin",
    },
    officialSources: [
      {
        label: "KBRI Berlin",
        url: "https://kemlu.go.id/berlin",
      },
      {
        label: "KBRI London",
        url: "https://kemlu.go.id/london",
      },
    ],
    lastReviewedAt: "2026-12-21",
  },
  {
    slug: "eropa-tengah-timur",
    name: "Eropa Tengah & Timur",
    officialName: "Eropa Tengah & Timur (Ceko, Slovakia, Polandia, Bulgaria, dll.)",
    region: "Eropa Tengah & Timur",
    heroImage: "/images/countries/eropa-tengah-timur.jpg",
    heroImageAlt:
      "Pemandangan kota bersejarah dan sungai di kawasan Eropa Tengah dan Timur",
    programConfirmedByCompany: true,
    shortDescription:
      "Meliputi Republik Ceko, Slovakia, Polandia, Bulgaria, dan sekitarnya untuk posisi General Worker, Skilled Worker, serta Plantation.",
    description:
      "Negara-negara Eropa Tengah dan Timur seperti Republik Ceko, Slovakia, Polandia, Bulgaria, dan wilayah sekitarnya memiliki kebutuhan tenaga kerja aktif pada bidang General Worker, Skilled Worker, dan Plantation dengan prosedur visa kerja resmi.",
    generalInfo: {
      capital: "Praha / Bratislava / Warsawa / Sofia",
      language: "Bahasa setempat & Bahasa Inggris dasar",
      currency: "CZK / EUR / PLN / BGN",
      timezone: "UTC+1 hingga UTC+2",
      climate: "Empat musim (musim panas hangat, musim dingin sejuk hingga bersalju)",
    },
    jobSectors: [
      "General Worker",
      "Skilled Worker",
      "Plantation",
    ],
    workOpportunities:
      "Permintaan tenaga kerja mencakup sektor industri umum (General Worker), keahlian teknis (Skilled Worker), serta perkebunan dan pertanian (Plantation) di Ceko, Slovakia, Polandia, Bulgaria, dan negara Eropa sekitarnya.",
    workCulture: [
      "Mengutamakan tanggung jawab kerja, kerja sama tim di lapangan, serta kepatuhan terhadap jadwal shift.",
      "Adaptasi terhadap empat musim dan lingkungan kerja multinasional menjadi nilai tambah bagi peserta.",
    ],
    laborRegulations: [
      "Kontrak kerja dan jam kerja tunduk pada peraturan ketenagakerjaan Uni Eropa / negara tujuan setempat.",
      "Pekerja wajib memiliki izin tinggal dan izin kerja resmi sesuai negara penempatan.",
    ],
    healthAndSafety: [
      "Pemeriksaan kesehatan pra-keberangkatan dan kepatuhan penggunaan perlengkapan keselamatan kerja (APD) di area industri maupun perkebunan.",
    ],
    transportation:
      "Tersedia jaringan trem, bus kota, dan kereta antarkota yang menghubungkan kawasan industri dan permukiman.",
    embassyInfo: {
      name: "Perwakilan RI (KBRI Praha / Bratislava / Warsawa / Sofia)",
      address: "Nad Buďánkami II 1944/7, 150 00 Praha 5, Republik Ceko (KBRI Praha)",
      phone: null,
      website: "https://kemlu.go.id/prague",
    },
    officialSources: [
      {
        label: "KBRI Praha",
        url: "https://kemlu.go.id/prague",
      },
      {
        label: "KBRI Warsawa",
        url: "https://kemlu.go.id/warsaw",
      },
    ],
    lastReviewedAt: "2026-12-21",
  },
  {
    slug: "amerika-serikat",
    name: "Amerika Serikat (US)",
    officialName: "Amerika Serikat (United States)",
    region: "Amerika Utara",
    heroImage: "/images/countries/amerika-serikat.jpg",
    heroImageAlt: "Pemandangan kawasan perkotaan modern di Amerika Serikat",
    programConfirmedByCompany: true,
    shortDescription:
      "Peluang kerja sektor Restoran dan Hospitality (Resto / Hospitality) di Amerika Serikat melalui prosedur resmi.",
    description:
      "Amerika Serikat membuka peluang penempatan pada bidang Restoran dan Hospitality (Resto / Hospitality) bagi kandidat yang memenuhi kualifikasi kerja dan persyaratan visa resmi.",
    generalInfo: {
      capital: "Washington, D.C.",
      language: "Bahasa Inggris",
      currency: "Dolar Amerika Serikat (USD)",
      timezone: "UTC-5 hingga UTC-8",
      climate: "Beragam (empat musim di sebagian besar negara bagian)",
    },
    jobSectors: [
      "Resto / Hospitality",
      "Layanan Dapur & Kuliner",
      "Pelayanan Tamu",
    ],
    workOpportunities:
      "Bidang Restoran dan Hospitality mencakup pelayanan pelanggan, operasional dapur, serta dukungan layanan perhotelan/restoran sesuai kebutuhan pemberi kerja di Amerika Serikat.",
    workCulture: [
      "Pelayanan ramah, cekatan, komunikasi jelas, dan standar kebersihan pangan yang tinggi menjadi prioritas utama.",
      "Ketepatan waktu pergantian shift dan kerja tim sangat diperhatikan di industri hospitality.",
    ],
    laborRegulations: [
      "Jam kerja, upah per jam/bulanan, serta ketentuan lembur mengacu pada aturan ketenagakerjaan federal dan negara bagian Amerika Serikat.",
      "Keberangkatan hanya dilakukan dengan visa kerja resmi yang sesuai kategori penempatan.",
    ],
    healthAndSafety: [
      "Penerapan standar kebersihan dapur, keselamatan kerja hospitality, dan pemeriksaan medis sesuai ketentuan.",
    ],
    transportation:
      "Bergantung kota penempatan; kota besar memiliki metro dan bus umum, sementara area tertentu mengandalkan transportasi lokal atau akomodasi dekat lokasi kerja.",
    embassyInfo: {
      name: "Kedutaan Besar Republik Indonesia (KBRI) Washington, D.C.",
      address: "2020 Massachusetts Avenue NW, Washington, D.C. 20036, USA",
      phone: null,
      website: "https://kemlu.go.id/washington",
    },
    officialSources: [
      {
        label: "KBRI Washington, D.C.",
        url: "https://kemlu.go.id/washington",
      },
    ],
    lastReviewedAt: "2026-12-21",
  },
  {
    slug: "jepang",
    name: "Jepang",
    officialName: "Jepang (Japan)",
    region: "Asia Timur",
    heroImage: "/images/countries/jepang.jpg",
    heroImageAlt: "Pemandangan kawasan perkotaan modern di Tokyo, Jepang",
    programConfirmedByCompany: true,
    shortDescription:
      "Penempatan di Jepang berfokus pada bidang Resource Hotel (perhotelan/resort), Pertanian, dan Peternakan.",
    description:
      "Jepang merupakan negara tujuan dengan standar kerja yang rapi dan aman. Fokus penempatan kami di Jepang meliputi sektor Resource Hotel (operasional hotel & resort), Pertanian, dan Peternakan sesuai ketentuan kontrak dan izin kerja resmi.",
    generalInfo: {
      capital: "Tokyo",
      language: "Bahasa Jepang",
      currency: "Yen Jepang (JPY)",
      timezone: "UTC+9 (lebih cepat 2 jam dari WIB)",
      climate: "Empat musim (semi, panas, gugur, dingin)",
    },
    jobSectors: [
      "Resource Hotel",
      "Pertanian",
      "Peternakan",
    ],
    workOpportunities:
      "Kebutuhan tenaga kerja di Jepang terbuka luas untuk pengelolaan fasilitas hotel dan resort (Resource Hotel), budidaya pertanian modern, serta operasional peternakan di berbagai prefektur.",
    workCulture: [
      "Menjunjung tinggi ketepatan waktu, kerapian (5S), kesantunan dalam pelayanan, serta kepatuhan terhadap SOP.",
      "Kerja sama tim dan pelaporan kondisi kerja secara jujur sangat dihargai.",
    ],
    laborRegulations: [
      "Upah minimum ditetapkan per prefektur berdasarkan undang-undang ketenagakerjaan Jepang dan berlaku setara bagi pekerja asing maupun lokal.",
      "Jam kerja standar umumnya 8 jam per hari atau 40 jam per minggu, disertai ketentuan lembur resmi.",
    ],
    healthAndSafety: [
      "Wajib menjalani pemeriksaan kesehatan pra-keberangkatan serta mematuhi standar K3 di lingkungan hotel, lahan pertanian, maupun peternakan.",
    ],
    transportation:
      "Didukung jaringan kereta api dan bus yang tepat waktu; pada area pertanian/peternakan atau resort umumnya tersedia akses asrama dekat lokasi kerja.",
    embassyInfo: {
      name: "Kedutaan Besar Republik Indonesia (KBRI) Tokyo",
      address: "5-2-9 Higashi Gotanda, Shinagawa-ku, Tokyo 141-0022, Jepang",
      phone: null,
      website: "https://kemlu.go.id/tokyo",
    },
    officialSources: [
      {
        label: "Portal Resmi KBRI Tokyo",
        url: "https://kemlu.go.id/tokyo",
      },
    ],
    lastReviewedAt: "2026-12-21",
  },
  {
    slug: "korea-selatan",
    name: "Korea Selatan (Busan)",
    officialName: "Republik Korea — Kawasan Industri Busan",
    region: "Asia Timur",
    heroImage: "/images/countries/korea-selatan.jpg",
    heroImageAlt: "Pemandangan kawasan kota di Korea Selatan",
    programConfirmedByCompany: true,
    shortDescription:
      "Penempatan tenaga kerja sektor Pabrik dan Manufaktur di kawasan industri Busan, Korea Selatan.",
    description:
      "Busan merupakan kota pelabuhan dan pusat industri utama di Korea Selatan. Penempatan berfokus pada sektor pabrik dan manufaktur di Busan dengan kontrak kerja resmi dan perlindungan hukum ketenagakerjaan Korea Selatan.",
    generalInfo: {
      capital: "Seoul (Lokasi penempatan utama: Busan)",
      language: "Bahasa Korea",
      currency: "Won Korea Selatan (KRW)",
      timezone: "UTC+9 (lebih cepat 2 jam dari WIB)",
      climate: "Empat musim (pesisir Busan relatif lebih sejuk)",
    },
    jobSectors: [
      "Pabrik & Manufaktur (Busan)",
      "Produksi Industri",
    ],
    workOpportunities:
      "Peluang kerja di sektor pabrik dan manufaktur di Busan mencakup operasional lini produksi, pengemasan, serta dukungan proses industri sesuai kebutuhan perusahaan mitra.",
    workCulture: [
      "Ritme kerja terstruktur dan menghargai ketepatan penyelesaian target produksi.",
      "Kesadaran keselamatan mesin pabrik dan kerja sama antartim sangat diutamakan.",
    ],
    laborRegulations: [
      "Upah minimum nasional ditetapkan setiap tahun oleh pemerintah Korea Selatan dan berlaku setara bagi pekerja migran formal.",
      "Jam kerja, hari libur, serta upah lembur mengikuti aturan ketenagakerjaan Korea Selatan.",
    ],
    healthAndSafety: [
      "Standar K3 industri diterapkan ketat di lingkungan pabrik Busan, didukung pemeriksaan kesehatan pra-keberangkatan.",
    ],
    transportation:
      "Busan memiliki sistem kereta bawah tanah (Busan Metro), bus kota, dan akses kereta cepat KTX yang terjangkau serta terintegrasi.",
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
    ],
    lastReviewedAt: "2026-12-21",
  },
];

export function getCountryBySlug(slug: string): DestinationCountry | undefined {
  return destinationCountries.find((country) => country.slug === slug);
}
