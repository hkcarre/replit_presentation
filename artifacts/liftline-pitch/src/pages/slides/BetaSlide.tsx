export default function BetaSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-display">
      <div className="absolute bottom-[-10vh] left-[-5vw] w-[30vw] h-[30vw] rounded-full bg-accent/4 blur-[90px]" />
      <div className="relative flex flex-col h-full px-[5vw] py-[5vh]">
        <p className="font-mono text-[0.8vw] tracking-[0.25em] text-accent/60 uppercase mb-[1.5vh]">13 -- Beta Program</p>
        <h2 className="text-[2.6vw] font-extrabold tracking-tight leading-[1.05] mb-[2vh]">
          <span className="text-primary">10 founding partnerships</span> &mdash; $1,500/mo PoC
        </h2>

        <div className="grid grid-cols-2 gap-[1vw] mb-[1.5vh]">
          <div>
            <div className="bg-gradient-to-br from-[rgba(22,5,0,0.95)] to-[rgba(8,6,22,0.9)] border border-accent/30 rounded-[0.8vw] p-[1.2vw] mb-[1vh]">
              <div className="h-[0.2vh] bg-gradient-to-r from-accent to-accent/30 rounded-full mb-[1.2vh]" />
              <p className="font-mono text-[0.55vw] font-extrabold uppercase tracking-[0.15em] text-accent mb-[0.5vh]">90-Day Proof of Concept</p>
              <p className="text-[3vw] font-black leading-none bg-gradient-to-r from-white to-accent bg-clip-text text-transparent mb-[0.3vh]">$1,500</p>
              <p className="text-[0.7vw] text-muted mb-[1.2vh]">per month &middot; 3-month minimum &middot; <span className="text-green font-bold">vs $5K&ndash;$15K standard</span></p>
              <div className="h-[1px] bg-accent/10 my-[0.8vh]" />
              <div className="flex flex-col gap-[0.4vh]">
                <p className="text-[0.7vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> Full 4-agent ARTF container activated on your data</p>
                <p className="text-[0.7vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> 90-day causal lift report with credible intervals</p>
                <p className="text-[0.7vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> Conversational AI access &mdash; unlimited queries</p>
                <p className="text-[0.7vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> Proactive nudge engine live</p>
                <p className="text-[0.7vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> Dedicated onboarding in 48 hours</p>
                <p className="text-[0.7vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> Convert to Year 1 SaaS at <span className="text-amber font-bold">50% off, locked 24 months</span></p>
              </div>
            </div>
            <div className="bg-text/5 border border-green/20 rounded-[0.8vw] p-[1vw]">
              <div className="h-[0.2vh] bg-gradient-to-r from-green to-green/30 rounded-full mb-[1vh]" />
              <p className="text-[0.8vw] font-bold text-green mb-[0.6vh]">Slots remaining</p>
              <div className="mb-[0.5vh]">
                <div className="flex justify-between mb-[0.3vh]">
                  <p className="text-[0.6vw] text-muted">Beta slots filled</p>
                  <p className="text-[0.6vw] text-amber font-bold">3 / 10</p>
                </div>
                <div className="h-[0.4vh] bg-text/8 rounded-full overflow-hidden">
                  <div className="h-full w-[30%] bg-gradient-to-r from-amber/80 to-amber rounded-full" />
                </div>
              </div>
              <p className="text-[0.6vw] text-muted">Applications close when 10 founding partners confirmed or <span className="text-amber font-bold">Q2 2026</span>, whichever is first.</p>
            </div>
          </div>

          <div>
            <div className="bg-text/5 border border-purple/20 rounded-[0.8vw] p-[1.2vw] mb-[1vh]">
              <div className="h-[0.2vh] bg-gradient-to-r from-purple to-purple/30 rounded-full mb-[1vh]" />
              <p className="text-[0.8vw] font-bold text-purple mb-[1vh]">What beta testers get that money can&rsquo;t buy</p>
              <div className="flex flex-col gap-[0.7vh]">
                <div className="flex items-start gap-[0.5vw]">
                  <div className="w-[1.8vw] h-[1.8vw] rounded-[0.3vw] bg-purple/10 border border-purple/20 flex items-center justify-center font-mono text-[0.45vw] font-black text-purple shrink-0">No.1</div>
                  <div>
                    <p className="text-[0.7vw] font-bold text-purple">Pioneer status in agentic advertising</p>
                    <p className="text-[0.6vw] text-muted leading-relaxed">ARTF v1.0 was published in 2025. You will be among the first 10 brands on Earth operating inside an agentic RTB loop. This is not a badge &mdash; it is a structural advantage.</p>
                  </div>
                </div>
                <div className="flex items-start gap-[0.5vw]">
                  <div className="w-[1.8vw] h-[1.8vw] rounded-[0.3vw] bg-primary/10 border border-primary/20 flex items-center justify-center font-mono text-[0.45vw] font-black text-primary shrink-0">POC</div>
                  <div>
                    <p className="text-[0.7vw] font-bold text-primary">Real causal answers on real campaigns</p>
                    <p className="text-[0.6vw] text-muted leading-relaxed">The holdout test you were quoted $25,000 for &mdash; we run it causally, continuously, at $1,500/month. With a credible interval. With an action recommendation.</p>
                  </div>
                </div>
                <div className="flex items-start gap-[0.5vw]">
                  <div className="w-[1.8vw] h-[1.8vw] rounded-[0.3vw] bg-amber/10 border border-amber/20 flex items-center justify-center font-mono text-[0.45vw] font-black text-amber shrink-0">ROI</div>
                  <div>
                    <p className="text-[0.7vw] font-bold text-amber">Direct product input</p>
                    <p className="text-[0.6vw] text-muted leading-relaxed">Beta partners co-define the roadmap. Monthly calls with founding engineers. Priority feature requests.</p>
                  </div>
                </div>
                <div className="flex items-start gap-[0.5vw]">
                  <div className="w-[1.8vw] h-[1.8vw] rounded-[0.3vw] bg-green/10 border border-green/20 flex items-center justify-center font-mono text-[0.45vw] font-black text-green shrink-0">PR</div>
                  <div>
                    <p className="text-[0.7vw] font-bold text-green">Case study + co-marketing</p>
                    <p className="text-[0.6vw] text-muted leading-relaxed">We co-publish anonymized findings. Your brand is positioned as a measurement innovation leader.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-text/4 border border-text/8 rounded-[0.5vw] p-[0.8vw]">
              <p className="text-[0.7vw] text-muted italic leading-relaxed">&ldquo;We are not asking you to test a product. We are inviting you to be first in an embryonic category that will redefine how advertising decisions get made.&rdquo;</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
