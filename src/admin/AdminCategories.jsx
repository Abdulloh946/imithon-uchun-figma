import { useState } from "react";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import { categories as defaults } from "../data/initialProducts";
import { useStore } from "../context/StoreContext";
import { AdminTitle } from "./AdminShared";

export default function AdminCategories() {
  const { products } = useStore();
  const [items, setItems] = useState(() => {
    try {
      return (
        JSON.parse(localStorage.getItem("pcm_categories")) ||
        defaults.map((c) => c.name)
      );
    } catch {
      return defaults.map((c) => c.name);
    }
  });
  const [name, setName] = useState("");
  const save = (next) => {
    setItems(next);
    localStorage.setItem("pcm_categories", JSON.stringify(next));
  };
  return (
    <>
      <AdminTitle
        title="Categories"
        description="Mahsulot kategoriyalarini boshqaring."
      />
      <form
        className="category-add"
        onSubmit={(e) => {
          e.preventDefault();
          if (name.trim() && !items.includes(name.trim()))
            save([...items, name.trim()]);
          setName("");
        }}
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Yangi kategoriya nomi"
        />
        <button className="admin-primary">
          <FiPlus /> Qo‘shish
        </button>
      </form>
      <div className="admin-category-grid">
        {items.map((c, i) => (
          <div className="admin-category-card" key={c}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            <b>{c}</b>
            <small>
              {products.filter((p) => p.category === c).length} mahsulot
            </small>
            <button
              onClick={() => {
                if (confirm(`${c} kategoriyasi o‘chirilsinmi?`))
                  save(items.filter((x) => x !== c));
              }}
            >
              <FiTrash2 />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
