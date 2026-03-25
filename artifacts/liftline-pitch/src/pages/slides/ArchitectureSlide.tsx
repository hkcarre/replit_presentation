const base = import.meta.env.BASE_URL;

export default function ArchitectureSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-display">
      <img
        src={`${base}architecture-bg.png`}
        crossOrigin="anonymous"
        className="absolute inset-0 w-full h-full object-cover opacity-15"
        alt=""
      />
      <div className="absolute inset-0 bg-gradient-to-r from-bg/95 via-bg/80 to-bg/60" />

      <div className="relative flex h-full px-[5vw] py-[5vh]">
        <div className="flex flex-col w-[58%] pr-[2vw]">
          <p className="font-mono text-[0.8vw] tracking-[0.25em] text-accent/60 uppercase mb-[1.5vh]">05 -- Architecture</p>
          <h2 className="text-[2.6vw] font-extrabold tracking-tight leading-[1.05] mb-[2.5vh]">
            4-agent ARTF container --
            <span className="text-primary ml-[0.3vw]">measurement to action</span>
          </h2>

          <div className="flex flex-col gap-[1vh]">
            <div className="flex items-start gap-[0.8vw] bg-text/4 border border-text/8 rounded-[0.7vw] p-[1vw]">
              <div className="w-[2.5vw] h-[2.5vw] rounded-[0.5vw] bg-primary/8 border border-primary/20 flex items-center justify-center font-mono text-[0.6vw] font-black text-primary shrink-0">DATA</div>
              <div>
                <p className="text-[0.9vw] font-bold text-primary">Data Agent</p>
                <p className="text-[0.7vw] text-muted leading-snug">Ingests spend, impressions, conversions, revenue + 4 external signals: weather, consumer confidence, Google Trends, social sentiment.</p>
                <div className="flex gap-[0.3vw] mt-[0.5vh]">
                  <span className="font-mono text-[0.5vw] font-bold px-[0.5vw] py-[0.15vh] rounded-full border border-primary/35 text-primary">Real-time</span>
                  <span className="font-mono text-[0.5vw] font-bold px-[0.5vw] py-[0.15vh] rounded-full border border-text/15 text-muted">Multi-source</span>
                  <span className="font-mono text-[0.5vw] font-bold px-[0.5vw] py-[0.15vh] rounded-full border border-purple/35 text-purple">4 covariates</span>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-[0.8vw] bg-text/4 border border-text/8 rounded-[0.7vw] p-[1vw]">
              <div className="w-[2.5vw] h-[2.5vw] rounded-[0.5vw] bg-green/8 border border-green/20 flex items-center justify-center font-mono text-[0.6vw] font-black text-green shrink-0">MEAS</div>
              <div>
                <p className="text-[0.9vw] font-bold text-green">Causal Agent</p>
                <p className="text-[0.7vw] text-muted leading-snug">Predicted revenue baseline. Placebo permutation tests. Drift detection. Full 95% credible interval.</p>
                <div className="flex gap-[0.3vw] mt-[0.5vh]">
                  <span className="font-mono text-[0.5vw] font-bold px-[0.5vw] py-[0.15vh] rounded-full border border-green/35 text-green">BSTS</span>
                  <span className="font-mono text-[0.5vw] font-bold px-[0.5vw] py-[0.15vh] rounded-full border border-text/15 text-muted">CausalImpact</span>
                  <span className="font-mono text-[0.5vw] font-bold px-[0.5vw] py-[0.15vh] rounded-full border border-text/15 text-muted">Placebo tests</span>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-[0.8vw] bg-text/4 border border-text/8 rounded-[0.7vw] p-[1vw]">
              <div className="w-[2.5vw] h-[2.5vw] rounded-[0.5vw] bg-amber/8 border border-amber/20 flex items-center justify-center font-mono text-[0.6vw] font-black text-amber shrink-0">POL</div>
              <div>
                <p className="text-[0.9vw] font-bold text-amber">Policy Agent</p>
                <p className="text-[0.7vw] text-muted leading-snug">Causal lift to ARTF intent declarations. Budget simulator with diminishing-returns curve. 3 parallel what-if scenarios.</p>
                <div className="flex gap-[0.3vw] mt-[0.5vh]">
                  <span className="font-mono text-[0.5vw] font-bold px-[0.5vw] py-[0.15vh] rounded-full border border-amber/35 text-amber">ADJUST_DEAL_FLOOR</span>
                  <span className="font-mono text-[0.5vw] font-bold px-[0.5vw] py-[0.15vh] rounded-full border border-amber/35 text-amber">BID_SHADE</span>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-[0.8vw] bg-text/4 border border-text/8 rounded-[0.7vw] p-[1vw]">
              <div className="w-[2.5vw] h-[2.5vw] rounded-[0.5vw] bg-purple/8 border border-purple/20 flex items-center justify-center font-mono text-[0.6vw] font-black text-purple shrink-0">ORC</div>
              <div>
                <p className="text-[0.9vw] font-bold text-purple">Guardrail Agent</p>
                <p className="text-[0.7vw] text-muted leading-snug">CPA/ROAS floors enforced before any mutation. Auto-rollback on confidence degradation. Human approval required.</p>
                <div className="flex gap-[0.3vw] mt-[0.5vh]">
                  <span className="font-mono text-[0.5vw] font-bold px-[0.5vw] py-[0.15vh] rounded-full border border-purple/35 text-purple">Auto-rollback</span>
                  <span className="font-mono text-[0.5vw] font-bold px-[0.5vw] py-[0.15vh] rounded-full border border-text/15 text-muted">Human-in-loop</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col w-[42%] pl-[1vw]">
          <div className="bg-text/5 border border-text/8 rounded-[1vw] p-[1.5vw] h-full flex flex-col justify-between">
            <div className="h-[0.2vh] bg-gradient-to-r from-purple to-purple/30 rounded-full mb-[1.5vh]" />
            <div>
              <p className="text-[1vw] font-bold text-purple mb-[1vh]">ARTF Compliance Layer</p>
              <p className="text-[0.8vw] text-muted leading-relaxed mb-[1.5vh]">
                LIFTLINE is the first production ARTF container for causal measurement. Every agent maps directly to an ARTF role.
              </p>
              <div className="border border-text/8 rounded-[0.5vw] overflow-hidden mb-[1.5vh]">
                <div className="grid grid-cols-2 bg-bg/60 border-b border-text/8">
                  <p className="font-mono text-[0.6vw] font-semibold text-muted uppercase tracking-wider p-[0.6vw]">LIFTLINE</p>
                  <p className="font-mono text-[0.6vw] font-semibold text-muted uppercase tracking-wider p-[0.6vw]">ARTF Concept</p>
                </div>
                <div className="grid grid-cols-2 border-b border-text/5">
                  <p className="text-[0.7vw] text-text p-[0.5vw]">Policy Agent</p>
                  <p className="text-[0.7vw] text-muted p-[0.5vw]">Intent Declaration</p>
                </div>
                <div className="grid grid-cols-2 border-b border-text/5">
                  <p className="text-[0.7vw] text-text p-[0.5vw]">Guardrail Agent</p>
                  <p className="text-[0.7vw] text-muted p-[0.5vw]">Orchestrator Constraints</p>
                </div>
                <div className="grid grid-cols-2 border-b border-text/5">
                  <p className="text-[0.7vw] text-text p-[0.5vw]">Approval Panel</p>
                  <p className="text-[0.7vw] text-muted p-[0.5vw]">Human Checkpoint</p>
                </div>
                <div className="grid grid-cols-2 border-b border-text/5">
                  <p className="text-[0.7vw] text-purple p-[0.5vw]">/mcp endpoint</p>
                  <p className="text-[0.7vw] text-muted p-[0.5vw]">Model Context Protocol</p>
                </div>
                <div className="grid grid-cols-2">
                  <p className="text-[0.7vw] text-purple p-[0.5vw]">Chat widget</p>
                  <p className="text-[0.7vw] text-muted p-[0.5vw]">LLM Orchestration</p>
                </div>
              </div>
            </div>
            <div>
              <div className="w-full h-[0.08vh] bg-text/8 mb-[1vh]" />
              <p className="text-[0.7vw] text-muted leading-relaxed mb-[1vh]">OCI container / OpenRTB 2.6 / MCP endpoint / Kubernetes ready</p>
              <div className="flex flex-wrap gap-[0.3vw]">
                <span className="font-mono text-[0.5vw] font-bold px-[0.5vw] py-[0.15vh] rounded-full border border-purple/35 text-purple">ARTF v1.0</span>
                <span className="font-mono text-[0.5vw] font-bold px-[0.5vw] py-[0.15vh] rounded-full border border-green/35 text-green">OpenRTB 2.6</span>
                <span className="font-mono text-[0.5vw] font-bold px-[0.5vw] py-[0.15vh] rounded-full border border-primary/35 text-primary">OCI</span>
                <span className="font-mono text-[0.5vw] font-bold px-[0.5vw] py-[0.15vh] rounded-full border border-text/15 text-muted">MCP</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
