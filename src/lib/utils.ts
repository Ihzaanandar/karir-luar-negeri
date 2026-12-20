export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

const MONTHS_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export function formatDateID(isoDate: string | null | undefined): string {
  if (!isoDate) return "Belum tersedia";
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  const year = Number(match[1]);
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  const monthName = MONTHS_ID[monthIdx];
  if (!monthName) return isoDate;
  return `${day} ${monthName} ${year}`;
}

export function formatSalary(
  salary: number | null,
  salaryRangeText: string | null,
  currency: string,
  period: string
): string {
  if (salary !== null && Number.isFinite(salary)) {
    const formatted = new Intl.NumberFormat("id-ID").format(salary);
    return `${currency} ${formatted} / ${period}`;
  }
  if (salaryRangeText) {
    return `${currency} ${salaryRangeText} / ${period}`;
  }
  return "Menunggu konfirmasi resmi";
}

export function isDatePast(isoDate: string, referenceDate?: string): boolean {
  const ref = referenceDate ?? new Date().toISOString().slice(0, 10);
  return isoDate < ref;
}
