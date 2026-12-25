import Image from "next/image";

const developers = [
  { name: "Palm Olympia", logo: "/logos/palm-olympia.svg" },
  { name: "M3M", logo: "/logos/m3m.svg" },
  { name: "Lodha", logo: "/logos/lodha.svg" },
  { name: "DLF", logo: "/logos/dlf.svg" },
  { name: "Sobha", logo: "/logos/sobha.svg" },
  { name: "Omaxe", logo: "/logos/omaxe.svg" },
  { name: "Emaar", logo: "/logos/emaar.svg" },
];

export default function TrustedDevelopers() {
  return (
    <section className="w-full bg-[#f7f7f7] py-8 lg:py-9">
      <div className="mx-auto flex w-[88%] flex-wrap items-center justify-center gap-6 lg:w-[78.53%] lg:flex-nowrap lg:justify-between lg:gap-10">

        {/* Section Label */}
        <div className="shrink-0 text-[12px] font-medium leading-[1.4] text-black">
          OUR TRUSTED
          <br />
          DEVELOPERS
        </div>

        {/* Vertical Divider */}
        <div className="hidden h-[40px] w-px shrink-0 bg-gray-400 lg:block" />

        {/* Developer Logos */}
        {developers.map((developer) => (
          <div
            key={developer.name}
            className="relative h-[45px] w-[90px] shrink-0 lg:min-w-0 lg:shrink"
          >
            <Image
              src={developer.logo}
              alt={developer.name}
              fill
              sizes="90px"
              className="object-contain"
            />
          </div>
        ))}

        {/* More Developers */}
        <span className="shrink-0 rounded-md border border-black px-4 py-3 text-[12px] font-medium text-black">
          &amp; 50+ More
        </span>

      </div>
    </section>
  );
}