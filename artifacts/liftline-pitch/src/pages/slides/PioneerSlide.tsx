export default function PioneerSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-display">
      <div className="absolute top-[-8vh] right-[-5vw] w-[25vw] h-[25vw] rounded-full bg-green/4 blur-[80px]" />
      <div className="relative flex flex-col h-full px-[5vw] py-[5vh]">
        <p className="font-mono text-[0.8vw] tracking-[0.25em] text-accent/60 uppercase mb-[1.5vh]">14 -- Pioneer Roadmap &middot; April&ndash;May 2026</p>
        <h2 className="text-[2.6vw] font-extrabold tracking-tight leading-[1.05] mb-[2.5vh]">
          60 days from <span className="text-green">LOI to first live ARTF loop</span>
        </h2>

        <div className="grid grid-cols-2 gap-[1vw] mb-[2vh]">
          <div className="bg-text/5 border border-accent/20 rounded-[0.8vw] p-[1.2vw]">
            <div className="h-[0.2vh] bg-gradient-to-r from-accent/30 to-accent rounded-full mb-[1.2vh]" />
            <p className="font-mono text-[0.5vw] font-extrabold uppercase tracking-[0.2em] text-accent mb-[0.3vh]">Month 1 &middot; April 2026</p>
            <p className="text-[1.4vw] font-black text-accent mb-[1.2vh] tracking-tight">Foundation</p>

            <div className="border-l-[2px] border-accent/25 pl-[0.8vw] mb-[1.2vh]">
              <p className="font-mono text-[0.5vw] font-extrabold uppercase tracking-[0.1em] text-accent/60 mb-[0.5vh]">Weeks 1&ndash;2 &middot; Platform</p>
              <div className="flex flex-col gap-[0.3vh]">
                <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> Production hardening + security audit</p>
                <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> ARTF v1.0 compliance certification</p>
                <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> Beta onboarding infrastructure deployed</p>
                <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> Criteo OAuth connector validated</p>
              </div>
            </div>

            <div className="border-l-[2px] border-accent/50 pl-[0.8vw] mb-[1.2vh]">
              <p className="font-mono text-[0.5vw] font-extrabold uppercase tracking-[0.1em] text-accent mb-[0.5vh]">Weeks 3&ndash;4 &middot; Client Onboarding</p>
              <div className="flex flex-col gap-[0.3vh]">
                <p className="text-[0.65vw] text-muted"><span className="text-accent mr-[0.3vw]">&rarr;</span> 5 beta client calls initiated</p>
                <p className="text-[0.65vw] text-muted"><span className="text-accent mr-[0.3vw]">&rarr;</span> Priority: Grocery &middot; Fashion &middot; Electronics</p>
                <p className="text-[0.65vw] text-muted"><span className="text-accent mr-[0.3vw]">&rarr;</span> All sourced from Criteo active client base</p>
                <p className="text-[0.65vw] text-muted"><span className="text-accent mr-[0.3vw]">&rarr;</span> LOI template signed &middot; data access granted</p>
              </div>
            </div>

            <div className="bg-accent/5 border border-accent/15 rounded-[0.5vw] p-[0.6vw]">
              <p className="font-mono text-[0.5vw] font-bold text-accent uppercase tracking-[0.1em] mb-[0.2vh]">Apr 30 Target</p>
              <p className="text-[0.7vw] text-text font-bold">5 LOIs signed &middot; 3 data connections live &middot; ARTF certified</p>
            </div>
          </div>

          <div className="bg-text/5 border border-green/20 rounded-[0.8vw] p-[1.2vw]">
            <div className="h-[0.2vh] bg-gradient-to-r from-green/30 to-green rounded-full mb-[1.2vh]" />
            <p className="font-mono text-[0.5vw] font-extrabold uppercase tracking-[0.2em] text-green mb-[0.3vh]">Month 2 &middot; May 2026</p>
            <p className="text-[1.4vw] font-black text-green mb-[1.2vh] tracking-tight">First Light</p>

            <div className="border-l-[2px] border-green/25 pl-[0.8vw] mb-[1.2vh]">
              <p className="font-mono text-[0.5vw] font-extrabold uppercase tracking-[0.1em] text-green/60 mb-[0.5vh]">Weeks 1&ndash;2 &middot; Go Live</p>
              <div className="flex flex-col gap-[0.3vh]">
                <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&rarr;</span> Client 1 live on real campaign data (Week 1)</p>
                <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&rarr;</span> Clients 2 &amp; 3 live (Week 2)</p>
                <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&rarr;</span> First causal lift estimates generated</p>
                <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&rarr;</span> ARTF loop running in production</p>
              </div>
            </div>

            <div className="border-l-[2px] border-green/50 pl-[0.8vw] mb-[1.2vh]">
              <p className="font-mono text-[0.5vw] font-extrabold uppercase tracking-[0.1em] text-green mb-[0.5vh]">Weeks 3&ndash;4 &middot; Pioneer Reports</p>
              <div className="flex flex-col gap-[0.3vh]">
                <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> Full causal lift reports delivered</p>
                <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> First human-approved AI recommendation executed</p>
                <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> Bid stream updated via ARTF intent declaration</p>
                <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> Feedback loop with founding partners initiated</p>
              </div>
            </div>

            <div className="bg-green/5 border border-green/15 rounded-[0.5vw] p-[0.6vw]">
              <p className="font-mono text-[0.5vw] font-bold text-green uppercase tracking-[0.1em] mb-[0.2vh]">May 31 Target</p>
              <p className="text-[0.7vw] text-text font-bold">3 active PoCs &middot; First $4,500 MRR &middot; First ARTF bid executed</p>
            </div>
          </div>
        </div>

        <p className="font-mono text-[0.5vw] font-extrabold uppercase tracking-[0.2em] text-muted/30 mb-[0.8vh]">Target Pioneer Profile &mdash; Criteo Performance Media Client Base</p>
        <div className="grid grid-cols-3 gap-[0.8vw]">
          <div className="bg-text/5 border border-accent/15 rounded-[0.6vw] p-[0.8vw]">
            <p className="text-[0.8vw] font-bold text-accent mb-[0.4vh]">Grocery Retailer</p>
            <p className="text-[0.6vw] text-muted leading-relaxed mb-[0.6vh]">Always-on, high frequency, seasonal peaks. 12+ months continuous Criteo data. Currently paying for geo-holdout studies 3x/year.</p>
            <div className="flex flex-col gap-[0.2vh]">
              <p className="text-[0.6vw] text-muted"><span className="text-accent">&middot;</span> $50M+ annual ad spend</p>
              <p className="text-[0.6vw] text-muted"><span className="text-accent">&middot;</span> Criteo Commerce Grid active</p>
              <p className="text-[0.6vw] text-muted"><span className="text-accent">&middot;</span> Multi-market (EU + US)</p>
            </div>
          </div>
          <div className="bg-text/5 border border-green/15 rounded-[0.6vw] p-[0.8vw]">
            <p className="text-[0.8vw] font-bold text-green mb-[0.4vh]">Fashion Brand</p>
            <p className="text-[0.6vw] text-muted leading-relaxed mb-[0.6vh]">Cross-border, high creative velocity, seasonal. Multiple markets on Criteo. Needs causal lift by market and creative variant.</p>
            <div className="flex flex-col gap-[0.2vh]">
              <p className="text-[0.6vw] text-muted"><span className="text-green">&middot;</span> $30M&ndash;$80M ad spend</p>
              <p className="text-[0.6vw] text-muted"><span className="text-green">&middot;</span> Amazon DSP + Criteo dual</p>
              <p className="text-[0.6vw] text-muted"><span className="text-green">&middot;</span> 5+ markets active</p>
            </div>
          </div>
          <div className="bg-text/5 border border-amber/15 rounded-[0.6vw] p-[0.8vw]">
            <p className="text-[0.8vw] font-bold text-amber mb-[0.4vh]">Electronics Advertiser</p>
            <p className="text-[0.6vw] text-muted leading-relaxed mb-[0.6vh]">High AOV, long purchase cycle, macro-sensitive. MMM and causal measurement strongly complementary. CFO-mandated ROI proof.</p>
            <div className="flex flex-col gap-[0.2vh]">
              <p className="text-[0.6vw] text-muted"><span className="text-amber">&middot;</span> $40M&ndash;$120M ad spend</p>
              <p className="text-[0.6vw] text-muted"><span className="text-amber">&middot;</span> Performance Media heavy</p>
              <p className="text-[0.6vw] text-muted"><span className="text-amber">&middot;</span> CFO-mandated ROI proof</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
