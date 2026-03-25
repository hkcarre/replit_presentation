import { useRef, useState, useEffect, useCallback } from "react";

const base = import.meta.env.BASE_URL;

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration);
    const onEnded = () => setIsPlaying(false);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, []);

  const togglePlay = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch((err) => {
        console.error("Audio play failed:", err.name, err.message);
      });
    }
  }, [isPlaying]);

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

  const toggleMinimize = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMinimized((prev) => !prev);
  }, []);

  const stopNav = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
  }, []);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const audioEl = <audio ref={audioRef} src={`${base}voiceover.mp3`} preload="auto" />;

  if (isMinimized) {
    return (
      <>
        {audioEl}
        <div
          data-audio-player
          onMouseDown={stopNav}
          onClick={stopNav}
          style={{
            position: "fixed",
            bottom: "2vh",
            right: "2vw",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            gap: "0.5vw",
            background: "rgba(5, 10, 20, 0.85)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(240, 242, 255, 0.1)",
            borderRadius: "999px",
            padding: "0.4vh 0.8vw",
            pointerEvents: "auto",
          }}
        >
          <button
            onClick={togglePlay}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: isPlaying ? "#00C070" : "#fe5000",
              fontSize: "1.2vw",
              lineHeight: 1,
              padding: 0,
              fontFamily: "system-ui",
            }}
          >
            {isPlaying ? "||" : "\u25B6"}
          </button>
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.6vw", color: "#8A96B8" }}>
            {formatTime(currentTime)}
          </span>
          <button
            onClick={toggleMinimize}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#8A96B8",
              fontSize: "0.7vw",
              fontFamily: "JetBrains Mono, monospace",
              padding: 0,
            }}
          >
            [+]
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      {audioEl}
      <div
        data-audio-player
        onMouseDown={stopNav}
        onClick={stopNav}
        style={{
          position: "fixed",
          bottom: "2vh",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 9999,
          width: "40vw",
          background: "rgba(5, 10, 20, 0.85)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(240, 242, 255, 0.1)",
          borderRadius: "1vw",
          padding: "1vh 1.2vw",
          pointerEvents: "auto",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.8vw", marginBottom: "0.6vh" }}>
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.55vw", color: "#fe5000", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>
            Voice-Over
          </span>
          <div style={{ flex: 1 }} />
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.55vw", color: "#8A96B8" }}>
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
          <button
            onClick={toggleMinimize}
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
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1.2vw" }}>
          <button
            onClick={handleSkip(-10)}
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
            -10s
          </button>
          <button
            onClick={togglePlay}
            style={{
              width: "2.5vw",
              height: "2.5vw",
              borderRadius: "50%",
              background: isPlaying ? "rgba(0, 192, 112, 0.15)" : "rgba(254, 80, 0, 0.15)",
              border: `1px solid ${isPlaying ? "rgba(0, 192, 112, 0.3)" : "rgba(254, 80, 0, 0.3)"}`,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: isPlaying ? "#00C070" : "#fe5000",
              fontSize: "1vw",
              fontFamily: "system-ui",
              lineHeight: 1,
              padding: 0,
            }}
          >
            {isPlaying ? "||" : "\u25B6"}
          </button>
          <button
            onClick={handleSkip(10)}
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
            +10s
          </button>
        </div>
      </div>
    </>
  );
}
