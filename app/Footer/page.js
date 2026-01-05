import Image from "next/image";

export default function Footer() {
  return (
    <>
      <footer className="main-footer">
        <div className="footer-container">
          <div className="footer-col about-col">
            <p className="footer-about-text">
              Promoting investment and fostering a sustainable economic
              ecosystem in Bangladesh through innovation and data-driven
              insights.
            </p>
            <div className="visitor-counter">
              <span className="count-label">Total Visitors:</span>
              <span className="count-box">1,240,567</span>
            </div>
          </div>

          <div className="footer-col">
            <h3>Ecosystem</h3>
            <ul className="footer-links">
              <li>
                <a href="#">Investment Climate</a>
              </li>
              <li>
                <a href="#">Key Sectors</a>
              </li>
              <li>
                <a href="#">Success Stories</a>
              </li>
              <li>
                <a href="#">Policy Updates</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Resources</h3>
            <ul className="footer-links">
              <li>
                <a href="#">Annual Reports</a>
              </li>
              <li>
                <a href="#">Digital Library</a>
              </li>
              <li>
                <a href="#">FAQs</a>
              </li>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Stay Connected</h3>
            <p className="contact-info">
              Agargaon, Sher-E-Bangla Nagar, Dhaka-1207
            </p>
            <p className="contact-info">Email: info@bida.gov.bd</p>
            <div className="social-icons">
              <a href="#" className="social-icon">
                FB
              </a>
              <a href="#" className="social-icon">
                TW
              </a>
              <a href="#" className="social-icon">
                LN
              </a>
              <a href="#" className="social-icon">
                YT
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="bottom-container">
            <p>
              &copy; <span id="current-year"></span> Bangladesh Investment
              Ecosystem. All Rights Reserved.
            </p>
            <div className="footer-legal">
              <a href="#">Terms of Use</a> | <a href="#">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
