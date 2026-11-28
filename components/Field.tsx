const ROWS = [
  {
    when: "2025 to now",
    what: (
      <>
        <b>FindIT! UGM</b>, frontend and team lead
        <span>Ship the student services interface, own the frontend review.</span>
      </>
    ),
    tag: "Yogyakarta",
  },
  {
    when: "2025",
    what: (
      <>
        <b>GDGOC UGM</b>, study case and API work
        <span>KosCheck and an e-commerce study case, built with the community.</span>
      </>
    ),
    tag: "Community",
  },
  {
    when: "2024 to 2025",
    what: (
      <>
        <b>KPU KMTETI</b>, head of frontend
        <span>Election tooling for the faculty, from layout to deploy.</span>
      </>
    ),
    tag: "Faculty",
  },
  {
    when: "2024",
    what: (
      <>
        <b>DTETI training</b>, frontend instructor
        <span>Taught a cohort the basics, then handed the repo over.</span>
      </>
    ),
    tag: "Teaching",
  },
  {
    when: "2023",
    what: (
      <>
        <b>Pentas Tunggal</b>, stage and web
        <span>Production site and event identity for a campus performance.</span>
      </>
    ),
    tag: "Project",
  },
];

export default function Field() {
  return (
    <section id="field" className="split">
      <div className="wrap split-inner">
        <div>
          <p className="sec-head">Field record</p>
          <p style={{ marginTop: "10px", color: "var(--muted)", maxWidth: "30ch" }}>
            The web work is where the data work started. It is all still public.
          </p>
        </div>

        <div className="rows">
          {ROWS.map((r, i) => (
            <div className="row" key={i}>
              <span className="when">{r.when}</span>
              <span className="what">{r.what}</span>
              <span className="tag">{r.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
