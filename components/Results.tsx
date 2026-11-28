export default function Results() {
  return (
    <>
      <h2 className="head" id="results">
        Results <span className="count">three projects, all public</span>
      </h2>

      <article className="entry">
        <h3>
          <a href="https://github.com/foxsys1/chess_analysis" target="_blank" rel="noopener noreferrer">
            Chess move prediction, on a dataset I built
          </a>{" "}
          <span className="arrow">↗</span>
        </h3>
        <p className="meta">
          2026 · Python, pandas, CatBoost, python-chess ·{" "}
          <a href="https://github.com/foxsys1/chess_analysis/blob/main/README.md" target="_blank" rel="noopener noreferrer">
            README
          </a>
        </p>
        <p>
          The dataset came first. I streamed the Lichess April 2017 PGN archive,
          twenty gigabytes compressed, and never wrote the decompressed file to
          disk. Every game is parsed once and snapshotted at move 20, which keeps
          positions comparable and the row count survivable on a laptop.
        </p>
        <p>
          The model sees both ratings, clock pressure at that move, material and
          side. The split is chronological, the last fifth of games by date, so
          nothing from the future leaks into training.
        </p>
        <div className="verdict">
          Hold-out: 0.7491 accuracy and 0.5011 log loss for CatBoost, against
          0.6337 for a rating-only rule and 0.5135 for always guessing white. A
          four-model ensemble reached 0.7486, which is inside the noise of
          CatBoost on its own.
        </div>

        <div className="figs">
          <figure>
            <img
              src="/figs/chess-baselines.svg"
              alt="Bar chart of hold-out accuracy: always white 0.5135, rating rule 0.6337, ensemble 0.7486, CatBoost 0.7491."
              width={520}
              height={144}
              loading="lazy"
            />
            <figcaption>
              38,148 games trained, 3,799 held out by date. The two baselines are
              the point of the chart.
            </figcaption>
          </figure>
          <figure>
            <img
              src="/figs/chess-pipeline.svg"
              alt="Six-step pipeline: Lichess PGN archive, stream and parse, snapshot at move 20, feature build, chronological split, grade the model."
              width={520}
              height={290}
              loading="lazy"
            />
            <figcaption>
              Written to run in constant memory, because the archive does not fit.
            </figcaption>
          </figure>
        </div>
      </article>

      <article className="entry">
        <h3>
          <a href="https://github.com/foxsys1/ames_housing_dataset" target="_blank" rel="noopener noreferrer">
            Ames housing, eight regressors on one split
          </a>{" "}
          <span className="arrow">↗</span>
        </h3>
        <p className="meta">
          2026 · scikit-learn, CatBoost, XGBoost, Jupyter ·{" "}
          <a href="https://github.com/foxsys1/ames_housing_dataset/blob/main/README.md" target="_blank" rel="noopener noreferrer">
            README
          </a>
        </p>
        <p>
          SalePrice is modelled as log1p and scored with RMSLE over five shuffled
          folds, so the number means roughly what a leaderboard score means. Eight
          regressors ran on identical features, tuned with RandomizedSearchCV,
          for the comparison rather than the win.
        </p>
        <div className="verdict">
          CatBoost 0.1135, Ridge 0.1182. Lasso and ElasticNet both landed on
          0.3993, which is the standard deviation of the log target: they
          collapsed to predicting the mean. A model that fails loudly is more
          useful than one that fails by a tenth of a point.
        </div>
        <figure>
          <img
            src="/figs/ames-rmsle.svg"
            alt="Bar chart of cross-validated RMSLE by model: CatBoost 0.1135, Ridge 0.1182, LightGBM 0.1264, ExtraTrees 0.1286, XGBoost 0.1349, RandomForest 0.1362, Lasso and ElasticNet 0.3993."
            width={520}
            height={218}
            loading="lazy"
          />
          <figcaption>
            RMSLE from the notebook, five folds. Lower is better.
          </figcaption>
        </figure>
      </article>

      <article className="entry">
        <h3>
          <a href="https://github.com/foxsys1/titanic_dataset" target="_blank" rel="noopener noreferrer">
            Titanic, one feature block at a time
          </a>{" "}
          <span className="arrow">↗</span>
        </h3>
        <p className="meta">
          2026 · scikit-learn, XGBoost, CatBoost ·{" "}
          <a href="https://github.com/foxsys1/titanic_dataset/blob/main/README.md" target="_blank" rel="noopener noreferrer">
            README
          </a>
        </p>
        <p>
          Six submitted variants, each adding one block of features to the
          previous and re-scoring with 5-fold CV. Sex and class alone already
          reach 0.773, which is the number people skip when they quote 0.84.
        </p>
        <div className="verdict">
          The feature that mattered was not the one I expected. Deck extraction
          dropped CatBoost from 0.839 to 0.835. A smoothed ticket survival rate,
          fitted inside the pipeline so it never sees validation rows, took it to
          0.841.
        </div>
        <figure>
          <img
            src="/figs/titanic-steps.svg"
            alt="Line chart of cross-validated accuracy after each cumulative feature step for CatBoost and XGBoost, from 0.773 at sex and class to 0.841 at the ticket rate."
            width={520}
            height={258}
            loading="lazy"
          />
          <figcaption>
            Step 0 is Sex and Pclass. Step 5 adds cabin deck, step 7 the ticket
            rate.
          </figcaption>
        </figure>
      </article>
    </>
  );
}
