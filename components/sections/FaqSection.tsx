"use client";

import { Collapsible, CollapsibleGroup } from "@astryxdesign/core/Collapsible";
import { FAQS } from "@/content/site";

// Accessible FAQ accordion built with Astryx CollapsibleGroup and Collapsible components,
// answering core practical questions about phone viewing, night IR, storage, and power cuts.
export function FaqSection() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="border-b border-[var(--line-hairline)] bg-[var(--bg-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <h2
            id="faq-heading"
            className="font-display text-3xl leading-tight font-extrabold text-[var(--ink-primary)] sm:text-4xl"
          >
            Common questions
          </h2>
          <p className="mt-3 text-base text-[var(--ink-secondary)]">
            Straight answers on how standard DVR/NVR cameras behave day to day.
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="border-y border-[var(--line-hairline)] bg-[var(--bg-canvas)] px-4 py-2 sm:px-6">
            <CollapsibleGroup type="single" defaultValue={FAQS[0]?.id} hasDividers>
              {FAQS.map((faq) => (
                <Collapsible
                  key={faq.id}
                  value={faq.id}
                  trigger={
                    <span className="font-display text-left text-base font-bold text-[var(--ink-primary)] sm:text-lg">
                      {faq.question}
                    </span>
                  }
                >
                  <p className="pb-2 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                    {faq.answer}
                  </p>
                </Collapsible>
              ))}
            </CollapsibleGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
