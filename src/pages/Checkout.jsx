import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { money } from "../utils/format";
import "./Page.css";

export default function Checkout() {
  const { cart, createOrder } = useStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    note: "",
  });
  const total = cart.reduce((s, p) => s + p.price * p.qty, 0);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (!cart.length) return;
    const order = createOrder({ customer: form, items: cart, total });
    navigate("/?order=success");
    alert("Demo buyurtma qabul qilindi!");
  };
  if (!cart.length)
    return (
      <main className="container page">
        <div className="empty-state">
          <h2>Savatcha bo‘sh</h2>
          <Link to="/products" className="btn btn-primary">
            Mahsulot tanlash
          </Link>
        </div>
      </main>
    );
  return (
    <main className="container page">
      <div className="page-title">
        <span className="eyebrow">CHECKOUT</span>
        <h1>
          Buyurtmani <em>rasmiylashtirish</em>
        </h1>
      </div>
      <div className="checkout-layout">
        <form className="form-card" onSubmit={submit}>
          <h3>Yetkazib berish ma’lumotlari</h3>
          <label>
            Ism va familiya
            <input
              required
              name="name"
              value={form.name}
              onChange={change}
              placeholder="Ismingiz"
            />
          </label>
          <label>
            Telefon raqam
            <input
              required
              name="phone"
              value={form.phone}
              onChange={change}
              placeholder="+998 90 123 45 67"
            />
          </label>
          <label>
            Manzil
            <input
              required
              name="address"
              value={form.address}
              onChange={change}
              placeholder="Shahar, ko‘cha, uy"
            />
          </label>
          <label>
            Izoh
            <textarea
              name="note"
              value={form.note}
              onChange={change}
              placeholder="Qo‘shimcha izoh (ixtiyoriy)"
            />
          </label>
          <button className="btn btn-primary full-btn">
            Buyurtmani tasdiqlash
          </button>
        </form>
        <aside className="summary-card">
          <h3>Buyurtma</h3>
          {cart.map((p) => (
            <div key={p.id}>
              <span>
                {p.name} × {p.qty}
              </span>
              <b>{money(p.price * p.qty)}</b>
            </div>
          ))}
          <hr />
          <div className="summary-total">
            <span>Jami</span>
            <b>{money(total)}</b>
          </div>
          <small className="muted-note">
            Demo: to‘lov amalga oshirilmaydi.
          </small>
        </aside>
      </div>
    </main>
  );
}
