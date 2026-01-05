import Image from "next/image";

export default function About() {
  return (
    <section className="split-container-wrapper">
      <div className="split-container">
        <div className="content-left">
          <h2 className="section-title">Growth Analytics</h2>
          <p className="section-desc">
            Performance metrics across various sectors for the current quarter.
          </p>

          <div id="analytics" className="histogram analytics-section">
            <div className="bar" style={{height: "40%", "--bar-color": "#ff6b6b",}}>
              <span className="label">40%</span>
            </div>
            <div className="bar" style={{height: "70%", "--bar-color": "#4ecdc4"}}>
              <span className="label">70%</span>
            </div>
            <div className="bar" style={{height: "50%", "--bar-color": "#ffd93d"}}>
              <span className="label">50%</span>
            </div>
            <div className="bar" style={{height: "90%", "--bar-color": "#6bcb77"}}>
              <span className="label">90%</span>
            </div>
            <div className="bar" style={{height: "60%", "--bar-color": "#4d96ff"}}>
              <span className="label">60%</span>
            </div>
            <div className="bar" style={{height: "80%", "--bar-color": "#90ee90"}}>
              <span className="label">80%</span>
            </div>
          </div>
        </div>

        <div className="image-right">
          <Image
            src="/images/bdmap.jpg"
            alt="Growth Map Visual"
            fill
            style={{ objectFit: "contain" }}
            className="bdmap-img"
          />

        </div>
      </div>
    </section>
  );
}
