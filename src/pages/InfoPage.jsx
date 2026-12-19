import { useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import "./Page.css";

export default function InfoPage({ type }) {
  const { setMessages } = useStore();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  if (type === "about")
    return (
      <main className="container page">
        <div className="page-title">
          <span className="eyebrow">ABOUT PC MARKET</span>
          <h1>
            Texnologiya — <em>bizning ishtiyoqimiz.</em>
          </h1>
          <p>
            PC MARKET — kompyuter texnikasi va gaming qurilmalarini qulay topish
            uchun yaratilgan demo do‘kon.
          </p>
        </div>
        <div className="info-panel">
          <h2>Maqsadimiz</h2>
          <p>
            Mahsulotlarni tushunarli katalog, qulay qidiruv va taqqoslash
            imkoniyatlari orqali tanlashni osonlashtirish. Bu loyiha hozircha
            frontend namoyish versiyasidir.
          </p>
          <Link className="btn btn-primary" to="/products">
            Katalogni ko‘rish
          </Link>
        </div>
      </main>
    );
  if (type === "contact")
    return (
      <main className="container page">
        <div className="page-title">
          <span className="eyebrow">GET IN TOUCH</span>
          <h1>
            Biz bilan <em>bog‘laning.</em>
          </h1>
          <p>Savolingiz yoki taklifingiz bo‘lsa, xabar yuboring.</p>
        </div>
        <form
          className="form-card contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            setMessages((m) => [
              { ...form, id: Date.now(), date: new Date().toISOString() },
              ...m,
            ]);
            setForm({ name: "", email: "", message: "" });
            alert("Xabaringiz demo sifatida saqlandi.");
          }}
        >
          <label>
            Ismingiz
            <input required name="name" value={form.name} onChange={update} />
          </label>
          <label>
            Email
            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={update}
            />
          </label>
          <label>
            Xabar
            <textarea
              required
              name="message"
              value={form.message}
              onChange={update}
            />
          </label>
          <button className="btn btn-primary">Xabar yuborish</button>
        </form>
      </main>
    );
  if (type === "blog")
    return (
      <main className="container page">
        <div className="page-title">
          <span className="eyebrow">PC MARKET JOURNAL</span>
          <h1>
            Texno <em>blog.</em>
          </h1>
          <p>Kompyuter va texnologiyalar olamidan foydali mavzular.</p>
        </div>
        <div className="info-grid">
          {[
            "Gaming PC tanlashda 5 muhim maslahat",
            "SSD va HDD: qaysi biri kerak?",
            "Monitor tanlash: Hz va resolution",
          ].map((t, i) => (
            <article className="info-panel" key={t}>
              <span className="eyebrow">GUIDE 0{i + 1}</span>
              <h3>{t}</h3>
              <p>
                Yangi qurilma tanlashdan oldin bilib olish foydali bo‘lgan
                asosiy jihatlar.
              </p>
            </article>
          ))}
        </div>
      </main>
    );
  if (type === "faq")
    return (
      <main className="container page">
        <div className="page-title">
          <span className="eyebrow">HELP CENTER</span>
          <h1>
            Ko‘p so‘raladigan <em>savollar.</em>
          </h1>
        </div>
        <div className="faq-list">
          {[
            ["Bu haqiqiy do‘konmi?", "Yo‘q, bu hozircha frontend demo loyiha."],
            [
              "Buyurtma qanday ishlaydi?",
              "Checkout formasini to‘ldirsangiz, demo buyurtma brauzerda saqlanadi.",
            ],
            [
              "Admin panelga qanday kiraman?",
              "/admin/login manzilidan demo login orqali kiring.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </main>
    );
  return (
    <main className="container page">
      <div className="page-title">
        <span className="eyebrow">WELCOME BACK</span>
        <h1>
          Hisobga <em>kirish.</em>
        </h1>
        <p>
          Bu frontend demo. Xaridor akkaunti hozircha backend bilan ulanmagan.
        </p>
      </div>
      <div className="info-panel login-demo">
        <h3>Demo versiya</h3>
        <p>
          Hozircha mahsulotlarni savatchaga qo‘shish va buyurtma formasidan
          foydalanish uchun ro‘yxatdan o‘tish shart emas.
        </p>
        <Link to="/products" className="btn btn-primary">
          Xaridni boshlash
        </Link>
      </div>
    </main>
  );
}
