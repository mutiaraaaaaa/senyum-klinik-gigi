import { createFileRoute } from "@tanstack/react-router";

import { PageHeading, StatusPill } from "@/components/page-heading";
import { useClinicNow } from "@/hooks/use-clinic-now";
import { CLINIC, DAY_NAMES, OPENING_HOURS, formatRange, isClinicOpen } from "@/lib/clinic-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/jam-buka")({
  head: () => ({
    meta: [
      { title: `Jam buka — ${CLINIC.name}` },
      { name: "description", content: "Jam buka klinik setiap hari dalam seminggu." },
      { property: "og:title", content: `Jam buka — ${CLINIC.name}` },
      { property: "og:description", content: "Jam buka klinik setiap hari dalam seminggu." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: JamBukaPage,
});

// Monday first, Sunday last.
const dayOrder = [1, 2, 3, 4, 5, 6, 0];

function JamBukaPage() {
  const now = useClinicNow();

  return (
    <div>
      <PageHeading
        title="Jam buka klinik"
        text={`Semua jam dalam waktu ${CLINIC.timeZoneLabel}.`}
      />

      {now && (
        <div className="mb-5">
          <StatusPill on={isClinicOpen(now)} onLabel="Buka sekarang" offLabel="Sedang tutup" />
        </div>
      )}

      <ul className="max-w-xl overflow-hidden rounded-2xl border bg-card shadow-soft">
        {dayOrder.map((day) => {
          const hours = OPENING_HOURS[day] ?? null;
          const isToday = now?.day === day;
          return (
            <li
              key={day}
              className={cn(
                "flex items-center justify-between gap-4 border-b px-5 py-4 last:border-b-0",
                isToday && "bg-secondary",
              )}
            >
              <span className="flex items-center gap-2 font-medium text-foreground">
                {DAY_NAMES[day] ?? ""}
                {isToday && (
                  <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">
                    Hari ini
                  </span>
                )}
              </span>
              <span className={hours ? "font-medium text-foreground" : "text-muted-foreground"}>
                {hours ? formatRange(hours) : "Tutup"}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
