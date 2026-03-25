const base = import.meta.env.BASE_URL;

export default function ClosingSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden font-display" style={{ background: "#ffffff" }}>
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute animate-diagonal-sweep"
          style={{
            top: "-10vh",
            left: "-10vw",
            width: "70vw",
            height: "35vh",
            background: "linear-gradient(135deg, #fe5000 0%, #E84080 50%, #6357FF 100%)",
            opacity: 0.12,
            filter: "blur(40px)",
          }}
        />
        <div
          className="absolute animate-diagonal-sweep"
          style={{
            bottom: "-10vh",
            right: "-10vw",
            width: "70vw",
            height: "35vh",
            background: "linear-gradient(135deg, #6357FF 0%, #E84080 50%, #fe5000 100%)",
            opacity: 0.12,
            filter: "blur(40px)",
            animationDelay: "3s",
          }}
        />
      </div>

      <div className="absolute top-0 left-0 w-full h-[0.4vh] animate-gradient-shift" style={{ background: "linear-gradient(90deg, #fe5000, #E84080, #6357FF, #00AEEF, #fe5000)" }} />
      <div className="absolute bottom-0 left-0 w-full h-[0.4vh] animate-gradient-shift" style={{ background: "linear-gradient(90deg, #00AEEF, #6357FF, #E84080, #fe5000, #00AEEF)", animationDelay: "3s" }} />

      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-[-30vh] left-[15vw] w-[50vw] h-[50vw] animate-rotate-slow"
          style={{
            background: "conic-gradient(from 0deg, transparent 0%, rgba(254, 80, 0, 0.03) 25%, transparent 50%, rgba(99, 87, 255, 0.03) 75%, transparent 100%)",
          }}
        />
        <div
          className="absolute bottom-[-30vh] right-[15vw] w-[50vw] h-[50vw] animate-rotate-slow"
          style={{
            background: "conic-gradient(from 180deg, transparent 0%, rgba(232, 64, 128, 0.03) 25%, transparent 50%, rgba(0, 174, 239, 0.03) 75%, transparent 100%)",
            animationDirection: "reverse",
          }}
        />
      </div>

      <div className="relative flex flex-col items-center justify-center h-full">
        <div className="animate-breathe mb-[4vh]">
          <img
            src={`${base}hackathon-logo.png`}
            alt="Criteo ACCELERATE Hackathon 2026"
            style={{
              width: "55vw",
              maxWidth: "900px",
              objectFit: "contain",
              filter: "drop-shadow(0 4px 30px rgba(254, 80, 0, 0.15))",
            }}
          />
        </div>

        <div className="flex items-center gap-[2vw] mb-[3vh]">
          <div className="h-[1px] w-[8vw] animate-gradient-shift" style={{ background: "linear-gradient(90deg, transparent, #fe5000, transparent)" }} />
          <p style={{ fontFamily: "var(--font-mono-family)", fontSize: "1vw", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase", color: "#2a2e78" }}>
            Presented by
          </p>
          <div className="h-[1px] w-[8vw] animate-gradient-shift" style={{ background: "linear-gradient(90deg, transparent, #6357FF, transparent)", animationDelay: "3s" }} />
        </div>

        <div className="flex items-center gap-[4vw] mb-[4vh]">
          <div className="text-center">
            <p style={{ fontSize: "1.8vw", fontWeight: 800, color: "#1a1e3c", letterSpacing: "-0.02em" }}>
              Joao Robalo
            </p>
            <p style={{ fontFamily: "var(--font-mono-family)", fontSize: "0.7vw", color: "#8A96B8", letterSpacing: "0.15em", textTransform: "uppercase", marginTop: "0.3vh" }}>
              QuantAd Squad
            </p>
          </div>
          <div style={{ width: "1px", height: "4vh", background: "linear-gradient(180deg, transparent, #fe5000, transparent)" }} />
          <div className="text-center">
            <p style={{ fontSize: "1.8vw", fontWeight: 800, color: "#1a1e3c", letterSpacing: "-0.02em" }}>
              Helena Carre
            </p>
            <p style={{ fontFamily: "var(--font-mono-family)", fontSize: "0.7vw", color: "#8A96B8", letterSpacing: "0.15em", textTransform: "uppercase", marginTop: "0.3vh" }}>
              QuantAd Squad
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 rounded-full animate-pulse-glow" style={{ background: "radial-gradient(circle, rgba(254, 80, 0, 0.1) 0%, transparent 70%)", transform: "scale(2)" }} />
          <p
            className="relative animate-shimmer"
            style={{
              fontSize: "2.2vw",
              fontWeight: 900,
              letterSpacing: "-0.02em",
              backgroundImage: "linear-gradient(90deg, #1a1e3c 30%, #fe5000 50%, #1a1e3c 70%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            LIFTLINE
          </p>
        </div>

        <p
          className="animate-float"
          style={{
            fontFamily: "var(--font-mono-family)",
            fontSize: "0.65vw",
            color: "#8A96B8",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            marginTop: "1.5vh",
          }}
        >
          See the lift. Skip the holdout.
        </p>
      </div>
    </div>
  );
}
