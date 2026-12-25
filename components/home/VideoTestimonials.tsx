"use client";

import Image from "next/image";
import { useState } from "react";
import { Play, X } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Rahul & Nisha Malhotra",
    city: "Noida",
    image: "/images/testimonials/rahul-nisha.png",
    video: "/videos/rahul-nisha.mp4",
    quote:
      "Buying a home seemed difficult at first, but the InvestoXpert team made everything easy to understand. They guided us at every step and helped us make the right decision without any pressure.",
  },
  {
    id: 2,
    name: "Vikram Mehta",
    city: "Mumbai",
    image: "/images/testimonials/vikram-mehta.png",
    video: "/videos/vikram-mehta.mp4",
    quote: "",
  },
  {
    id: 3,
    name: "Rahul Sharma",
    city: "Gurugram",
    image: "/images/testimonials/rahul-sharma.png",
    video: "/videos/rahul-sharma.mp4",
    quote: "",
  },
  {
    id: 4,
    name: "Rajeev Mehta",
    city: "Pune",
    image: "/images/testimonials/rajeev-mehta.png",
    video: "/videos/rajeev-mehta.mp4",
    quote: "",
  },
];

export default function VideoTestimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);

  const active = testimonials[activeIndex];

  return (
    <section className="bg-[#101714] py-16 text-white lg:py-[125px]">
      <div className="mx-auto grid w-[88%] items-center gap-8 lg:w-[77.78%] lg:grid-cols-[22%_47%_25%] lg:gap-[3%]">
        <div>
          <p className="mb-2 text-[16px] font-normal">
            VIDEO TESTIMONIALS
          </p>

          <h2 className="text-[32px] font-medium leading-[1.4]">
            Their Stories
            <br />
            Say It Best
          </h2>

          <p className="mt-6 max-w-[220px] text-[15px] leading-[1.6]">
            Hear from the families and investors who trusted us
            with one of life&apos;s most important decisions.
          </p>

          <button
            type="button"
            onClick={() => setVideoOpen(true)}
            className="mt-6 flex items-center gap-3 text-[15px]"
          >
            <span className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30">
              <Play size={19} fill="currentColor" />
            </span>

            Watch All Stories
          </button>
        </div>

        <div>
          <article className="overflow-hidden rounded-[7px] border border-white/40">
            <div className="relative aspect-[2.08] w-full overflow-hidden">
              <Image
                src={active.image}
                alt={active.name}
                fill
                sizes="(max-width: 1024px) 88vw, 37vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-black/35" />

              <button
                type="button"
                aria-label={`Play ${active.name} testimonial`}
                onClick={() => setVideoOpen(true)}
                className="absolute left-1/2 top-1/2 flex h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/25 backdrop-blur-sm transition hover:bg-white/40"
              >
                <Play
                  size={30}
                  fill="white"
                  className="ml-1"
                />
              </button>
            </div>

            <div className="min-h-[115px] px-8 py-3">
              {active.quote && (
                <p className="text-[12px] leading-[1.5]">
                  “{active.quote}”
                </p>
              )}

              <p className="mt-3 text-[12px] font-semibold">
                — {active.name}
              </p>

              <p className="text-[12px] italic text-white/80">
                Homebuyers, {active.city}
              </p>
            </div>
          </article>

          <div className="mt-3 flex justify-center gap-3">
            {testimonials.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show testimonial ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={`h-[8px] w-[8px] rounded-full transition ${
                  activeIndex === index
                    ? "bg-white"
                    : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {testimonials.map((item, index) =>
            index !== activeIndex ? (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className="flex min-h-[96px] overflow-hidden rounded-[3px] border border-white/15 text-left transition hover:border-white/60"
              >
                <div className="relative w-[36%] shrink-0">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />

                  <div className="absolute inset-0 bg-black/35" />

                  <span className="absolute bottom-1 right-1 flex h-[30px] w-[30px] items-center justify-center rounded-full bg-white/30">
                    <Play size={14} fill="white" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-center p-3">
                  <h3 className="text-[14px] font-semibold">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-[11px] text-white/70">
                    InvestoXpert in{" "}
                    <span className="text-[#ed1450]">
                      {item.city}
                    </span>
                  </p>
                </div>
              </button>
            ) : null
          )}
        </div>
      </div>

      {videoOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-5"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="relative w-full max-w-[900px]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close video"
              onClick={() => setVideoOpen(false)}
              className="absolute -top-12 right-0 text-white"
            >
              <X size={30} />
            </button>

            <video
              key={active.id}
              src={active.video}
              poster={active.image}
              controls
              autoPlay
              playsInline
              className="aspect-video w-full rounded-lg bg-black"
            />
          </div>
        </div>
      )}
    </section>
  );
}