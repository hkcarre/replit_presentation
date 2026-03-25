export default function InsightSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-display">
      <div className="absolute top-[-8vh] left-[-5vw] w-[25vw] h-[25vw] rounded-full bg-primary/4 blur-[80px]" />
      <div className="absolute bottom-[-8vh] right-[-5vw] w-[30vw] h-[30vw] rounded-full bg-accent/4 blur-[90px]" />

      <div className="relative flex h-full px-[5vw] py-[5vh]">
        <div className="flex flex-col w-[52%] pr-[2vw]">
          <p className="font-mono text-[0.8vw] tracking-[0.25em] text-accent/60 uppercase mb-[1.5vh]">03 -- The Insight</p>
          <div className="w-[2vw] h-[0.2vh] bg-accent rounded-full mb-[1.5vh]" />
          <h2 className="text-[2.8vw] font-extrabold tracking-tight leading-[1.08] mb-[2vh]">
            The key unlock:
            <span className="text-primary ml-[0.3vw]">longitudinal data already exists</span>
          </h2>
          <p className="text-[1.1vw] text-muted leading-relaxed mb-[2vh]">
            Performance media brands have 12-24 months of continuous event streams -- spend, conversions, revenue, seasonality. This data has always existed. What was missing was the always-on measurement engine to exploit it.
          </p>

          <div className="border-l-[0.2vw] border-accent/50 pl-[1.5vw] py-[1vh] bg-accent/3 rounded-r-[0.6vw] mb-[2.5vh]">
            <p className="text-[1vw] text-text/70 italic leading-relaxed">
              "LIFTLINE learns your normal revenue patterns, builds a model of what sales would have been without the campaign, and measures the gap -- continuously, without holding back a single customer."
            </p>
          </div>

          <p className="font-mono text-[0.65vw] text-muted/50 uppercase tracking-[0.1em] mb-[1vh]">The Two Waves of Ad Measurement</p>
          <div className="grid grid-cols-2 gap-[0.8vw]">
            <div className="bg-text/4 border border-text/8 rounded-[0.8vw] p-[1vw] opacity-60">
              <p className="text-[0.9vw] font-bold text-muted mb-[0.5vh]">First Wave -- Attribution</p>
              <p className="text-[0.75vw] text-muted leading-relaxed">Fast. Cheap. Directionally wrong. Last-click, MTA, view-through -- all correlation, no causation.</p>
              <p className="text-[0.7vw] font-bold text-red mt-[0.5vh]">97% of spend measured this way.</p>
            </div>
            <div className="bg-text/5 border border-primary/25 rounded-[0.8vw] p-[1vw]">
              <p className="text-[0.9vw] font-bold text-primary mb-[0.5vh]">Second Wave -- Causal</p>
              <p className="text-[0.75vw] text-muted leading-relaxed">AI-built revenue baseline. No holdout. Learns from your always-on data stream.</p>
              <p className="text-[0.7vw] font-bold text-green mt-[0.5vh]">LIFTLINE makes this always-on and free.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col w-[48%] pl-[1vw]">
          <div className="bg-text/5 border border-text/8 rounded-[1vw] p-[1.5vw] h-full">
            <div className="h-[0.2vh] bg-gradient-to-r from-green to-green/30 rounded-full mb-[1.5vh]" />
            <p className="text-[1vw] font-bold text-green mb-[1.5vh]">Why now -- 5 converging forces</p>
            <div className="flex flex-col gap-[1vh]">
              <div className="flex items-start gap-[0.8vw] bg-text/3 border border-text/6 rounded-[0.6vw] p-[0.8vw]">
                <div className="w-[2.2vw] h-[2.2vw] rounded-[0.5vw] bg-primary/8 border border-primary/20 flex items-center justify-center font-mono text-[0.65vw] font-bold text-primary shrink-0">24M</div>
                <div>
                  <p className="text-[0.85vw] font-bold text-primary">24-month longitudinal depth</p>
                  <p className="text-[0.7vw] text-muted leading-snug">Historical data sitting unused in ad platforms.</p>
                </div>
              </div>
              <div className="flex items-start gap-[0.8vw] bg-text/3 border border-text/6 rounded-[0.6vw] p-[0.8vw]">
                <div className="w-[2.2vw] h-[2.2vw] rounded-[0.5vw] bg-green/8 border border-green/20 flex items-center justify-center font-mono text-[0.65vw] font-bold text-green shrink-0">AI</div>
                <div>
                  <p className="text-[0.85vw] font-bold text-green">ARTF v1.0 just published</p>
                  <p className="text-[0.7vw] text-muted leading-snug">IAB Tech Lab's Agentic RTB Framework. Nobody has built on it yet.</p>
                </div>
              </div>
              <div className="flex items-start gap-[0.8vw] bg-text/3 border border-text/6 rounded-[0.6vw] p-[0.8vw]">
                <div className="w-[2.2vw] h-[2.2vw] rounded-[0.5vw] bg-amber/8 border border-amber/20 flex items-center justify-center font-mono text-[0.65vw] font-bold text-amber shrink-0">LLM</div>
                <div>
                  <p className="text-[0.85vw] font-bold text-amber">Conversational AI interfaces ready</p>
                  <p className="text-[0.7vw] text-muted leading-snug">LLMs serve as the interpretation layer for causal answers.</p>
                </div>
              </div>
              <div className="flex items-start gap-[0.8vw] bg-text/3 border border-text/6 rounded-[0.6vw] p-[0.8vw]">
                <div className="w-[2.2vw] h-[2.2vw] rounded-[0.5vw] bg-purple/8 border border-purple/20 flex items-center justify-center font-mono text-[0.65vw] font-bold text-purple shrink-0">API</div>
                <div>
                  <p className="text-[0.85vw] font-bold text-purple">Signal enrichment is commodity</p>
                  <p className="text-[0.7vw] text-muted leading-snug">Weather, Trends, sentiment -- all free causal covariates.</p>
                </div>
              </div>
              <div className="flex items-start gap-[0.8vw] bg-text/3 border border-text/6 rounded-[0.6vw] p-[0.8vw]">
                <div className="w-[2.2vw] h-[2.2vw] rounded-[0.5vw] bg-primary/8 border border-primary/20 flex items-center justify-center font-mono text-[0.65vw] font-bold text-primary shrink-0">RTB</div>
                <div>
                  <p className="text-[0.85vw] font-bold text-primary">Post-cookie measurement crisis</p>
                  <p className="text-[0.7vw] text-muted leading-snug">Cookies gone. MTA broken. Market searching for alternative.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
