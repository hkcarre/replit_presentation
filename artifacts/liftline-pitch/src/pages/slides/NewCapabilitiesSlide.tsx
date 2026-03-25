export default function NewCapabilitiesSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-display">
      <div className="absolute top-[-8vh] right-[-5vw] w-[25vw] h-[25vw] rounded-full bg-green/4 blur-[80px]" />
      <div className="relative flex flex-col h-full px-[5vw] py-[5vh]">
        <p className="font-mono text-[0.8vw] tracking-[0.25em] text-accent/60 uppercase mb-[1.5vh]">06 -- Platform Capabilities</p>
        <h2 className="text-[2.6vw] font-extrabold tracking-tight leading-[1.05] mb-[2.5vh]">
          Six capabilities that <span className="text-green">no one else has</span>
        </h2>

        <div className="grid grid-cols-3 gap-[0.8vw] mb-[1.5vh]">
          <div className="bg-text/5 border border-purple/20 rounded-[0.8vw] p-[1.2vw] relative overflow-hidden">
            <div className="h-[0.2vh] bg-gradient-to-r from-purple to-purple/30 rounded-full mb-[1vh]" />
            <p className="text-[1vw] font-bold text-text mb-[0.6vh]">Conversational Causal AI</p>
            <p className="text-[0.7vw] text-muted leading-relaxed mb-[1vh]">&ldquo;Why did lift drop in week 3?&rdquo; gets a data-grounded answer drawing on the predicted baseline, external signals, and cross-campaign patterns simultaneously. Not a chatbot &mdash; a causal model made conversational via MCP.</p>
            <p className="font-mono text-[0.5vw] font-bold text-purple/70 uppercase tracking-[0.15em]">NEW &middot; v3.1</p>
          </div>
          <div className="bg-text/5 border border-amber/20 rounded-[0.8vw] p-[1.2vw] relative overflow-hidden">
            <div className="h-[0.2vh] bg-gradient-to-r from-amber to-amber/30 rounded-full mb-[1vh]" />
            <p className="text-[1vw] font-bold text-text mb-[0.6vh]">Proactive Nudge Engine</p>
            <p className="text-[0.7vw] text-muted leading-relaxed mb-[1vh]">System surfaces &ldquo;Campaign X: +18% lift &mdash; scale budget?&rdquo; automatically from model output. Does not wait for you to ask. Ambient intelligence embedded in the measurement workflow.</p>
            <p className="font-mono text-[0.5vw] font-bold text-amber/70 uppercase tracking-[0.15em]">NEW &middot; v3.1</p>
          </div>
          <div className="bg-text/5 border border-green/20 rounded-[0.8vw] p-[1.2vw] relative overflow-hidden">
            <div className="h-[0.2vh] bg-gradient-to-r from-green to-green/30 rounded-full mb-[1vh]" />
            <p className="text-[1vw] font-bold text-text mb-[0.6vh]">Parallel Scenario Simulation</p>
            <p className="text-[0.7vw] text-muted leading-relaxed mb-[1vh]">Three simultaneous what-if cards: Scale +30%, Hold, Reallocate &minus;20%. Each projects lift, revenue, and ROAS with a diminishing-returns Policy Agent curve. One click pipes into the spend simulator.</p>
            <p className="font-mono text-[0.5vw] font-bold text-green/70 uppercase tracking-[0.15em]">NEW &middot; v3.1</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-[0.8vw]">
          <div className="bg-text/5 border border-accent/20 rounded-[0.8vw] p-[1.2vw] relative overflow-hidden">
            <div className="h-[0.2vh] bg-gradient-to-r from-accent to-accent/30 rounded-full mb-[1vh]" />
            <p className="text-[1vw] font-bold text-text mb-[0.6vh]">MMM Dual Signal &mdash; What vs Why</p>
            <p className="text-[0.7vw] text-muted leading-relaxed mb-[1vh]">MMM baseline = macro strategy context (WHY + WHAT NEXT). Causal model = tactical truth (WHAT happened). Both overlaid on the same time series. No other platform shows this split simultaneously.</p>
            <p className="font-mono text-[0.5vw] font-bold text-accent/70 uppercase tracking-[0.15em]">NEW &middot; v3.1</p>
          </div>
          <div className="bg-text/5 border border-amber/20 rounded-[0.8vw] p-[1.2vw] relative overflow-hidden">
            <div className="h-[0.2vh] bg-gradient-to-r from-amber to-amber/30 rounded-full mb-[1vh]" />
            <p className="text-[1vw] font-bold text-text mb-[0.6vh]">Publisher Inventory Proof</p>
            <p className="text-[0.7vw] text-muted leading-relaxed mb-[1vh]">Toggle to Publisher View: incremental revenue from specific placements, effective incremental CPM, ROAS. First tool to quantify publisher value through causal inference rather than last-click.</p>
            <p className="font-mono text-[0.5vw] font-bold text-amber/70 uppercase tracking-[0.15em]">NEW &middot; v3.1</p>
          </div>
          <div className="bg-text/5 border border-green/20 rounded-[0.8vw] p-[1.2vw] relative overflow-hidden">
            <div className="h-[0.2vh] bg-gradient-to-r from-green to-green/30 rounded-full mb-[1vh]" />
            <p className="text-[1vw] font-bold text-text mb-[0.6vh]">Cross-Campaign Learning</p>
            <p className="text-[0.7vw] text-muted leading-relaxed mb-[1vh]">Patterns across all campaigns generate personalised tips &mdash; weekend surge routing, temperature sensitivity, sentiment lead time. Compound intelligence that grows with every campaign measured.</p>
            <p className="font-mono text-[0.5vw] font-bold text-green/70 uppercase tracking-[0.15em]">NEW &middot; v3.1</p>
          </div>
        </div>
      </div>
    </div>
  );
}
