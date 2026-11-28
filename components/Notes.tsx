export default function Notes() {
  return (
    <>
      <h2 className="head" id="notes">
        Notes <span className="count">what the numbers changed</span>
      </h2>

      <div className="note">
        <time dateTime="2026-11-28">28 November 2026</time>
        <h3>The learning curve is flat, and that is the finding</h3>
        <p>
          Ten times the training data moved logistic regression from 0.6610 to
          0.6676. Six thousandths of accuracy, which is less than the spread
          between two folds. The ceiling here is what the features know, not how
          many rows know it, and that is a cheaper conclusion to reach than
          another month of parsing archives.
        </p>
        <figure>
          <img
            src="/figs/chess-curve.svg"
            alt="Line chart of cross-validated accuracy against training set size from 3,814 to 38,148 games, staying between 0.657 and 0.668."
            width={520}
            height={190}
            loading="lazy"
          />
          <figcaption>
            Accuracy against training size, 5-fold, logistic regression.
          </figcaption>
        </figure>
      </div>

      <div className="note">
        <time dateTime="2026-11-14">14 November 2026</time>
        <h3>Lasso did not fail quietly</h3>
        <p>
          On Ames, Lasso and ElasticNet both returned 0.3993, four times worse
          than a plain ridge. It looked like a bug until I checked what 0.3993 is:
          the standard deviation of the log-transformed target. Both models had
          decided every coefficient was worth zero and were predicting the mean.
          The metric said so without hedging, which is the only reason I found it.
        </p>
      </div>

      <div className="note">
        <time dateTime="2026-10-30">30 October 2026</time>
        <h3>A ticket rate is a feature only if the fold never sees itself</h3>
        <p>
          Grouping by ticket and taking the survival rate is the easy version of
          that feature, and it quietly reads the answers. The transformer in the
          repository counts survival inside the fold it is fitted on and falls
          back to a prior for tickets it has not seen. Slower, less impressive on
          the score sheet, and the only version whose number I would defend.
        </p>
      </div>
    </>
  );
}
