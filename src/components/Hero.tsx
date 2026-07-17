import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Globe2,
  Smartphone,
} from "lucide-react";
import Link from "next/link";

const features = [
  "Custom Software Solutions",
  "Modern & Scalable Technology",
  "Dedicated Development Support",
];

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-950 pt-20">
      <div className="absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
            Transforming Ideas Into Digital Products
          </div>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-7xl">
            We Build Powerful
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Digital Solutions
            </span>
            For Your Business
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">
            Patkar Infotech helps startups and businesses grow through
            professional websites, mobile applications, e-commerce platforms
            and custom software solutions.
          </p>

          <div className="mt-8 space-y-3">
            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 text-slate-300"
              >
                <CheckCircle2 className="text-cyan-400" size={20} />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-500"
            >
              Start Your Project
              <ArrowRight size={19} />
            </Link>

            <Link
              href="#portfolio"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              View Our Work
            </Link>
          </div>

          <div className="mt-12 grid max-w-xl grid-cols-3 gap-5 border-t border-white/10 pt-8">
            <div>
              <p className="text-2xl font-bold text-white">10+</p>
              <p className="mt-1 text-sm text-slate-400">Projects Built</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">100%</p>
              <p className="mt-1 text-sm text-slate-400">Client Focus</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">24/7</p>
              <p className="mt-1 text-sm text-slate-400">Support</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-blue-500/30 to-cyan-400/10 blur-3xl" />

          <div className="relative rounded-[32px] border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            <div className="mb-8 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
              <p className="text-sm font-medium text-cyan-400">
                Our Development Services
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="rounded-lg bg-blue-500/15 p-3 text-blue-400">
                    <Globe2 size={26} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">
                      Website Development
                    </h3>
                    <p className="text-sm text-slate-400">
                      Fast, responsive and SEO-ready websites
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="rounded-lg bg-cyan-500/15 p-3 text-cyan-400">
                    <Smartphone size={26} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">
                      Mobile App Development
                    </h3>
                    <p className="text-sm text-slate-400">
                      Android and iOS applications
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="rounded-lg bg-purple-500/15 p-3 text-purple-400">
                    <Code2 size={26} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">
                      Custom Software
                    </h3>
                    <p className="text-sm text-slate-400">
                      Solutions designed for your business
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 p-5">
                <p className="text-sm text-blue-100">
                  Have a project idea?
                </p>
                <p className="mt-1 text-lg font-bold text-white">
                  Let&apos;s build something amazing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}