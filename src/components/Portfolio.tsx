import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  ShoppingBag,
  Smartphone,
  Vault,
} from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "Odlima E-commerce Platform",
    category: "E-commerce Website",
    description:
      "A premium online shopping platform with product management, categories, cart, checkout, reviews, admin dashboard and WhatsApp ordering.",
    technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    icon: ShoppingBag,
    gradient: "from-amber-500/20 to-yellow-300/5",
  },
  {
    title: "Private Digital Vault",
    category: "Mobile Application",
    description:
      "A secure locker application where users can protect personal photos, videos, PDFs and files using PIN, password, pattern or fingerprint authentication.",
    technologies: ["React Native", "Firebase", "Biometrics", "Cloud Storage"],
    icon: Vault,
    gradient: "from-violet-500/20 to-purple-300/5",
  },
  {
    title: "Mediviaa Healthcare Platform",
    category: "Healthcare Website",
    description:
      "A modern healthcare platform designed for doctor discovery, appointment services, medical information and patient-focused digital experiences.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Responsive UI"],
    icon: Smartphone,
    gradient: "from-emerald-500/20 to-cyan-300/5",
  },
];

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-slate-950 px-5 py-24 lg:px-8"
    >
      <div className="absolute left-0 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[150px]" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Our Portfolio
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Digital Products Built With
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Purpose and Performance
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-400">
              Explore some of the websites, mobile applications and software
              solutions developed by Patkar Infotech.
            </p>
          </div>

          <Link
            href="#contact"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:border-cyan-400/40 hover:bg-white/10"
          >
            Discuss Your Project
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="mt-16 grid gap-7 lg:grid-cols-3">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article
                key={project.title}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-2 hover:border-cyan-400/30"
              >
                <div
                  className={`relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br ${project.gradient}`}
                >
                  <div className="absolute h-40 w-40 rounded-full bg-white/10 blur-3xl" />

                  <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-white/10 bg-slate-950/70 text-cyan-400 shadow-2xl backdrop-blur-xl transition duration-300 group-hover:scale-110">
                    <Icon size={52} />
                  </div>

                  <div className="absolute right-5 top-5 rounded-full border border-white/10 bg-slate-950/60 p-3 text-white backdrop-blur-xl">
                    <ExternalLink size={18} />
                  </div>
                </div>

                <div className="p-7">
                  <p className="text-sm font-semibold text-cyan-400">
                    {project.category}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex items-center gap-2 font-semibold text-white">
                    <Code2 size={18} className="text-cyan-400" />
                    Custom-built solution
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}