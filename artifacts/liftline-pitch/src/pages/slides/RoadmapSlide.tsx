export default function RoadmapSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-display">
      <div className="absolute top-[-10vh] left-[-5vw] w-[25vw] h-[25vw] rounded-full bg-purple/4 blur-[80px]" />
      <div className="absolute bottom-[-10vh] right-[-5vw] w-[25vw] h-[25vw] rounded-full bg-amber/4 blur-[80px]" />
      <div className="relative flex flex-col h-full px-[5vw] py-[5vh]">
        <p className="font-mono text-[0.8vw] tracking-[0.25em] text-accent/60 uppercase mb-[1.5vh]">15 -- Product Roadmap</p>
        <h2 className="text-[2.6vw] font-extrabold tracking-tight leading-[1.05] mb-[2.5vh]">
          From causal measurement to <span className="text-primary">full agentic advertising</span>
        </h2>

        <div className="grid grid-cols-4 gap-[0.8vw] mb-[2vh]">
          <div className="bg-green/3 border border-green/20 rounded-[1vw] p-[1.2vw]">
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
          <div className="bg-text/5 border border-primary/20 rounded-[1vw] p-[1.2vw]">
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
          <div className="bg-text/5 border border-purple/20 rounded-[1vw] p-[1.2vw]">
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
          <div className="bg-amber/3 border border-amber/15 rounded-[1vw] p-[1.2vw]">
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

        <div className="border-l-[0.2vw] border-accent/50 pl-[1.5vw] py-[0.8vh] bg-accent/3 rounded-r-[0.6vw]">
          <p className="text-[0.9vw] text-text/70 italic leading-relaxed">
            "The brand that builds causal measurement muscle in Phase 0 will have the data advantage to run autonomous agentic advertising in Phase 3. The compounding starts on day one."
          </p>
        </div>
      </div>
    </div>
  );
}
