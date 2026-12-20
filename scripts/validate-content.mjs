import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const today = new Date().toISOString().slice(0, 10);

function readText(relPath) {
  return fs.readFileSync(path.join(rootDir, relPath), "utf8");
}

function checkImageExists(publicRelativePath, errors) {
  const clean = publicRelativePath.replace(/^\/+/, "");
  const fullPath = path.join(rootDir, "public", clean);
  if (!fs.existsSync(fullPath)) {
    errors.push(`File gambar tidak ditemukan: public/${clean}`);
  }
}

function extractMatches(source, regex) {
  const results = [];
  let match;
  while ((match = regex.exec(source)) !== null) {
    results.push(match[1]);
  }
  return results;
}

const errors = [];
const warnings = [];

// 1. Verify referenced images exist under public/
const siteConfigSrc = readText("src/data/site-config.ts");
const countriesSrc = readText("src/data/countries.ts");
const jobsSrc = readText("src/data/jobs.ts");
const gallerySrc = readText("src/data/gallery.ts");
const homeSrc = readText("src/app/page.tsx");

const imagePaths = [
  ...extractMatches(siteConfigSrc, /logoPath:\s*"([^"]+)"/g),
  ...extractMatches(countriesSrc, /heroImage:\s*"([^"]+)"/g),
  ...extractMatches(gallerySrc, /imageSrc:\s*"([^"]+)"/g),
  ...extractMatches(homeSrc, /src="(\/images\/[^"]+)"/g),
];

for (const img of new Set(imagePaths)) {
  checkImageExists(img, errors);
}

// 2. Check duplicate country slugs
const countrySlugs = extractMatches(countriesSrc, /slug:\s*"([^"]+)"/g);
const uniqueCountrySlugs = new Set(countrySlugs);
if (countrySlugs.length !== uniqueCountrySlugs.size) {
  errors.push("Ditemukan slug negara duplikat pada src/data/countries.ts");
}

// 3. Parse job blocks lightly to validate slugs, countrySlug, status, and validUntil
const jobBlocks = jobsSrc.split(/\n  \{/).slice(1);
const seenJobSlugs = new Set();

for (const block of jobBlocks) {
  const slug = /slug:\s*"([^"]+)"/.exec(block)?.[1];
  const countrySlug = /countrySlug:\s*"([^"]+)"/.exec(block)?.[1];
  const pubStatus = /publicationStatus:\s*"([^"]+)"/.exec(block)?.[1];
  const validUntil = /validUntil:\s*"([^"]+)"/.exec(block)?.[1];
  const isPreview = /isReferencePreview:\s*true/.test(block);

  if (!slug) {
    errors.push("Terdapat entri lowongan tanpa slug di src/data/jobs.ts");
    continue;
  }

  if (seenJobSlugs.has(slug)) {
    errors.push(`Slug lowongan duplikat: ${slug}`);
  }
  seenJobSlugs.add(slug);

  if (!countrySlug || !uniqueCountrySlugs.has(countrySlug)) {
    errors.push(
      `Lowongan "${slug}" memiliki countrySlug tidak valid: "${countrySlug}"`
    );
  }

  if (pubStatus === "published") {
    if (!validUntil) {
      errors.push(`Lowongan published "${slug}" wajib memiliki validUntil.`);
    } else if (validUntil < today) {
      errors.push(
        `Lowongan published "${slug}" sudah melewati validUntil (${validUntil} < ${today}). Ubah menjadi "expired" atau perbarui tanggal berlaku.`
      );
    }
  }

  if (isPreview) {
    warnings.push(
      `Lowongan "${slug}" bertanda isReferencePreview=true (menunggu nomor SIP2MI resmi perusahaan).`
    );
  }
}

// 4. Verify draft jobs are excluded by getPublicJobs()
if (!jobsSrc.includes('job.publicationStatus !== "draft"')) {
  errors.push(
    "getPublicJobs() pada src/data/jobs.ts harus menyaring status 'draft' agar tidak dipublikasikan."
  );
}

// 5. Verify WhatsApp env format if set
const waEnv = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
if (waEnv) {
  const digits = waEnv.replace(/[^\d]/g, "");
  if (digits.length < 10 || digits.length > 15) {
    errors.push(
      `NEXT_PUBLIC_WHATSAPP_NUMBER tidak valid (${waEnv}). Gunakan 10-15 digit format internasional.`
    );
  }
}

// 6. Verify external URLs use https://
const externalUrls = [
  ...extractMatches(countriesSrc, /url:\s*"([^"]+)"/g),
  ...extractMatches(countriesSrc, /website:\s*"([^"]+)"/g),
  ...extractMatches(siteConfigSrc, /officialVerificationUrl:\s*"([^"]+)"/g),
];
for (const url of externalUrls) {
  if (!url.startsWith("https://")) {
    errors.push(`URL eksternal wajib menggunakan HTTPS: ${url}`);
  }
}

// 7. Strict production placeholder guard (optional via STRICT_VERIFIED_ONLY=true)
if (process.env.STRICT_VERIFIED_ONLY === "true" && warnings.length > 0) {
  errors.push(
    "STRICT_VERIFIED_ONLY=true aktif dan masih terdapat entri isReferencePreview=true."
  );
}

console.log("=== Validasi Konten Lokal P3MI ===");
console.log(`Negara terdata: ${countrySlugs.length}`);
console.log(`Entri lowongan terdata: ${jobBlocks.length}`);
console.log(`Gambar terverifikasi: ${new Set(imagePaths).size}`);

if (warnings.length > 0) {
  console.log("\nPeringatan:");
  for (const w of warnings) console.log(`  [WARN] ${w}`);
}

if (errors.length > 0) {
  console.error("\nKesalahan Validasi:");
  for (const err of errors) console.error(`  [ERROR] ${err}`);
  process.exit(1);
}

console.log("\nValidasi konten berhasil tanpa error.");
