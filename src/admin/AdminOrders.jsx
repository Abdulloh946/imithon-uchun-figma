import { useStore } from "../context/StoreContext";
import { money } from "../utils/format";
import { AdminTitle } from "./AdminShared";

export default function AdminOrders() {
  const { orders, updateOrder } = useStore();
  const statuses = [
    "Yangi",
    "Jarayonda",
    "Yuborilgan",
    "Yakunlangan",
    "Bekor qilingan",
  ];
  return (
    <>
      <AdminTitle
        title="Orders"
        description="Mijozlar buyurtmalarini kuzating va holatini yangilang."
      />
      <div className="admin-panel admin-table-wrap">
        <table>
          <thead>
            <tr>
              <th>Buyurtma ID</th>
              <th>Mijoz</th>
              <th>Telefon</th>
              <th>Jami</th>
              <th>Sana</th>
              <th>Holat</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.customer?.name}</td>
                <td>{o.customer?.phone}</td>
                <td>{money(o.total)}</td>
                <td>{new Date(o.date).toLocaleDateString("uz-UZ")}</td>
                <td>
                  <select
                    className="status-select"
                    value={o.status}
                    onChange={(e) => updateOrder(o.id, e.target.value)}
                  >
                    {statuses.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!orders.length && (
          <div className="admin-empty">
            Hozircha buyurtmalar yo‘q. Sayt orqali demo buyurtma berib ko‘ring.
          </div>
        )}
      </div>
    </>
  );
}
