import Image from "next/image";

export default function News() {
  return (
    <>
      <section className="mega-container">
        <h1 className="mega-title">Our Latest Insights</h1>

        <div className="hero-featured-card">
          <div className="hero-left">
            <a href="#" className="img-link">
              
              <div className="hero-left" style={{ position: "relative", width: "100%", height: "300px" }}>
              <Image
                  src="/images/investment-summit.jpg"
                  alt="Main Feature News"
                  width={500} 
                  height={350}
                  style={{ objectFit: "contain" }}
                />
              </div>
            </a>
          </div>
          <div className="hero-right">
            <h2>The Future of Digital Architecture</h2>
            <p>
              Explore how sustainable design and AI-driven planning are
              transforming modern cityscapes across the globe. Explore how
              sustainable design and AI-driven planning are transforming modern
              cityscapes across the globe.
            </p>
            <button className="details-btn">Show Details</button>
          </div>
        </div>

        <div className="card-row-container">
          <div className="split-card">
            <div className="card-image-box">
              <a href="#">
                <Image
                  src="/images/shibganj-rally.jpg"
                  alt="Strategy News"
                  width={500} 
                  height={350}
                  style={{ objectFit: "contain" }}
                />
              </a>
            </div>
            <div className="card-content-box">
              <h3>Shibganj’s Mango Sector Drives Regional Economic Growth</h3>
              <p>
                Developing long-term roadmaps for corporate growth in emerging
                markets. Explore how sustainable design and AI-driven planning
                are transforming modern cityscapes across the globe.
              </p>
              <button className="details-btn">Show Details</button>
            </div>
          </div>

          <div className="split-card">
            <div className="card-image-box">
              <a href="#">
                <Image 
                  src="/images/tea-stall.png" 
                  alt="Market News" 
                  width={500} 
                  height={350}
                  style={{ objectFit: "contain" }}
                />
              </a>
            </div>
            <div className="card-content-box">
              <h3>
                Empowering Light Engineering Entrepreneurs: The Impact of
                E-Marketplaces in Jashore
              </h3>
              <p>
                A deep dive into current consumer trends and competitive
                landscapes for 2024. Explore how sustainable design and
                AI-driven planning are transforming modern cityscapes across the
                globe.
              </p>
              <button className="details-btn">Show Details</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
