"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "What services does Patkar Infotech provide?",
    answer:
      "We provide website development, mobile app development, e-commerce development, custom software, admin panels, backend development, database solutions and maintenance support.",
  },
  {
    question: "How much does a website or app cost?",
    answer:
      "The cost depends on features, design, technology, project complexity and timeline. After understanding your requirements, we provide a detailed quotation.",
  },
  {
    question: "Do you provide maintenance after project delivery?",
    answer:
      "Yes. We provide bug fixing, updates and maintenance according to the selected package and project agreement.",
  },
  {
    question: "Can you develop Android and iOS applications?",
    answer:
      "Yes. We can build Android and iOS applications using technologies such as React Native and Flutter.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. Patkar Infotech works with clients from India and other countries through online meetings, project updates and digital communication.",
  },
  {
    question: "How can I start a project with Patkar Infotech?",
    answer:
      "You can contact us through the website form, email or WhatsApp. Share your requirements, and we will discuss the scope, quotation and development process.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-slate-950 px-5 py-24 lg:px-8"
    >
      <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[150px]" />

      <div className="relative mx-auto max-w-4xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Frequently Asked Questions
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Questions About Working With
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Patkar Infotech
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Find answers to common questions about our services, pricing,
            development process and support.
          </p>
        </div>

        <div className="mt-14 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <article
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
                >
                  <span className="font-semibold text-white">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={21}
                    className={`shrink-0 text-cyan-400 transition duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-white/10 px-6 py-5">
                    <p className="leading-7 text-slate-400">{faq.answer}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}