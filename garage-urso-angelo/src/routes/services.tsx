import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, Check, Phone } from "lucide-react";

import atelierDiagnostic from "@/assets/atelier-diagnostic.jpg";
import { Button } from "@/components/ui/button";
import { GARAGE, SERVICES } from "@/data/garage";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Nos services mécaniques | Garage Urso Angelo Farciennes" },
      {
        name: "description",
        content:
          "Découvrez nos prestations au Garage Urso Angelo à Farciennes : entretien, mécanique générale, freinage, pneus, climatisation, diagnostic électronique et préparation au contrôle technique.",
      },
      { property: "og:title", content: "Nos services | Garage Urso Angelo Farciennes" },
      {
        property: "og:description",
        content:
          "Entretien complet, réparations mécaniques, freinage, pneus, climatisation et diagnostic électronique toutes marques à Farciennes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="border-b border-border bg-surface py-14 sm:py-20">
        <div className="container-site grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <h1 className="text-4xl font-bold text-foreground sm:text-5xl">
              Nos services d&apos;entretien et de réparation
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Nous intervenons sur les véhicules de toutes marques à Farciennes. Chaque intervention
              commence par un contrôle précis et des explications claires, sans frais cachés.
            </p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Button asChild variant="cta" size="lg">
                <Link to="/contact">
                  <Calendar className="size-5" aria-hidden="true" />
                  Prendre rendez-vous
                </Link>
              </Button>
              <Button asChild variant="phone" size="lg">
                <a href={GARAGE.phoneHref}>
                  <Phone className="size-5 text-primary" aria-hidden="true" />
                  {GARAGE.phoneDisplay}
                </a>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <img
              src={atelierDiagnostic}
              alt="Diagnostic électronique sur moteur au Garage Urso Angelo"
              className="aspect-4/3 w-full rounded-lg border border-border object-cover"
            />
          </div>
        </div>
      </section>

      <section className="section-band">
        <div className="container-site space-y-6">
          {SERVICES.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="grid gap-6 rounded-lg border border-border bg-card p-6 sm:p-8 lg:grid-cols-12"
            >
              <div className="space-y-3 lg:col-span-5">
                <span className="font-display text-xs font-semibold tracking-widest text-primary">
                  0{index + 1}
                </span>
                <h2 className="text-2xl font-bold text-card-foreground">{service.title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {service.detailedDescription}
                </p>
              </div>

              <ul className="grid gap-3 border-t border-border pt-5 sm:grid-cols-2 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                {service.included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface py-14 sm:py-16">
        <div className="container-site flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              Un doute sur l&apos;intervention dont votre voiture a besoin ?
            </h2>
            <p className="text-base text-muted-foreground">
              Appelez directement l&apos;atelier au {GARAGE.phoneDisplay} ou décrivez votre besoin en
              ligne pour fixer un passage.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="cta" size="lg">
              <Link to="/contact">
                <Calendar className="size-5" aria-hidden="true" />
                Prendre rendez-vous
              </Link>
            </Button>
            <Button asChild variant="phone" size="lg">
              <a href={GARAGE.phoneHref}>
                <Phone className="size-5 text-primary" aria-hidden="true" />
                {GARAGE.phoneDisplay}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}