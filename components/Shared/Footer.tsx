import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { CONTACT, NAV_LINKS, ROUTES, SITE, SOCIALS } from "@/lib/constants";
import Logo from "./Logo";
import NewsletterForm from "./NewsletterForm";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  XIcon,
} from "./SocialIcons";

const ICONS = {
  X: XIcon,
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  LinkedIn: LinkedinIcon,
};

const COMPANY = [
  { label: "About Us", href: ROUTES.about },
  { label: "Contact", href: ROUTES.contact },
  { label: "Terms & Conditions", href: ROUTES.terms },
  { label: "Privacy Policy", href: ROUTES.privacy },
];

const linkClass =
  "text-sm text-footer-foreground/70 transition-colors hover:text-footer-foreground";
const headingClass = "font-heading text-base font-semibold";

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-border bg-footer text-footer-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr] lg:px-10">
        <div className="space-y-4">
          <Logo textClassName="text-footer-foreground" />
          <p className="max-w-xs text-pretty text-sm leading-relaxed text-footer-foreground/70">
            {SITE.description}
          </p>
          <ul className="flex items-center gap-2">
            {SOCIALS.map(({ label, href }) => {
              const Icon = ICONS[label];
              return (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${SITE.name} on ${label}`}
                    className="grid size-10 place-items-center rounded-full border border-footer-foreground/20 text-footer-foreground/80 transition-colors hover:border-footer-foreground hover:text-footer-foreground"
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <nav aria-label="Quick links" className="space-y-4">
          <h2 className={headingClass}>Quick links</h2>
          <ul className="space-y-2.5">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="space-y-4">
          <h2 className={headingClass}>Company</h2>
          <ul className="space-y-2.5">
            {COMPANY.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-6">
          <div className="space-y-4">
            <h2 className={headingClass}>Contact</h2>
            <ul className="space-y-2.5 text-sm text-footer-foreground/70">
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0" /> {CONTACT.email}
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0" /> {CONTACT.phone}
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="size-4 shrink-0" /> {CONTACT.address}
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h2 className={headingClass}>Newsletter</h2>
            <p className="text-sm text-footer-foreground/70">
              Get new listings and tips in your inbox.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </div>

      <div className="border-t border-footer-foreground/15">
        <p className="mx-auto max-w-7xl px-5 py-5 text-center text-sm text-footer-foreground/60 sm:px-8 lg:px-10">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
