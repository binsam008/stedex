import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, ArrowUpRight, Linkedin, Twitter, Instagram } from 'lucide-react';
import Logo from './Logo';
import { BRAND, CONTACT_INFO, NAV_LINKS, SERVICES_DATA } from '../data/siteConfig';

export default function Footer() {
  return (
    <footer className="bg-[#172B3A] dark:bg-[#07101A] text-white border-t border-[#B0D8EB]/20 dark:border-[#B0D8EB]/15">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <Logo variant="light" />
            </Link>
            <p className="text-sm font-medium text-[#B0D8EB]">{BRAND.tagline}</p>
            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              {BRAND.shortDesc}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={CONTACT_INFO.socials[0].href}
                aria-label="STEDEX on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-[#B0D8EB] transition-colors hover:bg-[#155EEF] hover:text-white"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={CONTACT_INFO.socials[1].href}
                aria-label="STEDEX on X"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-[#B0D8EB] transition-colors hover:bg-[#155EEF] hover:text-white"
              >
                <Twitter className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={CONTACT_INFO.socials[2].href}
                aria-label="STEDEX on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-[#B0D8EB] transition-colors hover:bg-[#155EEF] hover:text-white"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B0D8EB]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/75 transition-colors hover:text-[#60A5FA]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact#quote"
                  className="inline-flex items-center gap-1 font-medium text-[#60A5FA] hover:underline"
                >
                  <span>Get a Quote</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B0D8EB]">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.slug}`}
                    className="text-white/75 transition-colors hover:text-[#60A5FA]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B0D8EB]">
              Contact Us
            </h3>
            <ul className="space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#155EEF]" aria-hidden="true" />
                <div>
                  <p className="font-medium text-white">{CONTACT_INFO.cityRegion}</p>
                  <p className="mt-0.5 text-xs text-white/60">{CONTACT_INFO.streetAddress}</p>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#155EEF]" aria-hidden="true" />
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                  className="text-xs text-white/80 transition-colors hover:text-[#B0D8EB]"
                >
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#155EEF]" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-xs text-white/80 transition-colors hover:text-[#B0D8EB]"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/60 sm:flex-row">
          <p>
            © {BRAND.copyrightYear} {BRAND.legalName}. All rights reserved. {BRAND.location}.
          </p>
          <p className="text-white/50">
            {BRAND.altHeadline}
          </p>
        </div>
      </div>
    </footer>
  );
}
