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
  const [expanded, setExpanded] = useState(false);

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

  const toggleExpand = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setExpanded((prev) => !prev);
  }, []);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <>
      <audio ref={audioRef} src={`${base}voiceover.mp3`} preload="auto" />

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
                background: isPlaying ? "rgba(0, 192, 112, 0.2)" : "rgba(254, 80, 0, 0.2)",
                border: `1.5px solid ${isPlaying ? "rgba(0, 192, 112, 0.5)" : "rgba(254, 80, 0, 0.5)"}`,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: isPlaying ? "#00C070" : "#fe5000",
                fontSize: "0.9vw",
                fontFamily: "system-ui",
                lineHeight: 1,
                padding: 0,
              }}
            >
              {isPlaying ? "||" : "\u25B6"}
            </button>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.2vh" }}>
              <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.5vw", color: "#fe5000", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>
                Voice-Over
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
              <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.5vw", color: "#fe5000", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>
                Voice-Over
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
                  background: isPlaying ? "rgba(0, 192, 112, 0.15)" : "rgba(254, 80, 0, 0.15)",
                  border: `1px solid ${isPlaying ? "rgba(0, 192, 112, 0.3)" : "rgba(254, 80, 0, 0.3)"}`,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: isPlaying ? "#00C070" : "#fe5000",
                  fontSize: "0.9vw",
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
    </>
  );
}
