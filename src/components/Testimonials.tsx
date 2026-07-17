import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "E-commerce Client",
    location: "India",
    review:
      "Patkar Infotech understood our requirements clearly and delivered a professional e-commerce solution with a responsive design and admin features.",
  },
  {
    name: "International Client",
    location: "United States",
    review:
      "The communication was professional and the project progress was explained clearly. The team was responsive throughout the development process.",
  },
  {
    name: "Mobile App Client",
    location: "India",
    review:
      "We received a well-planned mobile application solution with clear features, technical guidance and helpful post-development support.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-slate-950 px-5 py-24 lg:px-8"
    >
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[150px]" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Client Testimonials
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            What Our Clients Say About
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Working With Us
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            We focus on clear communication, quality development and dependable
            support throughout every project.
          </p>
        </div>

        <div className="mt-16 grid gap-7 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={`${testimonial.name}-${testimonial.location}`}
              className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/30 hover:bg-white/[0.07]"
            >
              <Quote
                className="absolute right-7 top-7 text-cyan-400/20"
                size={48}
              />

              <div className="flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={18} fill="currentColor" />
                ))}
              </div>

              <p className="mt-7 leading-8 text-slate-300">
                “{testimonial.review}”
              </p>

              <div className="mt-8 border-t border-white/10 pt-6">
                <h3 className="font-bold text-white">{testimonial.name}</h3>
                <p className="mt-1 text-sm text-cyan-400">
                  {testimonial.location}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-5 rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center sm:grid-cols-3">
          <div>
            <p className="text-3xl font-bold text-white">10+</p>
            <p className="mt-2 text-sm text-slate-400">Projects Delivered</p>
          </div>

          <div>
            <p className="text-3xl font-bold text-white">3+</p>
            <p className="mt-2 text-sm text-slate-400">
              International Discussions
            </p>
          </div>

          <div>
            <p className="text-3xl font-bold text-white">100%</p>
            <p className="mt-2 text-sm text-slate-400">Client-Focused Work</p>
          </div>
        </div>
      </div>
    </section>
  );
}