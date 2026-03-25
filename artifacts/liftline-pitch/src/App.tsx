import { useEffect, useCallback, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { slides } from "@/slideLoader";
import AudioPlayer from "@/AudioPlayer";

function getSlideIndex(pathname: string): number {
  const match = pathname.match(/^\/slide(\d+)$/);
  if (!match) return -1;
  const position = parseInt(match[1], 10);
  return slides.findIndex((s) => s.position === position);
}

function SlideEditor() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentIndex = getSlideIndex(location.pathname);
  const prevIndexRef = useRef(currentIndex);
  const [direction, setDirection] = useState<"next" | "prev" | null>(null);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (prevIndexRef.current !== currentIndex && currentIndex !== -1) {
      setDirection(currentIndex > prevIndexRef.current ? "next" : "prev");
      setAnimating(true);
      const timer = setTimeout(() => setAnimating(false), 400);
      prevIndexRef.current = currentIndex;
      return () => clearTimeout(timer);
    }
  }, [currentIndex]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      navigate(`/slide${slides[currentIndex - 1].position}`);
    }
  }, [currentIndex, navigate]);

  const goNext = useCallback(() => {
    if (currentIndex < slides.length - 1) {
      navigate(`/slide${slides[currentIndex + 1].position}`);
    }
  }, [currentIndex, navigate]);

  useEffect(() => {
    if (currentIndex === -1) return;

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === " ") {
        event.preventDefault();
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        goPrev();
      }
      if (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === " ") {
        goNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [currentIndex, goPrev, goNext]);

  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < slides.length - 1;

  const getTransitionStyle = (index: number): React.CSSProperties => {
    const isActive = index === currentIndex;
    if (!isActive) {
      return { display: "none" };
    }
    if (!animating || !direction) {
      return {
        display: "block",
        opacity: 1,
        transform: "translateX(0)",
      };
    }
    return {
      display: "block",
      animation: `${direction === "next" ? "slide-in-right" : "slide-in-left"} 0.4s ease-out forwards`,
    };
  };

  return (
    <>
      {slides.map((slide, index) => (
        <div key={slide.id} style={getTransitionStyle(index)}>
          <slide.Component />
        </div>
      ))}

      {hasPrev && (
        <button
          onClick={goPrev}
          aria-label="Previous slide"
          style={{
            position: "fixed",
            left: "1vw",
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 9998,
            width: "3vw",
            height: "6vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(5, 10, 20, 0.5)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(240, 242, 255, 0.1)",
            borderRadius: "0.6vw",
            cursor: "pointer",
            color: "#f0f2ff",
            fontSize: "1.4vw",
            fontFamily: "system-ui",
            padding: 0,
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(254, 80, 0, 0.3)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(5, 10, 20, 0.5)"; }}
        >
          &#8249;
        </button>
      )}

      {hasNext && (
        <button
          onClick={goNext}
          aria-label="Next slide"
          style={{
            position: "fixed",
            right: "1vw",
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 9998,
            width: "3vw",
            height: "6vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(5, 10, 20, 0.5)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(240, 242, 255, 0.1)",
            borderRadius: "0.6vw",
            cursor: "pointer",
            color: "#f0f2ff",
            fontSize: "1.4vw",
            fontFamily: "system-ui",
            padding: 0,
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(254, 80, 0, 0.3)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(5, 10, 20, 0.5)"; }}
        >
          &#8250;
        </button>
      )}

      <div
        style={{
          position: "fixed",
          bottom: "1.5vh",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 9998,
          fontFamily: "JetBrains Mono, monospace",
          fontSize: "0.6vw",
          color: "rgba(138, 150, 184, 0.6)",
          background: "rgba(5, 10, 20, 0.4)",
          backdropFilter: "blur(6px)",
          borderRadius: "999px",
          padding: "0.3vh 0.8vw",
          pointerEvents: "none",
        }}
      >
        {currentIndex + 1} / {slides.length}
      </div>
    </>
  );
}

function AllSlides() {
  return (
    <div className="bg-black">
      {slides.map((slide) => (
        <div
          key={slide.id}
          className="slide relative aspect-video overflow-hidden"
          style={{ width: "1920px", height: "1080px" }}
        >
          <div className="h-full w-full [&_.h-screen]:!h-full [&_.w-screen]:!w-full">
            <slide.Component />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  // DO NOT edit this useEffect
  useEffect(() => {
    if (location.pathname === "/" || getSlideIndex(location.pathname) === -1) {
      if (location.pathname !== "/allslides" && slides.length > 0) {
        navigate(`/slide${slides[0].position}`, { replace: true });
      }
    }
  }, [location.pathname, navigate]);

  // DO NOT edit this useEffect, this allows the parent frame to navigate
  // between slides via postMessage so it can avoid changing the iframe 
  // src (which causes a white flash).
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (
        event.data?.type === "navigateToSlide" &&
        typeof event.data.position === "number" &&
        slides.some((s) => s.position === event.data.position)
      ) {
        navigate(`/slide${event.data.position}`);
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [navigate]);

  if (location.pathname === "/allslides") {
    return <AllSlides />;
  }

  return (
    <>
      <SlideEditor />
      <AudioPlayer />
    </>
  );
}
