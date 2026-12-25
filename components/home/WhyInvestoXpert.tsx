import {
  ShieldCheck,
  IndianRupee,
  TrendingUp,
  Handshake,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    title: "Verified Network",
    description:
      "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects.",
    icon: ShieldCheck,
    color: "#ed1450",
    background: "#fce4ec",
  },
  {
    title: "Strategic Advisory",
    description:
      "We give personalized guidance for your goals so that you can identify opportunities that align with your investment plans.",
    icon: IndianRupee,
    color: "#16834b",
    background: "#d5fbe5",
  },
  {
    title: "Research-Led Insights",
    description:
      "Our recommendations are backed by market research, data analysis, and local expertise to support smarter investment guidance.",
    icon: TrendingUp,
    color: "#009dcc",
    background: "#e1f6fc",
  },
  {
    title: "End-to-End Assistance",
    description:
      "From property selection to post-sales support, we stay with you throughout your investment journey.",
    icon: Handshake,
    color: "#e9a52c",
    background: "#fff4df",
  },
];

export default function WhyInvestoXpert() {
  return (
    <section className="flex min-h-[465px] items-center bg-[#f2f1ef] py-16 lg:py-[100px]">
      <div className="mx-auto grid w-[88%] items-start gap-10 lg:w-[77.78%] lg:grid-cols-[28%_1fr] lg:gap-12">
        <div>
          <p className="mb-3 text-[12px] font-medium text-[#ed1450]">
            WHY INVESTOXPERT
          </p>

          <h2 className="max-w-[250px] text-[22px] font-medium leading-[1.4] text-black">
            Why Thousands Trust InvestoXpert
          </h2>

          <p className="mt-3 max-w-[235px] text-[13px] leading-[1.5] text-[#333333]">
            Backed by market expertise, trusted partnerships,
            and a client-first approach, we help investors
            make informed real estate decisions with confidence.
          </p>

          <a
            href="/culture"
            className="mt-3 inline-flex items-center gap-3 text-[12px] font-medium text-black hover:text-[#ed1450]"
          >
            Know more about us
            <ArrowRight size={16} className="text-[#ed1450]" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="min-h-[235px] rounded-[5px] bg-white p-[18px] shadow-[0_3px_5px_rgba(0,0,0,0.10)]"
              >
                <div
                  className="mb-3 flex h-[48px] w-[48px] items-center justify-center rounded-full"
                  style={{
                    backgroundColor: feature.background,
                    color: feature.color,
                  }}
                >
                  <Icon size={24} strokeWidth={2} />
                </div>

                <h3 className="mb-3 text-[13px] font-semibold leading-[1.4] text-black">
                  {feature.title}
                </h3>

                <p className="text-[12px] leading-[1.5] text-[#444444]">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}