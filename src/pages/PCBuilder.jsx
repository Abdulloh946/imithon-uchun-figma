import { useMemo, useState } from "react";
import {
  FiCpu,
  FiMonitor,
  FiHardDrive,
  FiZap,
  FiShoppingBag,
} from "react-icons/fi";
import { useStore } from "../context/StoreContext";
import { money } from "../utils/format";
import "./Page.css";

const slots = [
  ["Processor", "Protsessor", FiCpu],
  ["Videocard", "Videokarta", FiZap],
  ["Memory", "Operativ xotira", FiHardDrive],
  ["Monitor", "Monitor", FiMonitor],
];
export default function PCBuilder() {
  const { products, addToCart } = useStore();
  const [selected, setSelected] = useState({});
  const total = useMemo(
    () => Object.values(selected).reduce((s, p) => s + p.price, 0),
    [selected],
  );
  const addBuild = () => Object.values(selected).forEach(addToCart);
  return (
    <main className="container page">
      <div className="page-title">
        <span className="eyebrow">CUSTOM CONFIGURATOR</span>
        <h1>
          PC <em>Builder</em>
        </h1>
        <p>Konfiguratsiyangiz uchun qismlarni tanlang.</p>
      </div>
      <div className="builder-layout">
        <div className="builder-slots">
          {slots.map(([cat, label, Icon]) => {
            const options = products.filter((p) => p.category === cat);
            return (
              <div className="builder-slot" key={cat}>
                <div className="builder-slot-head">
                  <Icon />
                  <div>
                    <b>{label}</b>
                    <small>{selected[cat]?.name || "Hali tanlanmagan"}</small>
                  </div>
                </div>
                <select
                  value={selected[cat]?.id || ""}
                  onChange={(e) =>
                    setSelected((s) => ({
                      ...s,
                      [cat]: products.find(
                        (p) => p.id === Number(e.target.value),
                      ),
                    }))
                  }
                >
                  <option value="">Mahsulot tanlang</option>
                  {options.map((p) => (
                    <option value={p.id} key={p.id}>
                      {p.name} — {money(p.price)}
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>
        <aside className="summary-card">
          <h3>Konfiguratsiya xulosasi</h3>
          {Object.entries(selected).map(([cat, p]) => (
            <div key={cat}>
              <span>{cat}</span>
              <b>{money(p.price)}</b>
            </div>
          ))}
          <hr />
          <div className="summary-total">
            <span>Jami</span>
            <b>{money(total)}</b>
          </div>
          <button
            className="btn btn-primary full-btn"
            disabled={!Object.keys(selected).length}
            onClick={addBuild}
          >
            <FiShoppingBag /> Savatchaga qo‘shish
          </button>
          <small className="muted-note">
            Bu boshlang‘ich demo konfigurator. Keyinchalik moslik tekshiruvi
            qo‘shiladi.
          </small>
        </aside>
      </div>
    </main>
  );
}
