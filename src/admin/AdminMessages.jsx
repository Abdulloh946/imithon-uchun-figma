import { useStore } from "../context/StoreContext";
import { AdminTitle } from "./AdminShared";

export default function AdminMessages() {
  const { messages, setMessages } = useStore();
  return (
    <>
      <AdminTitle
        title="Messages"
        description="Kontakt forma orqali yuborilgan xabarlar."
      />
      <div className="admin-message-list">
        {messages.map((m) => (
          <article className="admin-message" key={m.id}>
            <div>
              <b>{m.name}</b>
              <span>
                {m.email} · {new Date(m.date).toLocaleString("uz-UZ")}
              </span>
            </div>
            <p>{m.message}</p>
            <button
              onClick={() =>
                setMessages((list) => list.filter((x) => x.id !== m.id))
              }
            >
              O‘chirish
            </button>
          </article>
        ))}
        {!messages.length && (
          <div className="admin-panel admin-empty">Hozircha xabarlar yo‘q.</div>
        )}
      </div>
    </>
  );
}
