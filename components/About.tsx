import Section from "./Section";

const education = [
  {
    period: "2025 — now",
    school: "Universitas Gadjah Mada",
    detail: "Information Engineering, DTETI",
    note: "Coursework in software engineering, computer networks, and data.",
  },
  {
    period: "2022 — 2025",
    school: "SMA Negeri 2 Yogyakarta",
    detail: "Natural Sciences",
    note: "Event organizer for Pentas Tunggal, the school's arts showcase.",
  },
];

export default function About() {
  return (
    <Section id="about" index="02" label="About" title="About">
      <div className="space-y-5 text-[17px] leading-[1.62] text-ink-2">
        <p>
          I started with HTML and a copy of Kali Linux in roughly the same week,
          and the two interests never separated. Building a page and looking for
          the way into it are the same exercise approached from opposite ends,
          which is why I care as much about what a form submits as how it looks.
        </p>
        <p>
          Most of what I ship is frontend: Next.js and React with TypeScript,
          Tailwind for layout, Figma before that when a design is involved. I
          like components that are cheap to change, real keyboard access, and
          type settings where the page is carried by its text rather than by
          decoration.
        </p>
        <p>
          Lately the centre of gravity has moved toward data. A few months of
          Kaggle notebooks — Titanic, Ames housing, and a dataset I am building
          from Lichess games — taught me more about validation and honest
          measurement than any dashboard did.
        </p>
      </div>

      <h3 className="label mt-14 border-t border-rule pt-6">Education</h3>
      <ul className="mt-6 space-y-6">
        {education.map((item) => (
          <li key={item.school} className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-[8rem_1fr]">
            <span className="label tabular-nums pt-1">{item.period}</span>
            <div>
              <p className="text-[16px] font-medium text-ink">{item.school}</p>
              <p className="text-[15px] text-ink-2">{item.detail}</p>
              <p className="mt-1 text-[15px] leading-[1.55] text-ink-3">{item.note}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
