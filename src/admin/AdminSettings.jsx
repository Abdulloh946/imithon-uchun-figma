import { useState } from "react";
import { AdminTitle } from "./AdminShared";

export default function AdminSettings() {
  const [storeName, setStoreName] = useState(
    localStorage.getItem("pcm_store_name") || "PC MARKET",
  );
  const [phone, setPhone] = useState(
    localStorage.getItem("pcm_store_phone") || "+998 90 123 45 67",
  );
  const [email, setEmail] = useState(
    localStorage.getItem("pcm_store_email") || "hello@pcmarket.uz",
  );
  return (
    <>
      <AdminTitle
        title="Settings"
        description="Do‘konning demo ma’lumotlarini sozlang."
      />
      <form
        className="admin-settings admin-panel"
        onSubmit={(e) => {
          e.preventDefault();
          localStorage.setItem("pcm_store_name", storeName);
          localStorage.setItem("pcm_store_phone", phone);
          localStorage.setItem("pcm_store_email", email);
          alert("Sozlamalar saqlandi.");
        }}
      >
        <label>
          Do‘kon nomi
          <input
            value={storeName}
            onChange={(e) => setStoreName(e.target.value)}
          />
        </label>
        <label>
          Telefon
          <input value={phone} onChange={(e) => setPhone(e.target.value)} />
        </label>
        <label>
          Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <button className="admin-primary">O‘zgarishlarni saqlash</button>
        <p>Bu sozlamalar faqat ushbu brauzer LocalStorage’ida saqlanadi.</p>
      </form>
    </>
  );
}
