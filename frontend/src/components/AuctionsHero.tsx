/** Banner at the top of the Auctions page. `live` is the number of auctions still open (Active or Processing); omitted while loading. */
export default function AuctionsHero({ live }: { live?: number }) {
  return (
    <section className="auctions-hero">
      <div className="auctions-hero-text">
        <h1>Auctions</h1>
        <p>
          A falling price finds the best price buyers will pay, and the more buyers in the race, the better that price. Buyers live on
          many chains, so BidaFlux brings them into one auction, and Reactive contracts settle the first yes in seconds.
        </p>
        <span className="live-pill">
          <i className="live-dot" aria-hidden="true" />
          Live auctions <b>{live ?? "…"}</b>
        </span>
      </div>
      <div className="auctions-hero-art" aria-hidden="true">
        <span className="hero-ring" />
        <img src="/hero-gavel.webp" alt="" width={220} height={220} />
      </div>
    </section>
  );
}
