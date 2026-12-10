export function SectionHeading({
  index,
  title,
  id,
}: {
  index: string;
  title: string;
  id: string;
}) {
  return (
    <div className="section-head">
      <p className="kicker">{index}</p>
      <h2 id={id}>{title}</h2>
    </div>
  );
}
