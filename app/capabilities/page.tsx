import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import PageHeader from "@/components/PageHeader";
import NaicsGrid from "@/components/NaicsGrid";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Capabilities",
  description: `IT, infrastructure, cybersecurity, software and professional services from ${site.name}, with contracting and teaming information.`,
};

export default function CapabilitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Capabilities"
        title="IT, infrastructure and professional services"
        intro="Our core capabilities, the ways to contract or team with us, and our NAICS codes."
      />

      <section className="sec-light py-15">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-12">
          <Reveal>
            <h2 className="font-head text-4xl leading-[1.08] tracking-[-0.02em] md:text-5xl">
              Core capabilities
            </h2>
          </Reveal>
          <div className="mt-16">
            {site.services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.08}>
                <div className="grid gap-4 border-t border-rule py-10 md:grid-cols-12 md:gap-8">
                  <p className="text-sm text-mut md:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="font-head text-2xl tracking-[-0.02em] md:col-span-5 lg:text-3xl">
                    {s.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-fg/70 md:col-span-5 md:col-start-8">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
            <div className="border-t border-rule" />
          </div>
        </div>
      </section>

      <section className="py-15">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-12">
          <div className="grid gap-16 lg:grid-cols-[2fr_3fr]">
            <div>
              <Reveal>
                <h2 className="font-head text-4xl leading-[1.08] tracking-[-0.02em] md:text-5xl">
                  Government contracting &amp; teaming
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="mt-10 max-w-lg text-base leading-relaxed text-fg/80">
                  We welcome opportunities to work with government agencies,
                  prime contractors and industry partners.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <Link href="/contact" className="cta-link mt-10 text-sm">
                  Request Capability Statement <span className="arrow">→</span>
                </Link>
              </Reveal>
            </div>
            <ul className="lg:border-l lg:border-rule lg:pl-16">
              {site.teaming.map((t, i) => (
                <Reveal key={t.title} as="li" delay={i * 0.08}>
                  <div className="border-b border-rule py-6">
                    <h3 className="font-head text-2xl tracking-[-0.02em]">{t.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-fg/70">{t.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec-light py-15">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-12">
          <Reveal>
            <h2 className="font-head text-4xl leading-[1.08] tracking-[-0.02em] md:text-5xl">
              NAICS codes
            </h2>
          </Reveal>
          <NaicsGrid className="mt-12" />
        </div>
      </section>
    </>
  );
}
