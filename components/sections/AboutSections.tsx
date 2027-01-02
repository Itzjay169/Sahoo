"use client";

import { Clock, ExternalLink, Mail, Phone, UserRound } from "lucide-react";
import { LazyMap } from "@/components/sections/LazyMap";
import { GoogleMapsPinLogo } from "@/components/ui/BrandIcons";
import TiltedCard from "@/components/ui/TiltedCard";
import { BUSINESS, HOW_WE_WORK, PHOTOS } from "@/content/site";

// About Us sections presenting only verified Sahoo Technology details, React Bits TiltedCard
// frames for real supplied equipment photos, owner contact block (no placeholder portrait),
// working principles, and location directions card.
export function AboutSections() {
  return (
    <>
      <section
        aria-labelledby="about-heading"
        className="border-b border-[var(--line-hairline)] bg-[var(--bg-canvas)] py-14 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <h1
              id="about-heading"
              className="font-display text-[clamp(2.1rem,4.5vw,3.6rem)] leading-[1.06] font-black text-[var(--ink-primary)]"
            >
              About Sahoo Technology
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              Sahoo Technology is a CCTV surveillance business based at{" "}
              {BUSINESS.fullAddress}. Led by {BUSINESS.ownerName}, we install,
              configure, repair, and upgrade indoor and outdoor camera systems
              for homes, shops, and offices.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
              Whether you are setting up cameras for the first time, linking a
              recorder to your phone, or troubleshooting a channel showing Video
              Loss, you deal directly with the person running the service.
            </p>

            <dl className="mt-10 grid grid-cols-1 gap-5 border-t border-[var(--line-hairline)] pt-8 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium text-[var(--ink-muted)]">
                  Business category
                </dt>
                <dd className="mt-1 text-base font-semibold text-[var(--ink-primary)]">
                  Security system installation service
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--ink-muted)]">
                  Location
                </dt>
                <dd className="mt-1 text-base font-semibold text-[var(--ink-primary)]">
                  {BUSINESS.town}, {BUSINESS.state} {BUSINESS.postalCode}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--ink-muted)]">
                  Plus code
                </dt>
                <dd className="font-timestamp mt-1 text-sm font-medium text-[var(--ink-primary)]">
                  {BUSINESS.plusCode}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--ink-muted)]">
                  Listed hours
                </dt>
                <dd className="mt-1 text-base font-semibold text-[var(--ink-primary)]">
                  {BUSINESS.hoursLabel} ({BUSINESS.hoursDays})
                </dd>
              </div>
            </dl>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div>
              <TiltedCard
                imageSrc={PHOTOS.poeRack.src}
                altText={PHOTOS.poeRack.alt}
                captionText={PHOTOS.poeRack.cameraLabel}
                containerHeight={280}
                containerWidth="100%"
                imageHeight={280}
                imageWidth="100%"
                rotateAmplitude={9}
                scaleOnHover={1.03}
                radius={4}
                glare={0.14}
                showTooltip
                className="about-tilt-card border border-[var(--line-hairline)]"
              />
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                {PHOTOS.poeRack.caption}
              </p>
            </div>
            <div>
              <TiltedCard
                imageSrc={PHOTOS.dvrCabinet.src}
                altText={PHOTOS.dvrCabinet.alt}
                captionText={PHOTOS.dvrCabinet.cameraLabel}
                containerHeight={260}
                containerWidth="100%"
                imageHeight={260}
                imageWidth="100%"
                rotateAmplitude={9}
                scaleOnHover={1.03}
                radius={4}
                glare={0.14}
                showTooltip
                className="about-tilt-card border border-[var(--line-hairline)]"
              />
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                {PHOTOS.dvrCabinet.caption}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Owner block intentionally omits any portrait because no photo of the owner was supplied */}
      <section
        aria-labelledby="owner-heading"
        className="border-b border-[var(--bg-band-line)] bg-[var(--bg-band-navy)] py-14 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 border-l-4 border-[var(--brand-accent-rule)] bg-[var(--bg-band-card)] p-7 shadow-xl sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--bg-band-line)] bg-white/10 text-[var(--brand-amber)]">
                <UserRound className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2
                id="owner-heading"
                className="font-display mt-4 text-2xl font-extrabold text-[var(--bg-band-ink)] sm:text-3xl"
              >
                {BUSINESS.ownerName}
              </h2>
              <p className="mt-1 text-sm font-medium text-[var(--brand-amber)]">
                Owner, {BUSINESS.name}
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--bg-band-muted)] sm:text-base">
                Speak directly with {BUSINESS.ownerName} to arrange a site
                visit, discuss camera coverage, or report an issue with an
                existing recorder or cable run.
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-6">
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-3 border border-[var(--bg-band-line)] bg-white/5 px-5 py-4 transition-colors hover:border-[var(--brand-accent-rule)] hover:bg-white/10"
              >
                <Phone className="h-5 w-5 shrink-0 text-[var(--brand-amber)]" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[var(--bg-band-muted)]">
                    Phone
                  </span>
                  <span className="text-base font-semibold text-[var(--bg-band-ink)]">
                    {BUSINESS.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={BUSINESS.emailHref}
                className="flex items-center gap-3 border border-[var(--bg-band-line)] bg-white/5 px-5 py-4 transition-colors hover:border-[#63b8ff] hover:bg-white/10"
              >
                <Mail className="h-5 w-5 shrink-0 text-[#63b8ff]" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block text-xs text-[var(--bg-band-muted)]">
                    Email
                  </span>
                  <span className="block break-all text-base font-semibold text-[var(--bg-band-ink)]">
                    {BUSINESS.email}
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="how-we-work-heading"
        className="border-b border-[var(--line-hairline)] bg-[var(--bg-canvas)] py-14 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="how-we-work-heading"
            className="font-display text-3xl font-extrabold text-[var(--ink-primary)] sm:text-4xl"
          >
            How we work
          </h2>
          <div className="mt-10 divide-y divide-[var(--line-hairline)] border-y border-[var(--line-hairline)]">
            {HOW_WE_WORK.map((item) => (
              <div
                key={item.index}
                className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-baseline"
              >
                <span className="font-timestamp text-sm font-medium text-[var(--brand-navy)] md:col-span-2">
                  {item.index}
                </span>
                <h3 className="font-display text-xl font-bold text-[var(--ink-primary)] md:col-span-4 sm:text-2xl">
                  {item.title}
                </h3>
                <p className="text-base leading-relaxed text-[var(--ink-secondary)] md:col-span-6">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="visit-us-heading"
        className="bg-[var(--bg-surface)] py-14 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-5">
            <h2
              id="visit-us-heading"
              className="font-display text-3xl font-extrabold text-[var(--ink-primary)] sm:text-4xl"
            >
              Visit us
            </h2>
            <ul className="mt-6 space-y-4 text-sm text-[var(--ink-secondary)] sm:text-base">
              <li className="flex items-start gap-3">
                <GoogleMapsPinLogo className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-navy)]" />
                <span>{BUSINESS.fullAddress}</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-[var(--brand-navy)]" aria-hidden="true" />
                <span>
                  {BUSINESS.hoursLabel} ({BUSINESS.hoursDays})
                </span>
              </li>
            </ul>
            <p className="font-timestamp mt-4 text-xs text-[var(--ink-muted)]">
              {BUSINESS.coordinates.lat.toFixed(6)},{" "}
              {BUSINESS.coordinates.lng.toFixed(6)} · {BUSINESS.plusCode}
            </p>
            <a
              href={BUSINESS.mapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-sm bg-[var(--brand-navy)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-on-primary)] transition-opacity hover:opacity-90"
            >
              <GoogleMapsPinLogo className="h-4 w-4 shrink-0" />
              Get directions
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-7">
            <LazyMap heightClassName="h-[340px]" />
          </div>
        </div>
      </section>
    </>
  );
}
