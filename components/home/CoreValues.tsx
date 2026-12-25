import Image from "next/image";
import {
  ShieldCheck,
  ClipboardCheck,
  Handshake,
  Trophy,
} from "lucide-react";

const values = [
  {
    title: "INTEGRITY",
    description:
      "We believe every relationship begins with trust. That's why transparency guides every recommendation we make.",
    icon: ShieldCheck,
  },
  {
    title: "ACCOUNTABILITY",
    description:
      "We take responsibility for outcomes, approaching every challenge with initiative, and a solutions-first mindset.",
    icon: ClipboardCheck,
  },
  {
    title: "CLIENT COMMITMENT",
    description:
      "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind.",
    icon: Handshake,
  },
  {
    title: "EXCELLENCE",
    description:
      "We continuously raise our standards and strive for exceptional execution in everything we do.",
    icon: Trophy,
  },
];

export default function CoreValues() {
  return (
    <section className="bg-white py-16 lg:py-[100px]">
      <div className="relative mx-auto w-[88%] lg:w-[77.78%]">

        {/* Heading and Team Image */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[43%_57%] lg:gap-0">

          {/* Left Content */}
          <div className="px-3 pt-3 lg:pr-8">
            <h2 className="text-[30px] font-semibold leading-tight text-black lg:text-[44px]">
              What We Stand For
            </h2>

            <div className="my-4 h-[2px] w-[52px] bg-[#888888]" />

            <p className="max-w-[450px] text-[15px] leading-[1.6] text-[#888888] lg:text-[18px]">
              Guiding every interaction, every relationship,
              every outcome.
            </p>
          </div>

          {/* Team Photograph */}
          <div className="relative aspect-[1.31] w-full overflow-hidden">
            <Image
              src="/images/values/team.png"
              alt="InvestoXpert team"
              fill
              sizes="(max-width: 1024px) 88vw, 45vw"
              className="object-cover"
            />
          </div>

        </div>

        {/* Overlapping Values Card */}
        <div className="relative z-10 mt-6 rounded-[12px] border border-[#eeeeee] bg-[#fdfcfb] py-7 shadow-[0_5px_12px_rgba(0,0,0,0.15)] lg:-mt-[72px] lg:mr-[2.2%]">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">

            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className={`flex flex-col items-center px-6 py-5 text-center lg:px-8 ${
                    index !== values.length - 1
                      ? "border-b border-[#bcbcbc] lg:border-b-0 lg:border-r"
                      : ""
                  }`}
                >
                  {/* Icon */}
                  <Icon
                    size={54}
                    strokeWidth={2.5}
                    className="mb-5 text-black"
                  />

                  {/* Value Title */}
                  <h3 className="mb-5 text-[14px] font-medium text-black lg:text-[16px]">
                    {value.title}
                  </h3>

                  {/* Description */}
                  <p className="max-w-[220px] text-[13px] leading-[1.6] text-[#333333]">
                    {value.description}
                  </p>

                  {/* Bottom Line */}
                  <div className="mt-auto pt-5">
                    <div className="h-[3px] w-[52px] bg-[#888888]" />
                  </div>
                </div>
              );
            })}

          </div>
        </div>

      </div>
    </section>
  );
}