import { useState } from "react";
import Link from "next/link";
import { useShop } from "../lib/shop";
export default function HelpChat() {
  const { s } = useShop(),
    [open, O] = useState(false),
    [q, Q] = useState(""),
    [log, L] = useState<{ q: string; a: string }[]>([]);
  function ask(raw: string) {
    const text = raw.trim();
    if (!text) return;
    const t = text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
    const answer = /pedido|guia|rastre|seguimiento/.test(t)
      ? s.orders.length
        ? "Tu pedido más reciente es " +
          s.orders[0].id +
          ". Estado: " +
          s.orders[0].status +
          "."
        : "Aún no hay pedidos en esta sesión."
      : /devol|reembol|reclam/.test(t)
        ? "Abre Mis pedidos y selecciona el motivo de tu solicitud. Consulta también la política de devoluciones."
        : /envio|entrega|postal/.test(t)
          ? "Ingresa tu código postal de cinco dígitos en la bolsa para ver el costo y plazo estimados."
          : /cupon|descuento/.test(t)
            ? "Puedes aplicar KOKO10 en la bolsa para descontar el 10 % del subtotal."
            : /pago|tarjeta/.test(t)
              ? "Selecciona el método al confirmar el pedido. El sitio no realiza cargos."
              : "Puedo ayudarte con envíos, pedidos, devoluciones, pagos y cupones. Para otra consulta, abre el formulario de contacto.";
    L((old) => [...old, { q: text, a: answer }]);
    Q("");
  }
  return (
    <div className="helpchat">
      {open && (
        <section aria-label="Asistente de ayuda" className="chatbox">
          <h2>Ayuda KokoGO</h2>
          <div className="chatlog" role="log" aria-live="polite">
            {log.slice(-3).map((m, i) => (
              <div key={i}>
                <b>{m.q}</b>
                <p>{m.a}</p>
              </div>
            ))}
          </div>
          <div className="gallerytools">
            {["Envíos", "Mi pedido", "Devoluciones"].map((t) => (
              <button key={t} onClick={() => ask(t)}>
                {t}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(q);
            }}
          >
            <label>
              Escribe tu pregunta
              <input
                value={q}
                maxLength={200}
                onChange={(e) => Q(e.target.value)}
                required
              />
            </label>
            <button>Enviar</button>{" "}
            <Link href="/ayuda/contacto/" onClick={() => O(false)}>
              Contacto
            </Link>
          </form>
        </section>
      )}
      <button
        aria-expanded={open}
        className="chat-toggle"
        onClick={() => O(!open)}
      >
        {open ? "Cerrar ayuda" : "Chat de ayuda"}
      </button>
    </div>
  );
}
