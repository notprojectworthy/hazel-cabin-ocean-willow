import { useEffect, useState } from "react";
import { firstDate } from "@/content/site";

type Clock = {
  phase: "before" | "today" | "after";
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  label: string;
};

function pad(value: number) {
  return value.toString().padStart(2, "0");
}

function readClock(now: Date): Clock {
  const target = new Date(firstDate.year, firstDate.month - 1, firstDate.day);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (today.getTime() > target.getTime()) {
    return { phase: "after", days: "", hours: "", minutes: "", seconds: "", label: "16 December 2026. Our first movie date." };
  }
  if (today.getTime() === target.getTime()) {
    return { phase: "today", days: "", hours: "", minutes: "", seconds: "", label: "Today is 16 December. Our first movie date." };
  }
  const diff = target.getTime() - now.getTime();
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return {
    phase: "before",
    days: pad(days),
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
    label: `${days} days, ${hours} hours and ${minutes} minutes until 16 December 2026`,
  };
}

export function FirstDate() {
  const [clock, setClock] = useState<Clock | null>(null);

  useEffect(() => {
    const tick = () => setClock(readClock(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const phase = clock?.phase ?? "before";

  return (
    <section className="section" id="date" aria-labelledby="date-title">
      <div className="section-inner date-layout">
        <div className="date-copy">
          <p className="kicker">04 · 16 December 2026</p>
          <h2 id="date-title">{firstDate.heading}</h2>
          {firstDate.lines.map((line) => (
            <p key={line} className="lede">
              {line}
            </p>
          ))}
          <div className="date-lockup" aria-hidden="true">
            <strong>16</strong>
            <span>
              December
              <br />
              2026
            </span>
          </div>
          {phase === "before" ? (
            <div className="count" role="group" aria-label={clock?.label ?? "Counting down to 16 December 2026"}>
              {(
                [
                  ["days", clock?.days ?? "—"],
                  ["hours", clock?.hours ?? "—"],
                  ["mins", clock?.minutes ?? "—"],
                  ["secs", clock?.seconds ?? "—"],
                ] as const
              ).map(([unit, value]) => (
                <div key={unit}>
                  <b>{value}</b>
                  <small>{unit}</small>
                </div>
              ))}
            </div>
          ) : (
            <p className="arrived">{clock?.label}</p>
          )}
        </div>
        <figure className="date-figure">
          <img
            src="/images/cinema.jpg"
            width={1400}
            height={933}
            alt="Two cinema seats with a paper flower left on the armrest"
          />
        </figure>
      </div>
    </section>
  );
}
