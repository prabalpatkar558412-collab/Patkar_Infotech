import {
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Website Development",
  "Mobile App Development",
  "E-commerce Development",
  "Custom Software",
  "Maintenance & Support",
];

const socialLinks = [
  { label: "LinkedIn", href: "#", icon: Linkedin },
  { label: "Instagram", href: "#", icon: Instagram },
  { label: "YouTube", href: "#", icon: Youtube },
  { label: "Facebook", href: "#", icon: Facebook },
  { label: "GitHub", href: "#", icon: Github },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 px-5 pt-20 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 pb-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 text-xl font-bold text-white">
              PI
            </div>

            <div>
              <p className="text-lg font-bold text-white">Patkar Infotech</p>
              <p className="text-xs text-slate-400">
                Innovating Digital Futures
              </p>
            </div>
          </Link>

          <p className="mt-6 max-w-sm leading-7 text-slate-400">
            We build professional websites, mobile applications, e-commerce
            platforms and custom software solutions for growing businesses.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-400"
                >
                  <Icon size={19} />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold text-white">Quick Links</h3>

          <div className="mt-6 flex flex-col gap-4">
            {quickLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="w-fit text-slate-400 transition hover:text-cyan-400"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold text-white">Our Services</h3>

          <div className="mt-6 flex flex-col gap-4">
            {services.map((service) => (
              <span key={service} className="text-slate-400">
                {service}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold text-white">Contact Details</h3>

          <div className="mt-6 space-y-5">
            <div className="flex items-start gap-3 text-slate-400">
              <Mail className="mt-1 shrink-0 text-cyan-400" size={19} />
              <span>contact@patkarinfotech.com</span>
            </div>

            <div className="flex items-start gap-3 text-slate-400">
              <Phone className="mt-1 shrink-0 text-cyan-400" size={19} />
              <span>+91 XXXXX XXXXX</span>
            </div>

            <div className="flex items-start gap-3 text-slate-400">
              <MapPin className="mt-1 shrink-0 text-cyan-400" size={19} />
              <span>India</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-7">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center text-sm text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Patkar Infotech. All rights reserved.
          </p>

          <div className="flex gap-5">
            <Link href="#" className="transition hover:text-cyan-400">
              Privacy Policy
            </Link>

            <Link href="#" className="transition hover:text-cyan-400">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}