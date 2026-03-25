export default function DifferentiationSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-display">
      <div className="absolute top-[-10vh] left-[-5vw] w-[25vw] h-[25vw] rounded-full bg-accent/4 blur-[80px]" />
      <div className="relative flex flex-col h-full px-[5vw] py-[5vh]">
        <p className="font-mono text-[0.8vw] tracking-[0.25em] text-accent/60 uppercase mb-[1.5vh]">07 -- Differentiation</p>
        <h2 className="text-[2.6vw] font-extrabold tracking-tight leading-[1.05] mb-[2.5vh]">
          Three <span className="text-accent">compounding moats</span> -- structural, not incremental
        </h2>

        <div className="grid grid-cols-3 gap-[1vw] mb-[2.5vh]">
          <div className="bg-text/5 border border-text/8 rounded-[1vw] p-[1.3vw]">
            <p className="text-[1vw] font-bold text-primary mb-[0.8vh]">Data Moat</p>
            <p className="text-[0.8vw] text-muted leading-relaxed mb-[1vh]">More campaigns generate richer AI model priors and more accurate revenue predictions. Network effect compounds with scale.</p>
            <p className="text-[0.65vw] text-muted mb-[0.3vh]">Moat strength -- grows with scale</p>
            <div className="h-[0.3vh] bg-text/8 rounded-full overflow-hidden">
              <div className="h-full w-[76%] bg-gradient-to-r from-primary/80 to-primary rounded-full" />
            </div>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[1vw] p-[1.3vw]">
            <p className="text-[1vw] font-bold text-green mb-[0.8vh]">Model Moat</p>
            <p className="text-[0.8vw] text-muted leading-relaxed mb-[1vh]">RTB-native dynamics, auction pressure, and proprietary covariate combinations. Not a public dataset. Cannot be replicated from scratch.</p>
            <p className="text-[0.65vw] text-muted mb-[0.3vh]">Technical defensibility</p>
            <div className="h-[0.3vh] bg-text/8 rounded-full overflow-hidden">
              <div className="h-full w-[85%] bg-gradient-to-r from-green/80 to-green rounded-full" />
            </div>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[1vw] p-[1.3vw]">
            <p className="text-[1vw] font-bold text-amber mb-[0.8vh]">Timing Moat</p>
            <p className="text-[0.8vw] text-muted leading-relaxed mb-[1vh]">ARTF v1.0 published 2025. First production container. 12-18 month structural lead before any large player reacts.</p>
            <p className="text-[0.65vw] text-muted mb-[0.3vh]">First-mover window</p>
            <div className="h-[0.3vh] bg-text/8 rounded-full overflow-hidden">
              <div className="h-full w-[92%] bg-gradient-to-r from-amber/80 to-amber rounded-full" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-[1vw]">
          <div className="bg-text/5 border border-text/8 rounded-[1vw] p-[1.3vw]">
            <div className="h-[0.2vh] bg-gradient-to-r from-red to-red/30 rounded-full mb-[1.5vh]" />
            <p className="text-[1vw] font-bold mb-[1vh]">Why incumbents <span className="text-red">cannot copy</span></p>
            <div className="border border-text/8 rounded-[0.5vw] overflow-hidden">
              <div className="grid grid-cols-[1fr_2fr] bg-bg/60 border-b border-text/8">
                <p className="font-mono text-[0.6vw] font-semibold text-muted uppercase tracking-wider p-[0.5vw]">Player</p>
                <p className="font-mono text-[0.6vw] font-semibold text-muted uppercase tracking-wider p-[0.5vw]">Why they can't</p>
              </div>
              <div className="grid grid-cols-[1fr_2fr] border-b border-text/5">
                <p className="text-[0.7vw] text-text font-semibold p-[0.5vw]">Google / Meta</p>
                <p className="text-[0.7vw] text-red p-[0.5vw]">Walled garden conflict. Incentivised to overstate attribution.</p>
              </div>
              <div className="grid grid-cols-[1fr_2fr] border-b border-text/5">
                <p className="text-[0.7vw] text-text font-semibold p-[0.5vw]">Nielsen / Kantar</p>
                <p className="text-[0.7vw] text-red p-[0.5vw]">$25K study is their revenue model. Always-on destroys it.</p>
              </div>
              <div className="grid grid-cols-[1fr_2fr] border-b border-text/5">
                <p className="text-[0.7vw] text-text font-semibold p-[0.5vw]">Measured / Northbeam</p>
                <p className="text-[0.7vw] text-amber p-[0.5vw]">SMB/DTC focus. Attribution, not causal. No RTB integration.</p>
              </div>
              <div className="grid grid-cols-[1fr_2fr]">
                <p className="text-[0.7vw] text-primary font-semibold p-[0.5vw]">LIFTLINE</p>
                <p className="text-[0.7vw] text-green p-[0.5vw]">Neutral. Always-on. Agentic. RTB-native. ARTF first-mover.</p>
              </div>
            </div>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[1vw] p-[1.3vw]">
            <div className="h-[0.2vh] bg-gradient-to-r from-primary to-primary/30 rounded-full mb-[1.5vh]" />
            <p className="text-[1vw] font-bold mb-[1vh]">Full-stack differentiation</p>
            <div className="grid grid-cols-2 gap-[0.6vw]">
              <div className="bg-bg/50 border border-text/8 rounded-[0.5vw] p-[0.7vw]">
                <p className="text-[0.75vw] font-bold text-primary mb-[0.3vh]">vs Holdout Tests</p>
                <p className="text-[0.65vw] text-muted">Always-on / $0 / No revenue sacrifice / Real-time</p>
              </div>
              <div className="bg-bg/50 border border-text/8 rounded-[0.5vw] p-[0.7vw]">
                <p className="text-[0.75vw] font-bold text-green mb-[0.3vh]">vs MMM</p>
                <p className="text-[0.65vw] text-muted">Campaign-level / Causal / Continuous / No consultant</p>
              </div>
              <div className="bg-bg/50 border border-text/8 rounded-[0.5vw] p-[0.7vw]">
                <p className="text-[0.75vw] font-bold text-amber mb-[0.3vh]">vs Last-click MTA</p>
                <p className="text-[0.65vw] text-muted">Causal, not correlative / Cross-channel / No cookie</p>
              </div>
              <div className="bg-bg/50 border border-primary/15 rounded-[0.5vw] p-[0.7vw]">
                <p className="text-[0.75vw] font-bold text-purple mb-[0.3vh]">vs Everything</p>
                <p className="text-[0.65vw] text-muted">Conversational / Proactive / RTB-native / ARTF loop</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
