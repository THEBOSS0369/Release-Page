"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import playerImage from "../../public/media/Player_Two.webp";

const emptySubscribe = () => () => {};
const useIsClient = () => useSyncExternalStore(emptySubscribe, () => true, () => false);

const YOUTUBE_VIDEO_ID = "BOTIIw76qiE";
const EQ_DELAYS = [0, 0.25, 0.1, 0.4, 0.15, 0.35, 0.05, 0.3, 0.2, 0.45, 0.12, 0.28];

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  setVolume: (volume: number) => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  getVideoData?: () => { title?: string };
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      width: number;
      height: number;
      playerVars?: Record<string, number | string>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function PlayPauseIcon({
  playing,
  className = "w-4 h-4",
}: {
  playing: boolean;
  className?: string;
}) {
  if (playing) {
    return (
      <svg className={`${className} fill-current`} viewBox="0 0 16 16" aria-hidden="true">
        <rect x="3" y="2.5" width="3.5" height="11" />
        <rect x="9.5" y="2.5" width="3.5" height="11" />
      </svg>
    );
  }
  return (
    <svg className={`${className} fill-current translate-x-[1px]`} viewBox="0 0 16 16" aria-hidden="true">
      <polygon points="3.5,2 13.5,8 3.5,14" />
    </svg>
  );
}

export function ListeningRoomPlayer() {
  const isClient = useIsClient();
  const ytHostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const userPausedRef = useRef(false);
  const userInteractedRef = useRef(false);
  const awaitingGestureRef = useRef(false);

  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [needsInteraction, setNeedsInteraction] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [trackTitle, setTrackTitle] = useState("MNLTH — TRANSMISSION 01");

  const engageAudioFromGesture = useCallback(() => {
    const player = playerRef.current;
    if (!player || userPausedRef.current || !awaitingGestureRef.current) return;
    userInteractedRef.current = true;
    awaitingGestureRef.current = false;
    setNeedsInteraction(false);
    setIsMuted(false);
    player.unMute();
    player.setVolume(80);
    player.playVideo();
    setIsPlaying(true);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let autoplayCheckTimer: ReturnType<typeof setTimeout> | null = null;

    const initPlayer = () => {
      if (cancelled || !ytHostRef.current || !window.YT?.Player || playerRef.current) {
        return;
      }

      playerRef.current = new window.YT.Player(ytHostRef.current, {
        videoId: YOUTUBE_VIDEO_ID,
        width: 200,
        height: 200,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          loop: 1,
          playlist: YOUTUBE_VIDEO_ID,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (event) => {
            if (cancelled) return;
            const player = event.target;
            setIsReady(true);

            const total = player.getDuration();
            if (total > 0) setDuration(total);

            const title = player.getVideoData?.()?.title;
            if (title) setTrackTitle(title);

            // Attempt unmuted autoplay; if browser policy blocks it, stay cleanly paused until first gesture
            player.unMute();
            player.setVolume(80);
            player.playVideo();

            autoplayCheckTimer = setTimeout(() => {
              if (cancelled || userPausedRef.current || userInteractedRef.current) return;
              const state = player.getPlayerState();
              const muted = player.isMuted();
              if ((state !== 1 && state !== 3) || muted) {
                awaitingGestureRef.current = true;
                setNeedsInteraction(true);
                setIsPlaying(false);
                setIsMuted(false);
                player.pauseVideo();
                player.seekTo(0, true);
                player.unMute();
              }
            }, 650);
          },
          onStateChange: (event) => {
            if (cancelled) return;
            const playingState = window.YT?.PlayerState?.PLAYING ?? 1;
            const pausedState = window.YT?.PlayerState?.PAUSED ?? 2;
            const endedState = window.YT?.PlayerState?.ENDED ?? 0;

            if (event.data === playingState) {
              setIsPlaying(true);
              const total = event.target.getDuration();
              if (total > 0) setDuration(total);
              const title = event.target.getVideoData?.()?.title;
              if (title) setTrackTitle(title);
              if (!event.target.isMuted()) {
                awaitingGestureRef.current = false;
                setNeedsInteraction(false);
                setIsMuted(false);
              }
            } else if (event.data === endedState) {
              event.target.seekTo(0, true);
              event.target.playVideo();
            } else if (event.data === pausedState) {
              setIsPlaying(false);
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevReady?.();
        initPlayer();
      };

      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      if (!existingScript) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        document.head.appendChild(script);
      }
    }

    const handleFirstGesture = (event: Event) => {
      const target = event.target as Element | null;
      if (target?.closest?.('[data-player-control="true"]')) return;
      engageAudioFromGesture();
    };
    window.addEventListener("pointerdown", handleFirstGesture, { passive: true });
    window.addEventListener("keydown", handleFirstGesture, { passive: true });

    return () => {
      cancelled = true;
      if (autoplayCheckTimer) clearTimeout(autoplayCheckTimer);
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [engageAudioFromGesture]);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      const player = playerRef.current;
      if (!player) return;
      const now = player.getCurrentTime();
      const total = player.getDuration();
      if (Number.isFinite(now)) setCurrentTime(now);
      if (total > 0) setDuration(total);
    }, 250);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const togglePlay = () => {
    const player = playerRef.current;
    if (!player) return;

    userInteractedRef.current = true;
    if (isPlaying && !needsInteraction) {
      userPausedRef.current = true;
      player.pauseVideo();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      awaitingGestureRef.current = false;
      setNeedsInteraction(false);
      setIsMuted(false);
      player.unMute();
      player.setVolume(80);
      player.playVideo();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    const player = playerRef.current;
    if (!player) return;

    if (isMuted) {
      awaitingGestureRef.current = false;
      setNeedsInteraction(false);
      player.unMute();
      player.setVolume(80);
      setIsMuted(false);
      if (!isPlaying && !userPausedRef.current) {
        player.playVideo();
      }
    } else {
      player.mute();
      setIsMuted(true);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const player = playerRef.current;
    if (!player || duration <= 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const target = ratio * duration;
    player.seekTo(target, true);
    setCurrentTime(target);
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const showAsPlaying = isPlaying && !needsInteraction;

  return (
    <div className="w-full flex flex-col">
      {/* Off-screen YouTube IFrame container (non-zero size required by YouTube API) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-[9999px] bottom-0 w-[200px] h-[200px] opacity-0 overflow-hidden"
      >
        <div ref={ytHostRef} />
      </div>

      {/* Center Eye Artwork */}
      <div className="relative aspect-[1457/1079] w-full overflow-hidden">
        <Image
          src={playerImage}
          alt="Monolith Listening Room graphic eye"
          fill
          sizes="(max-width: 1024px) 100vw, 46vw"
          className="object-cover"
        />
      </div>

      {/* Brutalist Transmission Control Deck docked flush beneath Player.webp */}
      <div className="w-full bg-[#090909] border border-[#ef5582]/35 border-t-0 px-3.5 py-3 flex items-center gap-3.5">
        {/* Square Play / Pause Button */}
        <button
          type="button"
          data-player-control="true"
          onClick={togglePlay}
          disabled={!isReady}
          aria-label={showAsPlaying ? "Pause audio" : "Play audio"}
          className="shrink-0 w-10 h-10 bg-[#ef5582] hover:bg-white disabled:opacity-60 text-[#060606] flex items-center justify-center transition-colors cursor-pointer"
        >
          <PlayPauseIcon playing={showAsPlaying} className="w-4 h-4" />
        </button>

        {/* Track Title, Equalizer & Scrub Bar */}
        <div className="min-w-0 flex-1 flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0 flex items-center gap-2">
              <span
                className={`shrink-0 w-1.5 h-1.5 rounded-full ${
                  showAsPlaying ? "bg-[#ef5582] animate-pulse" : "bg-white/30"
                }`}
                aria-hidden="true"
              />
              <span className="truncate metal-mania-regular text-xs sm:text-[13px] tracking-[0.06em] text-white uppercase">
                {needsInteraction ? "TAP PLAY OR PAGE TO START STREAM" : trackTitle}
              </span>
            </div>

            <span className="shrink-0 font-mono text-[10px] tabular-nums tracking-wider text-[#ef5582]">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Scrubber Track */}
            <div
              role="slider"
              data-player-control="true"
              tabIndex={0}
              aria-label="Audio progress"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(currentTime)}
              onClick={handleSeek}
              className="relative flex-1 h-1.5 bg-white/15 cursor-pointer group/bar"
            >
              <div
                className="absolute inset-y-0 left-0 bg-[#ef5582] transition-[width] duration-150"
                style={{ width: `${progressPct}%` }}
              />
              <span
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2 h-2.5 bg-white opacity-0 group-hover/bar:opacity-100 transition-opacity"
                style={{ left: `${progressPct}%` }}
              />
            </div>

            {/* Brutalist Equalizer Bars */}
            <div className="hidden sm:flex items-end gap-[2px] h-3.5 shrink-0" aria-hidden="true">
              {EQ_DELAYS.map((delay, idx) => (
                <span
                  key={idx}
                  className={`w-[2px] bg-[#ef5582] transition-all duration-300 ${
                    showAsPlaying ? "h-full animate-eq-bar" : "h-[2px] opacity-40"
                  }`}
                  style={showAsPlaying ? { animationDelay: `${delay}s` } : undefined}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Mute / Unmute Toggle */}
        <button
          type="button"
          data-player-control="true"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute audio" : "Mute audio"}
          className="shrink-0 px-2.5 h-10 border border-[#ef5582]/35 hover:border-[#ef5582] text-[#ef5582] hover:text-white text-[9.5px] font-semibold tracking-[0.12em] uppercase flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          {isMuted ? (
            <svg className="w-3.5 h-3.5 stroke-current" fill="none" strokeWidth="1.6" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2.5 6H5.5L9.5 2.8V13.2L5.5 10H2.5V6Z" />
              <path d="M11.5 6L14.5 10M14.5 6L11.5 10" />
            </svg>
          ) : (
            <svg className="w-3.5 h-3.5 stroke-current" fill="none" strokeWidth="1.6" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2.5 6H5.5L9.5 2.8V13.2L5.5 10H2.5V6Z" />
              <path d="M11.8 5.2C12.8 6.1 13.3 7.1 13.3 8C13.3 8.9 12.8 9.9 11.8 10.8" />
            </svg>
          )}
          <span className="hidden sm:inline">{isMuted ? "MUTED" : "SOUND"}</span>
        </button>
      </div>

      {/* Global Floating Corner Music Toggle (visible across all viewports) */}
      {isClient
        ? createPortal(
            <button
              type="button"
              data-player-control="true"
              onClick={togglePlay}
              disabled={!isReady}
              aria-label={showAsPlaying ? "Pause music" : "Resume music"}
              title={showAsPlaying ? "Pause music" : "Play music"}
              className={`fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#090909]/95 backdrop-blur-sm border flex items-center justify-center cursor-pointer transition-all duration-300 disabled:opacity-60 ${
                showAsPlaying
                  ? "border-[#ef5582] text-[#ef5582] shadow-[0_0_24px_rgba(239,85,130,0.45)]"
                  : "border-[#ef5582]/45 text-[#ef5582]/75 hover:border-[#ef5582] hover:text-[#ef5582]"
              }`}
            >
              {/* Rotating dashed inner ring when music is running */}
              {showAsPlaying ? (
                <svg
                  viewBox="0 0 48 48"
                  className="pointer-events-none absolute inset-1 w-[calc(100%-8px)] h-[calc(100%-8px)] animate-[spin_8s_linear_infinite]"
                  aria-hidden="true"
                >
                  <circle
                    cx="24"
                    cy="24"
                    r="22"
                    fill="none"
                    stroke="#ef5582"
                    strokeOpacity="0.55"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                </svg>
              ) : null}

              {/* Music Icon */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`relative z-10 w-5 h-5 ${showAsPlaying ? "animate-music-beat" : ""}`}
                aria-hidden="true"
              >
                <path d="M9 18V5l11-2v13" />
                <circle cx="6" cy="18" r="2.5" fill="currentColor" stroke="none" />
                <circle cx="17.5" cy="16" r="2.5" fill="currentColor" stroke="none" />
                {!showAsPlaying ? (
                  <line x1="3.5" y1="3.5" x2="20.5" y2="20.5" strokeWidth="1.8" />
                ) : null}
              </svg>
            </button>,
            document.body
          )
        : null}
    </div>
  );
}
