import {
  CheckCircle2,
  Code2,
  Headphones,
  Lightbulb,
  Palette,
  Rocket,
  SearchCheck,
} from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Requirement Discussion",
    description:
      "We understand your business, project goals, target users, required features and budget.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Planning & Strategy",
    description:
      "We define the project structure, technology stack, development approach and deliverables.",
    icon: SearchCheck,
  },
  {
    number: "03",
    title: "UI/UX Design",
    description:
      "We create a modern, responsive and user-friendly interface for your digital product.",
    icon: Palette,
  },
  {
    number: "04",
    title: "Development",
    description:
      "Our team converts the approved design into a functional and scalable website or application.",
    icon: Code2,
  },
  {
    number: "05",
    title: "Testing & Quality Check",
    description:
      "We test responsiveness, features, performance, usability and major bugs before delivery.",
    icon: CheckCircle2,
  },
  {
    number: "06",
    title: "Launch & Deployment",
    description:
      "The completed project is deployed to the selected hosting platform and made live.",
    icon: Rocket,
  },
  {
    number: "07",
    title: "Support & Maintenance",
    description:
      "We provide post-launch support, bug fixing, updates and maintenance according to the agreement.",
    icon: Headphones,
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-slate-950 px-5 py-24 lg:px-8"
    >
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[150px]" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Our Development Process
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            From Your Idea to a
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Successful Digital Product
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            We follow a clear and professional process to keep every project
            organized, transparent and focused on quality.
          </p>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-7 top-0 hidden h-full w-px bg-gradient-to-b from-blue-500 via-cyan-400 to-transparent lg:left-1/2 lg:block" />

          <div className="space-y-8">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 1;

              return (
                <article
                  key={step.number}
                  className={`relative grid items-center gap-8 lg:grid-cols-2 ${
                    isEven ? "lg:text-left" : "lg:text-right"
                  }`}
                >
                  <div
                    className={
                      isEven
                        ? "lg:order-2 lg:pl-14"
                        : "lg:order-1 lg:pr-14"
                    }
                  >
                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.07]">
                      <p className="text-sm font-bold text-cyan-400">
                        STEP {step.number}
                      </p>

                      <h3 className="mt-3 text-2xl font-bold text-white">
                        {step.title}
                      </h3>

                      <p className="mt-4 leading-7 text-slate-400">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  <div
                    className={
                      isEven
                        ? "hidden lg:order-1 lg:block"
                        : "hidden lg:order-2 lg:block"
                    }
                  />

                  <div className="absolute left-1/2 top-1/2 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-cyan-400/30 bg-slate-950 text-cyan-400 shadow-lg shadow-cyan-500/10 lg:flex">
                    <Icon size={27} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}