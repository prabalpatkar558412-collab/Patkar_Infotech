import {
  BadgeCheck,
  Clock3,
  Headphones,
  IndianRupee,
  MessageSquareText,
  ShieldCheck,
} from "lucide-react";

const reasons = [
  {
    title: "Professional Development",
    description:
      "We follow clean development practices and build reliable, scalable digital products.",
    icon: BadgeCheck,
  },
  {
    title: "Transparent Communication",
    description:
      "Clients receive clear updates about project progress, requirements and important decisions.",
    icon: MessageSquareText,
  },
  {
    title: "Affordable Solutions",
    description:
      "We provide practical development solutions according to your business needs and budget.",
    icon: IndianRupee,
  },
  {
    title: "On-Time Commitment",
    description:
      "We organize project work properly and aim to complete agreed deliverables responsibly.",
    icon: Clock3,
  },
  {
    title: "Secure Development",
    description:
      "We focus on authentication, data protection and secure implementation throughout development.",
    icon: ShieldCheck,
  },
  {
    title: "Post-Launch Support",
    description:
      "We provide bug fixing, maintenance and technical assistance according to the project agreement.",
    icon: Headphones,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-slate-900 px-5 py-24 lg:px-8">
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="lg:sticky lg:top-28">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Why Choose Us
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              A Reliable Technology Partner for
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Your Business Growth
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-400">
              Patkar Infotech focuses on quality, communication and long-term
              client relationships while building every digital product.
            </p>

            <div className="mt-8 rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-blue-600/10 to-cyan-500/10 p-7">
              <p className="text-sm font-medium text-cyan-400">
                Our Commitment
              </p>

              <p className="mt-3 text-xl font-semibold leading-8 text-white">
                We do not only build software. We help clients convert ideas
                into practical and valuable digital solutions.
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {reasons.map((reason) => {
              const Icon = reason.icon;

              return (
                <article
                  key={reason.title}
                  className="group rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/30 hover:bg-white/[0.07]"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/20 to-cyan-400/20 text-cyan-400 transition duration-300 group-hover:scale-110">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-white">
                    {reason.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-400">
                    {reason.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}