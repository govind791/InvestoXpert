"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, Users } from "lucide-react";

const events = [
  {
    id: 1,
    title: "MAPIC 2025",
    location: "Delhi",
    attendees: "150+ Attendees",
    image: "/images/events/mappic-2025.png",
  },
  {
    id: 2,
    title: "INVESTOXPERT PROPERTY EXPO",
    location: "Noida",
    attendees: "350+ Attendees",
    image: "/images/events/property-expo.png",
  },
  {
    id: 3,
    title: "MAHA PROPERTY DAY 2024",
    location: "Noida",
    attendees: "500+ Attendees",
    image: "/images/events/maha-property-2024.png",
  },
  {
    id: 4,
    title: "MAHA PROPERTY DAY",
    location: "Noida",
    attendees: "500+ Attendees",
    image: "/images/events/maha-property-day.png",
  },
];

export default function PastEvents() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextEvent = () => {
    setActiveIndex((prev) => (prev + 1) % events.length);
  };

  return (
    <section className="bg-white py-16 lg:py-[100px]">
      <div className="mx-auto flex w-[88%] flex-col gap-8 lg:w-[77.78%] lg:flex-row lg:items-center">

        {/* Left Content */}
        <div className="w-full shrink-0 lg:w-[23%]">
          <p className="mb-3 text-[15px] font-medium text-[#ed1450]">
            PAST EVENTS
          </p>

          <h2 className="text-[24px] font-semibold leading-[1.4] text-black">
            Meet, Learn & Grow
            <br />
            Together
          </h2>

          <p className="mt-3 max-w-[280px] text-[13px] leading-[1.6] text-[#555555]">
            We bring homebuyers, investors, and experts together
            through events that help you learn, connect, and make
            better property decisions.
          </p>

          <button
            type="button"
            onClick={nextEvent}
            className="mt-5 inline-flex items-center gap-4 rounded-[4px] bg-[#ed1450] px-4 py-3 text-[12px] font-medium text-white transition hover:bg-[#cc1043]"
          >
            View All Events
            <ArrowRight size={15} />
          </button>
        </div>

        {/* Event Cards */}
        <div className="relative min-w-0 flex-1">
          <div className="grid grid-cols-2 gap-[6px] lg:flex lg:h-[210px]">

            {events.map((event, index) => (
              <button
                type="button"
                key={event.id}
                onClick={() => setActiveIndex(index)}
                aria-pressed={activeIndex === index}
                className={`group relative h-[210px] min-w-0 overflow-hidden rounded-[6px] text-left transition-all duration-500 ease-in-out ${
                  activeIndex === index
                    ? "lg:flex-[1.9]"
                    : "lg:flex-1"
                }`}
              >
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  sizes="(max-width: 1024px) 44vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                {/* Event Information */}
                <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                  <h3 className="text-[10px] font-semibold leading-tight">
                    {event.title}
                  </h3>

                  <p className="mt-1 text-[10px] text-white/80">
                    {event.location}
                  </p>

                  <div className="mt-1 flex items-center gap-1">
                    <Users size={12} />

                    <span className="text-[9px]">
                      {event.attendees}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Next Arrow */}
          <button
            type="button"
            onClick={nextEvent}
            aria-label="Next event"
            className="absolute -right-[65px] top-1/2 hidden h-[44px] w-[44px] -translate-y-1/2 items-center justify-center rounded-full bg-[#ed1450] text-white transition hover:bg-[#cc1043] lg:flex"
          >
            <ArrowRight size={23} strokeWidth={1.5} />
          </button>

          {/* Mobile Navigation */}
          <div className="mt-5 flex justify-center lg:hidden">
            <button
              type="button"
              onClick={nextEvent}
              aria-label="Next event"
              className="rounded-full bg-[#ed1450] p-3 text-white"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}