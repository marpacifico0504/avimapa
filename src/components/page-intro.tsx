type PageIntroProps = {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
};

export function PageIntro({
  number,
  eyebrow,
  title,
  description,
}: PageIntroProps) {
  return (
    <section className="page-intro">
      <div className="container page-intro__row">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="page-intro__description">{description}</p>
        </div>
        <span className="page-intro__number" aria-hidden="true">{number}</span>
      </div>
    </section>
  );
}
