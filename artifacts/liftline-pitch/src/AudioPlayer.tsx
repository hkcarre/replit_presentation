import { useRef, useState, useEffect, useCallback } from "react";

const base = import.meta.env.BASE_URL;
const AUDIO_URL = `${base}voiceover.mp3`;

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");

  useEffect(() => {
    const audio = new Audio();
    audio.preload = "auto";
    audio.crossOrigin = "anonymous";
    audio.src = AUDIO_URL;
    audioRef.current = audio;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => {
      setDuration(audio.duration);
      setStatus("ready");
    };
    const onEnded = () => setIsPlaying(false);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onError = () => {
      console.error("Audio error:", audio.error?.code, audio.error?.message);
      setStatus("error");
    };
    const onCanPlay = () => {
      if (status === "idle" || status === "loading") setStatus("ready");
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("error", onError);
    audio.addEventListener("canplay", onCanPlay);

    audio.play().then(() => {
      setStatus("ready");
    }).catch(() => {
      setStatus("ready");
    });

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("error", onError);
      audio.removeEventListener("canplay", onCanPlay);
      audio.pause();
      audio.src = "";
    };
  }, []);

  const ensureAudioContext = useCallback(() => {
    if (ctxRef.current) {
      if (ctxRef.current.state === "suspended") {
        ctxRef.current.resume();
      }
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    try {
      const ctx = new AudioContext();
      const source = ctx.createMediaElementSource(audio);
      source.connect(ctx.destination);
      ctxRef.current = ctx;
      sourceRef.current = source;
      if (ctx.state === "suspended") {
        ctx.resume();
      }
    } catch (err) {
      console.error("AudioContext creation failed:", err);
    }
  }, []);

  const togglePlay = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    ensureAudioContext();

    if (isPlaying) {
      audio.pause();
    } else {
      setStatus("loading");
      audio.play().then(() => {
        setStatus("ready");
      }).catch((err) => {
        console.error("Play failed:", err.name, err.message);
        setStatus("error");
      });
    }
  }, [isPlaying, ensureAudioContext]);

  const handleProgressClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef.current;
    const bar = progressRef.current;
    if (!audio || !bar || !duration) return;
    const rect = bar.getBoundingClientRect();
    const fraction = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = fraction * duration;
  }, [duration]);

  const handleSkip = useCallback((seconds: number) => (e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.max(0, Math.min(audio.duration, audio.currentTime + seconds));
  }, []);

  const toggleExpand = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setExpanded((prev) => !prev);
  }, []);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const statusColor = status === "error" ? "#E84040" : isPlaying ? "#00C070" : "#fe5000";
  const statusBg = status === "error" ? "rgba(232, 64, 64, 0.2)" : isPlaying ? "rgba(0, 192, 112, 0.2)" : "rgba(254, 80, 0, 0.2)";
  const statusBorder = status === "error" ? "rgba(232, 64, 64, 0.5)" : isPlaying ? "rgba(0, 192, 112, 0.5)" : "rgba(254, 80, 0, 0.5)";
  const playIcon = status === "loading" ? "\u23F3" : isPlaying ? "||" : "\u25B6";

  return (
    <div
      data-audio-player
      onClick={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
      style={{
        position: "fixed",
        top: "2vh",
        right: "2vw",
        zIndex: 9999,
        pointerEvents: "auto",
      }}
    >
      {!expanded ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.6vw",
            background: "rgba(5, 10, 20, 0.85)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(240, 242, 255, 0.1)",
            borderRadius: "999px",
            padding: "0.5vh 1vw",
          }}
        >
          <button
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause voiceover" : "Play voiceover"}
            style={{
              width: "2.2vw",
              height: "2.2vw",
              borderRadius: "50%",
              background: statusBg,
              border: `1.5px solid ${statusBorder}`,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: statusColor,
              fontSize: "0.9vw",
              fontFamily: "system-ui",
              lineHeight: 1,
              padding: 0,
            }}
          >
            {playIcon}
          </button>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.2vh" }}>
            <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.5vw", color: status === "error" ? "#E84040" : "#fe5000", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>
              {status === "error" ? "Audio Error" : "Voice-Over"}
            </span>
            <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.5vw", color: "#8A96B8" }}>
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>
          <button
            onClick={toggleExpand}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#8A96B8",
              fontSize: "0.6vw",
              fontFamily: "JetBrains Mono, monospace",
              padding: 0,
            }}
          >
            [+]
          </button>
        </div>
      ) : (
        <div
          style={{
            width: "22vw",
            background: "rgba(5, 10, 20, 0.9)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(240, 242, 255, 0.1)",
            borderRadius: "0.8vw",
            padding: "1vh 1vw",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5vw", marginBottom: "0.8vh" }}>
            <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.5vw", color: status === "error" ? "#E84040" : "#fe5000", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>
              {status === "error" ? "Audio Error - Open in new tab" : "Voice-Over"}
            </span>
            <div style={{ flex: 1 }} />
            <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.5vw", color: "#8A96B8" }}>
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
            <button
              onClick={toggleExpand}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#8A96B8",
                fontSize: "0.55vw",
                fontFamily: "JetBrains Mono, monospace",
                padding: 0,
              }}
            >
              [-]
            </button>
          </div>
          <div
            ref={progressRef}
            onClick={handleProgressClick}
            style={{
              width: "100%",
              height: "0.4vh",
              background: "rgba(240, 242, 255, 0.08)",
              borderRadius: "999px",
              cursor: "pointer",
              marginBottom: "0.8vh",
              position: "relative",
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                background: "linear-gradient(90deg, #fe5000, #00AEEF)",
                borderRadius: "999px",
                transition: "width 0.1s linear",
              }}
            />
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1vw" }}>
            <button
              onClick={handleSkip(-10)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#8A96B8",
                fontSize: "0.55vw",
                fontFamily: "JetBrains Mono, monospace",
                padding: 0,
              }}
            >
              -10s
            </button>
            <button
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause voiceover" : "Play voiceover"}
              style={{
                width: "2.2vw",
                height: "2.2vw",
                borderRadius: "50%",
                background: statusBg,
                border: `1px solid ${statusBorder}`,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: statusColor,
                fontSize: "0.9vw",
                fontFamily: "system-ui",
                lineHeight: 1,
                padding: 0,
              }}
            >
              {playIcon}
            </button>
            <button
              onClick={handleSkip(10)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#8A96B8",
                fontSize: "0.55vw",
                fontFamily: "JetBrains Mono, monospace",
                padding: 0,
              }}
            >
              +10s
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
