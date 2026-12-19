import { useState } from "react";
import { FiPlus, FiSearch, FiEdit2, FiTrash2, FiX } from "react-icons/fi";
import { useStore } from "../context/StoreContext";
import { money } from "../utils/format";
import { AdminTitle } from "./AdminShared";

const empty = {
  name: "",
  category: "Gaming PC",
  brand: "",
  price: "",
  oldPrice: "",
  stock: "",
  rating: "4.5",
  badge: "New",
  image: "",
  description: "",
  specsText: "",
};
export default function AdminProducts() {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const filtered = products.filter((p) =>
    `${p.name} ${p.category} ${p.brand}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  const openAdd = () => {
    setEditing(null);
    setForm(empty);
    setModal(true);
  };
  const openEdit = (p) => {
    setEditing(p.id);
    setForm({
      ...p,
      specsText: (p.specs || []).join(", "),
      oldPrice: p.oldPrice || "",
    });
    setModal(true);
  };
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const save = (e) => {
    e.preventDefault();
    const item = {
      ...form,
      price: Number(form.price),
      oldPrice: form.oldPrice ? Number(form.oldPrice) : null,
      stock: Number(form.stock),
      rating: Number(form.rating),
      specs: form.specsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };
    delete item.specsText;
    const saved = editing
      ? updateProduct({ ...item, id: editing })
      : addProduct(item);
    if (!saved) {
      alert(
        "Bu mahsulot nomi yoki rasm manzili katalogda mavjud. Boshqa nom va rasm kiriting.",
      );
      return;
    }
    setModal(false);
  };
  return (
    <>
      <AdminTitle
        title="Products"
        description="Mahsulotlar katalogini qo‘shing, tahrirlang va boshqaring."
        action={
          <button className="admin-primary compact" onClick={openAdd}>
            <FiPlus /> Add product
          </button>
        }
      />
      <div className="admin-toolbar">
        <div className="admin-search">
          <FiSearch />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Mahsulot qidirish..."
          />
        </div>
        <span>{filtered.length} ta mahsulot</span>
      </div>
      <div className="admin-panel admin-table-wrap">
        <table>
          <thead>
            <tr>
              <th>Mahsulot</th>
              <th>Kategoriya</th>
              <th>Narx</th>
              <th>Ombor</th>
              <th>Amallar</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td>
                  <div className="table-product">
                    <img src={p.image} alt="" />
                    <b>
                      {p.name}
                      <small>{p.brand}</small>
                    </b>
                  </div>
                </td>
                <td>{p.category}</td>
                <td>{money(p.price)}</td>
                <td>{p.stock}</td>
                <td>
                  <div className="table-actions">
                    <button onClick={() => openEdit(p)} title="Tahrirlash">
                      <FiEdit2 />
                    </button>
                    <button
                      className="danger"
                      onClick={() => {
                        if (confirm("Mahsulot o‘chirilsinmi?"))
                          deleteProduct(p.id);
                      }}
                      title="O‘chirish"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {modal && (
        <div className="modal-backdrop">
          <form className="admin-modal" onSubmit={save}>
            <div className="modal-head">
              <h2>{editing ? "Mahsulotni tahrirlash" : "Yangi mahsulot"}</h2>
              <button type="button" onClick={() => setModal(false)}>
                <FiX />
              </button>
            </div>
            <div className="admin-form-grid">
              <label>
                Mahsulot nomi
                <input
                  name="name"
                  value={form.name}
                  onChange={change}
                  required
                />
              </label>
              <label>
                Kategoriya
                <select name="category" value={form.category} onChange={change}>
                  {[
                    "Gaming PC",
                    "Laptop",
                    "Videocard",
                    "Processor",
                    "Monitor",
                    "Accessories",
                    "Storage",
                    "Memory",
                    "Case",
                    "Cooling",
                  ].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label>
                Brend
                <input
                  name="brand"
                  value={form.brand}
                  onChange={change}
                  required
                />
              </label>
              <label>
                Narx (so‘m)
                <input
                  name="price"
                  type="number"
                  value={form.price}
                  onChange={change}
                  required
                />
              </label>
              <label>
                Eski narx
                <input
                  name="oldPrice"
                  type="number"
                  value={form.oldPrice}
                  onChange={change}
                />
              </label>
              <label>
                Ombordagi son
                <input
                  name="stock"
                  type="number"
                  value={form.stock}
                  onChange={change}
                  required
                />
              </label>
              <label>
                Reyting
                <input
                  name="rating"
                  type="number"
                  step="0.1"
                  min="0"
                  max="5"
                  value={form.rating}
                  onChange={change}
                />
              </label>
              <label>
                Badge
                <input name="badge" value={form.badge} onChange={change} />
              </label>
              <label className="wide">
                Rasm URL
                <input
                  name="image"
                  value={form.image}
                  onChange={change}
                  placeholder="https://..."
                  required
                />
              </label>
              <label className="wide">
                Tavsif
                <textarea
                  name="description"
                  value={form.description}
                  onChange={change}
                />
              </label>
              <label className="wide">
                Xususiyatlar (vergul bilan)
                <input
                  name="specsText"
                  value={form.specsText}
                  onChange={change}
                  placeholder="RTX 4070, 32GB RAM, 1TB SSD"
                />
              </label>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="admin-secondary"
                onClick={() => setModal(false)}
              >
                Bekor qilish
              </button>
              <button className="admin-primary">Saqlash</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
