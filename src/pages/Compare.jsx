import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { money } from "../utils/format";
import "./Page.css";

export default function Compare() {
  const { compare, toggleCompare } = useStore();
  return (
    <main className="container page">
      <div className="page-title">
        <span className="eyebrow">COMPARE PRODUCTS</span>
        <h1>
          Mahsulotlarni <em>taqqoslash</em>
        </h1>
        <p>Bir vaqtning o‘zida 4 tagacha mahsulot.</p>
      </div>
      {compare.length ? (
        <div className="compare-grid">
          {compare.map((p) => (
            <div className="compare-card" key={p.id}>
              <button
                className="compare-remove"
                onClick={() => toggleCompare(p)}
              >
                ×
              </button>
              <img src={p.image} alt={p.name} />
              <h3>{p.name}</h3>
              <b>{money(p.price)}</b>
              <p>
                {p.category} · {p.brand}
              </p>
              <p>Reyting: ⭐ {p.rating}</p>
              <p>{p.specs?.join(" · ")}</p>
              <Link to={`/product/${p.id}`} className="text-link">
                Batafsil ko‘rish →
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>Taqqoslash ro‘yxati bo‘sh</h2>
          <p>Mahsulot kartasidagi taqqoslash belgisini bosing.</p>
          <Link to="/products" className="btn btn-primary">
            Mahsulotlarni ko‘rish
          </Link>
        </div>
      )}
    </main>
  );
}
