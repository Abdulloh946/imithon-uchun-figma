import { Link } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import "./Page.css";

export default function Wishlist() {
  const { wishlist } = useStore();
  return (
    <main className="container page">
      <div className="page-title">
        <span className="eyebrow">SAVED ITEMS</span>
        <h1>
          Sevimli <em>mahsulotlar</em>
        </h1>
        <p>{wishlist.length} ta mahsulot saqlangan</p>
      </div>
      {wishlist.length ? (
        <div className="product-grid">
          {wishlist.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <FiHeart />
          <h2>Hozircha sevimlilar yo‘q</h2>
          <p>Yoqtirgan mahsulotlaringizni yurakcha orqali saqlang.</p>
          <Link to="/products" className="btn btn-primary">
            Mahsulotlarni ko‘rish
          </Link>
        </div>
      )}
    </main>
  );
}
