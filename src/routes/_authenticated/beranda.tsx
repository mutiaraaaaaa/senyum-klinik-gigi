import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarClock, Stethoscope, Wallet } from "lucide-react";

import { StatusPill } from "@/components/page-heading";
import { useClinicNow } from "@/hooks/use-clinic-now";
import {
  CLINIC,
  DAY_NAMES,
  DOCTORS,
  OPENING_HOURS,
  SERVICES,
  doctorHoursOn,
  formatRange,
  formatRupiah,
  isClinicOpen,
} from "@/lib/clinic-data";

export const Route = createFileRoute("/_authenticated/beranda")({
  head: () => ({
    meta: [
      { title: `Beranda — ${CLINIC.name}` },
      { name: "description", content: "Ringkasan klinik hari ini: status buka, dokter, dan harga." },
      { property: "og:title", content: `Beranda — ${CLINIC.name}` },
      { property: "og:description", content: "Ringkasan klinik hari ini: status buka, dokter, dan harga." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: BerandaPage,
});

function BerandaPage() {
  const { user } = Route.useRouteContext();
  const now = useClinicNow();
  const meta = user.user_metadata as Record<string, unknown>;
  const rawName = meta["full_name"] ?? meta["name"];
  const firstName = typeof rawName === "string" ? rawName.trim().split(" ")[0] : undefined;

  const todayHours = now ? (OPENING_HOURS[now.day] ?? null) : null;
  const todayDoctors = now ? DOCTORS.filter((d) => doctorHoursOn(d, now.day) != null) : [];
  const cheapest = Math.min(...SERVICES.map((s) => s.priceFrom));

  const cards = [
    {
      to: "/dokter",
      icon: Stethoscope,
      title: "Dokter yang tersedia",
      text: now ? `${todayDoctors.length} dokter praktik hari ini` : "Lihat jadwal praktik dokter",
    },
    {
      to: "/jam-buka",
      icon: CalendarClock,
      title: "Jam buka klinik",
      text: todayHours ? `Hari ini ${formatRange(todayHours)}` : now ? "Hari ini tutup" : "Lihat jadwal buka",
    },
    {
      to: "/harga",
      icon: Wallet,
      title: "Harga perawatan",
      text: `Mulai dari ${formatRupiah(cheapest)}`,
    },
  ] as const;

  return (
    <div>
      <section className="rounded-3xl bg-primary p-6 text-primary-foreground shadow-soft sm:p-10">
        <p className="text-sm opacity-80">{now ? `Hari ${DAY_NAMES[now.day] ?? ""}` : "\u00a0"}</p>
        <h1 className="mt-1 font-display text-3xl font-semibold sm:text-4xl">
          Halo{firstName ? `, ${firstName}` : ""}!
        </h1>
        <p className="mt-2 max-w-xl opacity-90">Selamat datang di {CLINIC.name}.</p>
        {now && (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <StatusPill on={isClinicOpen(now)} onLabel="Klinik buka sekarang" offLabel="Klinik sedang tutup" />
            {todayHours && (
              <span className="text-sm opacity-90">
                Jam buka hari ini {formatRange(todayHours)} {CLINIC.timeZoneLabel}
              </span>
            )}
          </div>
        )}
      </section>

      <ul className="mt-6 grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <li key={c.to}>
            <Link
              to={c.to}
              className="group flex h-full flex-col rounded-2xl border bg-card p-5 shadow-soft transition-colors hover:border-primary"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                <c.icon className="size-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-semibold text-foreground">{c.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{c.text}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Lihat
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
