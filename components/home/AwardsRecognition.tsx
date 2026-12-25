import Image from "next/image";

const awards = [
  {
    id: 1,
    category: "Award",
    title: "Excellent Iconic Real Estate Consultancy",
    description: "Awarded at ET Now Business Conclave & Awards",
    image: "/images/awards/iconic-real-estate.png",
    publisher: "Economic Times",
  },
  {
    id: 2,
    category: "Award",
    title: "Excellence in Real Estate Consultancy (2025)",
    description: "Awarded in ET Leadership Excellence Awards (North)",
    image: "/images/awards/excellence-2025.png",
    publisher: "Media Coverage",
  },
  {
    id: 3,
    category: "Award",
    title: "Emerging Proptech Brand of the Year",
    description: "Awarded at ET Young Industry Leaders Awards 2025",
    image: "/images/awards/emerging-proptech.png",
    publisher: "Economic Times",
  },
  {
    id: 4,
    category: "Media Coverage",
    title: "Excellence in Real Estate Advisory Services (2024)",
    description: "Awarded in Times Realty & Infrastructure Conclave",
    image: "/images/awards/advisory-2024.png",
    publisher: "Times Realty",
  },
];

export default function AwardsRecognition() {
  return (
    <section className="bg-[#eef2f5] py-16 lg:py-[100px]">
      <div className="mx-auto w-[88%] lg:w-[77.78%]">
        <div className="mb-3">
          <p className="mb-3 text-[16px] font-medium text-[#ed1450]">
            AWARD & RECOGNITION
          </p>

          <h2 className="text-[24px] font-medium leading-tight text-black">
            A Decade of Trust. A Legacy of Excellence.
          </h2>

          <p className="mt-3 max-w-[440px] text-[12px] leading-[1.5] text-[#999999]">
            Our achievements are a reflection of the trust of our
            clients, the strength of our partnerships, and our
            commitment to raising industry standards.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[36px] lg:grid-cols-2">
          {awards.map((award) => (
            <article
              key={award.id}
              className="flex flex-col gap-6 rounded-[6px] border border-[#dddddd] bg-white p-3 shadow-[0_6px_10px_rgba(0,0,0,0.16)] sm:flex-row"
            >
              <div className="relative aspect-[246/180] w-full shrink-0 overflow-hidden rounded-t-[5px] sm:w-[48%]">
                <Image
                  src={award.image}
                  alt={award.title}
                  fill
                  sizes="(max-width: 640px) 88vw, (max-width: 1024px) 44vw, 20vw"
                  className="object-cover"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col py-2">
                <span className="mb-4 flex h-[27px] w-[108px] items-center justify-center rounded-[3px] bg-[#ed1450] text-[10px] font-medium text-white">
                  {award.category}
                </span>

                <h3 className="text-[15px] font-medium leading-[1.5] text-black">
                  {award.title}
                </h3>

                <p className="mt-3 text-[11px] leading-[1.5] text-[#666666]">
                  {award.description}
                </p>

                <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                  <span className="text-[10px] text-[#999999]">
                    Read more...
                  </span>

                  <span className="text-right text-[11px] font-medium text-black">
                    {award.publisher}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          className="mt-[36px] h-[35px] w-full rounded-[5px] bg-[#ed1450] text-[12px] font-medium text-white shadow-[0_5px_10px_rgba(0,0,0,0.15)] transition hover:bg-[#cc1043]"
        >
          Click here To View All
        </button>
      </div>
    </section>
  );
}