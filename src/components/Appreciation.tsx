import { useState } from "react";
import { BookOpen, Flower2, HandHeart, Hourglass, MessageCircle, Ticket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { appreciate } from "@/content/site";
import { SectionHeading } from "@/components/SectionHeading";

const icons: LucideIcon[] = [HandHeart, Hourglass, MessageCircle, BookOpen, Flower2, Ticket];

export function Appreciation() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="section" id="appreciate" aria-labelledby="appreciate-title">
      <div className="section-inner">
        <SectionHeading id="appreciate-title" index="03  ·  You" title="Things I appreciate about you" />
        <p className="story-intro">Open a card.</p>
        <div className="cards">
          {appreciate.map((item, index) => {
            const Icon = icons[index] ?? Flower2;
            const shown = open === index;
            return (
              <button
                key={item.title}
                type="button"
                className="note-card"
                aria-pressed={shown}
                onClick={() => setOpen(shown ? null : index)}
              >
                <span className="icon-wrap" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.5} />
                </span>
                <h3>{item.title}</h3>
                {shown ? <p className="note">{item.note}</p> : <p className="hint">A short note</p>}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
