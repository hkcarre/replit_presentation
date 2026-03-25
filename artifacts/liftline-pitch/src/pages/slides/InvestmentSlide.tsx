export default function InvestmentSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-display">
      <div className="absolute top-[-10vh] right-[-8vw] w-[35vw] h-[35vw] rounded-full bg-green/4 blur-[100px]" />
      <div className="relative flex flex-col h-full px-[5vw] py-[5vh]">
        <p className="font-mono text-[0.8vw] tracking-[0.25em] text-accent/60 uppercase mb-[1.5vh]">08 -- Investment Case</p>

        <div className="text-center mb-[2vh]">
          <p className="font-mono text-[0.65vw] font-bold text-muted uppercase tracking-[0.15em] mb-[0.5vh]">Incremental investment required</p>
          <p className="text-[5vw] font-black leading-none bg-gradient-to-r from-text via-text to-accent bg-clip-text text-transparent">
            E370K / Year 1
          </p>
          <p className="text-[0.9vw] text-muted mt-[0.5vh]">Total incremental cost -- built on existing Criteo infrastructure, data pipelines, and client relationships</p>
        </div>

        <div className="grid grid-cols-3 gap-[1vw] mb-[2vh]">
          <div className="bg-text/5 border border-text/8 rounded-[1vw] p-[1.3vw] text-center">
            <div className="h-[0.2vh] bg-gradient-to-r from-green to-green/30 rounded-full mb-[1.2vh]" />
            <p className="text-[2.2vw] font-black text-green leading-none mb-[0.5vh]">E300K</p>
            <p className="text-[0.85vw] font-bold text-green mb-[0.5vh]">2 FTE Engineering</p>
            <p className="text-[0.7vw] text-muted leading-relaxed">1 Senior ML Engineer + 1 Full-Stack. 12 months, fully loaded.</p>
            <div className="mt-[1vh] font-mono text-[0.55vw] text-green/50 bg-green/5 border border-green/12 rounded-[0.3vw] px-[0.5vw] py-[0.3vh] inline-block">Uses existing Criteo hiring</div>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[1vw] p-[1.3vw] text-center">
            <div className="h-[0.2vh] bg-gradient-to-r from-accent to-accent/30 rounded-full mb-[1.2vh]" />
            <p className="text-[2.2vw] font-black text-accent leading-none mb-[0.5vh]">E54K</p>
            <p className="text-[0.85vw] font-bold text-accent mb-[0.5vh]">Cloud and APIs</p>
            <p className="text-[0.7vw] text-muted leading-relaxed">~E2K/mo compute (10 clients) on existing GCP. E6K/yr external APIs.</p>
            <div className="mt-[1vh] font-mono text-[0.55vw] text-accent/50 bg-accent/5 border border-accent/12 rounded-[0.3vw] px-[0.5vw] py-[0.3vh] inline-block">Incremental on committed spend</div>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[1vw] p-[1.3vw] text-center">
            <div className="h-[0.2vh] bg-gradient-to-r from-amber to-amber/30 rounded-full mb-[1.2vh]" />
            <p className="text-[2.2vw] font-black text-amber leading-none mb-[0.5vh]">E40K</p>
            <p className="text-[0.85vw] font-bold text-amber mb-[0.5vh]">ARTF Certification</p>
            <p className="text-[0.7vw] text-muted leading-relaxed">IAB Tech Lab compliance audit. One-time cost, Year 1 only.</p>
            <div className="mt-[1vh] font-mono text-[0.55vw] text-amber/50 bg-amber/5 border border-amber/12 rounded-[0.3vw] px-[0.5vw] py-[0.3vh] inline-block">One-time / Year 1 only</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-[1vw]">
          <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1.2vw]">
            <div className="h-[0.2vh] bg-gradient-to-r from-green to-green/30 rounded-full mb-[1.2vh]" />
            <p className="text-[0.9vw] font-bold text-green mb-[1vh]">Why the ROI is compelling for Criteo</p>
            <div className="flex flex-col gap-[0.6vh]">
              <p className="text-[0.75vw] text-text"><span className="text-green font-bold mr-[0.3vw]">+</span>Zero sales cost on first 5 clients -- existing relationships</p>
              <p className="text-[0.75vw] text-text"><span className="text-green font-bold mr-[0.3vw]">+</span>Data already exists -- Criteo event streams are the training set</p>
              <p className="text-[0.75vw] text-text"><span className="text-green font-bold mr-[0.3vw]">+</span>E300K ARR by end of Year 1 -- 5 pilots x E5K MRR</p>
              <p className="text-[0.75vw] text-text"><span className="text-green font-bold mr-[0.3vw]">+</span>E1.7M ARR by Year 2 -- 20 clients x E7K MRR</p>
              <p className="text-[0.75vw] text-text"><span className="text-green font-bold mr-[0.3vw]">+</span>Differentiates Criteo vs Amazon DSP -- neutral causal proof</p>
            </div>
          </div>
          <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1.2vw]">
            <div className="h-[0.2vh] bg-gradient-to-r from-primary to-primary/30 rounded-full mb-[1.2vh]" />
            <p className="text-[0.9vw] font-bold text-primary mb-[0.8vh]">Year 1 economics</p>
            <div className="border border-text/8 rounded-[0.5vw] overflow-hidden">
              <div className="grid grid-cols-3 bg-bg/60 border-b border-text/8">
                <p className="font-mono text-[0.5vw] font-semibold text-muted uppercase p-[0.4vw]">Item</p>
                <p className="font-mono text-[0.5vw] font-semibold text-muted uppercase p-[0.4vw]">Cost</p>
                <p className="font-mono text-[0.5vw] font-semibold text-muted uppercase p-[0.4vw]">Note</p>
              </div>
              <div className="grid grid-cols-3 border-b border-text/5">
                <p className="text-[0.6vw] text-text p-[0.35vw]">2 FTE</p>
                <p className="text-[0.6vw] text-red p-[0.35vw]">E300K</p>
                <p className="text-[0.6vw] text-muted p-[0.35vw]">12 months</p>
              </div>
              <div className="grid grid-cols-3 border-b border-text/5">
                <p className="text-[0.6vw] text-text p-[0.35vw]">Cloud + APIs</p>
                <p className="text-[0.6vw] text-red p-[0.35vw]">E30K</p>
                <p className="text-[0.6vw] text-muted p-[0.35vw]">Incremental</p>
              </div>
              <div className="grid grid-cols-3 border-b border-text/5">
                <p className="text-[0.6vw] text-text p-[0.35vw]">ARTF cert</p>
                <p className="text-[0.6vw] text-red p-[0.35vw]">E40K</p>
                <p className="text-[0.6vw] text-muted p-[0.35vw]">One-time</p>
              </div>
              <div className="grid grid-cols-3 border-b border-text/5">
                <p className="text-[0.6vw] text-red font-bold p-[0.35vw]">Total</p>
                <p className="text-[0.6vw] text-red font-bold p-[0.35vw]">E370K</p>
                <p className="text-[0.6vw] text-muted p-[0.35vw]">Year 1</p>
              </div>
              <div className="grid grid-cols-3">
                <p className="text-[0.6vw] text-green font-bold p-[0.35vw]">Payback</p>
                <p className="text-[0.6vw] text-green font-bold p-[0.35vw] col-span-2">&lt; 18 months on revenue alone</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
