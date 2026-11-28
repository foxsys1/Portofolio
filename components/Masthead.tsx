export default function Masthead() {
  return (
    <header className="wrap">
      <div className="hero">
        <div>
          <h1 className="name">
            Yazid
            <br />
            <em>Ata</em>
          </h1>

          <p className="lede" style={{ marginTop: "28px" }}>
            Information Engineering at Universitas Gadjah Mada, working in{" "}
            <strong>machine learning on tabular data</strong>. I build the dataset
            first, hold the model to a split it has never seen, and print the score
            whether or not it flatters the idea.
          </p>

          <p className="channels">
            <a href="mailto:simonandreas769@gmail.com">simonandreas769@gmail.com</a>
          </p>

          <p className="meta">
            <a href="https://github.com/foxsys1" target="_blank" rel="noopener noreferrer">
              github.com/foxsys1
            </a>
            <span className="dot">·</span>
            <a href="https://linkedin.com/in/yazid-ata" target="_blank" rel="noopener noreferrer">
              linkedin.com/in/yazid-ata
            </a>
            <span className="dot">·</span>
            <span>Yogyakarta, UTC+7</span>
          </p>
        </div>

        <div className="hero-right">
          <figure className="hero-fig">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="hero-mark"
              src="/figs/mark.svg"
              alt="Three screened ink discs in vermilion, ultramarine and yellow, printed out of register on a hairline grid"
              width={900}
              height={900}
            />
            <figcaption className="hero-cap">
              <span>Fig. 0</span>
              <span>Three inks, out of register</span>
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="record">
        <a href="#plate-01">
          <span className="k">Chess, hold-out</span>
          <span className="v">0.7491</span>
          <span className="s">vs rating rule 0.6337</span>
        </a>
        <a href="#plate-02">
          <span className="k">Ames, RMSLE</span>
          <span className="v">0.1135</span>
          <span className="s">vs ridge 0.1182</span>
        </a>
        <a href="#plate-03">
          <span className="k">Titanic, five-fold</span>
          <span className="v">0.841</span>
          <span className="s">vs sex and class 0.773</span>
        </a>
      </div>
    </header>
  );
}
