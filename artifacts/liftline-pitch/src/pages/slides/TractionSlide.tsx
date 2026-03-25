export default function TractionSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-display">
      <div className="absolute bottom-[-8vh] right-[-5vw] w-[25vw] h-[25vw] rounded-full bg-green/5 blur-[80px]" />
      <div className="relative flex flex-col h-full px-[5vw] py-[5vh]">
        <p className="font-mono text-[0.8vw] tracking-[0.25em] text-accent/60 uppercase mb-[1.5vh]">10 -- Traction</p>
        <h2 className="text-[2.6vw] font-extrabold tracking-tight leading-[1.05] mb-[2.5vh]">
          Working product. <span className="text-green">Reproducible results.</span> Zero technology risk.
        </h2>

        <div className="grid grid-cols-4 gap-[0.8vw] mb-[2.5vh]">
          <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1vw] text-center">
            <div className="h-[0.2vh] bg-gradient-to-r from-green to-green/30 rounded-full mb-[1vh]" />
            <p className="text-[2.8vw] font-black text-green leading-none my-[0.5vh]">6</p>
            <p className="text-[0.7vw] text-muted">Campaign types backtested with always-on data</p>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1vw] text-center">
            <div className="h-[0.2vh] bg-gradient-to-r from-accent to-accent/30 rounded-full mb-[1vh]" />
            <p className="text-[2.8vw] font-black text-accent leading-none my-[0.5vh]">87%</p>
            <p className="text-[0.7vw] text-muted">Avg model confidence on backtests</p>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1vw] text-center">
            <div className="h-[0.2vh] bg-gradient-to-r from-amber to-amber/30 rounded-full mb-[1vh]" />
            <p className="text-[2.8vw] font-black text-amber leading-none my-[0.5vh]">+8.4%</p>
            <p className="text-[0.7vw] text-muted">Avg modeled incremental lift</p>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1vw] text-center">
            <div className="h-[0.2vh] bg-gradient-to-r from-purple to-purple/30 rounded-full mb-[1vh]" />
            <p className="text-[2.8vw] font-black text-purple leading-none my-[0.5vh]">-97%</p>
            <p className="text-[0.7vw] text-muted">Decision latency vs holdout cycle</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-[1vw]">
          <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1.3vw]">
            <div className="h-[0.2vh] bg-gradient-to-r from-primary to-primary/30 rounded-full mb-[1.2vh]" />
            <p className="text-[1vw] font-bold text-primary mb-[1vh]">What is live today</p>
            <div className="flex flex-col gap-[0.5vh]">
              <p className="text-[0.75vw] text-muted"><span className="text-green font-bold mr-[0.3vw]">+</span>Full 4-agent ARTF container running</p>
              <p className="text-[0.75vw] text-muted"><span className="text-green font-bold mr-[0.3vw]">+</span>AI causal pipeline with 95% CI</p>
              <p className="text-[0.75vw] text-muted"><span className="text-green font-bold mr-[0.3vw]">+</span>MMM baseline + social sentiment signal</p>
              <p className="text-[0.75vw] text-muted"><span className="text-green font-bold mr-[0.3vw]">+</span>Conversational AI assistant (chat widget)</p>
              <p className="text-[0.75vw] text-muted"><span className="text-green font-bold mr-[0.3vw]">+</span>Proactive nudge engine</p>
              <p className="text-[0.75vw] text-muted"><span className="text-green font-bold mr-[0.3vw]">+</span>Parallel scenario simulation</p>
              <p className="text-[0.75vw] text-muted"><span className="text-green font-bold mr-[0.3vw]">+</span>Publisher inventory proof view</p>
              <p className="text-[0.75vw] text-muted"><span className="text-green font-bold mr-[0.3vw]">+</span>Cross-campaign learning engine</p>
            </div>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1.3vw]">
            <div className="h-[0.2vh] bg-gradient-to-r from-green to-green/30 rounded-full mb-[1.2vh]" />
            <p className="text-[1vw] font-bold text-green mb-[1.5vh]">Roadmap to Revenue</p>
            <div className="flex gap-[0.3vw] relative mb-[2vh]">
              <div className="absolute top-0 left-0 right-0 h-[0.15vh] bg-text/8" />
              <div className="flex-1 pt-[1.5vh] relative">
                <div className="absolute top-[-0.4vh] left-[0.6vw] w-[0.7vw] h-[0.7vw] rounded-full bg-green shadow-[0_0_8px_rgba(0,192,112,0.5)]" />
                <p className="font-mono text-[0.6vw] font-bold text-green uppercase">Now</p>
                <p className="text-[0.65vw] text-muted mt-[0.2vh]">MVP + all v3.1 live</p>
              </div>
              <div className="flex-1 pt-[1.5vh] relative">
                <div className="absolute top-[-0.4vh] left-[0.6vw] w-[0.7vw] h-[0.7vw] rounded-full bg-primary shadow-[0_0_8px_rgba(254,80,0,0.5)]" />
                <p className="font-mono text-[0.6vw] font-bold text-primary uppercase">Month 3</p>
                <p className="text-[0.65vw] text-muted mt-[0.2vh]">5 live pilots</p>
              </div>
              <div className="flex-1 pt-[1.5vh] relative">
                <div className="absolute top-[-0.4vh] left-[0.6vw] w-[0.7vw] h-[0.7vw] rounded-full bg-text/20" />
                <p className="font-mono text-[0.6vw] font-bold text-muted uppercase">Month 9</p>
                <p className="text-[0.65vw] text-muted mt-[0.2vh]">8 clients / $480K ARR</p>
              </div>
              <div className="flex-1 pt-[1.5vh] relative">
                <div className="absolute top-[-0.4vh] left-[0.6vw] w-[0.7vw] h-[0.7vw] rounded-full bg-text/20" />
                <p className="font-mono text-[0.6vw] font-bold text-muted uppercase">Month 18</p>
                <p className="text-[0.65vw] text-muted mt-[0.2vh]">20 clients / $1.7M ARR</p>
              </div>
            </div>
            <div className="flex flex-col gap-[0.5vh]">
              <p className="text-[0.75vw] text-muted"><span className="text-amber mr-[0.3vw]">-&gt;</span>First pilot client in active conversation</p>
              <p className="text-[0.75vw] text-muted"><span className="text-amber mr-[0.3vw]">-&gt;</span>3 agency partnership discussions underway</p>
              <p className="text-[0.75vw] text-muted"><span className="text-amber mr-[0.3vw]">-&gt;</span>DSP integration POC in progress (OpenRTB)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
