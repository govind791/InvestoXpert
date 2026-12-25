import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid w-[90%] grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[28%_28%_20%_15%] lg:justify-between lg:gap-0 lg:py-[165px]">

        {/* Company Information */}
        <div>
          <Image
            src="/logos/investoxpert.svg"
            alt="InvestoXpert"
            width={170}
            height={75}
            className="h-auto w-[170px] object-contain"
          />

          <p className="mt-8 max-w-[380px] text-[15px] leading-[1.6] text-[#eeeeee] lg:text-[17px]">
            InvestoXpert is one of the fastest growing
            companies in real estate arena offering
            comprehensive real estate solutions to
            fulfill myriad requirements of customers.
          </p>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="mb-5 text-[20px] font-semibold">
            Contact Us
          </h3>

          <div className="space-y-4 text-[15px] leading-[1.6] text-[#eeeeee] lg:text-[17px]">
            <p>
              C-67, 2nd Floor, Sector 63, Noida, Uttar
              Pradesh 201301 (U.P)
            </p>

            <p>
              CALL US:{" "}
              <a
                href="tel:+919880083870"
                className="transition hover:text-[#ed1450]"
              >
                9880083870
              </a>
            </p>

            <p>
              MAIL US:{" "}
              <a
                href="mailto:info@investoxpert.com"
                className="break-all transition hover:text-[#ed1450]"
              >
                info@investoxpert.com
              </a>
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <div>
          <h3 className="mb-5 text-[20px] font-semibold">
            Contact Us
          </h3>

          <nav className="flex flex-col gap-4 text-[15px] text-[#eeeeee] lg:text-[17px]">
            <Link href="/" className="hover:text-[#ed1450]">
              Home
            </Link>

            <Link href="/careers" className="hover:text-[#ed1450]">
              Careers
            </Link>

            <Link href="/about" className="hover:text-[#ed1450]">
              About Us
            </Link>

            <a href="#contact" className="hover:text-[#ed1450]">
              Contact Us
            </a>
          </nav>
        </div>

        {/* Resources */}
        <div>
          <h3 className="mb-5 text-[20px] font-semibold">
            Resources
          </h3>

          <nav className="flex flex-col gap-4 text-[15px] text-[#eeeeee] lg:text-[17px]">
            <Link
              href="/privacy-policy"
              className="hover:text-[#ed1450]"
            >
              Privacy Policy
            </Link>

            <Link href="/blog" className="hover:text-[#ed1450]">
              Blog
            </Link>
          </nav>
        </div>

      </div>
    </footer>
  );
}