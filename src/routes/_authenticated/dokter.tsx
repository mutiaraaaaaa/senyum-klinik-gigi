import { createFileRoute } from "@tanstack/react-router";

import { PageHeading, StatusPill } from "@/components/page-heading";
import { useClinicNow } from "@/hooks/use-clinic-now";
import {
  CLINIC,
  DAY_NAMES,
  DOCTORS,
  doctorHoursOn,
  formatMinutes,
  isDoctorAvailable,
  type Doctor,
} from "@/lib/clinic-data";

export const Route = createFileRoute("/_authenticated/dokter")({
  head: () => ({
    meta: [
      { title: `Dokter yang tersedia — ${CLINIC.name}` },
      { name: "description", content: "Daftar dokter gigi dan jadwal praktiknya." },
      { property: "og:title", content: `Dokter yang tersedia — ${CLINIC.name}` },
      { property: "og:description", content: "Daftar dokter gigi dan jadwal praktiknya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DokterPage,
});

function initials(doctor: Doctor): string {
  return doctor.name
    .replace(/^drg\.\s*/, "")
    .split(",", 1)
    .join("")
    .split(" ")
    .slice(0, 2)
    .map((w) => w.charAt(0))
    .join("");
}

function DokterPage() {
  const now = useClinicNow();

  return (
    <div>
      <PageHeading
        title="Dokter yang tersedia"
        text="Jadwal praktik setiap dokter. Tanda hijau berarti dokter sedang praktik saat ini."
      />
      <ul className="grid gap-4 md:grid-cols-2">
        {DOCTORS.map((doctor) => {
          const available = now ? isDoctorAvailable(doctor, now) : false;
          const today = now ? doctorHoursOn(doctor, now.day) : null;
          return (
            <li key={doctor.id} className="rounded-2xl border bg-card p-5 shadow-soft">
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-accent font-display text-lg font-semibold text-accent-foreground">
                  {initials(doctor)}
                </span>
                <div className="min-w-0">
                  <h2 className="font-semibold text-foreground">{doctor.name}</h2>
                  <p className="text-sm text-primary">{doctor.specialty}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{doctor.focus}</p>
                </div>
              </div>

              {now && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <StatusPill on={available} onLabel="Sedang praktik" offLabel="Tidak praktik saat ini" />
                  {today && !available && now.minutes < today.start && (
                    <span className="text-xs text-muted-foreground">
                      Praktik hari ini mulai {formatMinutes(today.start)}
                    </span>
                  )}
                </div>
              )}

              <dl className="mt-4 space-y-1.5 border-t pt-4 text-sm">
                {doctor.schedule.map((slot) => (
                  <div key={slot.days.join("-")} className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">
                      {slot.days.map((d) => DAY_NAMES[d] ?? "").join(", ")}
                    </dt>
                    <dd className="shrink-0 font-medium text-foreground">
                      {formatMinutes(slot.start)} – {formatMinutes(slot.end)}
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
