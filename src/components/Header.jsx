import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiShoppingBag,
  FiHeart,
  FiMenu,
  FiX,
  FiUser,
  FiGitMerge,
} from "react-icons/fi";
import { useStore } from "../context/StoreContext";
import "./Header.css";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const { cart, wishlist, compare } = useStore();
  const nav = [
    ["/", "Home"],
    ["/products", "Products"],
    ["/categories", "Categories"],
    ["/pc-builder", "PC Builder"],
    ["/about", "About"],
    ["/contact", "Contact"],
  ];
  const submit = (e) => {
    e.preventDefault();
    navigate(`/products?search=${encodeURIComponent(search)}`);
    setOpen(false);
  };
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">PC</span>
          <span>
            MARKET<small>GAMING & TECH STORE</small>
          </span>
        </Link>
        <nav className={`main-nav ${open ? "show" : ""}`}>
          {nav.map(([path, label]) => (
            <NavLink key={path} to={path} onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="header-tools">
          <form className="header-search" onSubmit={submit}>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Mahsulot qidirish..."
            />
            <button aria-label="Qidirish">
              <FiSearch />
            </button>
          </form>
          <Link className="tool-link" to="/compare" title="Taqqoslash">
            <FiGitMerge />
            <i>{compare.length}</i>
          </Link>
          <Link className="tool-link" to="/wishlist" title="Sevimlilar">
            <FiHeart />
            <i>{wishlist.length}</i>
          </Link>
          <Link className="tool-link" to="/cart" title="Savatcha">
            <FiShoppingBag />
            <i>{cart.reduce((s, p) => s + p.qty, 0)}</i>
          </Link>
          <Link className="login-link" to="/login">
            <FiUser /> <span>Kirish</span>
          </Link>
          <button
            className="mobile-menu"
            onClick={() => setOpen(!open)}
            aria-label="Menyu"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}
