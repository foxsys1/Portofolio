export default function Masthead() {
  return (
    <header className="masthead">
      <h1 className="name">
        <a href="#top">Yazid Ata</a>
      </h1>

      <p className="lede">
        An Information Engineering student at Universitas Gadjah Mada, working in{" "}
        <strong>machine learning on tabular data</strong>. I build the dataset
        first, hold the model to a split it has never seen, and publish the result
        whether or not it flatters the idea.
      </p>

      <p className="channels">
        <a href="mailto:simonandreas769@gmail.com">simonandreas769@gmail.com</a>
        <span className="sep">·</span>
        <a href="https://github.com/foxsys1" target="_blank" rel="noopener noreferrer">
          github.com/foxsys1
        </a>
        <span className="sep">·</span>
        <a href="https://linkedin.com/in/yazid-ata" target="_blank" rel="noopener noreferrer">
          linkedin.com/in/yazid-ata
        </a>
        <span className="sep">·</span>
        <span>Yogyakarta, UTC+7</span>
      </p>

      <p className="record">
        <span className="record-label">Current record</span>
        <a href="#results">
          chess <b>0.7491</b> hold-out
        </a>
        <a href="#results">
          ames <b>0.1135</b> RMSLE
        </a>
        <a href="#results">
          titanic <b>0.841</b> five-fold
        </a>
      </p>

      <dl className="status">
        <div>
          <dt>Now</dt>
          <dd>Evaluating three tabular projects, learning Go</dd>
        </div>
        <div>
          <dt>Open to</dt>
          <dd>ML and data internships, freelance automation work</dd>
        </div>
        <div>
          <dt>Reading</dt>
          <dd>Validation and leakage on small tabular sets</dd>
        </div>
      </dl>
    </header>
  );
}
