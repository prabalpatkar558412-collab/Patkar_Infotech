"use client";

import {
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { FormEvent, useState } from "react";

const whatsappNumber = "91XXXXXXXXXX";

const contactDetails = [
  {
    title: "Email",
    value: "contact@patkarinfotech.com",
    icon: Mail,
  },
  {
    title: "Phone",
    value: "+91 XXXXX XXXXX",
    icon: Phone,
  },
  {
    title: "Location",
    value: "India",
    icon: MapPin,
  },
  {
    title: "Working Hours",
    value: "Monday to Saturday",
    icon: Clock3,
  },
];

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const phone = String(formData.get("phone") || "");
    const service = String(formData.get("service") || "");
    const budget = String(formData.get("budget") || "");
    const message = String(formData.get("message") || "");

    const whatsappMessage = `Hello Patkar Infotech,

I want to discuss a new project.

Name: ${name}
Email: ${email}
Phone: ${phone}
Required Service: ${service}
Estimated Budget: ${budget}

Project Details:
${message}`;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage,
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setIsSubmitting(false);
    form.reset();
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-900 px-5 py-24 lg:px-8"
    >
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[150px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Contact Us
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Let&apos;s Build Your
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Next Digital Product
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Share your project requirements with Patkar Infotech and connect
            with us directly through WhatsApp.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
              <h3 className="text-2xl font-bold text-white">
                Contact Information
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                Reach out to us for website development, mobile apps,
                e-commerce platforms and custom software solutions.
              </p>

              <div className="mt-8 space-y-5">
                {contactDetails.map((detail) => {
                  const Icon = detail.icon;

                  return (
                    <div
                      key={detail.title}
                      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/40 p-4"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600/15 text-cyan-400">
                        <Icon size={23} />
                      </div>

                      <div>
                        <p className="text-sm text-slate-400">
                          {detail.title}
                        </p>

                        <p className="mt-1 font-semibold text-white">
                          {detail.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                "Hello Patkar Infotech, I want to discuss a project.",
              )}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 rounded-3xl bg-emerald-600 px-7 py-5 font-semibold text-white transition hover:bg-emerald-500"
            >
              <MessageCircle size={23} />
              Chat With Us on WhatsApp
            </a>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 sm:p-9"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="text-sm font-medium text-slate-300"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Enter your name"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3.5 text-white outline-none placeholder:text-slate-600 focus:border-cyan-400"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-slate-300"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3.5 text-white outline-none placeholder:text-slate-600 focus:border-cyan-400"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="text-sm font-medium text-slate-300"
                >
                  Phone Number
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="Enter phone number"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3.5 text-white outline-none placeholder:text-slate-600 focus:border-cyan-400"
                />
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="text-sm font-medium text-slate-300"
                >
                  Required Service
                </label>

                <select
                  id="service"
                  name="service"
                  required
                  defaultValue=""
                  className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3.5 text-white outline-none focus:border-cyan-400"
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option value="Website Development">
                    Website Development
                  </option>
                  <option value="Mobile App Development">
                    Mobile App Development
                  </option>
                  <option value="E-commerce Development">
                    E-commerce Development
                  </option>
                  <option value="Custom Software">Custom Software</option>
                  <option value="Maintenance and Support">
                    Maintenance and Support
                  </option>
                </select>
              </div>
            </div>

            <div className="mt-6">
              <label
                htmlFor="budget"
                className="text-sm font-medium text-slate-300"
              >
                Estimated Budget
              </label>

              <select
                id="budget"
                name="budget"
                required
                defaultValue=""
                className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3.5 text-white outline-none focus:border-cyan-400"
              >
                <option value="" disabled>
                  Select your budget
                </option>
                <option value="Below ₹25,000">Below ₹25,000</option>
                <option value="₹25,000 – ₹50,000">
                  ₹25,000 – ₹50,000
                </option>
                <option value="₹50,000 – ₹1,00,000">
                  ₹50,000 – ₹1,00,000
                </option>
                <option value="Above ₹1,00,000">Above ₹1,00,000</option>
              </select>
            </div>

            <div className="mt-6">
              <label
                htmlFor="message"
                className="text-sm font-medium text-slate-300"
              >
                Project Details
              </label>

              <textarea
                id="message"
                name="message"
                rows={6}
                required
                placeholder="Tell us about your project requirements..."
                className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3.5 text-white outline-none placeholder:text-slate-600 focus:border-cyan-400"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Opening WhatsApp..." : "Send Project Request"}
              <Send size={19} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}