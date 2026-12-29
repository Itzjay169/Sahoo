import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { ViewfinderFrame } from "@/components/ui/ViewfinderFrame";
import { getPhotoById, SERVICES } from "@/content/site";

// Alternating editorial catalogue for all 7 CCTV services; each item states who it suits,
// what is included, displays a real supplied photo, and links directly to /contact?service=slug.
export function ServiceCatalogue() {
  return (
    <section
      aria-label="Service catalogue"
      className="border-b border-[var(--line-hairline)] bg-[var(--bg-surface)] py-12 lg:py-20"
    >
      <div className="mx-auto max-w-7xl divide-y divide-[var(--line-hairline)] px-4 sm:px-6 lg:px-8">
        {SERVICES.map((service, index) => {
          const photo = getPhotoById(service.photoId);
          const reverseOnDesktop = index % 2 === 1;

          return (
            <article
              key={service.slug}
              id={service.slug}
              className="grid grid-cols-1 gap-8 py-12 first:pt-4 last:pb-4 lg:grid-cols-12 lg:items-center lg:gap-12"
            >
              <div
                className={
                  reverseOnDesktop
                    ? "lg:order-2 lg:col-span-5"
                    : "lg:order-1 lg:col-span-5"
                }
              >
                <ViewfinderFrame
                  photo={photo}
                  aspectClassName="aspect-[4/3]"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  showCaption
                />
              </div>

              <div
                className={
                  reverseOnDesktop
                    ? "lg:order-1 lg:col-span-7"
                    : "lg:order-2 lg:col-span-7"
                }
              >
                <span className="font-timestamp text-xs font-medium text-[var(--brand-navy)]">
                  {service.channelCode}
                </span>
                <h2 className="font-display mt-2 text-2xl leading-tight font-extrabold text-[var(--ink-primary)] sm:text-3xl">
                  {service.title}
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
                  {service.summary}
                </p>

                <p className="mt-4 text-sm text-[var(--ink-primary)]">
                  <span className="font-semibold">Suits:</span>{" "}
                  <span className="text-[var(--ink-secondary)]">
                    {service.suits}
                  </span>
                </p>

                <ul className="mt-5 space-y-2.5">
                  {service.included.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--brand-accent)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Link
                    href={`/contact?service=${service.slug}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[var(--brand-navy)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-on-primary)] transition-opacity hover:opacity-90"
                  >
                    Request this service
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
