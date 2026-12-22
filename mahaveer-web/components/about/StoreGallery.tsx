import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MotionDiv } from "@/components/ui/MotionDiv";
import { RevealImage } from "@/components/about/RevealImage";
import { siteConfig } from "@/lib/config";

const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Mahaveer Papers, Vasti Mall, Cottonpet Main Road, Bengaluru 560053"
)}`;

// A whisper of paper grain over the dark ground, the way a printed lookbook feels.
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E\")";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-brand-orange">
      <span className="h-px w-10 bg-brand-orange/70" aria-hidden="true" />
      {children}
    </span>
  );
}

function Chapter({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <div className="max-w-[400px]">
      <div className="mb-6 flex items-baseline gap-4 border-b border-white/10 pb-5">
        <span className="font-display text-[15px] italic text-brand-orange">{n}</span>
        <span className="text-[11px] uppercase tracking-[0.32em] text-[#A9A39A]">/ 03</span>
      </div>
      <h3 className="mb-5 font-display text-[clamp(1.9rem,3vw,2.6rem)] font-normal leading-[1.05] tracking-[-0.01em] text-[#F4EFE7]">
        {title}
      </h3>
      <p className="text-[16px] leading-[1.75] text-[#B9B3AA]">{children}</p>
    </div>
  );
}

export function StoreGallery() {
  return (
    <section aria-labelledby="store-heading" className="relative overflow-hidden bg-[#0E1117] text-[#F4EFE7]">
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay" style={{ backgroundImage: GRAIN }} aria-hidden="true" />

      {/* Opening */}
      <div className="relative section-padding pt-24 pb-16 lg:pt-36 lg:pb-24">
        <div className="container-max grid gap-10 lg:grid-cols-12 lg:items-end">
          <MotionDiv className="lg:col-span-7">
            <Eyebrow>The Bengaluru Store</Eyebrow>
            <h2 id="store-heading" className="mt-8 font-display text-[clamp(2.75rem,6vw,5.25rem)] font-normal leading-[0.98] tracking-[-0.02em]">
              Step inside
              <span className="block italic text-[#E9C9A8]">Mahaveer Papers.</span>
            </h2>
          </MotionDiv>
          <MotionDiv delay={0.12} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[17px] leading-[1.75] text-[#B9B3AA]">
              Paper is chosen by hand. Our store is laid out so you can see, touch and compare
              every sheet before you decide, with our team beside you.
            </p>
            <p className="mt-6 text-[11px] uppercase tracking-[0.32em] text-[#8F897F]">Est. 1992 · Cottonpet, Bengaluru</p>
          </MotionDiv>
        </div>
      </div>

      {/* Chapter 01: the swatch library */}
      <div className="relative section-padding pb-24 lg:pb-36">
        <div className="container-max grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <RevealImage
            src="/images/mahaveer/store/store-swatch-wall.jpg"
            alt="The swatch wall at Mahaveer Papers: slatted racks holding paper swatches in a wide range of colours and textures"
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="aspect-[4/5] lg:col-span-7"
          />
          <MotionDiv delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <Chapter n="01" title="The Swatch Library">
              Colours, weights and finishes, laid out side by side on the swatch wall, so the shade you
              imagined becomes a sheet you can hold.
            </Chapter>
          </MotionDiv>
        </div>
      </div>

      {/* Chapter 02: ready stock */}
      <div className="relative section-padding pb-24 lg:pb-36">
        <div className="container-max grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <MotionDiv delay={0.1} className="order-2 lg:order-1 lg:col-span-4 lg:col-start-1">
            <Chapter n="02" title="Ready Stock">
              Behind the swatches, our paper and board is shelved by range and kept ready, so what you
              settle on is close at hand.
            </Chapter>
          </MotionDiv>
          <RevealImage
            src="/images/mahaveer/store/store-stock-aisle.jpg"
            alt="Tall white shelves of boxed paper stock arranged by range"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="order-1 aspect-[4/5] lg:order-2 lg:col-span-6 lg:col-start-7"
          />
        </div>
      </div>

      {/* Chapter 03: full-bleed, cinematic */}
      <div className="relative">
        <RevealImage
          src="/images/mahaveer/store/store-cabin-wide.jpg"
          alt="The consultation room at Mahaveer Papers, with warm cove lighting, marble walls and desks for customers"
          sizes="100vw"
          className="h-[62vh] min-h-[380px] max-h-[760px] w-full"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1117] via-[#0E1117]/35 to-transparent" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 section-padding pb-10 lg:pb-16">
          <MotionDiv className="container-max">
            <div className="max-w-[520px]">
              <div className="mb-5 flex items-baseline gap-4">
                <span className="font-display text-[15px] italic text-brand-orange">03</span>
                <span className="text-[11px] uppercase tracking-[0.32em] text-[#CFC8BE]">/ 03</span>
              </div>
              <h3 className="font-display text-[clamp(1.9rem,3.4vw,3rem)] font-normal leading-[1.05] text-[#F4EFE7]">
                The Consultation Room
              </h3>
              <p className="mt-4 text-[16px] leading-[1.75] text-[#D6D0C7]">
                A quiet space to sit with your brief, compare samples and decide with care.
              </p>
            </div>
          </MotionDiv>
        </div>
      </div>

      {/* Visit */}
      <div className="relative section-padding py-24 lg:py-36">
        <div className="container-max grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <RevealImage
            src="/images/mahaveer/store/store-signboard.jpg"
            alt="The Mahaveer Papers signboard on the building in Cottonpet, Bengaluru"
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="aspect-[4/5] lg:col-span-5"
            imageClassName="object-[50%_55%]"
          />
          <MotionDiv delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <Eyebrow>Visit the Store</Eyebrow>
            <h3 className="mt-8 font-display text-[clamp(2.2rem,4.2vw,3.6rem)] font-normal leading-[1.02] tracking-[-0.01em]">
              Come and see the paper
              <span className="block italic text-[#E9C9A8]">for yourself.</span>
            </h3>

            <dl className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {[
                ["Address", "Vasti Mall, Cottonpet Main Road, Bengaluru 560053"],
                ["Hours", siteConfig.hours],
                ["Call", siteConfig.contact.phone],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[96px_1fr] gap-4 py-4 sm:grid-cols-[120px_1fr]">
                  <dt className="pt-0.5 text-[11px] uppercase tracking-[0.28em] text-[#8F897F]">{k}</dt>
                  <dd className="text-[16px] leading-relaxed text-[#E7E1D8]">
                    {k === "Call" ? (
                      <a href={`tel:${v.replace(/\s/g, "")}`} className="transition-colors hover:text-brand-orange">{v}</a>
                    ) : (
                      v
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-light">
                Get Directions
                <span className="btn-icon-badge">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 border-b border-white/30 pb-1 text-[15px] tracking-wide text-[#E7E1D8] transition-colors hover:border-brand-orange hover:text-white"
              >
                Plan your visit
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </MotionDiv>
        </div>
      </div>
    </section>
  );
}
