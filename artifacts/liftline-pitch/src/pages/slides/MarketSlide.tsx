export default function MarketSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-display">
      <div className="absolute bottom-[-10vh] left-[-5vw] w-[30vw] h-[30vw] rounded-full bg-amber/4 blur-[90px]" />
      <div className="relative flex flex-col h-full px-[5vw] py-[5vh]">
        <p className="font-mono text-[0.8vw] tracking-[0.25em] text-accent/60 uppercase mb-[1.5vh]">08 -- Market Opportunity</p>
        <h2 className="text-[2.6vw] font-extrabold tracking-tight leading-[1.05] mb-[2.5vh]">
          $4.2B market &mdash;
          <span className="text-amber ml-[0.3vw]">80% of mid-market unserved</span>
        </h2>

        <div className="grid grid-cols-3 gap-[0.8vw] mb-[2vh]">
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

        <div className="grid grid-cols-2 gap-[1vw]">
          <div>
            <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1vw] mb-[1vh]">
              <div className="border border-text/8 rounded-[0.5vw] overflow-hidden">
                <div className="grid grid-cols-4 bg-bg/60 border-b border-text/8">
                  <p className="font-mono text-[0.55vw] font-semibold text-muted uppercase p-[0.4vw]">Segment</p>
                  <p className="font-mono text-[0.55vw] font-semibold text-muted uppercase p-[0.4vw]">Annual Spend</p>
                  <p className="font-mono text-[0.55vw] font-semibold text-muted uppercase p-[0.4vw]">Current Solution</p>
                  <p className="font-mono text-[0.55vw] font-semibold text-muted uppercase p-[0.4vw]">LIFTLINE fit</p>
                </div>
                <div className="grid grid-cols-4 border-b border-text/5">
                  <p className="text-[0.65vw] text-text p-[0.4vw]">Enterprise (Top 500)</p>
                  <p className="text-[0.65vw] text-muted p-[0.4vw]">$100M+</p>
                  <p className="text-[0.65vw] text-muted p-[0.4vw]">MMM + holdouts</p>
                  <p className="p-[0.4vw]"><span className="font-mono text-[0.5vw] font-bold text-green bg-green/10 border border-green/20 px-[0.3vw] py-[0.1vw] rounded-full">Land &amp; expand</span></p>
                </div>
                <div className="grid grid-cols-4 border-b border-text/5 bg-accent/3">
                  <p className="text-[0.65vw] text-accent font-bold p-[0.4vw]">Mid-large &mdash; ICP</p>
                  <p className="text-[0.65vw] text-accent p-[0.4vw]">$5M&ndash;$100M</p>
                  <p className="text-[0.65vw] text-amber p-[0.4vw]">None / episodic</p>
                  <p className="p-[0.4vw]"><span className="font-mono text-[0.5vw] font-bold text-amber bg-amber/10 border border-amber/20 px-[0.3vw] py-[0.1vw] rounded-full">Blue ocean</span></p>
                </div>
                <div className="grid grid-cols-4 border-b border-text/5">
                  <p className="text-[0.65vw] text-text p-[0.4vw]">SMB</p>
                  <p className="text-[0.65vw] text-muted p-[0.4vw]">&lt;$5M</p>
                  <p className="text-[0.65vw] text-muted p-[0.4vw]">Platform native</p>
                  <p className="p-[0.4vw]"><span className="font-mono text-[0.5vw] font-bold text-muted bg-text/5 border border-text/10 px-[0.3vw] py-[0.1vw] rounded-full">Phase 2</span></p>
                </div>
                <div className="grid grid-cols-4">
                  <p className="text-[0.65vw] text-text p-[0.4vw]">Publishers</p>
                  <p className="text-[0.65vw] text-muted p-[0.4vw]">&mdash;</p>
                  <p className="text-[0.65vw] text-muted p-[0.4vw]">Last-click proof</p>
                  <p className="p-[0.4vw]"><span className="font-mono text-[0.5vw] font-bold text-purple bg-purple/10 border border-purple/20 px-[0.3vw] py-[0.1vw] rounded-full">New use case</span></p>
                </div>
              </div>
            </div>
            <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1vw]">
              <div className="mb-[0.6vh]">
                <div className="flex justify-between mb-[0.3vh]">
                  <p className="text-[0.6vw] text-accent">Mid-market TAM at 10% penetration (long-term)</p>
                  <p className="text-[0.6vw] text-accent font-bold">$120M+</p>
                </div>
                <div className="h-[0.4vh] bg-text/8 rounded-full overflow-hidden">
                  <div className="h-full w-[60%] bg-gradient-to-r from-accent/80 to-accent rounded-full" />
                </div>
              </div>
              <div className="mb-[0.6vh]">
                <div className="flex justify-between mb-[0.3vh]">
                  <p className="text-[0.6vw] text-muted">Enterprise beachhead (Year 3)</p>
                  <p className="text-[0.6vw] text-muted">$40M+</p>
                </div>
                <div className="h-[0.4vh] bg-text/8 rounded-full overflow-hidden">
                  <div className="h-full w-[35%] bg-gradient-to-r from-green/80 to-green rounded-full" />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-[0.3vh]">
                  <p className="text-[0.6vw] text-muted">Publisher vertical (Year 3)</p>
                  <p className="text-[0.6vw] text-muted">$20M+</p>
                </div>
                <div className="h-[0.4vh] bg-text/8 rounded-full overflow-hidden">
                  <div className="h-full w-[20%] bg-gradient-to-r from-amber/80 to-amber rounded-full" />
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
                  <p className="text-[0.65vw] text-muted">$5M&ndash;$100M annual digital ad spend</p>
                </div>
              </div>
              <div className="flex items-start gap-[0.6vw] bg-text/3 border border-text/6 rounded-[0.5vw] p-[0.7vw]">
                <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-green/8 border border-green/20 flex items-center justify-center font-mono text-[0.5vw] font-bold text-green shrink-0">RTL</div>
                <div>
                  <p className="text-[0.8vw] font-bold text-green">Verticals</p>
                  <p className="text-[0.65vw] text-muted">Grocery, fashion, electronics &mdash; high repeat-purchase, seasonal, always-on</p>
                </div>
              </div>
              <div className="flex items-start gap-[0.6vw] bg-text/3 border border-text/6 rounded-[0.5vw] p-[0.7vw]">
                <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-purple/8 border border-purple/20 flex items-center justify-center font-mono text-[0.5vw] font-bold text-purple shrink-0">CFO</div>
                <div>
                  <p className="text-[0.8vw] font-bold text-purple">Pain</p>
                  <p className="text-[0.65vw] text-muted">CFO demanding ROI proof. No holdout budget. No data science team. Criteo/Amazon DSP shows clicks, not causation.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
