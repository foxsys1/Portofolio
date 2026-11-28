type Num = { k: string; v: string; s?: string };

type Props = {
  id: string;
  num: string;
  ink: "blue" | "paper" | "ink";
  kicker: string;
  title: string;
  href: string;
  body: string[];
  pull?: string;
  nums: Num[];
  plate: string;
  plateAlt: string;
  plateCap: string;
  plateNote: string;
};

export default function Project({
  id,
  num,
  ink,
  kicker,
  title,
  href,
  body,
  pull,
  nums,
  plate,
  plateAlt,
  plateCap,
  plateNote,
}: Props) {
  return (
    <section id={id} className={`band band--${ink}`}>
      <div className="band-inner">
        <div className="band-head">
          <span className="num">{num}</span>
          <span>{kicker}</span>
        </div>

        <div className="band-body">
          <div>
            <h2 className="proj-title">
              <a href={href} target="_blank" rel="noopener noreferrer">
                {title}
              </a>
            </h2>

            {body.map((p, i) => (
              <p className="proj-text" key={i}>
                {p}
              </p>
            ))}

            {pull ? <p className="pull">{pull}</p> : null}

            <div className="nums">
              {nums.map((n) => (
                <div className="num-item" key={n.k}>
                  <span className="k">{n.k}</span>
                  <span className="v">
                    {n.v}
                    {n.s ? <small>{n.s}</small> : null}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <figure className="plate-card plate-card--wide">
          <figcaption className="plate-cap plate-cap--top">
            <span>{plateCap}</span>
            <span>{plateNote}</span>
          </figcaption>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={plate} alt={plateAlt} width={1200} height={860} loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
