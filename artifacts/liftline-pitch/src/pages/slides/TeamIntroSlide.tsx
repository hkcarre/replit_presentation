import helenaPng from "@assets/1767906563255_1774466532411.jpg";
import joaoPng from "@assets/1713718146365_1774466532411.jpg";
import logoPng from "@assets/quantad_1774466553711.png";

export default function TeamIntroSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-display">
      <div className="absolute top-[-15vh] left-[20vw] w-[35vw] h-[35vw] rounded-full bg-primary/4 blur-[120px]" />
      <div className="absolute bottom-[-10vh] right-[10vw] w-[30vw] h-[30vw] rounded-full bg-accent/4 blur-[100px]" />

      <div className="relative flex flex-col items-center justify-center h-full px-[8vw]">
        <img
          src={logoPng}
          crossOrigin="anonymous"
          alt="QuantAd Squad logo"
          className="w-[18vw] h-[18vw] object-contain mb-[2vh]"
        />

        <p className="font-mono text-[0.7vw] font-bold tracking-[0.25em] text-primary/60 uppercase mb-[4vh]">
          Criteo Hackathon 2026
        </p>

        <div className="flex items-center gap-[6vw]">
          <div className="flex flex-col items-center">
            <div className="w-[12vw] h-[12vw] rounded-full overflow-hidden border-[0.25vw] border-primary/30 shadow-[0_0_40px_rgba(254,80,0,0.15)]">
              <img
                src={joaoPng}
                crossOrigin="anonymous"
                alt="Joao Robalo"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-[1.8vw] font-extrabold text-text tracking-tight mt-[2vh]">Joao Robalo</p>
            <div className="w-[3vw] h-[0.2vh] bg-primary/50 rounded-full my-[0.8vh]" />
            <p className="font-mono text-[0.7vw] text-muted uppercase tracking-[0.15em]">QuantAd Squad</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-[12vw] h-[12vw] rounded-full overflow-hidden border-[0.25vw] border-accent/30 shadow-[0_0_40px_rgba(0,174,239,0.15)]">
              <img
                src={helenaPng}
                crossOrigin="anonymous"
                alt="Helena Carre"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-[1.8vw] font-extrabold text-text tracking-tight mt-[2vh]">Helena Carre</p>
            <div className="w-[3vw] h-[0.2vh] bg-accent/50 rounded-full my-[0.8vh]" />
            <p className="font-mono text-[0.7vw] text-muted uppercase tracking-[0.15em]">QuantAd Squad</p>
          </div>
        </div>

        <p className="font-mono text-[0.6vw] text-muted/40 uppercase tracking-[0.2em] mt-[5vh]">
          -- Presenting LIFTLINE --
        </p>
      </div>
    </div>
  );
}
