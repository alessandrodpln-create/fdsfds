import { createFileRoute } from "@tanstack/react-router";
import { Clock, MapPin, Phone, Star } from "lucide-react";

import { AppointmentTally } from "@/components/AppointmentTally";
import { GARAGE, OPENING_HOURS } from "@/data/garage";
export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Rendez-vous | Garage Urso Angelo Farciennes" },
      {
        name: "description",
        content:
          "Prenez rendez-vous au Garage Urso Angelo à Farciennes (Rue de Lambusart 79/B). Appelez le 071 40 10 97 ou envoyez votre demande en ligne.",
      },
      { property: "og:title", content: "Prendre rendez-vous | Garage Urso Angelo" },
      {
        property: "og:description",
        content:
          "Demandez un rendez-vous mécanique en ligne ou contactez le Garage Urso Angelo au 071 40 10 97.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <section className="border-b border-border bg-surface py-12 sm:py-16">
        <div className="container-site space-y-4">
          <h1 className="text-4xl font-bold text-foreground sm:text-5xl">
            Contact &amp; demande de rendez-vous
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Remplissez le formulaire ci-dessous pour demander un rendez-vous à l&apos;atelier, ou
            appelez-nous directement au{" "}
            <a href={GARAGE.phoneHref} className="font-semibold text-primary hover:underline">
              {GARAGE.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="section-band">
        <div className="container-site space-y-10">
          <div className="mx-auto w-full max-w-5xl">
            <AppointmentTally />
          </div>

          <aside className="grid min-w-0 gap-6 md:grid-cols-2">
            <div className="space-y-3 rounded-lg border border-primary/40 bg-surface p-6">
              <p className="text-sm font-medium text-muted-foreground">Appel direct atelier</p>
              <a
                href={GARAGE.phoneHref}
                className="font-display inline-flex items-center gap-3 text-3xl font-bold text-foreground transition-colors hover:text-primary"
              >
                <Phone className="size-6 text-primary" aria-hidden="true" />
                {GARAGE.phoneDisplay}
              </a>
              <div className="flex items-center gap-2 pt-2 text-sm text-muted-foreground">
                <Star className="size-4 fill-star text-star" aria-hidden="true" />
                <span className="font-semibold text-foreground">{GARAGE.rating}</span>
                <span>({GARAGE.reviewsCount})</span>
              </div>
            </div>

            <div className="space-y-4 rounded-lg border border-border bg-card p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="space-y-1 text-sm">
                  <p className="font-semibold text-foreground">Adresse</p>
                  <p className="text-muted-foreground">{GARAGE.addressLine}</p>
                  <p className="text-muted-foreground">
                    {GARAGE.postalCity} ({GARAGE.country})
                  </p>
                  <a
                    href={GARAGE.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block pt-1 font-medium text-primary hover:underline"
                  >
                    Ouvrir dans Google Maps
                  </a>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Clock className="size-4 text-primary" aria-hidden="true" />
                  <span>Horaires d&apos;ouverture</span>
                </div>
                <dl className="divide-y divide-border text-sm">
                  {OPENING_HOURS.map((row) => (
                    <div key={row.days} className="flex flex-wrap justify-between gap-2 py-2">
                      <dt className="font-medium text-foreground">{row.days}</dt>
                      <dd className={row.closed ? "font-medium text-primary" : "text-muted-foreground"}>
                        {row.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}