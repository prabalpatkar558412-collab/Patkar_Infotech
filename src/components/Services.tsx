import {
  AppWindow,
  Bot,
  Code2,
  Database,
  Globe2,
  Layers3,
  ServerCog,
  ShoppingCart,
  Smartphone,
} from "lucide-react";

const services = [
  {
    title: "Website Development",
    description:
      "Modern, responsive, fast and SEO-friendly websites designed for businesses, startups and personal brands.",
    icon: Globe2,
  },
  {
    title: "Mobile App Development",
    description:
      "Professional Android and iOS mobile applications built with scalable and modern technologies.",
    icon: Smartphone,
  },
  {
    title: "E-commerce Development",
    description:
      "Powerful online stores with products, orders, admin panels, payments and customer management.",
    icon: ShoppingCart,
  },
  {
    title: "Custom Software",
    description:
      "Business-specific software solutions created according to your workflow, goals and requirements.",
    icon: Code2,
  },
  {
    title: "Admin Panel Development",
    description:
      "Secure dashboards for managing users, products, orders, content, analytics and business operations.",
    icon: AppWindow,
  },
  {
    title: "Backend Development",
    description:
      "Secure APIs, databases, authentication systems and server-side solutions for modern applications.",
    icon: ServerCog,
  },
  {
    title: "Database Solutions",
    description:
      "Reliable database setup, migration, optimization and integration using modern cloud platforms.",
    icon: Database,
  },
  {
    title: "AI Solutions",
    description:
      "Smart AI-powered features, automation, chatbots and intelligent tools for growing businesses.",
    icon: Bot,
  },
  {
    title: "Maintenance & Support",
    description:
      "Ongoing updates, bug fixes, performance improvements and technical support after project delivery.",
    icon: Layers3,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-slate-950 px-5 py-24 lg:px-8"
    >
      <div className="absolute left-0 top-40 h-80 w-80 rounded-full bg-blue-600/10 blur-[130px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Our Services
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Technology Solutions Built for
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Business Growth
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            We help businesses turn ideas into reliable digital products using
            modern technology, thoughtful design and scalable development.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/30 hover:bg-white/[0.07]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/20 to-cyan-400/20 text-cyan-400 transition duration-300 group-hover:scale-110">
                  <Icon size={28} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-white">
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {service.description}
                </p>

                <div className="mt-6 h-px w-full bg-gradient-to-r from-cyan-400/40 to-transparent" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}