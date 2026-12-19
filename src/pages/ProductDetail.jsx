import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiHeart, FiShoppingBag, FiStar } from "react-icons/fi";
import { useStore } from "../context/StoreContext";
import { money } from "../utils/format";
import "./Page.css";

export default function ProductDetail() {
  const { id } = useParams();
  const { products, addToCart, wishlist, toggleWishlist } = useStore();
  const product = products.find((p) => String(p.id) === id);
  if (!product)
    return (
      <div className="container page">
        <div className="empty-state">
          <h2>Mahsulot topilmadi</h2>
          <Link to="/products" className="btn btn-primary">
            Mahsulotlarga qaytish
          </Link>
        </div>
      </div>
    );
  const liked = wishlist.some((p) => p.id === product.id);
  return (
    <main className="container page">
      <Link to="/products" className="back-link">
        <FiArrowLeft /> Mahsulotlarga qaytish
      </Link>
      <div className="detail-grid">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="detail-copy">
          <span className="eyebrow">
            {product.category} / {product.brand}
          </span>
          <h1>{product.name}</h1>
          <div className="detail-rating">
            <FiStar /> {product.rating} <span>· Mijozlar bahosi</span>
          </div>
          <p>{product.description}</p>
          <div className="detail-price">
            {money(product.price)}{" "}
            {product.oldPrice && <del>{money(product.oldPrice)}</del>}
          </div>
          <div className="stock-label">
            {product.stock > 0
              ? `✓ Mavjud: ${product.stock} dona`
              : "Hozircha mavjud emas"}
          </div>
          <div className="detail-actions">
            <button
              className="btn btn-primary"
              onClick={() => addToCart(product)}
            >
              <FiShoppingBag /> Savatchaga qo‘shish
            </button>
            <button
              className={`btn btn-ghost ${liked ? "liked" : ""}`}
              onClick={() => toggleWishlist(product)}
            >
              <FiHeart /> {liked ? "Saqlangan" : "Sevimlilarga"}
            </button>
          </div>
          <div className="spec-box">
            <h3>Asosiy xususiyatlar</h3>
            {product.specs?.map((s) => (
              <div key={s}>
                <span>•</span>
                {s}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
