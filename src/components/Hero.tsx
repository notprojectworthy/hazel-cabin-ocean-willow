export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="kicker rise d1">A small gift</p>
        <h1 id="hero-title" className="rise d2">
          For Claire,
          <br />
          <em>with love.</em>
        </h1>
        <p className="lede rise d3">A little corner of the internet, made just for you.</p>
        <p className="byline rise d3">From Kevin</p>
        <a className="btn rise d4" href="#story">
          Open this little surprise
        </a>
      </div>
      <figure className="hero-frame rise d2">
        <img
          src="/images/hero-rose.jpg"
          width={1100}
          height={1467}
          alt="A handmade blush paper rose on cream linen"
        />
      </figure>
    </section>
  );
}
