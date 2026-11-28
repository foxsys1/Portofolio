import Section from "./Section";

const links = [
  {
    label: "LinkedIn",
    value: "linkedin.com/in/yazid-ata",
    href: "https://linkedin.com/in/yazid-ata",
  },
  {
    label: "GitHub",
    value: "github.com/foxsys1",
    href: "https://github.com/foxsys1",
  },
];

export default function Contact() {
  return (
    <Section id="contact" index="06" label="Contact" title="Say hello">
      <p className="max-w-[44ch] text-[17px] leading-[1.62] text-ink-2">
        I am looking for an internship or a freelance frontend project — the kind
        with a real deadline and someone who cares whether it works on a phone.
        Email is the reliable channel.
      </p>

      <a
        href="mailto:yazidata6@gmail.com"
        className="mt-8 inline-block font-serif text-[clamp(1.9rem,4.4vw,3rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink underline decoration-rule decoration-1 underline-offset-[10px] transition-colors duration-150 hover:text-accent hover:decoration-accent"
      >
        yazidata6@gmail.com
      </a>

      <dl className="mt-12 border-t border-rule">
        {links.map((link) => (
          <div
            key={link.label}
            className="grid grid-cols-[5.5rem_1fr] items-baseline gap-x-6 border-b border-rule py-4"
          >
            <dt className="label">{link.label}</dt>
            <dd>
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-[15px] text-ink underline decoration-transparent decoration-1 underline-offset-[5px] transition-colors duration-150 hover:decoration-accent"
              >
                {link.value}
              </a>
            </dd>
          </div>
        ))}
        <div className="grid grid-cols-[5.5rem_1fr] items-baseline gap-x-6 py-4">
          <dt className="label">Based</dt>
          <dd className="text-[15px] text-ink-2">Yogyakarta, Indonesia · UTC+7</dd>
        </div>
      </dl>
    </Section>
  );
}
