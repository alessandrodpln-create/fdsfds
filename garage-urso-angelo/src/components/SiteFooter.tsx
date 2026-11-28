import { Link } from "@tanstack/react-router";
import { Calendar, MapPin, Phone, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { GARAGE, OPENING_HOURS } from "@/data/garage";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface text-sm">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <p className="font-display text-xl font-bold text-foreground">{GARAGE.name}</p>
          <p className="leading-relaxed text-muted-foreground">
            Entretien et réparations mécaniques toutes marques à Farciennes.
          </p>
          <div className="flex items-center gap-2 text-foreground">
            <Star className="size-4 fill-star text-star" aria-hidden="true" />
            <span className="font-semibold">{GARAGE.rating}</span>
            <span className="text-muted-foreground">({GARAGE.reviewsCount})</span>
          </div>
        </div>

        <div className="space-y-3">
          <p className="font-display text-base font-semibold text-foreground">Navigation</p>
          <ul className="space-y-2 text-muted-foreground">
            <li>
              <Link to="/" className="hover:text-primary">
                Accueil
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-primary">
                Nos services
              </Link>
            </li>
            <li>
              <Link to="/a-propos" className="hover:text-primary">
                À propos
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-primary">
                Contact &amp; rendez-vous
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <p className="font-display text-base font-semibold text-foreground">Horaires</p>
          <ul className="space-y-2 text-muted-foreground">
            {OPENING_HOURS.map((row) => (
              <li key={row.days}>
                <span className="block font-medium text-foreground">{row.days}</span>
                <span className={row.closed ? "text-primary" : undefined}>{row.hours}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <p className="font-display text-base font-semibold text-foreground">Contact direct</p>
          <a
            href={GARAGE.phoneHref}
            className="font-display inline-flex items-center gap-2 text-xl font-bold text-foreground hover:text-primary"
          >
            <Phone className="size-5 text-primary" aria-hidden="true" />
            {GARAGE.phoneDisplay}
          </a>
          <p className="flex items-start gap-2 text-muted-foreground">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>{GARAGE.fullAddress}</span>
          </p>
          <Button asChild variant="cta" size="default" className="w-full sm:w-auto">
            <Link to="/contact">
              <Calendar className="size-4" aria-hidden="true" />
              Prendre rendez-vous
            </Link>
          </Button>
        </div>
      </div>

      <div className="border-t border-border/80">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} {GARAGE.name} — Tous droits réservés.</p>
          <p>{GARAGE.fullAddress}</p>
        </div>
      </div>
    </footer>
  );
}