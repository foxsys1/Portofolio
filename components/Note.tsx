export default function Note() {
  return (
    <section id="note" className="note-band">
      <div className="wrap note-body">
        <div className="note-meta">
          Note
          <h2>28 November 2026</h2>
        </div>

        <div>
          <h3 className="note-title">
            The learning curve is flat, and that is the finding.
          </h3>

          <p>
            More chess games did not buy accuracy. Going from 3,814 games to 38,148
            moved five-fold accuracy from 0.6610 to 0.6676: sixty-six hundredths of a
            point for ten times the data. The ceiling is the features, not the rows.
          </p>
          <p>
            One dot per thousand games in the figure. The flattening is the point of the
            plate above, and it is why the next thing I am building is a better feature
            set, not a bigger download.
          </p>

          <figure className="note-fig">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/figs/chess-curve.svg"
              alt="Learning curve, accuracy against training set size, flattening from 0.6610 at 3,814 games to 0.6676 at 38,148"
              width={520}
              height={190}
              loading="lazy"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
