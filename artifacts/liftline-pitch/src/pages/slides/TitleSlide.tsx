const base = import.meta.env.BASE_URL;

export default function TitleSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-display">
      <img
        src={`${base}hero-bg.png`}
        crossOrigin="anonymous"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
        alt=""
      />
      <div className="absolute inset-0 bg-gradient-to-br from-bg/90 via-bg/70 to-transparent" />
      <div className="absolute top-[12vh] right-[6vw] w-[28vw] opacity-20 rounded-full blur-[80px] aspect-square bg-primary" />
      <div className="absolute bottom-[10vh] left-[4vw] w-[22vw] opacity-15 rounded-full blur-[70px] aspect-square bg-accent" />

      <div className="relative flex h-full">
        <div className="flex flex-col justify-center px-[7vw] py-[8vh] w-[55%]">
          <p className="font-mono text-[0.9vw] tracking-[0.25em] text-accent/70 uppercase mb-[1.5vh]">01 -- The Hook</p>
          <h1 className="text-[6.5vw] font-black tracking-[-0.04em] leading-[0.88] text-text">
            LIFTLINE
          </h1>
          <p className="text-[1.4vw] text-accent/80 font-medium mt-[1vh] tracking-wide">
            Longitudinal Incrementality Engine
          </p>
          <p className="font-mono text-[1vw] font-bold text-primary tracking-[0.15em] uppercase mt-[2vh] flex items-center gap-[0.5vw]">
            <span className="inline-block w-[0.5vw] h-[0.5vw] rounded-full bg-primary" />
            See the lift. Skip the holdout.
          </p>
          <p className="text-[1.6vw] font-bold text-text/85 leading-snug mt-[3vh] max-w-[40vw]">
            <span className="text-primary">$600B</span> spent on digital ads annually.
            <span className="text-primary ml-[0.3vw]">56%</span> of marketers can't measure ad impact.
          </p>
          <p className="text-[1.6vw] font-bold text-green mt-[0.5vh]">
            LIFTLINE fixes this -- without holdouts, without guesswork.
          </p>
          <div className="flex flex-wrap gap-[0.5vw] mt-[3vh]">
            <span className="font-mono text-[0.7vw] font-bold px-[0.8vw] py-[0.3vh] rounded-full border border-primary/40 text-primary bg-primary/5">Always-on Causal</span>
            <span className="font-mono text-[0.7vw] font-bold px-[0.8vw] py-[0.3vh] rounded-full border border-green/40 text-green bg-green/5">No Holdout Required</span>
            <span className="font-mono text-[0.7vw] font-bold px-[0.8vw] py-[0.3vh] rounded-full border border-primary/40 text-primary bg-primary/5">ARTF First-Mover</span>
            <span className="font-mono text-[0.7vw] font-bold px-[0.8vw] py-[0.3vh] rounded-full border border-green/40 text-green bg-green/5">Agentic AI</span>
            <span className="font-mono text-[0.7vw] font-bold px-[0.8vw] py-[0.3vh] rounded-full border border-amber/40 text-amber bg-amber/5">$30K+ to $0 per study</span>
          </div>
          <p className="font-mono text-[0.65vw] tracking-[0.15em] text-primary/50 uppercase mt-[3vh]">
            -- Built on Criteo Technology --
          </p>
        </div>

        <div className="flex flex-col justify-center w-[45%] pr-[5vw] gap-[1.5vh]">
          <div className="grid grid-cols-2 gap-[1vw]">
            <div className="bg-text/5 border border-text/10 rounded-[1vw] p-[1.5vw] text-center backdrop-blur-sm">
              <div className="h-[0.2vh] bg-gradient-to-r from-red to-red/40 rounded-full -mt-[0.5vh] mb-[1.5vh] mx-[-0.5vw]" />
              <p className="text-[3.2vw] font-black text-red leading-none">$600B</p>
              <p className="font-mono text-[0.65vw] text-muted uppercase tracking-wider mt-[0.8vh]">Global digital ad spend 2024</p>
            </div>
            <div className="bg-text/5 border border-text/10 rounded-[1vw] p-[1.5vw] text-center backdrop-blur-sm">
              <div className="h-[0.2vh] bg-gradient-to-r from-red to-red/40 rounded-full -mt-[0.5vh] mb-[1.5vh] mx-[-0.5vw]" />
              <p className="text-[3.2vw] font-black text-red leading-none">56%</p>
              <p className="font-mono text-[0.65vw] text-muted uppercase tracking-wider mt-[0.8vh]">Can't measure incrementality</p>
            </div>
            <div className="bg-text/5 border border-text/10 rounded-[1vw] p-[1.5vw] text-center backdrop-blur-sm">
              <div className="h-[0.2vh] bg-gradient-to-r from-amber to-amber/40 rounded-full -mt-[0.5vh] mb-[1.5vh] mx-[-0.5vw]" />
              <p className="text-[3.2vw] font-black text-amber leading-none">$30K+</p>
              <p className="font-mono text-[0.65vw] text-muted uppercase tracking-wider mt-[0.8vh]">Cost per incrementality study</p>
            </div>
            <div className="bg-text/5 border border-text/10 rounded-[1vw] p-[1.5vw] text-center backdrop-blur-sm">
              <div className="h-[0.2vh] bg-gradient-to-r from-primary to-primary/40 rounded-full -mt-[0.5vh] mb-[1.5vh] mx-[-0.5vw]" />
              <p className="text-[3.2vw] font-black text-primary leading-none">$0</p>
              <p className="font-mono text-[0.65vw] text-muted uppercase tracking-wider mt-[0.8vh]">LIFTLINE continuous study</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
