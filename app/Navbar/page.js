import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <>
      <div id="search-page" className="search-overlay">
        <button className="close-btn">×</button>
        <div className="search-content">
          <h1>Search Our App</h1>
          <input type="text" placeholder="Type to search..." />
        </div>
      </div>

      <nav className="navbar">
        <div className="menu-toggle">&#9776;</div>

        <div className="nav-left">
          <Image
            src="/images/bida.png"
            alt="Logo"
            width={170} 
            height={45}
          />
        </div>

        <div className="nav-center">
          <ul className="nav-links">
            <li className="nav-item">
              <Link href="/">Home</Link>
            </li>

            <li className="nav-item dropdown">
              <a href="#">Services ▾</a>
              <ul className="dropdown-menu">
                <li>
                  <a href="#">Design</a>
                </li>
                <li>
                  <a href="#">Dev</a>
                </li>
                <li>
                  <a href="#">Marketing</a>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <Link href="/news">News</Link>
            </li>
            <li className="nav-item">
              <Link href="/about">About</Link>
            </li>
            <li className="nav-item">
              <a href="#">Contact</a>
            </li>
          </ul>

          <div className="lang-switcher">
            <select className="lang-dropdown">
              <option value="en">English</option>
              <option value="bn">Bangla</option>
            </select>
          </div>
        </div>

        <div className="nav-right">
          <button className="search-btn">🔍</button>
        </div>
      </nav>
    </>
  );
}
