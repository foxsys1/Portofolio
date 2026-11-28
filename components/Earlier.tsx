const REPOS = [
  {
    name: "KosCheck",
    what: "Boarding house checker for students, Flutter and an API behind it.",
    href: "https://github.com/foxsys1",
  },
  {
    name: "GDGOC UGM API",
    what: "Backend for the community study case, deployed on a free tier.",
    href: "https://github.com/foxsys1",
  },
  {
    name: "E-commerce study case",
    what: "A storefront built to learn layout, state and checkout flows.",
    href: "https://github.com/foxsys1",
  },
];

export default function Earlier() {
  return (
    <section id="earlier" className="split">
      <div className="wrap split-inner">
        <div>
          <p className="sec-head">Earlier web work</p>
          <p style={{ marginTop: "10px", color: "var(--muted)", maxWidth: "30ch" }}>
            Frontend is the origin, not the ambition.
          </p>
        </div>

        <div className="rows">
          {REPOS.map((r) => (
            <div className="row" key={r.name}>
              <span className="when">github</span>
              <span className="what">
                <b>
                  <a href={r.href} target="_blank" rel="noopener noreferrer">
                    {r.name}
                  </a>
                </b>
                <span>{r.what}</span>
              </span>
              <span className="tag">repo</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
