import { Link } from "react-router-dom";
import "./Page.css";
export default function NotFound() {
  return (
    <main className="container page">
      <div className="empty-state">
        <strong className="error-code">404</strong>
        <h2>Sahifa topilmadi</h2>
        <p>Siz izlayotgan sahifa mavjud emas yoki ko‘chirilgan.</p>
        <Link to="/" className="btn btn-primary">
          Bosh sahifaga qaytish
        </Link>
      </div>
    </main>
  );
}
