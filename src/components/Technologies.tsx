import {
  Boxes,
  Cloud,
  Code2,
  Database,
  Layers3,
  Server,
  Smartphone,
} from "lucide-react";

const technologyGroups = [
  {
    title: "Frontend",
    icon: Code2,
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
    ],
  },
  {
    title: "Mobile Apps",
    icon: Smartphone,
    technologies: ["React Native", "Flutter", "Android", "iOS"],
  },
  {
    title: "Backend",
    icon: Server,
    technologies: ["Node.js", "Express.js", "Python", "REST APIs"],
  },
  {
    title: "Database",
    icon: Database,
    technologies: ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "Firebase"],
  },
  {
    title: "Cloud & Hosting",
    icon: Cloud,
    technologies: ["Vercel", "AWS", "Firebase Hosting", "Cloud Storage"],
  },
  {
    title: "Tools",
    icon: Boxes,
    technologies: ["GitHub", "Git", "Figma", "Postman", "VS Code"],
  },
];

export default function Technologies() {
  return (
    <section
      id="technologies"
      className="relative overflow-hidden bg-slate-900 px-5 py-24 lg:px-8"
    >
      <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Technologies We Use
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Modern Technology for
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Scalable Digital Products
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            We select reliable technologies according to project requirements,
            performance needs and future scalability.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {technologyGroups.map((group) => {
            const Icon = group.icon;

            return (
              <article
                key={group.title}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/30 hover:bg-white/[0.07]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/20 to-cyan-400/20 text-cyan-400">
                    <Icon size={28} />
                  </div>

                  <h3 className="text-xl font-bold text-white">
                    {group.title}
                  </h3>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  {group.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-white/10 bg-slate-950/50 px-4 py-2 text-sm font-medium text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 rounded-3xl border border-cyan-400/20 bg-gradient-to-r from-blue-600/10 to-cyan-500/10 p-8 text-center">
          <Layers3 className="mx-auto text-cyan-400" size={34} />

          <h3 className="mt-4 text-2xl font-bold text-white">
            The right technology for every project
          </h3>

          <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-400">
            Our technology stack is flexible. We recommend tools based on your
            business goals, budget, security and long-term maintenance needs.
          </p>
        </div>
      </div>
    </section>
  );
}