import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FiSliders, FiSearch } from "react-icons/fi";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import "./Page.css";

export default function Products() {
  const { products } = useStore();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get("search") || "");
  const [category, setCategory] = useState(
    params.get("category") || "Barchasi",
  );
  const [sort, setSort] = useState("default");
  const cats = ["Barchasi", ...new Set(products.map((p) => p.category))];
  const filtered = useMemo(() => {
    let list = products.filter(
      (p) =>
        (category === "Barchasi" || p.category === category) &&
        `${p.name} ${p.brand} ${p.category}`
          .toLowerCase()
          .includes(search.toLowerCase()),
    );
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, category, search, sort]);
  return (
    <main className="page container">
      <div className="page-title">
        <span className="eyebrow">OUR COLLECTION</span>
        <h1>
          Barcha <em>mahsulotlar</em>
        </h1>
        <p>O‘zingizga mos texnikani toping.</p>
      </div>
      <div className="catalog-toolbar">
        <div className="catalog-search">
          <FiSearch />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Nomi, brendi bo‘yicha qidirish..."
          />
        </div>
        <div className="catalog-select">
          <FiSliders />
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">Saralash</option>
            <option value="low">Avval arzonlari</option>
            <option value="high">Avval qimmatlari</option>
            <option value="rating">Reyting bo‘yicha</option>
          </select>
        </div>
      </div>
      <div className="filter-chips">
        {cats.map((c) => (
          <button
            className={category === c ? "active" : ""}
            key={c}
            onClick={() => {
              setCategory(c);
              setParams(c === "Barchasi" ? {} : { category: c });
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="results-line">{filtered.length} ta mahsulot topildi</div>
      {filtered.length ? (
        <div className="product-grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span>⌕</span>
          <h3>Mahsulot topilmadi</h3>
          <p>Qidiruv yoki kategoriyani o‘zgartirib ko‘ring.</p>
          <button
            className="btn btn-primary"
            onClick={() => {
              setSearch("");
              setCategory("Barchasi");
            }}
          >
            Filtrlarni tozalash
          </button>
        </div>
      )}
    </main>
  );
}
