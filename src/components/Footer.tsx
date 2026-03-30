import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Youtube } from "lucide-react";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/why-choose-us", label: "Why Choose Us" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const services = [
  "Root Canal Treatment",
  "Dental Implants",
  "Teeth Whitening",
  "Braces & Aligners",
  "Dental Cleaning",
  "Cosmetic Dentistry",
];

export default function Footer() {
  return (
    <footer className="bg-secondary text-white" role="contentinfo">
      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <Image
                              src="/bharosadental.png"
                              alt="Bharosa Dental Care Logo"
                              width={56}
                              height={56}
                              className="h-14 w-14 object-contain invert"
                            />
              <div>
                <span className="text-lg font-bold text-white block leading-tight">
                  Bharosa
                </span>
                <span className="text-xs font-medium text-primary-light leading-none">
                  Dental Care
                </span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Bharosa Dental Care is a trusted and well-equipped dental clinic in Mid Baneshwor, offering complete dental care for patients of all ages.
            </p>

            <div className="flex w-full gap-3 pt-2 items-center justify-center sm:hidden">
              <a
                href="https://example.com/fb"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-gray-400 transition-all hover:bg-primary hover:text-white"
                aria-label="Follow us on Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://example.com/ig"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-gray-400 transition-all hover:bg-primary hover:text-white"
                aria-label="Follow us on Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://example.com/yt"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-gray-400 transition-all hover:bg-primary hover:text-white"
                aria-label="Follow us on YouTube"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Youtube size={18} />
              </a>
            </div>

          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-primary-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-sm text-gray-400">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Contact Us
            </h3>
            <address className="not-italic space-y-3 text-sm text-gray-400">
              <div className="flex items-start gap-2">
                <svg className="h-5 w-5 text-primary-light shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Bharosa Hospital, Devkota Sadak, Kathmandu 44600</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-primary-light shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+9779849500786" className="hover:text-primary-light transition-colors">
                  984-9500786
                </a>
              </div>
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-primary-light shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:info@bharosadental.com" className="hover:text-primary-light transition-colors">
                  info@bharosadental.com
                </a>
               
              </div>
            </address>
            <div className="mt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                Working Hours
              </h4>
              <p className="text-sm text-gray-400">Sun – Fri: 9:00 AM – 8:00 PM</p>
              <p className="text-sm text-gray-400">Saturday: 10:00 AM – 3:00 PM</p>
            </div>
            <div className="hidden w-full gap-3 pt-2 sm:flex">
              <a
                href="https://example.com/fb"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-gray-400 transition-all hover:bg-primary hover:text-white"
                aria-label="Follow us on Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://example.com/ig"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-gray-400 transition-all hover:bg-primary hover:text-white"
                aria-label="Follow us on Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://example.com/yt"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-gray-400 transition-all hover:bg-primary hover:text-white"
                aria-label="Follow us on YouTube"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Bharosa Dental Care. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary-light transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary-light transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
  