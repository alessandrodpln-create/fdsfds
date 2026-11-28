import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, Clock, MapPin, Phone, Star } from "lucide-react";

import heroAtelier from "@/assets/hero-atelier.jpg";
import atelierFreinage from "@/assets/atelier-freinage.jpg";
import { Button } from "@/components/ui/button";
import { GARAGE, OPENING_HOURS, SERVICES, WHY_CHOOSE_US } from "@/data/garage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Garage Urso Angelo à Farciennes | Entretien & Réparation Automobile" },
      {
        name: "description",
        content:
          "Garage Urso Angelo à Farciennes (Belgique) : entretien, réparations mécaniques, freinage, pneus, climatisation et diagnostic électronique. Noté 4,8/5. Appelez le 071 40 10 97.",
      },
      { property: "og:title", content: "Garage Urso Angelo à Farciennes | Garage Automobile" },
      {
        property: "og:description",
        content:
          "Entretien et réparation automobile toutes marques à Farciennes. Noté 4,8/5 par plus de 50 clients. Prenez rendez-vous en ligne ou au 071 40 10 97.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const featuredServices = SERVICES.slice(0, 6);

  return (
    <>
      <section className="relative isolate flex min-h-[78vh] items-center overflow-hidden border-b border-border">
        <img
          src={heroAtelier}
          alt="Atelier mécanique moderne du Garage Urso Angelo à Farciennes"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="hero-overlay absolute inset-0 -z-10" />

        <div className="container-site py-20 sm:py-28">
          <div className="max-w-2xl space-y-6">
            <p className="inline-flex items-center gap-2 text-sm font-medium tracking-wide text-primary uppercase">
              <Star className="size-4 fill-star text-star" aria-hidden="true" />
              <span>
                {GARAGE.rating} ({GARAGE.reviewsCount}) · {GARAGE.city}
              </span>
            </p>

            <h1 className="text-5xl font-bold leading-[1.05] text-foreground sm:text-6xl lg:text-7xl">
              Votre garage de confiance à Farciennes
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Entretien complet, réparations mécaniques et diagnostic électronique toutes marques.
              Un service sérieux, transparent et à tarif juste.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Button asChild variant="cta" size="lg">
                <Link to="/contact">
                  <Calendar className="size-5" aria-hidden="true" />
                  Prendre rendez-vous
                </Link>
              </Button>
              <Button asChild variant="heroOutline" size="lg">
                <a href={GARAGE.phoneHref}>
                  <Phone className="size-5 text-primary" aria-hidden="true" />
                  {GARAGE.phoneDisplay}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-band">
        <div className="container-site space-y-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Nos services</h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                De la vidange périodique aux réparations mécaniques complexes, nous prenons soin de
                votre véhicule avec rigueur.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            >
              Découvrir tous nos services
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service, index) => (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/50"
              >
                <div className="space-y-3">
                  <span className="font-display text-xs font-semibold tracking-widest text-primary">
                    0{index + 1}
                  </span>
                  <h3 className="text-xl font-semibold text-card-foreground">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {service.shortDescription}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-band border-y border-border bg-surface">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                Pourquoi choisir le {GARAGE.name} ?
              </h2>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <div className="flex items-center gap-1" aria-label="Note moyenne 4,8 sur 5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-5 fill-star text-star" aria-hidden="true" />
                  ))}
                </div>
                <span className="font-display text-2xl font-bold text-foreground">
                  {GARAGE.rating}
                </span>
                <span className="text-sm text-muted-foreground">
                  basé sur {GARAGE.reviewsCount} clients
                </span>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {WHY_CHOOSE_US.map((item) => (
                <div key={item.title} className="space-y-2 border-l-2 border-primary/70 pl-4">
                  <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <Button asChild variant="outline" size="lg">
                <Link to="/a-propos">
                  En savoir plus sur l&apos;atelier
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-lg border border-border bg-card">
              <img
                src={atelierFreinage}
                alt="Contrôle précis du système de freinage sur pont élévateur"
                className="aspect-4/3 w-full object-cover"
                loading="lazy"
              />
              <figcaption className="px-5 py-4 text-sm text-muted-foreground">
                Atelier équipé et soigné au cœur de Farciennes — entretien et mécanique toutes
                marques.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section-band">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-6">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Horaires &amp; contact rapide
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Besoin d&apos;un entretien, d&apos;un contrôle avant le passage au contrôle technique ou
              d&apos;un avis mécanique ? Contactez-nous directement par téléphone ou envoyez votre
              demande en ligne.
            </p>

            <div className="space-y-3 rounded-lg border border-border bg-card p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Clock className="size-4 text-primary" aria-hidden="true" />
                <span>Heures d&apos;ouverture</span>
              </div>
              <dl className="divide-y divide-border text-sm">
                {OPENING_HOURS.map((row) => (
                  <div key={row.days} className="flex flex-wrap justify-between gap-2 py-2.5">
                    <dt className="font-medium text-foreground">{row.days}</dt>
                    <dd className={row.closed ? "text-primary font-medium" : "text-muted-foreground"}>
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="space-y-6 rounded-lg border border-border bg-surface p-7 sm:p-8 lg:col-span-6">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Téléphone direct</p>
              <a
                href={GARAGE.phoneHref}
                className="font-display inline-flex items-center gap-3 text-3xl font-bold text-foreground transition-colors hover:text-primary sm:text-4xl"
              >
                <Phone className="size-7 text-primary" aria-hidden="true" />
                {GARAGE.phoneDisplay}
              </a>
            </div>

            <div className="flex items-start gap-3 border-t border-border pt-5 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="font-semibold text-foreground">{GARAGE.name}</p>
                <p>{GARAGE.addressLine}</p>
                <p>
                  {GARAGE.postalCity}, {GARAGE.country}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Button asChild variant="cta" size="lg" className="flex-1">
                <Link to="/contact">
                  <Calendar className="size-5" aria-hidden="true" />
                  Prendre rendez-vous
                </Link>
              </Button>
              <Button asChild variant="phone" size="lg">
                <a href={GARAGE.mapsUrl} target="_blank" rel="noreferrer">
                  Itinéraire
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
