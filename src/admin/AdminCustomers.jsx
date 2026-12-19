import { useStore } from "../context/StoreContext";
import { AdminTitle } from "./AdminShared";

export default function AdminCustomers() {
  const { orders } = useStore();
  const customers = Object.values(
    orders.reduce((acc, o) => {
      const c = o.customer || {};
      const key = c.phone || c.name || o.id;
      if (!acc[key]) acc[key] = { ...c, count: 0, total: 0 };
      acc[key].count++;
      acc[key].total += o.total;
      return acc;
    }, {}),
  );
  return (
    <>
      <AdminTitle
        title="Customers"
        description="Buyurtma bergan mijozlar ro‘yxati."
      />
      <div className="admin-panel admin-table-wrap">
        <table>
          <thead>
            <tr>
              <th>Mijoz</th>
              <th>Telefon</th>
              <th>Manzil</th>
              <th>Buyurtmalar</th>
              <th>Xarid jami</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c, i) => (
              <tr key={i}>
                <td>{c.name}</td>
                <td>{c.phone}</td>
                <td>{c.address}</td>
                <td>{c.count}</td>
                <td>{new Intl.NumberFormat("uz-UZ").format(c.total)} so‘m</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!customers.length && (
          <div className="admin-empty">
            Mijozlar buyurtma berganidan keyin shu yerda ko‘rinadi.
          </div>
        )}
      </div>
    </>
  );
}
