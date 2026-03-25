export default function BusinessModelSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-display">
      <div className="absolute bottom-[-10vh] right-[-5vw] w-[25vw] h-[25vw] rounded-full bg-green/4 blur-[80px]" />
      <div className="relative flex flex-col h-full px-[5vw] py-[5vh]">
        <p className="font-mono text-[0.8vw] tracking-[0.25em] text-accent/60 uppercase mb-[1.5vh]">09 -- Business Model</p>
        <h2 className="text-[2.6vw] font-extrabold tracking-tight leading-[1.05] mb-[2.5vh]">
          Three aligned revenue streams, <span className="text-green">one platform</span>
        </h2>

        <div className="grid grid-cols-3 gap-[0.8vw] mb-[2vh]">
          <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1.2vw]">
            <div className="h-[0.2vh] bg-gradient-to-r from-accent to-accent/30 rounded-full mb-[1.2vh]" />
            <p className="text-[0.9vw] font-bold text-primary mb-[0.5vh]">SaaS Core</p>
            <div className="h-[1px] bg-accent/10 my-[0.8vh]" />
            <p className="text-[0.7vw] text-muted leading-relaxed mb-[1vh]">Monthly platform access. Tiered by active campaigns, markets, and agent API calls. Predictable. High-margin.</p>
            <p className="text-[2.2vw] font-black text-accent leading-none">$2K&ndash;$15K</p>
            <p className="text-[0.55vw] text-muted mt-[0.3vh]">per month per client</p>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1.2vw]">
            <div className="h-[0.2vh] bg-gradient-to-r from-green to-green/30 rounded-full mb-[1.2vh]" />
            <p className="text-[0.9vw] font-bold text-green mb-[0.5vh]">% of Optimised Spend</p>
            <div className="h-[1px] bg-green/10 my-[0.8vh]" />
            <p className="text-[0.7vw] text-muted leading-relaxed mb-[1vh]">Performance fee on spend optimized via LIFTLINE recommendations. We earn more only when client incremental revenue grows.</p>
            <p className="text-[2.2vw] font-black text-green leading-none">0.1&ndash;0.3%</p>
            <p className="text-[0.55vw] text-muted mt-[0.3vh]">of optimised spend</p>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1.2vw]">
            <div className="h-[0.2vh] bg-gradient-to-r from-amber to-amber/30 rounded-full mb-[1.2vh]" />
            <p className="text-[0.9vw] font-bold text-amber mb-[0.5vh]">Insights API</p>
            <div className="h-[1px] bg-amber/10 my-[0.8vh]" />
            <p className="text-[0.7vw] text-muted leading-relaxed mb-[1vh]">White-label causal engine for agencies, DSPs, and Performance Media networks. Enterprise ACV. ARTF-certified integration partner.</p>
            <p className="text-[2.2vw] font-black text-amber leading-none">Enterprise</p>
            <p className="text-[0.55vw] text-muted mt-[0.3vh]">licensing &middot; high ACV</p>
          </div>
        </div>

        <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1.2vw]">
          <div className="h-[0.2vh] bg-gradient-to-r from-green to-green/30 rounded-full mb-[1.2vh]" />
          <p className="text-[1vw] font-bold text-text mb-[1.2vh]">Unit economics &mdash; illustrative</p>
          <div className="border border-text/8 rounded-[0.5vw] overflow-hidden">
            <div className="grid grid-cols-5 bg-bg/60 border-b border-text/8">
              <p className="font-mono text-[0.6vw] font-semibold text-muted uppercase p-[0.5vw]">Metric</p>
              <p className="font-mono text-[0.6vw] font-semibold text-muted uppercase p-[0.5vw]">Year 1</p>
              <p className="font-mono text-[0.6vw] font-semibold text-muted uppercase p-[0.5vw]">Year 2</p>
              <p className="font-mono text-[0.6vw] font-semibold text-muted uppercase p-[0.5vw]">Year 3</p>
              <p className="font-mono text-[0.6vw] font-semibold text-muted uppercase p-[0.5vw]">Notes</p>
            </div>
            <div className="grid grid-cols-5 border-b border-text/5">
              <p className="text-[0.7vw] text-text p-[0.5vw]">Active clients</p>
              <p className="text-[0.7vw] text-muted p-[0.5vw]">8</p>
              <p className="text-[0.7vw] text-muted p-[0.5vw]">30</p>
              <p className="text-[0.7vw] text-muted p-[0.5vw]">100</p>
              <p className="text-[0.7vw] text-muted/50 p-[0.5vw]"></p>
            </div>
            <div className="grid grid-cols-5 border-b border-text/5">
              <p className="text-[0.7vw] text-text p-[0.5vw]">Avg. MRR / client</p>
              <p className="text-[0.7vw] text-accent p-[0.5vw]">$5,000</p>
              <p className="text-[0.7vw] text-accent p-[0.5vw]">$7,000</p>
              <p className="text-[0.7vw] text-accent p-[0.5vw]">$9,000</p>
              <p className="text-[0.7vw] text-muted/50 p-[0.5vw]"></p>
            </div>
            <div className="grid grid-cols-5 border-b border-text/5">
              <p className="text-[0.7vw] text-text font-bold p-[0.5vw]">ARR</p>
              <p className="text-[0.7vw] text-green font-bold p-[0.5vw]">$480K</p>
              <p className="text-[0.7vw] text-green font-bold p-[0.5vw]">$2.5M</p>
              <p className="text-[0.7vw] text-green font-bold p-[0.5vw]">$10.8M</p>
              <p className="text-[0.7vw] text-muted/50 p-[0.5vw]"></p>
            </div>
            <div className="grid grid-cols-5 border-b border-text/5">
              <p className="text-[0.7vw] text-text p-[0.5vw]">Gross margin</p>
              <p className="text-[0.7vw] text-muted p-[0.5vw]">65%</p>
              <p className="text-[0.7vw] text-muted p-[0.5vw]">72%</p>
              <p className="text-[0.7vw] text-green font-bold p-[0.5vw]">78%</p>
              <p className="text-[0.7vw] text-muted/50 p-[0.5vw]"></p>
            </div>
            <div className="grid grid-cols-5">
              <p className="text-[0.7vw] text-text p-[0.5vw]">Marginal cost / new campaign</p>
              <p className="text-[0.7vw] text-green p-[0.5vw] col-span-4">Near zero &mdash; compute is BSTS inference, not LLM training</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
