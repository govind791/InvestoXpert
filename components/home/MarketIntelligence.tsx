"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const articles = [
  {
    id: 1,
    title: "Regional Plan 2041: A New Era for NCR",
    description: "Featured by United News of India...",
    image: "/images/market/regional-plan.png",
    publisher: "UNI",
    color: "#b69a25",
  },
  {
    id: 2,
    title: "What Really Determines Real Estate Returns Today",
    description:
      "Why infrastructure-led growth is becoming the biggest driver of long-term real estate wealth creation.",
    image: "/images/market/real-estate-returns.png",
    publisher: "Outlook",
    color: "#ed1450",
  },
  {
    id: 3,
    title:
      "Jewar Airport Inaugurated | Property Prices Along Yamuna Expressway Surge Up To 500%",
    description:
      "Analyzing how the Jewar Airport corridor has transformed Yamuna Expressway into one of NCR’s fastest-growing investment markets.",
    image: "/images/market/jewar-airport.png",
    publisher: "NEWS18",
    color: "#172438",
  },
  {
    id: 4,
    title: "North Chennai’s New Momentum",
    description:
      "Exploring the transformation of North Chennai from an industrial hub to an emerging residential destination.",
    image: "/images/market/north-chennai.png",
    publisher: "TIMESPROPERTY",
    color: "#a31636",
  },
];

export default function MarketIntelligence() {
  const [startIndex, setStartIndex] = useState(0);

  const visibleArticles = Array.from(
    { length: articles.length },
    (_, index) =>
      articles[(startIndex + index) % articles.length]
  );

  const next = () => {
    setStartIndex((prev) => (prev + 1) % articles.length);
  };

  const previous = () => {
    setStartIndex(
      (prev) => (prev - 1 + articles.length) % articles.length
    );
  };

  return (
    <section className="bg-white py-16 lg:py-[100px]">
      <div className="relative mx-auto w-[88%] lg:w-[77.78%]">
        <div className="mb-6">
          <p className="mb-3 text-[18px] font-medium text-[#ed1450]">
            MARKET INTELLIGENCE
          </p>

          <h2 className="text-[24px] font-medium leading-tight text-black">
            Insights That Move Markets
          </h2>

          <p className="mt-3 max-w-[490px] text-[13px] leading-[1.6] text-[#999999]">
            Stay ahead with expert perspectives, industry developments,
            and market analysis shaping the future of real estate.
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 gap-8 lg:auto-rows-fr lg:grid-cols-2">
            {visibleArticles.map((article) => (
              <article
                key={article.id}
                className="flex h-full flex-col gap-5 rounded-[6px] border border-[#dddddd] bg-white p-3 shadow-[0_6px_12px_rgba(0,0,0,0.15)] sm:flex-row lg:min-h-[207.59px]"
              >
                <div className="relative aspect-[246.21/180.23] w-full shrink-0 self-start overflow-hidden rounded-t-[5px] sm:w-[47%]">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 639px) 88vw, (max-width: 1023px) 42vw, 20vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col py-1">
                  <span className="mb-3 w-fit rounded-[3px] bg-[#ed1450] px-3 py-2 text-[11px] font-medium text-white">
                    Market Insights
                  </span>

                  <h3 className="text-[16px] font-medium leading-[1.45] text-black">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-[12px] leading-[1.5] text-[#999999]">
                    {article.description}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
                    <span className="text-[11px] text-[#999999]">
                      Read more...
                    </span>

                    <span
                      className="text-[10px] font-bold"
                      style={{ color: article.color }}
                    >
                      {article.publisher}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={previous}
            aria-label="Previous articles"
            className="absolute -left-[60px] top-1/2 hidden h-[40px] w-[40px] -translate-y-1/2 items-center justify-center rounded-full bg-[#ed1450] text-white transition hover:bg-[#cc1043] lg:flex"
          >
            <ArrowLeft size={22} strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next articles"
            className="absolute -right-[60px] top-1/2 hidden h-[40px] w-[40px] -translate-y-1/2 items-center justify-center rounded-full bg-[#ed1450] text-white transition hover:bg-[#cc1043] lg:flex"
          >
            <ArrowRight size={22} strokeWidth={1.5} />
          </button>
        </div>

        <div className="mt-6 flex justify-center gap-4 lg:hidden">
          <button
            type="button"
            onClick={previous}
            aria-label="Previous articles"
            className="rounded-full bg-[#ed1450] p-3 text-white transition hover:bg-[#cc1043]"
          >
            <ArrowLeft size={20} />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next articles"
            className="rounded-full bg-[#ed1450] p-3 text-white transition hover:bg-[#cc1043]"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}