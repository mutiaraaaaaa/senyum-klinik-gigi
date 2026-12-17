// All clinic content shown in the app: name, opening hours, doctors and prices.

export const CLINIC = {
  name: "Klinik Gigi Senyum Sehat",
  tagline: "Perawatan gigi yang ramah untuk seluruh keluarga.",
  timeZone: "Asia/Makassar",
  timeZoneLabel: "WITA",
} as const;

export const DAY_NAMES = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"] as const;

/** Minutes since midnight, e.g. 9 * 60 for 09.00. */
export type TimeRange = { start: number; end: number };

/** Index 0 = Minggu. null = tutup. */
export const OPENING_HOURS: readonly (TimeRange | null)[] = [
  null,
  { start: 9 * 60, end: 20 * 60 },
  { start: 9 * 60, end: 20 * 60 },
  { start: 9 * 60, end: 20 * 60 },
  { start: 9 * 60, end: 20 * 60 },
  { start: 9 * 60, end: 20 * 60 },
  { start: 9 * 60, end: 16 * 60 },
];

export type ClinicNow = { day: number; minutes: number };

export function formatMinutes(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}.${String(m).padStart(2, "0")}`;
}

export function formatRange(range: TimeRange): string {
  return `${formatMinutes(range.start)} – ${formatMinutes(range.end)}`;
}

function inRange(range: TimeRange, minutes: number): boolean {
  return minutes >= range.start && minutes < range.end;
}

export function isClinicOpen(now: ClinicNow): boolean {
  const hours = OPENING_HOURS[now.day];
  return hours != null && inRange(hours, now.minutes);
}

/** Current weekday and time at the clinic, whatever the visitor's own time zone. */
export function getClinicNow(date: Date): ClinicNow {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: CLINIC.timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = Math.max(0, ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday")));
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  focus: string;
  schedule: readonly { days: readonly number[]; start: number; end: number }[];
};

export const DOCTORS: readonly Doctor[] = [
  {
    id: "anindya",
    name: "drg. Anindya Putri",
    specialty: "Dokter Gigi Umum",
    focus: "Pemeriksaan, tambal gigi, cabut gigi",
    schedule: [{ days: [1, 3, 5], start: 9 * 60, end: 15 * 60 }],
  },
  {
    id: "bagas",
    name: "drg. Bagas Pratama, Sp.Ort",
    specialty: "Spesialis Ortodonti",
    focus: "Pemasangan dan kontrol behel",
    schedule: [
      { days: [2, 4], start: 13 * 60, end: 20 * 60 },
      { days: [6], start: 9 * 60, end: 16 * 60 },
    ],
  },
  {
    id: "citra",
    name: "drg. Citra Lestari, Sp.KG",
    specialty: "Spesialis Konservasi Gigi",
    focus: "Tambal gigi, veneer komposit",
    schedule: [{ days: [1, 2, 3, 4], start: 15 * 60, end: 20 * 60 }],
  },
  {
    id: "dimas",
    name: "drg. Dimas Wijaya, Sp.Pros",
    specialty: "Spesialis Prostodonsia",
    focus: "Gigi palsu lepasan dan cekat",
    schedule: [
      { days: [3, 5], start: 15 * 60, end: 20 * 60 },
      { days: [6], start: 9 * 60, end: 16 * 60 },
    ],
  },
];

/** The doctor's practice hours on a given weekday, or null when not practising. */
export function doctorHoursOn(doctor: Doctor, day: number): TimeRange | null {
  const slot = doctor.schedule.find((s) => s.days.includes(day));
  return slot ? { start: slot.start, end: slot.end } : null;
}

export function isDoctorAvailable(doctor: Doctor, now: ClinicNow): boolean {
  const hours = doctorHoursOn(doctor, now.day);
  return hours != null && inRange(hours, now.minutes);
}

export type Service = {
  id: string;
  name: string;
  description: string;
  priceFrom: number;
  priceTo: number;
  unit: string;
};

export const SERVICES: readonly Service[] = [
  {
    id: "tambal",
    name: "Tambal gigi",
    description: "Menutup gigi berlubang dengan bahan sewarna gigi.",
    priceFrom: 250_000,
    priceTo: 500_000,
    unit: "per gigi",
  },
  {
    id: "behel",
    name: "Behel",
    description: "Merapikan susunan gigi. Sudah termasuk pemasangan rahang atas dan bawah.",
    priceFrom: 6_000_000,
    priceTo: 12_000_000,
    unit: "per paket",
  },
  {
    id: "cabut",
    name: "Cabut gigi",
    description: "Pencabutan gigi dengan bius lokal.",
    priceFrom: 300_000,
    priceTo: 700_000,
    unit: "per gigi",
  },
  {
    id: "veneer",
    name: "Veneer komposit",
    description: "Memperbaiki bentuk dan warna gigi depan dalam satu kunjungan.",
    priceFrom: 800_000,
    priceTo: 1_500_000,
    unit: "per gigi",
  },
  {
    id: "gigi-palsu",
    name: "Gigi palsu",
    description: "Pengganti gigi yang hilang, lepasan atau cekat.",
    priceFrom: 1_500_000,
    priceTo: 5_000_000,
    unit: "per rahang",
  },
];

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatRupiah(amount: number): string {
  return rupiah.format(amount).replace(/\u00a0/g, " ");
}
