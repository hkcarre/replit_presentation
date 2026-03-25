const base = import.meta.env.BASE_URL;

export default function RoadmapSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-display">
      <div className="absolute top-[-15vh] left-[-10vw] w-[40vw] h-[40vw] rounded-full bg-purple/5 blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-[-15vh] right-[-10vw] w-[40vw] h-[40vw] rounded-full bg-amber/5 blur-[120px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
      <div className="absolute top-[30vh] right-[10vw] w-[20vw] h-[20vw] rounded-full bg-primary/4 blur-[100px] animate-pulse-glow" style={{ animationDelay: "3s" }} />

      <div className="absolute top-0 left-0 w-full h-[0.3vh] animate-gradient-shift" style={{ background: "linear-gradient(90deg, #fe5000, #6357FF, #E84080, #00AEEF, #fe5000)" }} />

      <div className="relative flex flex-col h-full px-[5vw] py-[4vh]">
        <div className="flex items-center justify-between mb-[1.5vh]">
          <p className="font-mono text-[0.8vw] tracking-[0.25em] text-accent/60 uppercase">15 -- Product Roadmap</p>
          <div className="animate-float">
            <img
              src={`${base}hackathon-logo.png`}
              alt="Criteo ACCELERATE Hackathon 2026"
              style={{ height: "5vh", objectFit: "contain" }}
            />
          </div>
        </div>

        <h2 className="text-[2.4vw] font-extrabold tracking-tight leading-[1.05] mb-[2vh]">
          From causal measurement to <span className="bg-gradient-to-r from-primary via-purple to-accent bg-clip-text text-transparent animate-gradient-shift">full agentic advertising</span>
        </h2>

        <div className="grid grid-cols-4 gap-[0.8vw] mb-[1.5vh]">
          <div className="relative bg-green/3 border border-green/20 rounded-[1vw] p-[1.2vw] overflow-hidden">
            <div className="absolute inset-0 overflow-hidden rounded-[1vw]">
              <div className="absolute inset-0 w-[30%] h-full bg-gradient-to-r from-green/10 to-transparent animate-sweep" style={{ animationDelay: "0s" }} />
            </div>
            <div className="relative">
              <div className="h-[0.2vh] bg-gradient-to-r from-green to-green/50 rounded-full mb-[1vh]" />
              <p className="font-mono text-[0.6vw] font-bold text-green uppercase tracking-wider mb-[0.5vh]">Phase 0 / NOW</p>
              <p className="text-[1vw] font-bold text-green mb-[1vh]">Causal Foundation</p>
              <div className="flex flex-col gap-[0.4vh]">
                <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.2vw]">+</span>AI causal inference engine</p>
                <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.2vw]">+</span>4-agent ARTF container</p>
                <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.2vw]">+</span>Conversational AI</p>
                <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.2vw]">+</span>Proactive nudge engine</p>
                <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.2vw]">+</span>Scenario simulation</p>
                <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.2vw]">+</span>Publisher view + MMM</p>
              </div>
              <div className="mt-[1vh] font-mono text-[0.55vw] font-bold text-green uppercase tracking-wider bg-green/8 rounded-[0.3vw] px-[0.5vw] py-[0.3vh] inline-block">LIVE</div>
            </div>
          </div>

          <div className="relative bg-text/5 border border-primary/20 rounded-[1vw] p-[1.2vw] overflow-hidden animate-border-pulse">
            <div className="absolute inset-0 overflow-hidden rounded-[1vw]">
              <div className="absolute inset-0 w-[30%] h-full bg-gradient-to-r from-primary/8 to-transparent animate-sweep" style={{ animationDelay: "1s" }} />
            </div>
            <div className="relative">
              <div className="h-[0.2vh] bg-gradient-to-r from-primary to-primary/50 rounded-full mb-[1vh]" />
              <p className="font-mono text-[0.6vw] font-bold text-primary uppercase tracking-wider mb-[0.5vh]">Phase 1 / Q3 2026</p>
              <p className="text-[1vw] font-bold text-primary mb-[1vh]">Platform and Scale</p>
              <div className="flex flex-col gap-[0.4vh]">
                <p className="text-[0.65vw] text-muted"><span className="text-primary mr-[0.2vw]">-&gt;</span>20 live client deployments</p>
                <p className="text-[0.65vw] text-muted"><span className="text-primary mr-[0.2vw]">-&gt;</span>DSP connectors (Criteo, Amazon)</p>
                <p className="text-[0.65vw] text-muted"><span className="text-primary mr-[0.2vw]">-&gt;</span>SaaS tier + billing</p>
                <p className="text-[0.65vw] text-muted"><span className="text-primary mr-[0.2vw]">-&gt;</span>White-label API for agencies</p>
                <p className="text-[0.65vw] text-muted"><span className="text-primary mr-[0.2vw]">-&gt;</span>Cross-client learning library</p>
                <p className="text-[0.65vw] text-muted"><span className="text-primary mr-[0.2vw]">-&gt;</span>Anomaly detection alerts</p>
              </div>
              <div className="mt-[1vh] font-mono text-[0.55vw] font-bold text-primary uppercase tracking-wider bg-primary/8 border border-primary/15 rounded-[0.3vw] px-[0.5vw] py-[0.3vh] inline-block">IN BUILD</div>
            </div>
          </div>

          <div className="relative bg-text/5 border border-purple/20 rounded-[1vw] p-[1.2vw] overflow-hidden">
            <div className="absolute inset-0 overflow-hidden rounded-[1vw]">
              <div className="absolute inset-0 w-[30%] h-full bg-gradient-to-r from-purple/8 to-transparent animate-sweep" style={{ animationDelay: "2s" }} />
            </div>
            <div className="relative">
              <div className="h-[0.2vh] bg-gradient-to-r from-purple to-purple/50 rounded-full mb-[1vh]" />
              <p className="font-mono text-[0.6vw] font-bold text-purple uppercase tracking-wider mb-[0.5vh]">Phase 2 / Q1 2027</p>
              <p className="text-[1vw] font-bold text-purple mb-[1vh]">Creative Intelligence</p>
              <div className="flex flex-col gap-[0.4vh]">
                <p className="text-[0.65vw] text-muted"><span className="text-purple mr-[0.2vw]">-&gt;</span>Creative lift pre-scoring</p>
                <p className="text-[0.65vw] text-muted"><span className="text-purple mr-[0.2vw]">-&gt;</span>Multi-touch causal attribution</p>
                <p className="text-[0.65vw] text-muted"><span className="text-purple mr-[0.2vw]">-&gt;</span>Audience causal segmentation</p>
                <p className="text-[0.65vw] text-muted"><span className="text-purple mr-[0.2vw]">-&gt;</span>Cross-channel signal fusion</p>
                <p className="text-[0.65vw] text-muted"><span className="text-purple mr-[0.2vw]">-&gt;</span>Competitor spend modelling</p>
                <p className="text-[0.65vw] text-muted"><span className="text-purple mr-[0.2vw]">-&gt;</span>LTV-adjusted lift scoring</p>
              </div>
              <div className="mt-[1vh] font-mono text-[0.55vw] font-bold text-purple uppercase tracking-wider bg-purple/8 border border-purple/15 rounded-[0.3vw] px-[0.5vw] py-[0.3vh] inline-block">PLANNED</div>
            </div>
          </div>

          <div className="relative bg-amber/3 border border-amber/15 rounded-[1vw] p-[1.2vw] overflow-hidden">
            <div className="absolute inset-0 overflow-hidden rounded-[1vw]">
              <div className="absolute inset-0 w-[30%] h-full bg-gradient-to-r from-amber/8 to-transparent animate-sweep" style={{ animationDelay: "3s" }} />
            </div>
            <div className="relative">
              <div className="h-[0.2vh] bg-gradient-to-r from-amber to-amber/50 rounded-full mb-[1vh]" />
              <p className="font-mono text-[0.6vw] font-bold text-amber uppercase tracking-wider mb-[0.5vh]">Phase 3 / 2028</p>
              <p className="text-[1vw] font-bold text-amber mb-[1vh]">Full Agentic Advertising</p>
              <div className="flex flex-col gap-[0.4vh]">
                <p className="text-[0.65vw] text-muted"><span className="text-amber mr-[0.2vw]">-&gt;</span>Autonomous budget execution</p>
                <p className="text-[0.65vw] text-muted"><span className="text-amber mr-[0.2vw]">-&gt;</span>Causal-driven creative selection</p>
                <p className="text-[0.65vw] text-muted"><span className="text-amber mr-[0.2vw]">-&gt;</span>Multi-agent bid orchestration</p>
                <p className="text-[0.65vw] text-muted"><span className="text-amber mr-[0.2vw]">-&gt;</span>Closed-loop ARTF policy chains</p>
                <p className="text-[0.65vw] text-muted"><span className="text-amber mr-[0.2vw]">-&gt;</span>Causal fraud detection</p>
                <p className="text-[0.65vw] text-muted"><span className="text-amber mr-[0.2vw]">-&gt;</span>Brand safety causal audit</p>
              </div>
              <div className="mt-[1vh] font-mono text-[0.55vw] font-bold text-amber uppercase tracking-wider bg-amber/8 border border-amber/15 rounded-[0.3vw] px-[0.5vw] py-[0.3vh] inline-block">VISION</div>
            </div>
          </div>
        </div>

        <div className="relative border-l-[0.2vw] border-accent/50 pl-[1.5vw] py-[0.8vh] bg-accent/3 rounded-r-[0.6vw] overflow-hidden">
          <div className="absolute inset-0 w-[20%] h-full bg-gradient-to-r from-accent/5 to-transparent animate-sweep" style={{ animationDelay: "0.5s" }} />
          <p className="relative text-[0.9vw] text-text/70 italic leading-relaxed">
            "The brand that builds causal measurement muscle in Phase 0 will have the data advantage to run autonomous agentic advertising in Phase 3. The compounding starts on day one."
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-[0.3vh] animate-gradient-shift" style={{ background: "linear-gradient(90deg, #00AEEF, #6357FF, #E84080, #fe5000, #00AEEF)" }} />
    </div>
  );
}
