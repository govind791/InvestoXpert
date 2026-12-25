import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { cities } from "@/data/cities";

export default function ExploreMarket() {
  return (
    <section className="bg-white py-16 lg:py-[100px]">
      <div className="mx-auto w-[88%] lg:w-[77.78%]">
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2 text-base font-medium text-[#ed1450]">
              Explore Market
            </p>

            <h2 className="text-xl font-medium text-black lg:text-[26px]">
              Fastest Growing Real Estate Markets in India
            </h2>
          </div>

          <p className="max-w-[440px] text-sm font-light leading-relaxed text-[#999999] lg:text-base">
            Explore high potential cities driving India’s
            real estate growth and investment returns.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {cities.map((city) => (
            <article
              key={city.id}
              className="overflow-hidden rounded-[4px] bg-white shadow-[0_5px_12px_rgba(0,0,0,0.15)]"
            >
              <div className="relative aspect-[1.75/1] w-full overflow-hidden">
                <Image
                  src={city.image}
                  alt={city.name}
                  fill
                  sizes="(max-width: 640px) 88vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover"
                />
              </div>

              <div className="p-4">
                <h3 className="text-lg font-medium text-black">
                  {city.name}
                </h3>

                <p className="mt-2 text-xs text-[#999999]">
                  Avg Price{" "}
                  <span className="ml-1 font-medium text-[#333333]">
                    ₹ {city.price}/
                  </span>{" "}
                  sq. ft.
                </p>

                <button
                  type="button"
                  className="mt-3 flex w-full items-center justify-between rounded-[3px] border border-[#dddddd] px-3 py-2 text-xs text-[#999999] transition hover:border-[#ed1450] hover:text-[#ed1450]"
                >
                  Explore {city.name}
                  <ArrowRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}