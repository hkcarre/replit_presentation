export default function GettingStartedSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-display">
      <div className="absolute top-[-8vh] left-[-5vw] w-[25vw] h-[25vw] rounded-full bg-accent/4 blur-[80px]" />
      <div className="relative flex flex-col h-full px-[5vw] py-[5vh]">
        <p className="font-mono text-[0.8vw] tracking-[0.25em] text-accent/60 uppercase mb-[1.5vh]">12 -- Getting Started</p>
        <h2 className="text-[2.6vw] font-extrabold tracking-tight leading-[1.05] mb-[2.5vh]">
          Three plugs. <span className="text-primary">48 hours</span> to first causal insight.
        </h2>

        <div className="grid grid-cols-3 gap-[0.8vw] mb-[2vh]">
          <div className="bg-gradient-to-br from-[rgba(20,5,0,0.92)] to-[rgba(8,6,22,0.9)] border border-accent/25 rounded-[0.8vw] p-[1.2vw]">
            <div className="h-[0.2vh] bg-gradient-to-r from-accent to-accent/30 rounded-full mb-[1.2vh]" />
            <div className="flex items-center gap-[0.6vw] mb-[1vh]">
              <div className="w-[2.2vw] h-[2.2vw] rounded-full bg-gradient-to-br from-[#a83000] to-accent flex items-center justify-center text-[1vw] font-black text-white shrink-0">1</div>
              <p className="text-[0.9vw] font-bold text-primary">Campaign Data Feed</p>
            </div>
            <p className="text-[0.7vw] text-muted leading-relaxed mb-[1vh]">Connect your DSP event stream &mdash; spend, impressions, clicks, conversions &mdash; at daily granularity.</p>
            <div className="flex flex-col gap-[0.3vh] mb-[1vh]">
              <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> <span className="text-text">Criteo</span> &mdash; 1 OAuth click, auto-synced</p>
              <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> <span className="text-text">Amazon DSP</span> &mdash; Reporting API v3</p>
              <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> <span className="text-text">Google Ads</span> &mdash; Ads Data Hub export</p>
              <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> <span className="text-text">Any DSP</span> &mdash; CSV/Parquet flat file</p>
            </div>
            <div className="bg-accent/5 border border-accent/15 rounded-[0.5vw] p-[0.6vw]">
              <p className="font-mono text-[0.5vw] font-bold text-accent uppercase tracking-[0.1em] mb-[0.2vh]">Criteo fast lane</p>
              <p className="text-[0.6vw] text-muted">Already a Criteo advertiser? One-click OAuth. Data starts flowing immediately.</p>
            </div>
          </div>

          <div className="bg-text/5 border border-green/20 rounded-[0.8vw] p-[1.2vw]">
            <div className="h-[0.2vh] bg-gradient-to-r from-green to-green/30 rounded-full mb-[1.2vh]" />
            <div className="flex items-center gap-[0.6vw] mb-[1vh]">
              <div className="w-[2.2vw] h-[2.2vw] rounded-full bg-gradient-to-br from-[#00966a] to-[#00d98b] flex items-center justify-center text-[1vw] font-black text-black shrink-0">2</div>
              <p className="text-[0.9vw] font-bold text-green">Revenue Signal</p>
            </div>
            <p className="text-[0.7vw] text-muted leading-relaxed mb-[1vh]">Daily aggregated revenue and conversion counts. No PII &mdash; we never need user-level data.</p>
            <div className="flex flex-col gap-[0.3vh] mb-[1vh]">
              <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> GA4 Looker Studio export</p>
              <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> Shopify / Commerce Cloud API</p>
              <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> BigQuery / Snowflake SQL</p>
              <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> Salesforce CRM revenue feed</p>
            </div>
            <div className="bg-green/5 border border-green/15 rounded-[0.5vw] p-[0.6vw]">
              <p className="font-mono text-[0.5vw] font-bold text-green uppercase tracking-[0.1em] mb-[0.2vh]">Privacy-safe by design</p>
              <p className="text-[0.6vw] text-muted">Aggregated daily totals only. GDPR compliant. No cookies, no user IDs.</p>
            </div>
          </div>

          <div className="bg-text/5 border border-purple/20 rounded-[0.8vw] p-[1.2vw]">
            <div className="h-[0.2vh] bg-gradient-to-r from-purple to-purple/30 rounded-full mb-[1.2vh]" />
            <div className="flex items-center gap-[0.6vw] mb-[1vh]">
              <div className="w-[2.2vw] h-[2.2vw] rounded-full bg-gradient-to-br from-[#2c12c4] to-[#5b4eff] flex items-center justify-center text-[1vw] font-black text-white shrink-0">3</div>
              <p className="text-[0.9vw] font-bold text-purple">External Context</p>
            </div>
            <p className="text-[0.7vw] text-muted leading-relaxed mb-[1vh]">External signals that explain revenue variance. <span className="text-purple font-bold">Auto-enriched &mdash; you configure nothing.</span></p>
            <div className="flex flex-col gap-[0.3vh] mb-[1vh]">
              <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> Google Trends category demand</p>
              <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> Weather API (temperature, precipitation)</p>
              <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> Public holidays &amp; retail calendar</p>
              <p className="text-[0.65vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> Consumer confidence index</p>
            </div>
            <div className="bg-purple/5 border border-purple/15 rounded-[0.5vw] p-[0.6vw]">
              <p className="font-mono text-[0.5vw] font-bold text-purple uppercase tracking-[0.1em] mb-[0.2vh]">Zero configuration</p>
              <p className="text-[0.6vw] text-muted">LIFTLINE enriches automatically based on your vertical and market. No setup required.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-[0.8vw]">
          <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1.2vw]">
            <div className="h-[0.2vh] bg-gradient-to-r from-accent to-accent/30 rounded-full mb-[1.2vh]" />
            <p className="text-[0.9vw] font-bold text-primary mb-[1vh]">Time to first causal insight</p>
            <div className="flex flex-col gap-[0.6vh] mb-[1.2vh]">
              <div className="flex items-center gap-[0.5vw]">
                <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-green shrink-0" />
                <div className="h-[1px] flex-1 bg-green/30" />
                <p className="text-[0.6vw] text-muted shrink-0 w-[3.5vw]">Hour 0</p>
                <p className="text-[0.65vw] text-text">Connect data feeds</p>
              </div>
              <div className="flex items-center gap-[0.5vw]">
                <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-green shrink-0" />
                <div className="h-[1px] flex-1 bg-green/30" />
                <p className="text-[0.6vw] text-muted shrink-0 w-[3.5vw]">Hour 2</p>
                <p className="text-[0.65vw] text-text">Historical backfill ingested</p>
              </div>
              <div className="flex items-center gap-[0.5vw]">
                <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-accent shrink-0" />
                <div className="h-[1px] flex-1 bg-accent/30" />
                <p className="text-[0.6vw] text-muted shrink-0 w-[3.5vw]">Hour 24</p>
                <p className="text-[0.65vw] text-text">Revenue model built</p>
              </div>
              <div className="flex items-center gap-[0.5vw]">
                <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-text/30 shrink-0" />
                <div className="h-[1px] flex-1 bg-text/10" />
                <p className="text-[0.6vw] text-muted shrink-0 w-[3.5vw]">Hour 48</p>
                <p className="text-[0.65vw] text-text">First lift estimate live</p>
              </div>
            </div>
            <div className="flex flex-col gap-[0.4vh]">
              <p className="text-[0.7vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> <span className="text-text font-bold">No data science team needed</span></p>
              <p className="text-[0.7vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> <span className="text-text font-bold">No consulting engagement</span></p>
              <p className="text-[0.7vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> <span className="text-text font-bold">No holdout sacrifice</span></p>
              <p className="text-[0.7vw] text-muted"><span className="text-green mr-[0.3vw]">&#10003;</span> <span className="text-text font-bold">No code to write</span></p>
            </div>
          </div>

          <div className="bg-text/5 border border-text/8 rounded-[0.8vw] p-[1.2vw]">
            <div className="h-[0.2vh] bg-gradient-to-r from-green to-green/30 rounded-full mb-[1.2vh]" />
            <p className="text-[0.9vw] font-bold text-green mb-[1vh]">Minimum requirements</p>
            <div className="flex flex-col gap-[0.8vh]">
              <div className="flex items-start gap-[0.6vw]">
                <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-amber/8 border border-amber/20 flex items-center justify-center font-mono text-[0.5vw] font-bold text-amber shrink-0">12M</div>
                <div>
                  <p className="text-[0.8vw] font-bold text-amber">12 months historical data</p>
                  <p className="text-[0.6vw] text-muted">Minimum for stable AI model priors. 24 months preferred. Always-on campaigns qualify immediately.</p>
                </div>
              </div>
              <div className="flex items-start gap-[0.6vw]">
                <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-primary/8 border border-primary/20 flex items-center justify-center font-mono text-[0.5vw] font-bold text-primary shrink-0">$5M</div>
                <div>
                  <p className="text-[0.8vw] font-bold text-primary">$5M+ annual ad spend</p>
                  <p className="text-[0.6vw] text-muted">Minimum signal-to-noise for credible causal inference at campaign level.</p>
                </div>
              </div>
              <div className="flex items-start gap-[0.6vw]">
                <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-green/8 border border-green/20 flex items-center justify-center font-mono text-[0.5vw] font-bold text-green shrink-0">ON</div>
                <div>
                  <p className="text-[0.8vw] font-bold text-green">Always-on campaigns</p>
                  <p className="text-[0.6vw] text-muted">Continuous run preferred. Seasonal brands qualify if &gt;8 months/year active.</p>
                </div>
              </div>
              <div className="flex items-start gap-[0.6vw]">
                <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-purple/8 border border-purple/20 flex items-center justify-center font-mono text-[0.5vw] font-bold text-purple shrink-0">GEO</div>
                <div>
                  <p className="text-[0.8vw] font-bold text-purple">1+ market, 1+ campaign</p>
                  <p className="text-[0.6vw] text-muted">Any vertical. Grocery, fashion, electronics, travel &mdash; all supported from day 1.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
