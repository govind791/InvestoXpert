import Image from "next/image";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Building2,
  Users,
  Handshake,
} from "lucide-react";

const offices = [
  {
    city: "Noida HQ",
    type: "Head Office",
    image: "/images/presence/noida.png",
    address: "3rd Floor, Sector 136, Noida, Uttar Pradesh 201305",
  },
  {
    city: "Gurgaon",
    type: "Experience Centre",
    image: "/images/presence/gurgaon.png",
    address: "JMD Megapolis, Sohna Road, Sector 48, Gurugram, Haryana 122018",
  },
  {
    city: "Dubai",
    type: "Experience Centre",
    image: "/images/presence/dubai.png",
    address: "Conrad Business Tower, Sheikh Zayed Road, Dubai, UAE",
  },
  {
    city: "Mumbai (Thane West)",
    type: "Experience Centre",
    image: "/images/presence/mumbai.png",
    address: "Kolshet Road, Thane West, Mumbai, Maharashtra 400607",
  },
  {
    city: "Pune",
    type: "Head Office",
    image: "/images/presence/pune.png",
    address: "Niyati Emporius, Baner, Pune, Maharashtra 411045",
  },
  {
    city: "Bangalore",
    type: "Head Office",
    image: "/images/presence/bangalore.png",
    address: "HRBR Layout, Bengaluru, Karnataka 560043",
  },
  {
    city: "Hyderabad",
    type: "Head Office",
    image: "/images/presence/hyderabad.png",
    address: "Manjeera Trinity Corporate, Kukatpally, Telangana 500072",
  },
  {
    city: "Kolkata",
    type: "Head Office",
    image: "/images/presence/kolkata.png",
    address: "Mani Casadona, Newtown, Kolkata, West Bengal 700156",
  },
];

const statistics = [
  {
    icon: Building2,
    value: "8",
    title: "Experience Centres",
    description: "Across India's key markets",
  },
  {
    icon: Users,
    value: "200+",
    title: "Investment Advisors",
    description: "Certified real estate experts",
  },
  {
    icon: Handshake,
    value: "5,000+",
    title: "Client Meetings",
    description: "Successful consultations",
  },
  {
    icon: MapPin,
    value: "",
    title: "Pan India Presence",
    description: "Strong footprint. Local expertise. National reach.",
  },
];

export default function OurPresence() {
  return (
    <section className="bg-white py-16 lg:py-[100px]">
      <div className="mx-auto w-[88%] lg:w-[77.78%]">
        <div className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <p className="mb-3 text-[16px] font-medium text-[#ed1450]">
              OUR PRESENCE
            </p>

            <h2 className="text-[22px] font-medium leading-tight text-black">
              Across Cities. United by Expertise.
            </h2>
          </div>

          <p className="max-w-[650px] text-[13px] leading-[1.6] text-[#999999]">
            Our growing presence across India allows us to deliver
            local market insights and personalized support wherever
            your real estate journey takes you.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-4 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {offices.map((office) => (
            <article
              key={office.city}
              className="flex flex-col overflow-hidden rounded-[10px] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.16)]"
            >
              <div className="relative aspect-[1.7] w-full overflow-hidden">
                <Image
                  src={office.image}
                  alt={office.city}
                  fill
                  sizes="(max-width: 640px) 88vw, (max-width: 1024px) 44vw, 20vw"
                  className="object-cover"
                />

                <span className="absolute left-3 top-3 rounded-[4px] bg-[#ed1450] px-4 py-2 text-[11px] font-medium text-white">
                  {office.type}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-3">
                <h3 className="mb-4 text-[19px] font-medium text-black">
                  {office.city}
                </h3>

                <div className="flex flex-1 flex-col gap-3 text-[11px] leading-[1.5] text-[#888888]">
                  <div className="flex items-start gap-3">
                    <MapPin
                      size={14}
                      className="mt-1 shrink-0 text-black"
                    />
                    <p>{office.address}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock
                      size={14}
                      className="shrink-0 text-black"
                    />
                    <p>Mon - Fri: 9:30 AM - 6:30 PM</p>
                  </div>

                  <a
                    href="tel:+919880083870"
                    className="flex items-center gap-3"
                  >
                    <Phone
                      size={14}
                      className="shrink-0 text-black"
                    />
                    +91 98800 83870
                  </a>

                  <a
                    href="mailto:info@investoxpert.com"
                    className="flex items-center gap-3"
                  >
                    <Mail
                      size={14}
                      className="shrink-0 text-black"
                    />
                    info@investoxpert.com
                  </a>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      "InvestoXpert " + office.address
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1 rounded-[3px] border border-[#dddddd] px-2 py-3 text-center text-[10px] font-medium text-black transition hover:bg-gray-100"
                  >
                    View On Maps
                    <MapPin size={12} />
                  </a>

                  <a
                    href="#contact"
                    className="flex items-center justify-center rounded-[3px] bg-[#ed1450] px-2 py-3 text-center text-[10px] font-medium text-white transition hover:bg-[#cc1043]"
                  >
                    Book Appointment
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-7 grid grid-cols-1 gap-y-6 rounded-[12px] bg-[linear-gradient(100deg,#21030d_0%,#850d2c_50%,#21030d_100%)] px-7 py-8 text-white sm:grid-cols-2 lg:grid-cols-4">
          {statistics.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className={`flex items-center gap-5 px-4 ${
                  index !== 0
                    ? "lg:border-l lg:border-white/80"
                    : ""
                }`}
              >
                <Icon
                  size={44}
                  strokeWidth={2}
                  className="shrink-0"
                />

                <div>
                  {stat.value && (
                    <p className="mb-1 text-[30px] font-normal leading-tight">
                      {stat.value}
                    </p>
                  )}

                  <p className="text-[13px] font-medium">
                    {stat.title}
                  </p>

                  <p className="mt-1 text-[11px] leading-[1.5] text-white/80">
                    {stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}