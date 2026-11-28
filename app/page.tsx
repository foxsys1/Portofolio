import Register from "@/components/Register";
import Masthead from "@/components/Masthead";
import Project from "@/components/Project";
import Note from "@/components/Note";
import Appendix from "@/components/Appendix";
import Field from "@/components/Field";
import Earlier from "@/components/Earlier";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Register />
      <Masthead />

      <Project
        id="plate-01"
        num="Plate 01"
        ink="blue"
        kicker="Dataset first, then the model"
        title="Chess move prediction, on a dataset I built"
        href="https://github.com/foxsys1/chess_analysis"
        body={[
          "The dataset came first. I streamed the Lichess April 2017 archive, twenty gigabytes compressed, parsed it with python-chess and kept one position per game at move twenty. 38,148 games survived into training, 3,799 into a chronological hold-out.",
          "CatBoost on the engineered position features reaches 0.7491 on a five-fold split. The Elo rating rule, which needs no model at all, reaches 0.6337, and always guessing white reaches 0.5135. A model that cannot beat a rule is not a result, so the rule stays in the table. The plate shows the cheaper logistic baseline instead, climbing from 0.6610 to 0.6676 as the training set grows from 3,814 to 38,148 games, and still climbing when it runs out of data.",
        ]}
        pull="The hold-out is split by date, so the model is scored on games played after the ones it learned from."
        nums={[
          { k: "Hold-out accuracy", v: "0.7491" },
          { k: "Rating rule", v: "0.6337" },
          { k: "Games", v: "38,148" },
        ]}
        plate="/figs/plate-chess.svg"
        plateAlt="Plate one: one dot per thousand training games forming a learning curve that rises and then flattens"
        plateCap="Plate 01, learning curve"
        plateNote="Drawn from the notebook, five folds"
      />

      <Project
        id="plate-02"
        num="Plate 02"
        ink="paper"
        kicker="Eight regressors, identical features"
        title="Ames housing, and the two models that gave up"
        href="https://github.com/foxsys1/ames_housing_dataset"
        body={[
          "Eight regressors on identical features, tuned with RandomizedSearchCV and scored on five folds. CatBoost takes it at 0.1135 RMSLE, with Ridge close behind at 0.1182.",
          "The rows worth reading are the failures. Lasso and ElasticNet both land on 0.3993, which is the standard deviation of the log target: they collapsed to predicting the mean.",
        ]}
        pull="A model that fails loudly is more useful than one that fails by a tenth of a point."
        nums={[
          { k: "CV RMSLE", v: "0.1135" },
          { k: "Ridge", v: "0.1182" },
          { k: "Predictions", v: "1,459" },
        ]}
        plate="/figs/plate-ames.svg"
        plateAlt="Plate two: 1,459 predicted house prices sorted by value and drawn as a skyline in vermilion with a blue ghost print"
        plateCap="Plate 02, every submitted prediction"
        plateNote="Sorted, median $156,565"
      />

      <Project
        id="plate-03"
        num="Plate 03"
        ink="ink"
        kicker="Titanic, the honest ladder"
        title="Titanic, one feature block at a time"
        href="https://github.com/foxsys1/titanic_dataset"
        body={[
          "Titanic is a tutorial dataset, so the useful thing to show is the ladder. Six variants, each adding one block of features and re-scoring with five-fold cross-validation.",
          "Sex and class alone reach 0.773, which is the number people skip when they quote 0.84. The feature that moved it was not the one I expected: cabin deck extraction made CatBoost worse, while a smoothed ticket survival rate, fitted inside the pipeline, took it to 0.841.",
        ]}
        pull="Deck extraction dropped CatBoost from 0.839 to 0.835. The ticket rate, fitted inside the pipeline so it never sees validation rows, put it back and past."
        nums={[
          { k: "Five-fold accuracy", v: "0.841" },
          { k: "Sex and class", v: "0.773" },
          { k: "Rows", v: "891" },
        ]}
        plate="/figs/plate-titanic.svg"
        plateAlt="Plate three: 891 dots, one per passenger, stacked by class and sex, yellow for survived and black for died"
        plateCap="Plate 03, every passenger row"
        plateNote="891 dots, yellow survived"
      />

      <Note />
      <Appendix />
      <Field />
      <Earlier />
      <Contact />
      <Footer />
    </>
  );
}
