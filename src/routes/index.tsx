import { createFileRoute } from "@tanstack/react-router";
import { Appreciation } from "@/components/Appreciation";
import { FirstDate } from "@/components/FirstDate";
import { Flowers } from "@/components/Flowers";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Letter } from "@/components/Letter";
import { Petals } from "@/components/Petals";
import { Playlist } from "@/components/Playlist";
import { Surprise } from "@/components/Surprise";
import { Timeline } from "@/components/Timeline";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <>
      <a className="skip" href="#story">
        Skip to our story
      </a>
      <Petals />
      <Header />
      <main>
        <Hero />
        <Timeline />
        <Letter />
        <Appreciation />
        <FirstDate />
        <Flowers />
        <Playlist />
        <Surprise />
      </main>
      <footer className="footer">Made for Claire, by Kevin.</footer>
    </>
  );
}
