import {
  FiBox,
  FiShoppingCart,
  FiUsers,
  FiDollarSign,
  FiArrowUpRight,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { money } from "../utils/format";
import { AdminTitle, StatCard } from "./AdminShared";

export default function Dashboard() {
  const { products, orders, messages } = useStore();
  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const stats = [
    ["Products", products.length, "Katalogdagi mahsulotlar", FiBox],
    ["Orders", orders.length, "Qabul qilingan buyurtmalar", FiShoppingCart],
    [
      "Customers",
      new Set(orders.map((o) => o.customer?.phone).filter(Boolean)).size,
      "Buyurtma bergan mijozlar",
      FiUsers,
    ],
    ["Revenue", money(revenue), "Demo buyurtmalar summasi", FiDollarSign],
  ];
  return (
    <>
      <AdminTitle
        title="Dashboard"
        description="Do‘koningiz holati va so‘nggi faollik."
        action={
          <span className="admin-date">
            {new Date().toLocaleDateString("uz-UZ")}
          </span>
        }
      />
      <div className="stats-grid">
        {stats.map(([label, value, change, Icon]) => (
          <StatCard
            key={label}
            label={label}
            value={value}
            change={change}
            icon={Icon}
          />
        ))}
      </div>
      <div className="admin-dashboard-grid">
        <section className="admin-panel">
          <div className="panel-heading">
            <div>
              <h3>So‘nggi buyurtmalar</h3>
              <p>Yaqinda kelib tushgan buyurtmalar</p>
            </div>
            <Link to="/admin/orders">
              Barchasi <FiArrowUpRight />
            </Link>
          </div>
          {orders.length ? (
            <div className="admin-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Mijoz</th>
                    <th>Jami</th>
                    <th>Holat</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(0, 5).map((o) => (
                    <tr key={o.id}>
                      <td>{o.id}</td>
                      <td>{o.customer?.name || "—"}</td>
                      <td>{money(o.total)}</td>
                      <td>
                        <span className={`status status-${o.status}`}>
                          {o.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="admin-empty">Buyurtmalar hali mavjud emas.</div>
          )}
        </section>
        <section className="admin-panel">
          <div className="panel-heading">
            <div>
              <h3>Tezkor ma’lumot</h3>
              <p>Do‘kon ko‘rsatkichlari</p>
            </div>
          </div>
          <div className="quick-stats">
            <div>
              <span>Kam qolgan mahsulotlar</span>
              <b>{products.filter((p) => p.stock < 6).length}</b>
            </div>
            <div>
              <span>Yangi xabarlar</span>
              <b>{messages.length}</b>
            </div>
            <div>
              <span>Katalog qiymati</span>
              <b>{money(products.reduce((s, p) => s + p.price, 0))}</b>
            </div>
          </div>
          <Link className="admin-action-link" to="/admin/products">
            Mahsulotlarni boshqarish <FiArrowUpRight />
          </Link>
        </section>
      </div>
    </>
  );
}
