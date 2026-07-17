import {
  Award,
  CheckCircle2,
  Globe2,
  Lightbulb,
  ShieldCheck,
  Users,
} from "lucide-react";
import Link from "next/link";

const highlights = [
  "Client-focused development approach",
  "Modern and scalable technologies",
  "Transparent project communication",
  "Quality testing before delivery",
  "Post-launch technical support",
  "Solutions based on business goals",
];

const values = [
  {
    title: "Innovation",
    description: "We create modern solutions using reliable technologies.",
    icon: Lightbulb,
  },
  {
    title: "Quality",
    description: "Every project is carefully developed, tested and optimized.",
    icon: Award,
  },
  {
    title: "Trust",
    description: "We believe in transparency, commitment and long-term relationships.",
    icon: ShieldCheck,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-slate-900 px-5 py-24 lg:px-8"
    >
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div className="relative">
          <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-blue-600/20 to-cyan-400/10 blur-3xl" />

          <div className="relative rounded-[32px] border border-white/10 bg-slate-950/80 p-7 shadow-2xl sm:p-10">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 text-2xl font-bold text-white">
                PI
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white">
                  Patkar Infotech
                </h3>
                <p className="mt-1 text-cyan-400">
                  Building Digital Success
                </p>
              </div>
            </div>

            <p className="mt-8 leading-8 text-slate-400">
              Patkar Infotech is a growing software development company focused
              on helping businesses build professional websites, mobile
              applications, e-commerce platforms and custom software solutions.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <Globe2 className="text-cyan-400" size={28} />
                <p className="mt-4 text-2xl font-bold text-white">Global</p>
                <p className="mt-1 text-sm text-slate-400">Business Vision</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <Users className="text-blue-400" size={28} />
                <p className="mt-4 text-2xl font-bold text-white">Client</p>
                <p className="mt-1 text-sm text-slate-400">First Approach</p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 p-6">
              <p className="text-sm text-blue-100">Our Mission</p>
              <p className="mt-2 text-lg font-semibold leading-7 text-white">
                To provide affordable, reliable and scalable digital solutions
                that help businesses grow.
              </p>
            </div>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            About Patkar Infotech
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Your Technology Partner for
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Digital Transformation
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            We work closely with startups, entrepreneurs and established
            businesses to understand their ideas and transform them into
            powerful digital products.
          </p>

          <p className="mt-5 leading-8 text-slate-400">
            Our goal is not only to complete projects, but to build long-term
            partnerships by delivering quality work, clear communication and
            dependable support.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {highlights.map((highlight) => (
              <div
                key={highlight}
                className="flex items-start gap-3 text-slate-300"
              >
                <CheckCircle2
                  className="mt-0.5 shrink-0 text-cyan-400"
                  size={20}
                />
                <span>{highlight}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
                >
                  <Icon className="text-cyan-400" size={25} />

                  <h3 className="mt-4 font-bold text-white">{value.title}</h3>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>

          <Link
            href="#contact"
            className="mt-10 inline-flex rounded-full bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-500"
          >
            Work With Us
          </Link>
        </div>
      </div>
    </section>
  );
}