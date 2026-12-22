import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { MotionDiv } from "@/components/ui/MotionDiv";
import { MotionSection } from "@/components/ui/MotionSection";
import { siteConfig } from "@/lib/config";

const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Mahaveer Papers, Vasti Mall, Cottonpet Main Road, Bengaluru 560053"
)}`;

type Shot = {
  src: string;
  alt: string;
  label: string;
  caption: string;
  sizes: string;
  /** Layout slot on large screens, and reading order on phones. */
  className: string;
  position?: string;
};

// Four distinct views of the store: the swatch library, the cabin, the stock and the street front.
const shots: Shot[] = [
  {
    src: "/images/mahaveer/store/store-swatch-wall.jpg",
    alt: "Wall of slatted display racks holding paper swatches in a wide range of colours and textures",
    label: "The Swatch Wall",
    caption: "Shades, stocks and finishes, side by side",
    sizes: "(max-width: 1024px) 100vw, 40vw",
    className: "max-lg:order-1 aspect-[4/5] lg:col-span-5 lg:row-span-2 lg:aspect-auto",
    position: "object-center",
  },
  {
    src: "/images/mahaveer/store/store-cabin.jpg",
    alt: "Mahaveer Papers consulting cabin with marble wall, display shelf and customer desks",
    label: "Our Cabin",
    caption: "Unhurried conversations over real samples",
    sizes: "(max-width: 1024px) 100vw, 58vw",
    className: "max-lg:order-2 aspect-[4/3] lg:col-span-7 lg:aspect-auto",
    position: "object-center",
  },
  {
    src: "/images/mahaveer/store/store-stock-aisle.jpg",
    alt: "Tall white shelves of boxed paper stock arranged by range",
    label: "Ready Stock",
    caption: "Shelved by range, close at hand",
    sizes: "(max-width: 1024px) 100vw, 29vw",
    className: "max-lg:order-3 aspect-[4/5] lg:col-span-4 lg:aspect-auto",
    position: "object-center",
  },
  {
    src: "/images/mahaveer/store/store-signboard.jpg",
    alt: "Mahaveer Papers signboard on the front of the Cottonpet building in Bengaluru",
    label: "Find Us",
    caption: "Vasti Mall, Cottonpet, Bengaluru",
    sizes: "(max-width: 1024px) 100vw, 29vw",
    className: "max-lg:order-4 aspect-[4/5] lg:col-span-3 lg:aspect-auto",
    position: "object-[50%_60%]",
  },
];

export function StoreGallery() {
  return (
    <MotionSection className="section-padding bg-white py-20 lg:py-28">
      <div className="container-max">
        <div className="mx-auto mb-12 max-w-3xl text-center lg:mb-16">
          <MotionDiv>
            <span className="chip mb-5 inline-flex">
              <MapPin className="h-3.5 w-3.5" />
              Visit Us
            </span>
          </MotionDiv>
          <MotionDiv delay={0.08}>
            <h2 className="mb-6 font-sans text-display-md font-medium text-brand-ink">
              Step Inside <span className="text-brand-orange">Mahaveer Papers</span>
            </h2>
          </MotionDiv>
          <MotionDiv delay={0.14}>
            <p className="text-[18px] leading-[27px] text-brand-body">
              Our Bengaluru store is arranged the way we work with customers: papers out in the
              open, shades within reach, and every question answered with the sheet in your hand.
            </p>
            <p className="mt-4 text-[18px] leading-[27px] text-brand-body">
              Walk the swatch wall to compare colours, textures and finishes side by side, then see
              the ready stock behind it. Our team is on hand to guide you from first idea to final
              selection.
            </p>
          </MotionDiv>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:grid-rows-[400px_380px] lg:gap-5">
          {shots.map((s, i) => (
            <MotionDiv key={s.src} delay={0.05 + i * 0.07} className={s.className}>
              <figure className="group relative h-full w-full overflow-hidden rounded-2xl bg-[#0e1626] ring-1 ring-black/5">
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  sizes={s.sizes}
                  className={`object-cover ${s.position ?? "object-center"} transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]`}
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#0a0f1c]/80 via-[#0a0f1c]/25 to-transparent"
                  aria-hidden="true"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFB27A]">
                    {s.label}
                  </span>
                  <span className="mt-1 block font-display text-lg italic leading-snug text-white sm:text-xl">
                    {s.caption}
                  </span>
                </figcaption>
              </figure>
            </MotionDiv>
          ))}
        </div>

        <MotionDiv delay={0.1} className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-6 text-center lg:mt-14">
          <ul className="flex flex-col items-center gap-2 text-[15px] text-brand-body sm:flex-row sm:gap-8" role="list">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-brand-orange" />
              Vasti Mall, Cottonpet Main Road, Bengaluru 560053
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-brand-orange" />
              {siteConfig.hours}
            </li>
          </ul>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Get Directions
              <span className="btn-icon-badge">
                <ArrowRight className="h-4 w-4" />
              </span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full border border-brand-ink/25 px-6 py-3 text-[16px] text-brand-ink transition-colors duration-300 hover:border-brand-orange hover:text-brand-orange focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 lg:text-[18px]"
            >
              Plan Your Visit
            </Link>
          </div>
        </MotionDiv>
      </div>
    </MotionSection>
  );
}
