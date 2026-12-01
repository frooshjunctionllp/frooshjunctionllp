"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/** Silent, inline loops with no timeline; load and play only near the viewport. */
export function LoopingVideo({ src, poster, label, paused = false }: {
  src: string;
  poster: string;
  label: string;
  paused?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [manualPause, setManualPause] = useState<boolean | null>(null);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let cancelled = false;
    const syncPlayback = () => {
      if (!visible || paused || (manualPause ?? reducedMotion.matches)) {
        node.pause();
      } else {
        if (!node.getAttribute("src")) node.src = src;
        void node.play().catch(() => {
          if (!cancelled) setPlaying(false);
        });
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    }, { rootMargin: "100px" });
    observer.observe(node);
    reducedMotion.addEventListener("change", syncPlayback);
    return () => {
      cancelled = true;
      observer.disconnect();
      reducedMotion.removeEventListener("change", syncPlayback);
      node.pause();
    };
  }, [src, paused, manualPause]);

  return <>
    <video ref={video} poster={poster} autoPlay loop muted playsInline preload="none" aria-label={label} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)} />
    {failed ? <a className="video-fallback" href={src} target="_blank" rel="noreferrer">Open video</a> :
      <button className="loop-video-toggle" disabled={paused} aria-label={`${playing ? "Pause" : "Play"} ${label}`} onClick={() => {
        if (!playing) {
          setManualPause(false);
          const node = video.current;
          if (node) {
            if (!node.getAttribute("src")) node.src = src;
            void node.play().catch(() => setPlaying(false));
          }
        } else setManualPause(true);
      }}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>}
  </>;
}
