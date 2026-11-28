export default function Appendix() {
  return (
    <section id="appendix" className="split">
      <div className="wrap split-inner">
        <div>
          <p className="sec-head">Appendix</p>
          <p style={{ marginTop: "10px", color: "var(--muted)", maxWidth: "30ch" }}>
            Every figure on this page is generated from the notebooks by
            scripts/make_figs.py and scripts/make_plates.py, so a chart cannot drift
            away from its table.
          </p>
          <p className="mono" style={{ marginTop: "16px", color: "var(--muted)" }}>
            SVG, hand-written, 1 to 120 KB
          </p>
        </div>

        <div>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/figs/chess-baselines.svg"
              alt="Hold-out accuracy of four chess baselines: always white 0.5135, rating rule 0.6337, ensemble 0.7486, CatBoost 0.7491"
              width={520}
              height={144}
              loading="lazy"
            />
            <figcaption className="plate-cap" style={{ color: "var(--muted)" }}>
              <span>Chess, hold-out accuracy</span>
              <span>38,148 train / 3,799 test</span>
            </figcaption>
          </figure>

          <figure style={{ marginTop: "34px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/figs/ames-rmsle.svg"
              alt="Cross-validated RMSLE for eight Ames regressors, from CatBoost 0.1135 to Lasso and ElasticNet at 0.3993"
              width={520}
              height={218}
              loading="lazy"
            />
            <figcaption className="plate-cap" style={{ color: "var(--muted)" }}>
              <span>Ames, cross-validated RMSLE</span>
              <span>Five folds, lower is better</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
