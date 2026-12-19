import { FiTrendingUp } from "react-icons/fi";
export function AdminTitle({
  eyebrow = "OVERVIEW",
  title,
  description,
  action,
}) {
  return (
    <div className="admin-page-title">
      <div>
        <span>{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}
export function StatCard({ label, value, change, icon: Icon }) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span>{label}</span>
        <i>
          <Icon />
        </i>
      </div>
      <b>{value}</b>
      <small>
        <FiTrendingUp /> {change}
      </small>
    </div>
  );
}
export function EmptyTable({ text = "Hozircha ma’lumot yo‘q" }) {
  return <div className="admin-empty">{text}</div>;
}
