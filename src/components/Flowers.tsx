import { useState } from "react";
import { flowerNotes } from "@/content/site";
import { SectionHeading } from "@/components/SectionHeading";

const blooms = [
  { src: "/images/flower-blush.jpg", alt: "Blush paper flower" },
  { src: "/images/flower-rose.jpg", alt: "Dusty rose paper flower" },
  { src: "/images/flower-cream.jpg", alt: "Cream paper flower" },
];

export function Flowers() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="section flowers" id="flowers" aria-labelledby="flowers-title">
      <div className="section-inner">
        <SectionHeading id="flowers-title" index="05  ·  From you" title="Flowers that mean a little more." />
        <p className="story-intro narrow">
          The thought, the time, and the effort matter to me.
        </p>
        <img
          className="garden-photo"
          src="/images/paper-garden.jpg"
          width={1600}
          height={900}
          alt="A small arrangement of handmade paper flowers on linen"
        />
        <div className="flower-row">
          {blooms.map((bloom, index) => {
            const pressed = active === index;
            return (
              <button
                key={bloom.src}
                type="button"
                className="flower-btn"
                aria-pressed={pressed}
                aria-label={bloom.alt}
                onClick={() => setActive(pressed ? null : index)}
              >
                <img src={bloom.src} width={700} height={700} alt="" />
              </button>
            );
          })}
        </div>
        <p className="flower-note" aria-live="polite">
          {active === null ? "Touch a flower." : flowerNotes[active]}
        </p>
      </div>
    </section>
  );
}
