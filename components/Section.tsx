import { ReactNode } from "react";

type SectionProps = {
  id: string;
  index: string;
  label: string;
  title?: string;
  children: ReactNode;
};

export default function Section({ id, index, label, title, children }: SectionProps) {
  return (
    <section id={id} className="border-t border-rule scroll-mt-16">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-x-10 gap-y-8 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-12">
        <div className="md:col-span-3">
          <div className="md:sticky md:top-24">
            <div className="flex items-baseline gap-3">
              <span className="label tabular-nums text-accent">{index}</span>
              <span className="label">{label}</span>
            </div>
            {title ? (
              <h2 className="mt-4 hidden font-serif text-3xl font-light leading-[1.1] tracking-[-0.01em] md:block">
                {title}
              </h2>
            ) : null}
          </div>
        </div>
        <div className="md:col-span-8 md:col-start-5">{children}</div>
      </div>
    </section>
  );
}
