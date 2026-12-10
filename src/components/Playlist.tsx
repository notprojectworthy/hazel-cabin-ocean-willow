import { memo, useEffect, useRef, useState } from "react";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { playlistMeta } from "@/content/site";
import { tracks, type Track } from "@/content/tracks";
import { SectionHeading } from "@/components/SectionHeading";

type Playback = {
  isPaused?: boolean;
  duration?: number;
  position?: number;
  playingURI?: string;
};

type EmbedController = {
  loadUri: (uri: string) => void;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  seek: (seconds: number) => void;
  destroy: () => void;
  addListener: (event: string, cb: (event: { data?: Playback }) => void) => void;
};

type SpotifyApi = {
  createController: (
    element: HTMLElement,
    options: { uri: string; width?: string; height?: number },
    callback: (controller: EmbedController) => void,
  ) => void;
};

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyApi) => void;
  }
}

let apiPromise: Promise<SpotifyApi> | null = null;

function loadSpotify(): Promise<SpotifyApi> {
  if (!apiPromise) {
    apiPromise = new Promise((resolve, reject) => {
      const timer = window.setTimeout(() => reject(new Error("Spotify took too long")), 9000);
      window.onSpotifyIframeApiReady = (api) => {
        window.clearTimeout(timer);
        resolve(api);
      };
      const script = document.createElement("script");
      script.src = "https://open.spotify.com/embed/iframe-api/v1";
      script.async = true;
      script.dataset.spotifyApi = "true";
      script.onerror = () => {
        window.clearTimeout(timer);
        reject(new Error("Spotify script failed"));
      };
      document.body.appendChild(script);
    });
    apiPromise.catch(() => {
      apiPromise = null;
    });
  }
  return apiPromise;
}

function formatSeconds(total: number) {
  const safe = Math.max(0, Math.floor(total));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function formatMs(ms: number) {
  return formatSeconds(Math.round(ms / 1000));
}

const bridge = {
  onController: (_controller: EmbedController) => {},
  onFallback: () => {},
};

const EmbedHost = memo(function EmbedHost() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let dead = false;
    let controller: EmbedController | null = null;

    loadSpotify()
      .then((api) => {
        if (dead || !hostRef.current) return;
        api.createController(
          hostRef.current,
          { uri: playlistMeta.uri, width: "100%", height: 152 },
          (created) => {
            if (dead) {
              created.destroy();
              return;
            }
            controller = created;
            bridge.onController(created);
          },
        );
      })
      .catch(() => {
        if (dead || !hostRef.current) return;
        hostRef.current.innerHTML = `<iframe title="Hopeless Romantic Love Mix on Spotify" src="${playlistMeta.embed}" width="100%" height="380" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
        bridge.onFallback();
      });

    return () => {
      dead = true;
      controller?.destroy();
    };
  }, []);

  return <div ref={hostRef} className="embed-host" />;
});

export function Playlist() {
  const controllerRef = useRef<EmbedController | null>(null);
  const [ready, setReady] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const song = tracks[index] ?? tracks[0];

  function onPlayback(data: Playback) {
    if (typeof data.isPaused === "boolean") setPlaying(!data.isPaused);
    const unit = (data.duration ?? 0) > 1000 || (data.position ?? 0) > 1000 ? 1000 : 1;
    const nextDuration = Math.max(0, (data.duration ?? 0) / unit);
    const nextPosition = Math.max(0, (data.position ?? 0) / unit);
    if (nextDuration > 0) setDuration(nextDuration);
    setPosition(nextPosition);
    if (data.playingURI) {
      const found = tracks.findIndex((track) => data.playingURI?.includes(track.uri.split(":")[2] ?? ""));
      if (found >= 0) setIndex(found);
    }
  }

  bridge.onController = (controller) => {
    controllerRef.current = controller;
    controller.addListener("playback_update", (event) => {
      if (event.data) onPlayback(event.data);
    });
    setReady(true);
  };
  bridge.onFallback = () => setFallback(true);

  function playTrack(nextIndex: number) {
    const track = tracks[nextIndex];
    const controller = controllerRef.current;
    if (!track) return;
    setIndex(nextIndex);
    setPosition(0);
    if (!controller) {
      if (fallback) window.open(track.url, "_blank", "noopener,noreferrer");
      return;
    }
    controller.loadUri(track.uri);
    window.setTimeout(() => controller.play(), 180);
    setPlaying(true);
  }

  function toggle() {
    const controller = controllerRef.current;
    if (!controller || !song) return;
    if (playing) {
      controller.pause();
      setPlaying(false);
      return;
    }
    controller.loadUri(song.uri);
    controller.play();
    setPlaying(true);
  }

  function seek(value: number) {
    controllerRef.current?.seek(value);
    setPosition(value);
  }

  return (
    <section className="section" id="playlist" aria-labelledby="playlist-title">
      <div className="section-inner">
        <SectionHeading id="playlist-title" index="06  ·  Listen" title="A little soundtrack for us." />
        <p className="story-intro narrow">
          {playlistMeta.title}. Press play and it starts here, through Spotify. Pick any song below.
        </p>
        <div className="player-card">
          <div className="now">
            <div className={`disc ${playing ? "is-on" : ""}`} aria-hidden="true">
              <img src="/images/album-cover.jpg" width={900} height={900} alt="" />
            </div>
            <div>
              <p className="kicker">Now</p>
              <h3>{song?.title}</h3>
              <p className="artist">{song?.artist}</p>
              <div className="transport">
                <button
                  type="button"
                  aria-label="Previous song"
                  disabled={!ready}
                  onClick={() => playTrack((index - 1 + tracks.length) % tracks.length)}
                >
                  <SkipBack size={18} />
                </button>
                <button type="button" className="play-main" aria-label={playing ? "Pause" : "Play"} disabled={!ready} onClick={toggle}>
                  {playing ? <Pause size={20} /> : <Play size={20} />}
                </button>
                <button
                  type="button"
                  aria-label="Next song"
                  disabled={!ready}
                  onClick={() => playTrack((index + 1) % tracks.length)}
                >
                  <SkipForward size={18} />
                </button>
              </div>
              <div className="times" aria-hidden="true">
                <span>{formatSeconds(position)}</span>
                <span>{duration > 0 ? formatSeconds(duration) : song ? formatMs(song.durationMs) : "0:00"}</span>
              </div>
              <input
                className="seek"
                type="range"
                min={0}
                max={Math.max(duration, 1)}
                step={1}
                value={Math.min(position, Math.max(duration, 1))}
                aria-label="Seek in the current song"
                disabled={!ready || duration <= 0}
                onChange={(event) => seek(Number(event.target.value))}
              />
              <a className="spotify-link" href={playlistMeta.url} target="_blank" rel="noreferrer">
                Open the playlist in Spotify
              </a>
            </div>
          </div>
          <EmbedHost />
          <ol className="track-list" aria-label="Songs in the playlist">
            {tracks.map((track, trackIndex) => (
              <li key={track.uri}>
                <TrackRow
                  track={track}
                  current={trackIndex === index}
                  disabled={!ready && !fallback}
                  onPlay={() => playTrack(trackIndex)}
                />
              </li>
            ))}
          </ol>
          <p className="player-note">
            {fallback
              ? "The player below is Spotify itself. Use its play button, or open a song in Spotify."
              : ready
                ? "If a song only previews, open it in Spotify to hear the full track."
                : "Opening the player…"}
          </p>
        </div>
      </div>
    </section>
  );
}

function TrackRow({
  track,
  current,
  disabled,
  onPlay,
}: {
  track: Track;
  current: boolean;
  disabled: boolean;
  onPlay: () => void;
}) {
  return (
    <div className={`track ${current ? "is-current" : ""}`}>
      <button type="button" onClick={onPlay} disabled={disabled} aria-current={current ? "true" : undefined}>
        <b>{track.title}</b>
        <small>{track.artist}</small>
      </button>
      <span className="dur">{formatMs(track.durationMs)}</span>
      <a className="track-out" href={track.url} target="_blank" rel="noreferrer">
        Spotify
      </a>
    </div>
  );
}
