const earlier = [
  {
    name: "KosCheck",
    href: "https://github.com/foxsys1/hackathon-frontend",
    what: "Rental-fraud screening for boarding-house listings, scored before anyone pays a deposit.",
    meta: "2026 · Flutter, Dart · GDGOC UGM hackathon",
  },
  {
    name: "GDGOC UGM API",
    href: "https://github.com/foxsys1/gdgoc-ugm-api",
    what: "Content API where the chapter's copy lives in data instead of inside components.",
    meta: "2026 · TypeScript, Next.js",
  },
  {
    name: "GDGOC study case",
    href: "https://github.com/foxsys1/study-case-gdgoc",
    what: "E-commerce frontend: catalogue, cart and checkout state in React context.",
    meta: "2025 · Next.js, Tailwind CSS",
  },
];

export default function Earlier() {
  return (
    <>
      <h2 className="head" id="earlier">
        Earlier web work <span className="count">still maintained</span>
      </h2>
      <ul className="brief">
        {earlier.map((item) => (
          <li key={item.name}>
            <a href={item.href} target="_blank" rel="noopener noreferrer">
              {item.name}
            </a>
            {" · "}
            {item.what} <span className="brief-meta">{item.meta}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
