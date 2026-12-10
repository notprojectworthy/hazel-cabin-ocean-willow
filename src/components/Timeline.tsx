import { story } from "@/content/site";
import { SectionHeading } from "@/components/SectionHeading";

export function Timeline() {
  return (
    <section className="section" id="story" aria-labelledby="story-title">
      <div className="section-inner">
        <SectionHeading id="story-title" index="01  ·  Us" title="Our little story" />
        <p className="story-intro">
          So far, most of this has happened through a screen. That still counts.
        </p>
        <ol className="timeline">
          {story.map((item) => (
            <li className="milestone" key={item.title}>
              <p className="when">{item.when}</p>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
