export default function SolutionSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-display">
      <div className="absolute bottom-[-10vh] right-[-8vw] w-[30vw] h-[30vw] rounded-full bg-accent/4 blur-[100px]" />
      <div className="relative flex flex-col h-full px-[5vw] py-[5vh]">
        <p className="font-mono text-[0.8vw] tracking-[0.25em] text-accent/60 uppercase mb-[1vh]">04 -- The Solution</p>
        <h2 className="text-[2.6vw] font-extrabold tracking-tight leading-[1.05] mb-[1vh]">
          LIFTLINE in <span className="text-primary">one sentence</span>
        </h2>
        <div className="border-l-[0.2vw] border-accent/50 pl-[1.5vw] py-[0.8vh] bg-accent/3 rounded-r-[0.6vw] mb-[1.5vh]">
          <p className="text-[1vw] text-text/80 italic leading-relaxed">
            The first always-on, agentic, conversational causal measurement platform -- built on IAB Tech Lab's Agentic RTB Framework. No holdouts. No guesswork. Closed loop.
          </p>
        </div>

        <div className="flex gap-[0.5vw] mb-[2vh] flex-wrap">
          <span className="font-mono text-[0.65vw] font-bold px-[0.8vw] py-[0.3vh] rounded-full bg-accent/8 border border-accent/25 text-accent">Multi-Agent</span>
          <span className="font-mono text-[0.65vw] font-bold px-[0.8vw] py-[0.3vh] rounded-full bg-green/8 border border-green/25 text-green">Human-in-the-Loop</span>
          <span className="font-mono text-[0.65vw] font-bold px-[0.8vw] py-[0.3vh] rounded-full bg-primary/8 border border-primary/20 text-primary">IAB ARTF Certified</span>
          <span className="font-mono text-[0.65vw] font-bold px-[0.8vw] py-[0.3vh] rounded-full bg-purple/8 border border-purple/20 text-purple">Governed / Auditable</span>
        </div>

        <div className="grid grid-cols-3 gap-[1vw] mb-[1.5vh]">
          <div className="bg-text/5 border border-text/8 rounded-[1vw] p-[1.3vw]">
            <div className="h-[0.2vh] bg-gradient-to-r from-primary to-primary/30 rounded-full mb-[1.5vh]" />
            <p className="text-[1vw] font-bold text-primary mb-[0.5vh]">Measurement Engine</p>
            <div className="w-full h-[0.08vh] bg-text/8 my-[0.8vh]" />
            <p className="text-[0.8vw] text-muted leading-relaxed mb-[1vh]">
              AI trained on your live revenue data. Builds a baseline of what sales would look like without the campaign. Measures the gap -- your real ad impact -- every day.
            </p>
            <div className="flex flex-wrap gap-[0.3vw]">
              <span className="font-mono text-[0.55vw] font-bold px-[0.5vw] py-[0.2vh] rounded-full border border-primary/40 text-primary">Always-On AI</span>
              <span className="font-mono text-[0.55vw] font-bold px-[0.5vw] py-[0.2vh] rounded-full border border-text/15 text-muted">No holdout</span>
              <span className="font-mono text-[0.55vw] font-bold px-[0.5vw] py-[0.2vh] rounded-full border border-text/15 text-muted">95% CI</span>
            </div>
            <p className="font-mono text-[0.55vw] text-primary/35 uppercase tracking-wider mt-[1vh]">Powered by CausalImpact</p>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[1vw] p-[1.3vw]">
            <div className="h-[0.2vh] bg-gradient-to-r from-green to-green/30 rounded-full mb-[1.5vh]" />
            <p className="text-[1vw] font-bold text-green mb-[0.5vh]">Action Engine</p>
            <div className="w-full h-[0.08vh] bg-text/8 my-[0.8vh]" />
            <p className="text-[0.8vw] text-muted leading-relaxed mb-[1vh]">
              AI surfaces a recommendation. You approve it. Only then does anything touch your budget. Every decision logged, auditable, reversible.
            </p>
            <div className="flex flex-wrap gap-[0.3vw]">
              <span className="font-mono text-[0.55vw] font-bold px-[0.5vw] py-[0.2vh] rounded-full border border-green/40 text-green">ARTF v1.0</span>
              <span className="font-mono text-[0.55vw] font-bold px-[0.5vw] py-[0.2vh] rounded-full border border-text/15 text-muted">RTB-native</span>
              <span className="font-mono text-[0.55vw] font-bold px-[0.5vw] py-[0.2vh] rounded-full border border-text/15 text-muted">Human-in-loop</span>
            </div>
            <p className="font-mono text-[0.55vw] text-green/35 uppercase tracking-wider mt-[1vh]">IAB Tech Lab ARTF v1.0</p>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[1vw] p-[1.3vw]">
            <div className="h-[0.2vh] bg-gradient-to-r from-purple to-purple/30 rounded-full mb-[1.5vh]" />
            <p className="text-[1vw] font-bold text-purple mb-[0.5vh]">Decision Intelligence</p>
            <div className="w-full h-[0.08vh] bg-text/8 my-[0.8vh]" />
            <p className="text-[0.8vw] text-muted leading-relaxed mb-[1vh]">
              Conversational AI over the causal model. Ask "Why did lift drop?" and get a data-grounded, causal answer. Proactive nudges and scenario simulations.
            </p>
            <div className="flex flex-wrap gap-[0.3vw]">
              <span className="font-mono text-[0.55vw] font-bold px-[0.5vw] py-[0.2vh] rounded-full border border-purple/40 text-purple">AI Chat</span>
              <span className="font-mono text-[0.55vw] font-bold px-[0.5vw] py-[0.2vh] rounded-full border border-purple/40 text-purple">Nudges</span>
              <span className="font-mono text-[0.55vw] font-bold px-[0.5vw] py-[0.2vh] rounded-full border border-purple/40 text-purple">Scenario sim</span>
            </div>
            <p className="font-mono text-[0.55vw] text-purple/35 uppercase tracking-wider mt-[1vh]">NEW IN v3.1</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-[1vw]">
          <div className="bg-text/4 border border-text/6 rounded-[0.8vw] p-[1vw]">
            <p className="text-[0.85vw] font-bold text-amber mb-[0.3vh]">MMM Dual Signal</p>
            <p className="text-[0.7vw] text-muted leading-snug">MMM answers why and what's next. Causal model answers what happened. Together -- the full picture.</p>
          </div>
          <div className="bg-text/4 border border-text/6 rounded-[0.8vw] p-[1vw]">
            <p className="text-[0.85vw] font-bold text-primary mb-[0.3vh]">Publisher View</p>
            <p className="text-[0.7vw] text-muted leading-snug">Publishers quantify inventory's incremental revenue contribution. Causal lift becomes the sales proof point.</p>
          </div>
          <div className="bg-text/4 border border-text/6 rounded-[0.8vw] p-[1vw]">
            <p className="text-[0.85vw] font-bold text-green mb-[0.3vh]">Cross-Campaign Learning</p>
            <p className="text-[0.7vw] text-muted leading-snug">Patterns across campaigns generate personalised tips. Weekend surge, temperature sensitivity -- found automatically.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
