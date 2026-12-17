import { createFileRoute } from "@tanstack/react-router";

import { PageHeading } from "@/components/page-heading";
import { CLINIC, SERVICES, formatRupiah } from "@/lib/clinic-data";

export const Route = createFileRoute("/_authenticated/harga")({
  head: () => ({
    meta: [
      { title: `Harga perawatan — ${CLINIC.name}` },
      { name: "description", content: "Harga tambal gigi, behel, cabut gigi, veneer komposit, dan gigi palsu." },
      { property: "og:title", content: `Harga perawatan — ${CLINIC.name}` },
      { property: "og:description", content: "Harga tambal gigi, behel, cabut gigi, veneer komposit, dan gigi palsu." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HargaPage,
});

function HargaPage() {
  return (
    <div>
      <PageHeading
        title="Harga per keluhan"
        text="Kisaran biaya setiap perawatan. Biaya pasti ditentukan setelah pemeriksaan oleh dokter."
      />
      <ul className="grid gap-4 md:grid-cols-2">
        {SERVICES.map((service) => (
          <li key={service.id} className="flex flex-col rounded-2xl border bg-card p-5 shadow-soft">
            <h2 className="text-lg font-semibold text-foreground">{service.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{service.description}</p>
            <div className="mt-4 border-t pt-4">
              <p className="font-display text-2xl font-semibold text-primary">
                {formatRupiah(service.priceFrom)}
                <span className="font-sans text-base font-medium text-muted-foreground">
                  {" "}
                  – {formatRupiah(service.priceTo)}
                </span>
              </p>
              <p className="text-sm text-muted-foreground">{service.unit}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
