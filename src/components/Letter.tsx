import { useRef, useState } from "react";
import { letter } from "@/content/site";
import { SectionHeading } from "@/components/SectionHeading";
import { PetalBurst } from "@/components/Petals";

export function Letter() {
  const [open, setOpen] = useState(false);
  const sheetRef = useRef<HTMLElement>(null);

  function toggle() {
    const next = !open;
    setOpen(next);
    if (next) {
      window.setTimeout(() => sheetRef.current?.focus(), 250);
    }
  }

  return (
    <section className="section" id="letter" aria-labelledby="letter-title">
      <div className="section-inner letter-block">
        <SectionHeading id="letter-title" index="02  ·  For you" title="A letter" />
        <p className="narrow">There are a few things I want you to have in writing.</p>
        <div className={`stationery ${open ? "is-open" : ""}`}>
          <button
            type="button"
            className="envelope-btn"
            aria-expanded={open}
            aria-controls="kevin-letter"
            onClick={toggle}
          >
            <span className="env" aria-hidden="true">
              <span className="env-flap" />
              <span className="env-seal">K</span>
            </span>
            <span className="envelope-cta">{open ? "Fold the letter" : "Open the letter"}</span>
          </button>
          {open ? (
            <article id="kevin-letter" className="letter-reveal" ref={sheetRef} tabIndex={-1}>
              <PetalBurst />
              {letter.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="signature">
                With love,
                <br />
                Kevin ♡
              </p>
              <button type="button" className="fold" onClick={toggle}>
                Fold it away
              </button>
            </article>
          ) : null}
        </div>
      </div>
    </section>
  );
}
