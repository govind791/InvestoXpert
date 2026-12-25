"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Phone,
  Plus,
  Minus,
} from "lucide-react";

const faqs = [
  {
    question: "How does InvestXpert help me choose the right property?",
    answer:
      "Our advisors help you explore properties based on your budget, location preferences, and investment goals.",
  },
  {
    question: "Do you charge any fees for consultation?",
    answer:
      "You can contact our team to learn more about our consultation services and applicable charges.",
  },
  {
    question: "Can I get expert guidance for NRI investments?",
    answer:
      "Contact our advisors to discuss property investment opportunities and requirements for NRIs.",
  },
  {
    question: "How do I schedule a site visit or consultation?",
    answer:
      "Contact our investment advisors to arrange a consultation or schedule a property visit.",
  },
  {
    question: "What documents are required to book a property?",
    answer:
      "Documentation requirements depend on the property and developer. Our advisors can guide you through the process.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="contact" className="bg-white">

      {/* Consultation Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-[54.4%_45.6%]">

        {/* Left Content */}
        <div className="flex flex-col justify-center px-[6%] py-12 lg:py-[65px] lg:pl-[10%] lg:pr-8">

          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-7 bg-[#ed1450]" />

            <p className="text-[13px] font-medium text-[#ed1450]">
              FREQUENTLY ASKED QUESTIONS
            </p>
          </div>

          <h2 className="text-[30px] font-semibold leading-[1.25] text-black md:text-[42px] lg:text-[48px]">
            Every Great Investment
            <br />
            Starts With{" "}
            <span className="text-[#e51c35]">
              A Conversation
            </span>
          </h2>

          <p className="mt-7 max-w-[690px] text-[15px] leading-[1.9] text-[#333333] lg:text-[17px]">
            Whether you&apos;re buying your first home or expanding
            your portfolio, connect with our advisors to discover
            opportunities aligned with your goals.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">

            <a
              href="mailto:info@investoxpert.com?subject=Consultation%20Request"
              className="flex items-center justify-center gap-3 rounded-[4px] bg-[#ed1450] px-5 py-4 text-[11px] font-medium text-white transition hover:bg-[#cc1043]"
            >
              <CalendarDays size={16} />
              SCHEDULE A FREE CONSULTATION
              <ArrowRight size={16} />
            </a>

            <a
              href="tel:+919880083870"
              className="flex items-center justify-center gap-3 rounded-[4px] bg-[#858585] px-5 py-4 text-[11px] font-medium text-white transition hover:bg-[#666666]"
            >
              <Phone size={16} />
              TALK TO AN INVESTMENT ADVISOR
            </a>

          </div>
        </div>

        {/* Right Image */}
        <div className="relative min-h-[300px] lg:min-h-[490px]">
          <Image
            src="/images/faq/consultation.png"
            alt="InvestoXpert advisors consulting with clients"
            fill
            sizes="(max-width: 1024px) 100vw, 46vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* FAQ Container */}
      <div className="mx-auto w-[89%] pb-12 lg:pb-[55px]">
        <div className="grid grid-cols-1 bg-[#f7f7f7] px-7 py-8 lg:grid-cols-[35%_65%]">

          {/* Left FAQ Content */}
          <div className="flex items-center gap-6 pb-6 lg:border-r lg:border-[#dddddd] lg:pb-0 lg:pr-6">

            <div className="flex h-[100px] w-[100px] shrink-0 items-center justify-center rounded-full border-[3px] border-[#ed1450] bg-[#fce1e8] text-[72px] font-light leading-none text-[#ed1450]">
              ?
            </div>

            <div>
              <h3 className="text-[19px] font-medium text-black">
                Still have questions?
              </h3>

              <p className="mt-3 text-[12px] leading-[1.8] text-[#444444]">
                Explore Answers To Some Of The Most Common
                Queries From Investors Like You.
              </p>

              <button
                type="button"
                onClick={() => {
                  setShowAll(!showAll);
                  setActiveIndex(null);
                }}
                className="mt-5 flex items-center gap-4 text-[12px] font-medium text-[#ed1450]"
              >
                {showAll ? "COLLAPSE FAQs" : "VIEW ALL FAQs"}
                <ArrowRight size={15} />
              </button>
            </div>

          </div>

          {/* FAQ Accordion */}
          <div className="lg:pl-8">

            {faqs.map((faq, index) => {
              const isOpen = showAll || activeIndex === index;

              return (
                <div
                  key={index}
                  className="border-b border-[#dddddd] last:border-b-0"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      setShowAll(false);
                      setActiveIndex(
                        isOpen ? null : index
                      );
                    }}
                    className="flex w-full items-center justify-between gap-4 py-2.5 text-left"
                  >
                    <span className="text-[15px] font-normal text-[#222222]">
                      {faq.question}
                    </span>

                    {isOpen ? (
                      <Minus
                        size={15}
                        className="shrink-0 text-[#ed1450]"
                      />
                    ) : (
                      <Plus
                        size={15}
                        className="shrink-0 text-[#ed1450]"
                      />
                    )}
                  </button>

                  {isOpen && (
                    <p className="pb-4 pr-6 text-[13px] leading-[1.7] text-[#777777]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
}