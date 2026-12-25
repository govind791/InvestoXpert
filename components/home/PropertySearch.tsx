"use client";

import { useState } from "react";
import { Search, Sparkles, ChevronDown } from "lucide-react";

const tabs = ["Buy", "Rent", "AI"] as const;

type SearchTab = (typeof tabs)[number];

export default function PropertySearch() {
  const [activeTab, setActiveTab] = useState<SearchTab>("Buy");

  return (
    <div className="w-full">

      {/* Search Tabs */}
      <div className="inline-flex overflow-hidden rounded-t-[8px] border border-b-0 border-white/30 backdrop-blur-md">

        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            aria-pressed={activeTab === tab}
            className={`flex h-[52px] w-[90px] items-center justify-center gap-2 text-sm text-white transition-colors lg:h-[68px] lg:w-[165px] lg:text-[22px] ${
              activeTab === tab
                ? "bg-white/50"
                : "bg-black/30 hover:bg-white/20"
            }`}
          >
            {tab}

            {tab === "AI" && <Sparkles size={20} />}
          </button>
        ))}

      </div>

      {/* Search Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();

          document
            .getElementById("featured-projects")
            ?.scrollIntoView({ behavior: "smooth" });
        }}
        className="flex flex-col gap-6 rounded-b-[8px] rounded-tr-[8px] bg-white px-6 py-6 text-black shadow-lg lg:min-h-[160px] lg:flex-row lg:items-center lg:gap-0 lg:px-[30px] lg:py-8"
      >

        {/* Property Type */}
        <div className="lg:w-[28%] lg:border-r lg:border-gray-200 lg:pl-8 lg:pr-10">

          <label
            htmlFor="property-type"
            className="block text-sm text-[#777777] lg:text-[22px]"
          >
            Type
          </label>

          <div className="relative mt-2">

            <select
              id="property-type"
              className="w-full cursor-pointer appearance-none bg-transparent pr-8 text-base font-medium outline-none lg:text-[24px]"
            >
              <option>Residential</option>
              <option>Commercial</option>
            </select>

            <ChevronDown
              size={20}
              className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2"
            />

          </div>
        </div>

        {/* Property Location */}
        <div className="min-w-0 flex-1 lg:px-10">

          <label
            htmlFor="property-location"
            className="block text-sm text-[#777777] lg:text-[22px]"
          >
            Where
          </label>

          <div className="mt-3 flex items-center gap-3">

            <Search
              size={20}
              className="shrink-0 text-gray-500"
            />

            <input
              id="property-location"
              type="text"
              placeholder="Search by location, project, builder, PIN code, or ask AI..."
              className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-gray-400"
            />

            <Sparkles
              size={18}
              className="shrink-0 text-gray-500"
            />

          </div>
        </div>

        {/* Browse Button */}
        <button
          type="submit"
          className="flex h-[56px] shrink-0 items-center justify-center rounded-[8px] bg-[#ed1450] px-8 text-sm font-medium text-white transition-colors hover:bg-[#d41146] lg:h-[76px] lg:w-[264px] lg:text-[18px]"
        >
          Browse Properties
        </button>

      </form>
    </div>
  );
}