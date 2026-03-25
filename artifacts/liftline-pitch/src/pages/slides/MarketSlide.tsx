export default function MarketSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-display">
      <div className="absolute bottom-[-10vh] left-[-5vw] w-[30vw] h-[30vw] rounded-full bg-amber/4 blur-[90px]" />
      <div className="relative flex flex-col h-full px-[5vw] py-[5vh]">
        <p className="font-mono text-[0.8vw] tracking-[0.25em] text-accent/60 uppercase mb-[1.5vh]">07 -- Market and Business</p>
        <h2 className="text-[2.6vw] font-extrabold tracking-tight leading-[1.05] mb-[2.5vh]">
          $4.2B market --
          <span className="text-amber ml-[0.3vw]">80% of mid-market unserved</span>
        </h2>

        <div className="flex gap-[1vw] mb-[2vh]">
          <div className="grid grid-cols-3 gap-[0.8vw] flex-1">
            <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1vw] text-center">
              <div className="h-[0.2vh] bg-gradient-to-r from-accent to-accent/30 rounded-full mb-[1.2vh]" />
              <p className="text-[2.5vw] font-black text-accent leading-none">$4.2B</p>
              <p className="font-mono text-[0.55vw] text-muted uppercase tracking-wider mt-[0.5vh]">Ad measurement market today</p>
              <p className="font-mono text-[0.45vw] text-muted/30 italic mt-[0.3vh]">MarketsandMarkets 2024</p>
            </div>
            <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1vw] text-center">
              <div className="h-[0.2vh] bg-gradient-to-r from-green to-green/30 rounded-full mb-[1.2vh]" />
              <p className="text-[2.5vw] font-black text-green leading-none">$11.2B</p>
              <p className="font-mono text-[0.55vw] text-muted uppercase tracking-wider mt-[0.5vh]">Projected 2029 / 21.7% CAGR</p>
              <p className="font-mono text-[0.45vw] text-muted/30 italic mt-[0.3vh]">MarketsandMarkets 2024</p>
            </div>
            <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1vw] text-center">
              <div className="h-[0.2vh] bg-gradient-to-r from-amber to-amber/30 rounded-full mb-[1.2vh]" />
              <p className="text-[2.5vw] font-black text-amber leading-none">~80%</p>
              <p className="font-mono text-[0.55vw] text-muted uppercase tracking-wider mt-[0.5vh]">Mid-market with zero measurement</p>
              <p className="font-mono text-[0.45vw] text-muted/30 italic mt-[0.3vh]">Forrester B2B Survey 2023</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-[1vw]">
          <div>
            <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1vw] mb-[1vh]">
              <p className="text-[0.9vw] font-bold text-primary mb-[0.8vh]">Three revenue streams</p>
              <div className="grid grid-cols-3 gap-[0.6vw]">
                <div className="bg-text/4 border border-text/6 rounded-[0.5vw] p-[0.7vw] text-center">
                  <p className="text-[0.7vw] font-bold text-primary mb-[0.3vh]">SaaS Core</p>
                  <p className="text-[1.8vw] font-black text-primary leading-none my-[0.3vh]">$2K-$15K</p>
                  <p className="text-[0.55vw] text-muted">per month per client</p>
                </div>
                <div className="bg-text/4 border border-text/6 rounded-[0.5vw] p-[0.7vw] text-center">
                  <p className="text-[0.7vw] font-bold text-green mb-[0.3vh]">% of Spend</p>
                  <p className="text-[1.8vw] font-black text-green leading-none my-[0.3vh]">0.1-0.3%</p>
                  <p className="text-[0.55vw] text-muted">of optimised spend</p>
                </div>
                <div className="bg-text/4 border border-text/6 rounded-[0.5vw] p-[0.7vw] text-center">
                  <p className="text-[0.7vw] font-bold text-amber mb-[0.3vh]">Insights API</p>
                  <p className="text-[1.8vw] font-black text-amber leading-none my-[0.3vh]">Ent.</p>
                  <p className="text-[0.55vw] text-muted">high ACV licensing</p>
                </div>
              </div>
            </div>
            <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1vw]">
              <p className="text-[0.9vw] font-bold text-green mb-[0.8vh]">Unit economics -- illustrative</p>
              <div className="border border-text/8 rounded-[0.5vw] overflow-hidden">
                <div className="grid grid-cols-4 bg-bg/60 border-b border-text/8">
                  <p className="font-mono text-[0.55vw] font-semibold text-muted uppercase p-[0.4vw]">Metric</p>
                  <p className="font-mono text-[0.55vw] font-semibold text-muted uppercase p-[0.4vw]">Year 1</p>
                  <p className="font-mono text-[0.55vw] font-semibold text-muted uppercase p-[0.4vw]">Year 2</p>
                  <p className="font-mono text-[0.55vw] font-semibold text-muted uppercase p-[0.4vw]">Year 3</p>
                </div>
                <div className="grid grid-cols-4 border-b border-text/5">
                  <p className="text-[0.65vw] text-text p-[0.4vw]">Active clients</p>
                  <p className="text-[0.65vw] text-muted p-[0.4vw]">8</p>
                  <p className="text-[0.65vw] text-muted p-[0.4vw]">30</p>
                  <p className="text-[0.65vw] text-muted p-[0.4vw]">100</p>
                </div>
                <div className="grid grid-cols-4 border-b border-text/5">
                  <p className="text-[0.65vw] text-text p-[0.4vw]">Avg MRR / client</p>
                  <p className="text-[0.65vw] text-accent p-[0.4vw]">$5,000</p>
                  <p className="text-[0.65vw] text-accent p-[0.4vw]">$7,000</p>
                  <p className="text-[0.65vw] text-accent p-[0.4vw]">$9,000</p>
                </div>
                <div className="grid grid-cols-4 border-b border-text/5">
                  <p className="text-[0.65vw] text-text font-bold p-[0.4vw]">ARR</p>
                  <p className="text-[0.65vw] text-green font-bold p-[0.4vw]">$480K</p>
                  <p className="text-[0.65vw] text-green font-bold p-[0.4vw]">$2.5M</p>
                  <p className="text-[0.65vw] text-green font-bold p-[0.4vw]">$10.8M</p>
                </div>
                <div className="grid grid-cols-4">
                  <p className="text-[0.65vw] text-text p-[0.4vw]">Gross margin</p>
                  <p className="text-[0.65vw] text-muted p-[0.4vw]">65%</p>
                  <p className="text-[0.65vw] text-muted p-[0.4vw]">72%</p>
                  <p className="text-[0.65vw] text-green font-bold p-[0.4vw]">78%</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1.3vw]">
            <div className="h-[0.2vh] bg-gradient-to-r from-amber to-amber/30 rounded-full mb-[1.2vh]" />
            <p className="text-[1vw] font-bold text-amber mb-[1.2vh]">Ideal Customer Profile</p>
            <div className="flex flex-col gap-[0.8vh]">
              <div className="flex items-start gap-[0.6vw] bg-text/3 border border-text/6 rounded-[0.5vw] p-[0.7vw]">
                <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-amber/8 border border-amber/20 flex items-center justify-center font-mono text-[0.5vw] font-bold text-amber shrink-0">CMO</div>
                <div>
                  <p className="text-[0.8vw] font-bold text-amber">Role</p>
                  <p className="text-[0.65vw] text-muted">CMO or VP Performance Marketing at a Performance Media advertiser</p>
                </div>
              </div>
              <div className="flex items-start gap-[0.6vw] bg-text/3 border border-text/6 rounded-[0.5vw] p-[0.7vw]">
                <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-primary/8 border border-primary/20 flex items-center justify-center font-mono text-[0.5vw] font-bold text-primary shrink-0">$$$</div>
                <div>
                  <p className="text-[0.8vw] font-bold text-primary">Spend</p>
                  <p className="text-[0.65vw] text-muted">$5M-$100M annual digital ad spend</p>
                </div>
              </div>
              <div className="flex items-start gap-[0.6vw] bg-text/3 border border-text/6 rounded-[0.5vw] p-[0.7vw]">
                <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-green/8 border border-green/20 flex items-center justify-center font-mono text-[0.5vw] font-bold text-green shrink-0">RTL</div>
                <div>
                  <p className="text-[0.8vw] font-bold text-green">Verticals</p>
                  <p className="text-[0.65vw] text-muted">Grocery, fashion, electronics -- high repeat-purchase, always-on</p>
                </div>
              </div>
              <div className="flex items-start gap-[0.6vw] bg-text/3 border border-text/6 rounded-[0.5vw] p-[0.7vw]">
                <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-purple/8 border border-purple/20 flex items-center justify-center font-mono text-[0.5vw] font-bold text-purple shrink-0">CFO</div>
                <div>
                  <p className="text-[0.8vw] font-bold text-purple">Pain</p>
                  <p className="text-[0.65vw] text-muted">CFO demanding ROI proof. No holdout budget. No data science team.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
