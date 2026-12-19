import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheckCircle,
  FiTruck,
  FiShield,
  FiHeadphones,
} from "react-icons/fi";
import { categories } from "../data/initialProducts";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import "./Home.css";

export default function Home() {
  const { products } = useStore();
  return (
    <main>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <i /> NEXT LEVEL PERFORMANCE
            </span>
            <h1>
              Texnologiyani
              <br />
              <em>his qiling.</em>
            </h1>
            <p>
              Gaming, ish va ijod uchun kerakli texnikalar — barchasi bir joyda.
              Kuchli qurilmalar bilan imkoniyatlaringizni kengaytiring.
            </p>
            <div className="hero-buttons">
              <Link className="btn btn-primary" to="/products">
                Mahsulotlarni ko‘rish <FiArrowRight />
              </Link>
              <Link className="btn btn-ghost" to="/pc-builder">
                PC yig‘ish <FiArrowUpRight />
              </Link>
            </div>
            <div className="hero-stats">
              <div>
                <b>500+</b>
                <span>Mahsulot</span>
              </div>
              <div>
                <b>24/7</b>
                <span>Qo‘llab-quvvatlash</span>
              </div>
              <div>
                <b>100%</b>
                <span>Sifat nazorati</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-glow"></div>
            <img
              src="https://cdn.shopify.com/s/files/1/0972/8992/9091/collections/category_gamingpc.jpg?crop=center&format=jpg&v=1780924790&width=1400"
              alt="Gaming kompyuter"
            />
            <div className="floating-card">
              <span>FEATURED BUILD</span>
              <b>NOVA X</b>
              <small>RTX READY · HIGH FPS</small>
            </div>
            <div className="hero-orbit"></div>
          </div>
        </div>
      </section>
      <section className="container benefit-strip">
        <div>
          <FiTruck />
          <span>
            <b>Tez yetkazib berish</b>
            <small>Qulay va ishonchli</small>
          </span>
        </div>
        <div>
          <FiShield />
          <span>
            <b>Kafolat</b>
            <small>Mahsulot sifati nazoratda</small>
          </span>
        </div>
        <div>
          <FiCheckCircle />
          <span>
            <b>Original mahsulot</b>
            <small>Ishonchli tanlov</small>
          </span>
        </div>
        <div>
          <FiHeadphones />
          <span>
            <b>Yordam xizmati</b>
            <small>Savollaringizga javob</small>
          </span>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">EXPLORE COLLECTION</span>
            <h2>
              Mashhur <em>kategoriyalar</em>
            </h2>
          </div>
          <Link to="/categories" className="text-link">
            Barchasi <FiArrowUpRight />
          </Link>
        </div>
        <div className="category-grid">
          {categories.slice(0, 6).map((cat, i) => (
            <Link
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              className="category-card"
              key={cat.name}
            >
              <span className="category-icon">{cat.icon}</span>
              <div>
                <b>{cat.name}</b>
                <small>{cat.count} mahsulot</small>
              </div>
              <FiArrowUpRight className="category-arrow" />
            </Link>
          ))}
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">HAND PICKED FOR YOU</span>
            <h2>
              Tanlangan <em>mahsulotlar</em>
            </h2>
          </div>
          <Link to="/products" className="text-link">
            Barchasini ko‘rish <FiArrowUpRight />
          </Link>
        </div>
        <div className="product-grid">
          {products.slice(0, 12).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      <section className="container promo-banner">
        <div>
          <span className="eyebrow">BUILD YOUR DREAM SETUP</span>
          <h2>
            O‘z gaming PC’ingizni
            <br />
            <em>o‘zingiz yarating.</em>
          </h2>
          <p>Komponentlarni tanlang va o‘zingizga mos konfiguratsiya tuzing.</p>
          <Link className="btn btn-primary" to="/pc-builder">
            PC Builder’ni ochish <FiArrowRight />
          </Link>
        </div>
        <img
          src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=900&q=85"
          alt="Gaming setup"
        />
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">WHY PC MARKET</span>
            <h2>
              Nega aynan <em>biz?</em>
            </h2>
          </div>
        </div>
        <div className="why-grid">
          <div>
            <b>01</b>
            <h3>Tanlov kengligi</h3>
            <p>
              Kompyuter uchun kerakli asosiy qismlar va aksessuarlar bir joyda.
            </p>
          </div>
          <div>
            <b>02</b>
            <h3>Oson xarid</h3>
            <p>
              Qidiruv, filtr va taqqoslash orqali kerakli mahsulotni tez toping.
            </p>
          </div>
          <div>
            <b>03</b>
            <h3>Texnik yordam</h3>
            <p>
              Qurilma tanlash va konfiguratsiya bo‘yicha yordam olish
              imkoniyati.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
