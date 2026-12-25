"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { properties } from "../../data/properties";

const filters = [
  "Newest",
  "Highest ROI",
  "Luxury",
  "Ready To Move",
  "Under construction",
];

export default function FeaturedProjects() {
  const [activeFilter, setActiveFilter] = useState("Newest");
  const [city, setCity] = useState("Gurgaon");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <section
      id="featured-projects"
      className="bg-white py-16 lg:py-[100px]"
    >
      <div className="mx-auto w-[88%] lg:w-[77.78%]">

        {/* Section Header */}
        <div className="mb-4 flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">

          {/* Title and City Dropdown */}
          <div className="shrink-0">
            <p className="mb-1 text-[16px] font-medium text-[#ed1450]">
              Feature Projects
            </p>

            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-expanded={dropdownOpen}
                className="flex items-center gap-2 text-[24px] font-medium leading-tight text-[#111111]"
              >
                Featured Project in {city}

                <ChevronDown
                  size={24}
                  className="fill-[#ed1450] text-[#ed1450]"
                />
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 top-full z-30 mt-2 w-48 rounded-md border bg-white shadow-lg">
                  {["Gurgaon", "Noida", "Mumbai", "Delhi", "Bangalore"].map(
                    (item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          setCity(item);
                          setDropdownOpen(false);
                        }}
                        className="block w-full px-4 py-3 text-left text-sm hover:bg-gray-100"
                      >
                        {item}
                      </button>
                    )
                  )}
                </div>
              )}
            </div>

            <p className="mt-1 text-[12px] text-[#999999]">
              Curated opportunities matching your search.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3">

            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={`whitespace-nowrap rounded-[3px] border px-4 py-2.5 text-[10px] font-medium transition-colors ${
                  activeFilter === filter
                    ? "border-[#ed1450] bg-[#ed1450] text-white"
                    : "border-[#e5e5e5] bg-white text-black hover:border-[#ed1450]"
                }`}
              >
                {filter}
              </button>
            ))}

            <a
              href="#featured-projects"
              className="flex items-center gap-3 whitespace-nowrap text-[12px] font-medium text-[#ed1450]"
            >
              View All Projects
              <ArrowRight size={15} />
            </a>

          </div>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {properties.map((property, index) => (
            <article
              key={property.id}
              className="group overflow-hidden rounded-[9px] border border-[#eeeeee] bg-white shadow-[0_5px_12px_rgba(0,0,0,0.12)] transition-shadow hover:shadow-lg"
            >

              {/* Property Image */}
              <div className="relative aspect-[2/1] overflow-hidden">

                <Image
                  src={property.image}
                  alt={property.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Property Badge */}
                <span className="absolute left-3 top-3 rounded-[4px] bg-white px-3 py-1.5 text-[10px] text-black">
                  {property.badge}
                </span>

                {/* Developer Logo */}
                <div className="absolute bottom-0 left-3 flex h-[25px] w-[48px] items-center justify-center rounded-t-sm bg-white p-1">
                  <Image
                    src={property.logo}
                    alt={`${property.name} developer`}
                    width={42}
                    height={20}
                    className="h-full w-full object-contain"
                  />
                </div>

              </div>

              {/* Property Information */}
              <div className="p-4">

                <h3 className="truncate text-[16px] font-medium text-[#171717]">
                  {property.name}
                </h3>

                <p className="mt-2 text-[12px] text-[#999999]">
                  {property.location}
                </p>

                <div className="mt-1 flex flex-wrap items-baseline gap-1">
                  <span className="text-[16px] font-medium text-black">
                    {property.price}
                  </span>

                  <span className="text-[11px] text-[#999999]">
                    Onwards
                  </span>
                </div>

                <p className="mt-1 text-[10px] text-[#999999]">
                  {property.configuration}
                </p>

                {/* Possession and Score */}
                <div className="mt-2 flex flex-wrap items-center justify-between gap-1">

                  <p className="text-[10px] text-[#999999]">
                    Possession: {property.possession}
                  </p>

                  <span className="rounded-full border border-[#458c61] px-2 py-0.5 text-[7px] text-[#458c61]">
                    Increment Score: N/A
                  </span>

                </div>

                {/* View Details Button */}
                <button
                  type="button"
                  className={`mt-2 flex w-full items-center justify-between rounded-[2px] px-3 py-2.5 text-[11px] font-medium text-white transition-colors hover:bg-[#ed1450] ${
                    index === 0
                      ? "bg-[#ed1450]"
                      : "bg-[#999999]"
                  }`}
                >
                  View Details
                  <ArrowRight size={16} />
                </button>

              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}