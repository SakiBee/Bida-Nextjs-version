import Image from "next/image";

export default function Home() {
  return (
    <section className="hero-section">
      <Image
        src="/images/horizon1.jpg"
        alt="Hero background"
        fill
        priority
        className="hero-bg"
      />
      <div className="hero-overlay" />

      <div className="hero-content">
        <h1 className="main-heading">
          Bangladesh Investment <br />
          Ecosystem Indices
        </h1>

        <div className="slider-wrapper">
          <button className="slide-arrow left">❮</button>
          <div className="card-container"></div>
          <button className="slide-arrow right">❯</button>
        </div>
      </div>

      <a href="#analytics" className="scroll-down-btn">
        <span>↓</span>
      </a>
    </section>
  );
}
