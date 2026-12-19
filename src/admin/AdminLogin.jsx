import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiLock, FiUser, FiArrowLeft } from "react-icons/fi";
import "./Admin.css";

export default function AdminLogin() {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "pcmarket123") {
      localStorage.setItem("pcm_admin", "yes");
      navigate("/admin");
    } else setError("Login yoki parol noto‘g‘ri.");
  };
  return (
    <main className="admin-login-page">
      <button className="admin-back" onClick={() => navigate("/")}>
        <FiArrowLeft /> Do‘konga qaytish
      </button>
      <form className="admin-login-card" onSubmit={submit}>
        <div className="admin-login-logo">PC</div>
        <span className="admin-kicker">SECURE ACCESS</span>
        <h1>Admin panel</h1>
        <p>PC MARKET boshqaruv tizimiga kiring.</p>
        <label>
          <span>
            <FiUser /> Login
          </span>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </label>
        <label>
          <span>
            <FiLock /> Parol
          </span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Parolni kiriting"
          />
        </label>
        {error && <div className="admin-error">{error}</div>}
        <button className="admin-primary">Kirish</button>
        <small>Demo: admin / pcmarket123</small>
      </form>
    </main>
  );
}
