import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiFacebook,
  FiInstagram,
  FiYoutube,
} from "react-icons/fi";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <Link to="/" className="brand">
            <span className="brand-mark">PC</span>
            <span>
              MARKET<small>GAMING & TECH STORE</small>
            </span>
          </Link>
          <p>
            Texnologiya va gaming olamidagi ishonchli tanlovingiz. O‘zingizga
            mos qurilmani PC MARKET bilan toping.
          </p>
          <div className="socials">
            <a href="https://instagram.com">
              <FiInstagram />
            </a>
            <a href="https://www.facebook.com/">
              <FiFacebook />
            </a>
            <a href="https://www.youtube.com/">
              <FiYoutube />
            </a>
          </div>
        </div>
        <div>
          <h4>Do‘kon</h4>
          <Link to="/products">Barcha mahsulotlar</Link>
          <Link to="/categories">Kategoriyalar</Link>
          <Link to="/pc-builder">PC Builder</Link>
          <Link to="/wishlist">Sevimlilar</Link>
        </div>
        <div>
          <h4>Ma’lumot</h4>
          <Link to="/about">Biz haqimizda</Link>
          <Link to="/contact">Aloqa</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/faq">Savol-javob</Link>
        </div>
        <div>
          <h4>Aloqa</h4>
          <p>+998 95 022 74 46</p>
          <p>umarhonabdumutalimov@gmail.com</p>
          <p>Namangan, O‘zbekiston</p>
          <Link className="admin-shortcut" to="/admin/login">
            Admin panel <FiArrowUpRight />
          </Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 PC MARKET. Barcha huquqlar himoyalangan.</span>
        <span>
          Made for gamers <b>♥</b>
        </span>
      </div>
    </footer>
  );
}
