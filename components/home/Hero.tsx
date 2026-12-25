import Image from "next/image";
import PropertySearch from "./PropertySearch";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-black text-white">

      {/* Background Image */}
      <Image
        src="/images/hero.png"
        alt="Happy family in their dream home"
        fill
        priority
        sizes="100vw"
        className="object-cover object-top"
      />

      {/* Background Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, #000 0%, rgba(0,0,0,0.96) 18%, rgba(0,0,0,0.65) 38%, rgba(0,0,0,0.15) 65%, transparent 100%)",
        }}
      />

      {/* Main Container */}
      <div className="relative z-10 flex min-h-[760px] w-full flex-col lg:min-h-[100svh]">

        {/* Navbar */}
        <header className="flex items-center justify-between px-[6.94%] py-7">
          <Image
            src="/logos/investoxpert.svg"
            alt="InvestoXpert"
            width={140}
            height={65}
            className="h-auto w-[110px] lg:w-[140px]"
          />

          <a
            href="#contact"
            className="flex h-[56px] items-center justify-center rounded-full bg-white px-8 text-sm font-medium text-black transition hover:bg-gray-200 lg:h-[72px]"
          >
            Contact Us
          </a>
        </header>

        {/* Hero Content */}
        <div className="mx-auto mt-12 w-[88%] lg:mt-[4vw] lg:w-[77.78%]">

          <div className="max-w-[560px]">

            <p className="mb-3 text-base font-medium lg:text-[clamp(18px,1.8vw,26px)]">
              TRUSTED BY 10,000+ PROPERTY BUYERS
            </p>

            <h1 className="text-[64px] font-bold leading-[0.95] lg:text-[clamp(72px,6.94vw,100px)]">
              India’s
            </h1>

            <h2 className="text-xl font-bold leading-tight lg:text-[30px]">
              <span className="text-[#ed1450]">#1</span>{" "}
              Real Estate Partner
            </h2>

            {/* Updated Description */}
            <p className="mt-5 max-w-[540px] text-sm font-normal leading-[1.55] lg:text-[20px]">
              We don&apos;t just help you find a property. From
              identifying high-potential opportunities to
              supporting you beyond the purchase, InvestoXpert
              brings the expertise needed to help you invest
              with confidence all across India.
            </p>

          </div>
        </div>

        {/* Updated Property Search */}
        <div className="mx-auto mt-auto w-[88%] pb-12 pt-8 lg:w-[77.78%] lg:pb-[4vw]">
          <PropertySearch />
        </div>

      </div>
    </section>
  );
}