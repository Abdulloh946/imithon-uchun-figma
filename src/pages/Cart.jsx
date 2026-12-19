import { Link } from "react-router-dom";
import { FiMinus, FiPlus, FiTrash2, FiShoppingBag } from "react-icons/fi";
import { useStore } from "../context/StoreContext";
import { money } from "../utils/format";
import "./Page.css";

export default function Cart() {
  const { cart, removeFromCart, updateQty } = useStore();
  const total = cart.reduce((sum, p) => sum + p.price * p.qty, 0);
  if (!cart.length)
    return (
      <main className="container page">
        <div className="page-title">
          <span className="eyebrow">YOUR BAG</span>
          <h1>Savatcha</h1>
        </div>
        <div className="empty-state">
          <FiShoppingBag />
          <h2>Savatchangiz hozircha bo‘sh</h2>
          <p>Mahsulotlarni ko‘rib, yoqqanlarini savatchaga qo‘shing.</p>
          <Link to="/products" className="btn btn-primary">
            Xaridni boshlash
          </Link>
        </div>
      </main>
    );
  return (
    <main className="container page">
      <div className="page-title">
        <span className="eyebrow">YOUR BAG</span>
        <h1>
          Savatcha <em>({cart.length})</em>
        </h1>
      </div>
      <div className="cart-layout">
        <div className="cart-list">
          {cart.map((p) => (
            <div className="cart-item" key={p.id}>
              <img src={p.image} alt={p.name} />
              <div className="cart-item-info">
                <b>{p.name}</b>
                <small>{p.category}</small>
                <strong>{money(p.price)}</strong>
              </div>
              <div className="qty-control">
                <button onClick={() => updateQty(p.id, p.qty - 1)}>
                  <FiMinus />
                </button>
                <span>{p.qty}</span>
                <button onClick={() => updateQty(p.id, p.qty + 1)}>
                  <FiPlus />
                </button>
              </div>
              <button
                className="remove-btn"
                onClick={() => removeFromCart(p.id)}
              >
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>
        <aside className="summary-card">
          <h3>Buyurtma xulosasi</h3>
          <div>
            <span>Mahsulotlar</span>
            <b>{money(total)}</b>
          </div>
          <div>
            <span>Yetkazib berish</span>
            <b className="green">Bepul</b>
          </div>
          <hr />
          <div className="summary-total">
            <span>Jami</span>
            <b>{money(total)}</b>
          </div>
          <Link to="/checkout" className="btn btn-primary full-btn">
            Buyurtmani rasmiylashtirish
          </Link>
          <Link to="/products" className="continue-link">
            Xaridni davom ettirish
          </Link>
        </aside>
      </div>
    </main>
  );
}
