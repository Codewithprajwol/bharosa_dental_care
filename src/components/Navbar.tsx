"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import SideMenu from "./Sidebar";
import { getAllServices } from "@/lib/getService";

const dropdownLinks = {
  about: [
    { href: "/about", label: "Our Clinic" },
    { href: "/about/teams", label: "Our Teams" },
  ],
  gallery: [
    { href: "/gallery", label: "Photo Gallery" },
    { href: "/gallery/videos", label: "Video Gallery" },
  ],
};

const navLinks = [
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"about" | "gallery" | "services" | null>(null);
  
  const allServices = getAllServices();
  const servicesByCategory = allServices.reduce((acc, service) => {
    const category = service.category || "Other";
    if (!acc[category]) acc[category] = [];
    acc[category].push(service);
    return acc;
  }, {} as Record<string, typeof allServices>);

  useEffect(() => {
    const body = document.body;

    if (mobileOpen) {
      body.classList.add("mobile-menu-open");
      body.style.overflow = "hidden";
      body.style.touchAction = "none";
    } else {
      body.classList.remove("mobile-menu-open");
      body.style.overflow = "";
      body.style.touchAction = "";
    }

    return () => {
      body.classList.remove("mobile-menu-open");
      body.style.overflow = "";
      body.style.touchAction = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <SideMenu menuOpen={mobileOpen} setMenuOpen={setMobileOpen} />
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border shadow-sm">
        <nav
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
          aria-label="Main navigation"
        >
          <div className="flex h-16 items-center justify-between md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <span className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full transition-transform group-hover:scale-110">
                <Image
                  src="/bharosadental.png"
                  alt="MultiSpeciality Dental Care Logo"
                  width={56}
                  height={56}
                  className="h-14 w-14 object-contain"
                />
              </span>
              <div className="sm:block">
                <span className="text-lg font-bold text-secondary leading-tight block">
                  Bharosa
                </span>
                <span className="text-xs font-medium text-primary leading-none">
                  Dental Care
                </span>
              </div>
            </Link>

            {/* Desktop links */}
            <ul className="hidden lg:flex items-center gap-1">
              <li>
                <Link
                  href="/"
                  className="px-3 py-2 text-sm font-medium text-secondary-light rounded-lg transition-colors hover:text-primary hover:bg-primary/5"
                >
                  Home
                </Link>
              </li>

              {([
                { key: "about", label: "About" },
                { key: "gallery", label: "Gallery" },
                { key: "services", label: "Services" },
              ] as const).map((menu) => (
                <li
                  key={menu.key}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(menu.key)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown((prev) => (prev === menu.key ? null : menu.key))}
                    className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium cursor-pointer text-secondary-light transition-colors hover:bg-primary/5 hover:text-primary"
                    aria-expanded={openDropdown === menu.key}
                    aria-label={`${menu.label} menu`}
                  >
                    {menu.label}
                    <svg
                      className={`h-4 w-4 transition-transform duration-200 ${
                        openDropdown === menu.key ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <AnimatePresence>
                    {openDropdown === menu.key && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className={`absolute top-full z-50 mt-2 rounded-xl border border-border bg-white shadow-xl ${
                          menu.key === "services" 
                            ? "left-1/2 w-152 max-w-[70vw] -translate-x-1/2 p-3" 
                            : "left-0 w-52 p-2"
                        }`}
                      >
                        {menu.key === "services" ? (
                          <div className="grid grid-cols-2 gap-x-5 gap-y-3">
                            {Object.entries(servicesByCategory).map(([category, services]) => (
                              <div key={category} className="min-w-0">
                                <p className="px-2 py-1 text-xs font-bold uppercase text-primary tracking-wider">
                                  {category}
                                </p>
                                <div className="space-y-0.5">
                                  {services.map((service) => (
                                    <Link
                                      key={service.slug}
                                      href={`/services/${service.slug}`}
                                      onClick={() => setOpenDropdown(null)}
                                      className="block rounded-lg px-2 py-1.5 text-[0.98rem] font-medium text-secondary transition-colors hover:bg-surface hover:text-primary"
                                    >
                                      {service.title}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            ))}
                            <div className="col-span-2 border-t border-border pt-2">
                              <Link
                                href="/services"
                                onClick={() => setOpenDropdown(null)}
                                className="block rounded-lg px-2 py-1.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
                              >
                                View All Services →
                              </Link>
                            </div>
                          </div>
                        ) : menu.key === "about" ? (
                          dropdownLinks.about.map((link) => (
                            <Link
                              key={link.href}
                              href={link.href}
                              onClick={() => setOpenDropdown(null)}
                              className="block rounded-lg px-3 py-2 text-sm font-medium text-secondary transition-colors hover:bg-surface hover:text-primary"
                            >
                              {link.label}
                            </Link>
                          ))
                        ) : (
                          dropdownLinks.gallery.map((link) => (
                            <Link
                              key={link.href}
                              href={link.href}
                              onClick={() => setOpenDropdown(null)}
                              className="block rounded-lg px-3 py-2 text-sm font-medium text-secondary transition-colors hover:bg-surface hover:text-primary"
                            >
                              {link.label}
                            </Link>
                          ))
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ))}

              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="px-3 py-2 text-sm font-medium text-secondary-light rounded-lg transition-colors hover:text-primary hover:bg-primary/5"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* CTA + Hamburger */}
            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Book Appointment
              </Link>
              <button
                type="button"
                className="lg:hidden flex items-center justify-center h-10 w-10 rounded-lg text-secondary hover:bg-surface transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-expanded={mobileOpen}
                aria-label="Toggle navigation menu"
              >
                {mobileOpen ? (
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
