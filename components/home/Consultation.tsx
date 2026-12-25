"use client";

import Image from "next/image";

export default function Consultation() {
  return (
    <section className="relative w-full aspect-[1440/465] overflow-hidden">
      <Image
        src="/images/consultation/consultation-bg.png"
        alt="Schedule a Free Consultation"
        fill
        sizes="100vw"
        className="object-cover"
      />

      <button
        type="button"
        aria-label="Contact Us"
        className="absolute left-[17.6%] top-[69%] h-[7%] w-[5%] cursor-pointer bg-transparent"
        onClick={() => {
          document
            .getElementById("contact")
            ?.scrollIntoView({ behavior: "smooth" });
        }}
      />
    </section>
  );
}