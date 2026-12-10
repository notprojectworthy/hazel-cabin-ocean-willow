import { useState } from "react";
import { closing } from "@/content/site";
import { PetalBurst } from "@/components/Petals";

export function Surprise() {
  const [open, setOpen] = useState(false);

  return (
    <section className="section" id="surprise" aria-labelledby="surprise-title">
      <div className="section-inner gift-wrap">
        <h2 id="surprise-title" className="sr-only">
          One last thing
        </h2>
        {!open ? (
          <button type="button" className="gift-btn" onClick={() => setOpen(true)}>
            <span className="gift" aria-hidden="true">
              <span className="gift-lid">
                <span className="bow" />
                <span className="lid-ribbon" />
              </span>
              <span className="gift-box">
                <span className="ribbon-v" />
                <span className="ribbon-h" />
              </span>
            </span>
            <span className="gift-label">One last thing, Claire...</span>
          </button>
        ) : (
          <div className={`gift-wrap is-open`}>
            <div className="gift" aria-hidden="true">
              <span className="gift-lid">
                <span className="bow" />
                <span className="lid-ribbon" />
              </span>
              <span className="gift-box">
                <span className="ribbon-v" />
                <span className="ribbon-h" />
              </span>
            </div>
            <article className="final-note">
              <PetalBurst />
              {closing.map((line) => (
                <p key={line} className={line.startsWith("You are appreciated") ? "remember" : undefined}>
                  {line}
                </p>
              ))}
              <p className="signature">
                With love,
                <br />
                Kevin ♡
              </p>
            </article>
          </div>
        )}
      </div>
    </section>
  );
}
