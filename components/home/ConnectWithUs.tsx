import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function ConnectWithUs() {
  return (
    <section className="overflow-hidden bg-[#eaeaea] py-16 lg:py-[110px]">
      <div className="mx-auto grid w-[88%] items-center gap-8 lg:w-[81%] lg:grid-cols-[65%_35%] lg:gap-0">

        {/* Left Content */}
        <div>
          <h2 className="text-[32px] font-medium leading-[1.45] text-[#111111] md:text-[44px] lg:text-[54px]">
            Your Dream Home Is Just
            <br className="hidden lg:block" />
            {" "}One Connection Away
          </h2>

          <p className="mt-7 max-w-[780px] text-[15px] leading-[1.8] text-[#222222] lg:text-[20px]">
            A personalized experience, expert guidance, and the right
            opportunities, all connected to help you invest with confidence.
          </p>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-8 rounded-[7px] bg-[#ed1450] px-5 py-4 text-[15px] font-medium text-white transition hover:bg-[#cc1043] lg:text-[18px]"
          >
            Connect With Us Now
            <ArrowRight size={18} />
          </a>
        </div>

        {/* Family Image */}
        <div className="relative mx-auto aspect-[1.4] w-full max-w-[480px] lg:translate-y-8">
          <Image
            src="/images/connect/family.png"
            alt="Family looking forward to their dream home"
            fill
            sizes="(max-width: 1024px) 88vw, 30vw"
            className="object-contain"
          />
        </div>

      </div>
    </section>
  );
}