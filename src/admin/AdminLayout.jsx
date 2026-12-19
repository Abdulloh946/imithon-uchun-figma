import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  FiGrid,
  FiBox,
  FiLayers,
  FiShoppingCart,
  FiUsers,
  FiMessageSquare,
  FiSettings,
  FiLogOut,
  FiArrowLeft,
  FiMenu,
} from "react-icons/fi";
import { useState } from "react";
import "./Admin.css";

const nav = [
  ["/admin", "Dashboard", FiGrid, true],
  ["/admin/products", "Products", FiBox],
  ["/admin/categories", "Categories", FiLayers],
  ["/admin/orders", "Orders", FiShoppingCart],
  ["/admin/customers", "Customers", FiUsers],
  ["/admin/messages", "Messages", FiMessageSquare],
  ["/admin/settings", "Settings", FiSettings],
];
export default function AdminLayout() {
  const navigate = useNavigate();
  const [mobile, setMobile] = useState(false);
  if (localStorage.getItem("pcm_admin") !== "yes") {
    navigate("/admin/login");
    return null;
  }
  const logout = () => {
    localStorage.removeItem("pcm_admin");
    navigate("/admin/login");
  };
  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar ${mobile ? "mobile-open" : ""}`}>
        <div className="admin-brand">
          <span>PC</span>
          <b>
            MARKET<small>ADMIN PANEL</small>
          </b>
        </div>
        <div className="admin-nav-label">MENU</div>
        <nav>
          {nav.map(([path, label, Icon]) => (
            <NavLink
              end={path === "/admin"}
              to={path}
              key={path}
              onClick={() => setMobile(false)}
            >
              <Icon />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button onClick={() => navigate("/")}>
            <FiArrowLeft /> Store website
          </button>
          <button onClick={logout}>
            <FiLogOut /> Log out
          </button>
        </div>
      </aside>
      <div className="admin-main">
        <header className="admin-topbar">
          <button
            className="admin-mobile-toggle"
            onClick={() => setMobile(!mobile)}
          >
            <FiMenu />
          </button>
          <div>
            <span>PC MARKET</span>
            <b>Administration</b>
          </div>
          <div className="admin-avatar">AD</div>
        </header>
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
