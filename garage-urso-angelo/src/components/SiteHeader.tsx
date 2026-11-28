import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Calendar, Menu, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { GARAGE } from "@/data/garage";

const NAV_LINKS = [
  { to: "/", label: "Accueil" },
  { to: "/services", label: "Services" },
  { to: "/a-propos", label: "À propos" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="border-b border-border/70 bg-surface sm:hidden">
        <div className="container-site flex items-center justify-between py-2 text-sm">
          <a
            href={GARAGE.phoneHref}
            className="font-display inline-flex items-center gap-2 font-bold text-foreground"
          >
            <Phone className="size-4 text-primary" aria-hidden="true" />
            {GARAGE.phoneDisplay}
          </a>
          <Link to="/contact" className="font-semibold text-primary">
            Prendre rendez-vous
          </Link>
        </div>
      </div>

      <div className="container-site flex h-18 items-center justify-between gap-4">
        <Link to="/" className="flex flex-col leading-tight">
          <span className="font-display text-lg font-bold tracking-tight text-foreground sm:text-xl">
            {GARAGE.name}
          </span>
          <span className="text-xs text-muted-foreground">{GARAGE.postalCity}</span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground [&.active]:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 sm:flex">
          <Button asChild variant="phone" size="default">
            <a href={GARAGE.phoneHref} aria-label={`Appeler le ${GARAGE.phoneDisplay}`}>
              <Phone className="size-4 text-primary" aria-hidden="true" />
              <span className="font-display font-bold">{GARAGE.phoneDisplay}</span>
            </a>
          </Button>
          <Button asChild variant="cta" size="default">
            <Link to="/contact">
              <Calendar className="size-4" aria-hidden="true" />
              Prendre rendez-vous
            </Link>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          className="inline-flex size-10 items-center justify-center rounded-md border border-border text-foreground lg:hidden"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Menu mobile"
          className="border-t border-border bg-surface px-5 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-2 text-base font-medium text-foreground hover:bg-secondary [&.active]:text-primary"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3 sm:hidden">
              <Button asChild variant="cta" size="lg" onClick={() => setMobileOpen(false)}>
                <Link to="/contact">
                  <Calendar className="size-4" aria-hidden="true" />
                  Prendre rendez-vous
                </Link>
              </Button>
              <Button asChild variant="phone" size="lg">
                <a href={GARAGE.phoneHref}>
                  <Phone className="size-4 text-primary" aria-hidden="true" />
                  {GARAGE.phoneDisplay}
                </a>
              </Button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}