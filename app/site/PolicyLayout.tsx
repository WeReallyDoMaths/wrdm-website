import type { ReactNode } from "react";

import { CONTACT_EMAIL } from "./data";

export type PolicySection = { heading: string; paragraphs?: string[]; list?: string[]; after?: string[] };

const policies = [
  ["Privacy Policy", "/privacy-policy"],
  ["Terms & Conditions", "/terms-and-conditions"],
  ["Refund & Cancellation Policy", "/refund-policy"],
];

export default function PolicyLayout({ title, updated, sections, children }: {
  title: string;
  updated: string;
  sections: PolicySection[];
  children?: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#FAFAF7] px-6 py-10 text-[#19253A] md:py-14">
      <div className="mx-auto max-w-4xl">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#927020]/20 pb-6">
          <a href="/" className="text-lg font-semibold tracking-wide text-[#927020]">#WRDM</a>
          <a href="/" className="text-sm font-medium text-[#4D5D73] transition hover:text-[#927020]">← Back to home</a>
        </header>

        <div className="pb-8 pt-10 md:pt-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#927020]">#WEREALLYDOMATHS</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">{title}</h1>
          <p className="mt-4 text-sm text-[#4D5D73]">Last updated: {updated}</p>
        </div>

        <article className="space-y-8 rounded-2xl border border-[#927020]/20 bg-white px-6 py-8 shadow-[0_8px_32px_rgba(23,35,56,0.035)] md:px-10 md:py-10">
          {sections.map((section, index) => (
            <section key={section.heading} className={index === 0 ? "" : "border-t border-[#EAE6DC] pt-8"}>
              <h2 className="text-xl font-semibold tracking-tight">{index + 1}. {section.heading}</h2>
              <div className="mt-3 space-y-3 leading-8 text-[#4D5D73]">
                {section.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                {section.list && (
                  <ul className="list-disc space-y-2 pl-6 marker:text-[#927020]">
                    {section.list.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
                {section.after?.map((p) => <p key={p}>{p}</p>)}
              </div>
            </section>
          ))}
          <section className="border-t border-[#EAE6DC] pt-8">
            <h2 className="text-xl font-semibold tracking-tight">{sections.length + 1}. Contact</h2>
            <p className="mt-3 leading-8 text-[#4D5D73]">For any questions about this policy, please email:</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-4 inline-block break-all font-semibold text-[#927020] underline decoration-[#927020]/30 underline-offset-4 transition hover:decoration-[#927020]">{CONTACT_EMAIL}</a>
          </section>
          {children}
        </article>

        <footer className="mt-8 flex flex-wrap gap-x-6 gap-y-3 pb-4 text-sm text-[#4D5D73]">
          {policies.filter(([name]) => name !== title).map(([name, href]) => (
            <a key={href} href={href} className="transition hover:text-[#927020]">{name}</a>
          ))}
        </footer>
      </div>
    </main>
  );
}
