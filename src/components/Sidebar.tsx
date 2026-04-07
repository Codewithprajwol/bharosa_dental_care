"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getAllServices } from "@/lib/getService";

interface SideMenuProps {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}

export default function SideMenu({
  menuOpen,
  setMenuOpen,
}: SideMenuProps) {
  const [expandedGroup, setExpandedGroup] = useState<"about" | "gallery" | "services" | null>(null);
  
  const allServices = getAllServices();
  const servicesByCategory = allServices.reduce((acc, service) => {
    const category = service.category || "Other";
    if (!acc[category]) acc[category] = [];
    acc[category].push(service);
    return acc;
  }, {} as Record<string, typeof allServices>);

  const navItems = [
    { href: "/why-choose-us", label: "Why Choose Us" },
    { href: "/testimonials", label: "Testimonials" },
    { href: "/contact", label: "Contact" },
  ];

  const submenuGroups = [
    {
      id: "about" as const,
      label: "About Us",
      children: [
        { href: "/about", label: "Our Clinic" },
        { href: "/about/teams", label: "Our Teams" },
      ],
    },
    {
      id: "gallery" as const,
      label: "Gallery",
      children: [
        { href: "/gallery", label: "Photo Gallery" },
        { href: "/gallery/videos", label: "Video Gallery" },
      ],
    },
    {
      id: "services" as const,
      label: "Services",
      isServices: true,
      children: [] as any[],
    },
  ];

  return (
    <div
      className={`fixed inset-0 z-50 bg-secondary/55 backdrop-blur-xs transition-opacity duration-300 md:hidden ${
        menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      onClick={() => setMenuOpen(false)}
    >
      <aside
        className={`fixed left-0 top-0 h-full w-80 border-r border-border bg-surface shadow-2xl transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-start justify-between border-b border-border p-4">
            <div className="flex items-start gap-3">
              <Image
                src="/logoMahalaxmidental.png"
                alt="Bharosa Dental Care"
                width={40}
                height={40}
                className="h-10 w-10 rounded-full border border-border bg-white p-1"
              />
              <div className="pt-0.5">
                <p className="text-sm font-bold leading-tight text-secondary">Bharosa Dental Care</p>
                <p className="mt-0.5 text-xs leading-tight text-text-muted">Navigation</p>
              </div>
            </div>
            <button
              onClick={() => setMenuOpen(false)}
              className="rounded-lg p-2 text-text-muted transition-colors hover:bg-surface-alt hover:text-secondary"
              aria-label="Close menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="border-b border-border p-4">
            <div className="rounded-xl border border-primary/15 bg-primary/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">Welcome</p>
              <p className="mt-1 text-sm font-semibold text-secondary">Healthy Smile Starts Here</p>
              <p className="mt-1 text-xs text-text-muted">
                Book your appointment and get expert dental care in Lalitpur.
              </p>
            </div>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto p-4">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm font-medium text-secondary transition-all hover:bg-white hover:text-primary hover:shadow-sm"
            >
              Home
            </Link>

            {submenuGroups.map((group) => {
              const isOpen = expandedGroup === group.id;
              const isServices = group.id === "services";

              return (
                <div key={group.id} className="overflow-hidden rounded-xl border border-border/70 bg-white/70">
                  <button
                    type="button"
                    onClick={() => setExpandedGroup((prev) => (prev === group.id ? null : group.id))}
                    className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-secondary transition-colors hover:bg-surface"
                    aria-expanded={isOpen}
                    aria-label={`${group.label} menu`}
                  >
                    <span>{group.label}</span>
                    <svg
                      className={`h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-1 border-t border-border/70 px-2 py-2">
                        {isServices ? (
                          <div className="space-y-3">
                            {Object.entries(servicesByCategory).map(([category, services]) => (
                              <div key={category}>
                                <p className="px-2 py-1 text-xs font-bold uppercase text-primary tracking-wider">
                                  {category}
                                </p>
                                <div className="space-y-0.5">
                                  {services.map((service) => (
                                    <Link
                                      key={service.slug}
                                      href={`/services/${service.slug}`}
                                      onClick={() => {
                                        setExpandedGroup(null);
                                        setMenuOpen(false);
                                      }}
                                      className="block rounded-lg px-3 py-2 text-sm text-secondary-light transition-colors hover:bg-surface hover:text-primary"
                                    >
                                      {service.title}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            ))}
                            <div className="border-t border-border/70 pt-2 mt-2">
                              <Link
                                href="/services"
                                onClick={() => {
                                  setExpandedGroup(null);
                                  setMenuOpen(false);
                                }}
                                className="block rounded-lg px-3 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
                              >
                                View All Services →
                              </Link>
                            </div>
                          </div>
                        ) : (
                          group.children.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => {
                                setExpandedGroup(null);
                                setMenuOpen(false);
                              }}
                              className="block rounded-lg px-3 py-2 text-sm text-secondary-light transition-colors hover:bg-surface hover:text-primary"
                            >
                              {item.label}
                            </Link>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-secondary transition-all hover:bg-white hover:text-primary hover:shadow-sm"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="border-t border-border p-4 space-y-2">
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="block rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              Book Appointment
            </Link>
            <a
              href="tel:+9779849500786"
              className="block rounded-xl border border-border bg-white px-4 py-3 text-center text-sm font-semibold text-secondary transition-colors hover:bg-surface-alt"
            >
              Call Clinic
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
