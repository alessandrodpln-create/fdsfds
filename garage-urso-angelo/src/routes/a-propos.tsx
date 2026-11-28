import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, Clock, MapPin, Phone, Star } from "lucide-react";

import atelierDiagnostic from "@/assets/atelier-diagnostic.jpg";
import atelierFreinage from "@/assets/atelier-freinage.jpg";
import { Button } from "@/components/ui/button";
import { GARAGE, OPENING_HOURS, WHY_CHOOSE_US } from "@/data/garage";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos | Garage Urso Angelo à Farciennes" },
      {
        name: "description",
        content:
          "Découvrez le Garage Urso Angelo à Farciennes : un atelier mécanique indépendant apprécié pour son sérieux, ses tarifs justes et sa note clients de 4,8/5.",
      },
      { property: "og:title", content: "À propos du Garage Urso Angelo" },
      {
        property: "og:description",
        content:
          "Un garage automobile indépendant et transparent à Farciennes (Belgique), noté 4,8/5 sur plus de 50 avis clients.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="border-b border-border bg-surface py-14 sm:py-20">
        <div className="container-site grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <h1 className="text-4xl font-bold text-foreground sm:text-5xl">
              Un atelier mécanique fondé sur la confiance et le travail bien fait
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              Situé {GARAGE.addressLine} à {GARAGE.postalCity}, le {GARAGE.name} accompagne les
              automobilistes de la région pour tous leurs besoins d&apos;entretien et de réparation
              automobile. Ici, vous parlez directement au mécanicien qui s&apos;occupe de votre
              véhicule.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="flex items-center gap-1" aria-label="Note moyenne 4,8 sur 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-5 fill-star text-star" aria-hidden="true" />
                ))}
              </div>
              <span className="font-display text-xl font-bold text-foreground">{GARAGE.rating}</span>
              <span className="text-sm text-muted-foreground">({GARAGE.reviewsCount})</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <img
              src={atelierFreinage}
              alt="Précision mécanique et outillage dans l'atelier du Garage Urso Angelo"
              className="aspect-4/3 w-full rounded-lg border border-border object-cover"
            />
          </div>
        </div>
      </section>

      <section className="section-band">
        <div className="container-site space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Nos engagements</h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Confier sa voiture demande de la confiance. Nous mettons un point d&apos;honneur à
              maintenir une relation simple, directe et honnête avec chaque client.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {WHY_CHOOSE_US.map((item) => (
              <article
                key={item.title}
                className="space-y-2 rounded-lg border border-border bg-card p-6"
              >
                <h3 className="text-lg font-semibold text-card-foreground">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-band border-t border-border bg-surface">
        <div className="container-site grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img
              src={atelierDiagnostic}
              alt="Diagnostic moteur dans l'atelier de Farciennes"
              className="aspect-4/3 w-full rounded-lg border border-border object-cover"
              loading="lazy"
            />
          </div>

          <div className="space-y-6 lg:col-span-7">
            <h2 className="text-3xl font-bold text-foreground">Nous rendre visite à Farciennes</h2>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2 text-sm text-muted-foreground">
                <p className="flex items-center gap-2 font-semibold text-foreground">
                  <MapPin className="size-4 text-primary" aria-hidden="true" />
                  Adresse
                </p>
                <p>{GARAGE.addressLine}</p>
                <p>
                  {GARAGE.postalCity} ({GARAGE.country})
                </p>
                <a
                  href={GARAGE.phoneHref}
                  className="font-display inline-flex items-center gap-2 pt-2 text-lg font-bold text-foreground hover:text-primary"
                >
                  <Phone className="size-4 text-primary" aria-hidden="true" />
                  {GARAGE.phoneDisplay}
                </a>
              </div>

              <div className="space-y-2 text-sm">
                <p className="flex items-center gap-2 font-semibold text-foreground">
                  <Clock className="size-4 text-primary" aria-hidden="true" />
                  Horaires
                </p>
                <ul className="space-y-1.5 text-muted-foreground">
                  {OPENING_HOURS.map((row) => (
                    <li key={row.days}>
                      <span className="font-medium text-foreground">{row.days} :</span> {row.hours}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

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
                  Appeler le {GARAGE.phoneDisplay}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}