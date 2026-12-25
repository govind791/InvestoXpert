import Image from "next/image";
import {
  House,
  UserRound,
  Building2,
  IndianRupee,
  Handshake,
  Headset,
} from "lucide-react";

const steps = [
  {
    id: "01",
    title: "Select Property",
    subtitle: "Find Your Perfect Match",
    description:
      "Browse verified properties and choose the one that fits your needs and budget.",
    image: "/images/journey/select-property.png",
    icon: House,
  },
  {
    id: "02",
    title: "Meet Our Expert",
    subtitle: "Guidance Every Step Of The Way",
    description:
      "Get expert advice to help you make the right decision with confidence.",
    image: "/images/journey/meet-expert.png",
    icon: UserRound,
  },
  {
    id: "03",
    title: "Visit Property",
    subtitle: "See It For Yourself",
    description:
      "Schedule a visit and experience the property firsthand before making your choice.",
    image: "/images/journey/visit-property.png",
    icon: Building2,
  },
  {
    id: "04",
    title: "Loan Assistance",
    subtitle: "Easy Financing Options",
    description:
      "We help you find the right home loan with guidance throughout the process.",
    image: "/images/journey/loan-assistance.png",
    icon: IndianRupee,
  },
  {
    id: "05",
    title: "Book Your Home",
    subtitle: "Make It Yours",
    description:
      "Complete the paperwork with our support and book your new home.",
    image: "/images/journey/book-home.png",
    icon: Handshake,
  },
  {
    id: "06",
    title: "Customer Support",
    subtitle: "We're Here for You",
    description:
      "Even after your purchase, we're here to help with any questions or assistance you need.",
    image: "/images/journey/customer-support.png",
    icon: Headset,
  },
];

function StepImage({ step }: { step: (typeof steps)[number] }) {
  return (
    <div className="relative aspect-[2.03] w-full overflow-hidden rounded-[6px]">
      <Image
        src={step.image}
        alt={step.title}
        fill
        sizes="(max-width: 768px) 88vw, 35vw"
        className="object-cover"
      />
    </div>
  );
}

function StepContent({
  step,
  reverse = false,
}: {
  step: (typeof steps)[number];
  reverse?: boolean;
}) {
  const Icon = step.icon;

  return (
    <div
      className={`flex items-center gap-4 ${
        reverse ? "flex-row-reverse" : ""
      }`}
    >
      <div className="flex h-[85px] w-[85px] shrink-0 items-center justify-center rounded-full bg-[#f8cdd8] text-[#ed1450] lg:h-[125px] lg:w-[125px]">
        <Icon
          size={46}
          strokeWidth={2}
          className="h-9 w-9 lg:h-12 lg:w-12"
        />
      </div>

      <div className="flex min-w-0 flex-1 items-start gap-4">
        <span className="text-[28px] font-medium leading-none text-black lg:text-[36px]">
          {step.id}
        </span>

        <div className="flex-1">
          <h3 className="text-[19px] font-medium leading-tight text-black lg:text-[22px]">
            {step.title}
          </h3>

          <div className="my-3 h-px w-6 bg-black" />

          <p className="text-[12px] font-medium text-black lg:text-[13px]">
            {step.subtitle}
          </p>

          <p className="mt-3 text-[12px] leading-[1.7] text-[#333333]">
            {step.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function InvestmentJourney() {
  return (
    <section className="bg-white py-16 lg:py-[100px]">
      <div className="mx-auto w-[88%] lg:w-[84%]">

        {/* Investment Journey Banner */}
        <div className="relative isolate flex min-h-[360px] items-center overflow-hidden bg-[#030910] lg:min-h-[380px]">

          <div className="absolute inset-y-0 right-0 w-full lg:w-[55%]">
            <Image
              src="/images/journey/journey-banner.png"
              alt="Real estate expert consulting homebuyers"
              fill
              sizes="(max-width: 1024px) 88vw, 46vw"
              className="object-cover"
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-r from-[#030910] via-[#030910]/95 to-[#030910]/20 lg:via-[#030910]/70 lg:to-transparent" />

          <div className="relative z-10 w-full px-6 py-12 text-white lg:w-[55%] lg:px-[54px]">

            <p className="mb-7 w-fit border-b border-[#ed1450] pb-2 text-[15px] font-medium text-[#ed1450]">
              OUR INVESTMENT JOURNEY
            </p>

            <h2 className="text-[30px] font-medium leading-[1.4] lg:text-[42px]">
              Buy Your Dream Home
              <br />
              with Confidence
            </h2>

            <p className="mt-6 max-w-[430px] text-[14px] leading-[1.8] text-white/80">
              Finding the right home doesn&apos;t have to be complicated.
              Our team guides you from property search to home ownership.
            </p>

          </div>
        </div>

        {/* Commitment Heading */}
        <div className="mx-auto mb-10 mt-10 max-w-[460px] text-center">

          <h3 className="text-[16px] font-medium text-black">
            OUR COMMITMENT. YOUR GROWTH.
          </h3>

          <div className="mx-auto my-4 h-px w-[80%] bg-[#ed1450]" />

          <p className="text-[13px] leading-[1.7] text-[#333333]">
            Our experts guide you through every stage with clear advice,
            honest support, and complete transparency.
          </p>

        </div>

        {/* Desktop Timeline */}
        <div className="relative mx-auto hidden w-[92%] gap-[10%] md:grid md:grid-cols-2">

          {/* Central Vertical Line */}
          <div className="absolute bottom-[8%] left-1/2 top-0 w-[2px] -translate-x-1/2 bg-black" />

          {/* Left Column */}
          <div className="flex flex-col gap-7">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className="relative"
              >
                {index % 2 === 0 ? (
                  <StepImage step={step} />
                ) : (
                  <StepContent step={step} />
                )}
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-7">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className="relative"
              >
                {index % 2 === 0 ? (
                  <StepContent step={step} reverse />
                ) : (
                  <StepImage step={step} />
                )}
              </div>
            ))}
          </div>

          {/* Timeline Dots */}
          <div className="pointer-events-none absolute bottom-[8%] left-1/2 top-[3%] flex -translate-x-1/2 flex-col justify-between">
            {steps.map((step) => (
              <span
                key={step.id}
                className="h-[9px] w-[9px] rounded-full bg-black"
              />
            ))}
          </div>

        </div>

        {/* Mobile Timeline */}
        <div className="relative flex flex-col gap-10 border-l-2 border-[#ed1450] pl-5 md:hidden">

          {steps.map((step) => (
            <div key={step.id} className="relative">

              <span className="absolute -left-[26px] top-8 h-[10px] w-[10px] rounded-full bg-[#ed1450]" />

              <StepContent step={step} />

              <div className="mt-5">
                <StepImage step={step} />
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}