import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarClock, Stethoscope, Wallet } from "lucide-react";

import { ClinicLogo, ToothIcon } from "@/components/tooth-logo";
import { Button } from "@/components/ui/button";
import { useRedirectSignedIn } from "@/hooks/use-redirect-signed-in";
import { CLINIC } from "@/lib/clinic-data";

const description =
  "Masuk untuk melihat dokter yang tersedia, jam buka klinik, dan harga perawatan gigi.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${CLINIC.name} — Dokter, jam buka, dan harga perawatan` },
      { name: "description", content: description },
      { property: "og:title", content: CLINIC.name },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features = [
  { icon: Stethoscope, title: "Dokter yang tersedia", text: "Lihat siapa yang praktik hari ini." },
  { icon: CalendarClock, title: "Jam buka klinik", text: "Jadwal buka dari Senin sampai Sabtu." },
  { icon: Wallet, title: "Harga per keluhan", text: "Tambal, behel, cabut, veneer, gigi palsu." },
];

function Index() {
  useRedirectSignedIn();

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <ToothIcon className="pointer-events-none absolute -right-24 -top-16 size-[28rem] text-secondary sm:size-[36rem]" />

      <header className="relative mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-5">
        <ClinicLogo />
        <Button asChild variant="outline" className="shrink-0">
          <Link to="/auth">Masuk</Link>
        </Button>
      </header>

      <main className="relative mx-auto max-w-5xl px-5 pb-20 pt-12 sm:pt-24">
        <p className="inline-flex rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground">
          Untuk pasien {CLINIC.name}
        </p>
        <h1 className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-tight text-foreground sm:text-6xl">
          Senyum sehat dimulai dari informasi yang jelas.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted-foreground">
          {CLINIC.tagline} Masuk ke akun Anda untuk melihat dokter yang tersedia, jam buka, dan
          harga perawatan.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link to="/auth">Masuk</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link to="/auth" search={{ mode: "daftar" }}>
              Daftar akun baru
            </Link>
          </Button>
        </div>

        <ul className="mt-16 grid gap-4 sm:grid-cols-3">
          {features.map((f) => (
            <li key={f.title} className="rounded-2xl border bg-card p-5 shadow-soft">
              <span className="grid size-10 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                <f.icon className="size-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-semibold text-foreground">{f.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
