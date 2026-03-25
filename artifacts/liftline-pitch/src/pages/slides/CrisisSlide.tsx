export default function CrisisSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-display">
      <div className="absolute top-[-10vh] right-[-5vw] w-[30vw] h-[30vw] rounded-full bg-red/5 blur-[100px]" />
      <div className="relative flex flex-col h-full px-[6vw] py-[6vh]">
        <p className="font-mono text-[0.8vw] tracking-[0.25em] text-accent/60 uppercase mb-[1.5vh]">02 -- The Crisis</p>
        <h2 className="text-[3.2vw] font-extrabold tracking-tight leading-[1.05] mb-[3vh]">
          A/B testing is the gold standard.
          <span className="text-red ml-[0.3vw]">Here is what it costs you.</span>
        </h2>

        <div className="grid grid-cols-4 gap-[1vw] mb-[3vh]">
          <div className="bg-text/5 border border-text/8 rounded-[1vw] p-[1.2vw] text-center">
            <div className="h-[0.2vh] bg-gradient-to-r from-red to-red/30 rounded-full mb-[1.5vh] -mt-[0.2vh]" />
            <p className="text-[2.8vw] font-black text-red leading-none">$600B+</p>
            <p className="font-mono text-[0.6vw] text-muted uppercase tracking-wider mt-[0.8vh]">Global digital ad spend</p>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[1vw] p-[1.2vw] text-center">
            <div className="h-[0.2vh] bg-gradient-to-r from-red to-red/30 rounded-full mb-[1.5vh] -mt-[0.2vh]" />
            <p className="text-[2.8vw] font-black text-red leading-none">56%</p>
            <p className="font-mono text-[0.6vw] text-muted uppercase tracking-wider mt-[0.8vh]">Can't measure impact</p>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[1vw] p-[1.2vw] text-center">
            <div className="h-[0.2vh] bg-gradient-to-r from-amber to-amber/30 rounded-full mb-[1.5vh] -mt-[0.2vh]" />
            <p className="text-[2.8vw] font-black text-amber leading-none">$30K+</p>
            <p className="font-mono text-[0.6vw] text-muted uppercase tracking-wider mt-[0.8vh]">Per holdout study</p>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[1vw] p-[1.2vw] text-center">
            <div className="h-[0.2vh] bg-gradient-to-r from-amber to-amber/30 rounded-full mb-[1.5vh] -mt-[0.2vh]" />
            <p className="text-[2.8vw] font-black text-amber leading-none">6-12w</p>
            <p className="font-mono text-[0.6vw] text-muted uppercase tracking-wider mt-[0.8vh]">Cycle time per study</p>
          </div>
        </div>

        <p className="font-mono text-[0.7vw] font-bold tracking-[0.15em] text-muted/50 uppercase mb-[1.5vh]">Five structural failures of A/B holdout testing</p>

        <div className="grid grid-cols-5 gap-[0.8vw]">
          <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1vw]">
            <div className="h-[0.15vh] bg-gradient-to-r from-red to-red/30 rounded-full mb-[1.2vh]" />
            <p className="text-[1vw] font-bold text-red mb-[0.5vh]">Cost</p>
            <p className="text-[0.8vw] text-muted leading-relaxed">$30K+ per study. Most brands afford only 3 reads per year.</p>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1vw]">
            <div className="h-[0.15vh] bg-gradient-to-r from-amber to-amber/30 rounded-full mb-[1.2vh]" />
            <p className="text-[1vw] font-bold text-amber mb-[0.5vh]">Momentum</p>
            <p className="text-[0.8vw] text-muted leading-relaxed">6-12 weeks waiting. Campaign over before results arrive.</p>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1vw]">
            <div className="h-[0.15vh] bg-gradient-to-r from-amber to-amber/30 rounded-full mb-[1.2vh]" />
            <p className="text-[1vw] font-bold text-amber mb-[0.5vh]">Noise</p>
            <p className="text-[0.8vw] text-muted leading-relaxed">Seasonality, competitor activity, macro signals corrupt results.</p>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1vw]">
            <div className="h-[0.15vh] bg-gradient-to-r from-red to-red/30 rounded-full mb-[1.2vh]" />
            <p className="text-[1vw] font-bold text-red mb-[0.5vh]">Leakage</p>
            <p className="text-[0.8vw] text-muted leading-relaxed">Cross-device and retargeting silently contaminate holdout groups.</p>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1vw]">
            <div className="h-[0.15vh] bg-gradient-to-r from-red to-red/30 rounded-full mb-[1.2vh]" />
            <p className="text-[1vw] font-bold text-red mb-[0.5vh]">Revenue Loss</p>
            <p className="text-[0.8vw] text-muted leading-relaxed">$150K-$400K suppressed revenue per test cycle for a $50M brand.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
