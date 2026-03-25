export default function MandateSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-display">
      <div className="absolute top-[-15vh] right-[-10vw] w-[45vw] h-[45vw] rounded-full bg-accent/4 blur-[120px]" />
      <div className="absolute bottom-[-15vh] left-[-8vw] w-[35vw] h-[35vw] rounded-full bg-green/4 blur-[100px]" />

      <div className="relative flex flex-col items-center justify-center h-full px-[10vw]">
        <p className="font-mono text-[0.75vw] font-bold tracking-[0.25em] text-green uppercase flex items-center gap-[0.5vw] mb-[4vh] bg-green/6 border border-green/20 rounded-full px-[1.2vw] py-[0.5vh]">
          <span className="inline-block w-[0.4vw] h-[0.4vw] rounded-full bg-green" />
          Voice of the Market
        </p>

        <p className="text-[7vw] font-black text-accent/15 leading-none mb-[-2vh] select-none font-serif">"</p>

        <blockquote className="text-[2.2vw] font-semibold text-text/85 leading-[1.5] tracking-[-0.02em] text-center max-w-[65vw] mb-[5vh]">
          Marketing is our biggest line item -- more than people, more than product.
          We need marketing to perform or we don't make money, and incrementality has proven
          to be the <span className="text-primary font-extrabold">gold standard</span> for identifying and scaling our highest
          performing ad dollars.
        </blockquote>

        <div className="flex items-center gap-[1.5vw] pt-[3vh] border-t border-text/7">
          <div className="w-[3.5vw] h-[3.5vw] rounded-full bg-gradient-to-br from-accent to-green flex items-center justify-center text-[1.2vw] font-black text-bg tracking-wide">SF</div>
          <div>
            <p className="text-[1.3vw] font-extrabold text-text tracking-tight">Sean Frank</p>
            <p className="font-mono text-[0.7vw] text-muted uppercase tracking-[0.15em] mt-[0.3vh]">CEO  --  Ridge Wallet</p>
          </div>
          <div className="ml-[3vw] font-mono text-[0.7vw] font-bold text-green uppercase tracking-[0.15em] bg-green/5 border border-green/15 rounded-[0.4vw] px-[1vw] py-[0.4vh]">
            Ridge Wallet
          </div>
        </div>
      </div>
    </div>
  );
}
