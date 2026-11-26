import { useState } from "react";
import { Page } from "../../components/Store";
import { useShop } from "../../lib/shop";
import { mx } from "../../lib/catalog";
import {useCatalog} from "../../lib/catalog-source";
export default function Orders() {
 const {find}=useCatalog();
  const { s, set } = useShop();
  const orders = s.orders.filter((o) => o.owner === s.owner);
  const [selected, Q] = useState(""),
    [reason, R] = useState("");
  return (
    <Page title="Mis pedidos">
      {!orders.length && <p>Aquí aparecerán tus pedidos.</p>}
      {orders.map((o) => (
        <article className="sheet" key={o.id}>
          <h2>Pedido {o.id}</h2>
          <p>
            {new Date(o.date).toLocaleDateString("es-MX")} · {o.method} ·{" "}
            {mx(o.total)}
          </p>
          {o.lines.map((l) => (
            <p key={l.id + l.v}>
              {l.n} × {find(l.id).name} · {l.v}
            </p>
          ))}
          <b>Seguimiento · {o.status}</b>
          <p>
            Entrega estimada en {o.days}.{" "}
            {o.status !== "Confirmado" && "Guía KG-" + o.id}
          </p>
          {s.claims.some((c) => c.order === o.id) ? (
            <p>Solicitud: {s.claims.find((c) => c.order === o.id)?.status}</p>
          ) : selected === o.id ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                set((m) => ({
                  ...m,
                  claims: [
                    ...m.claims,
                    { order: o.id, reason, status: "Recibida" },
                  ],
                }));
                Q("");
              }}
            >
              <label>
                Motivo de devolución o reclamo
                <input
                  required
                  maxLength={500}
                  pattern={".*\\S.*"}
                  value={reason}
                  onChange={(e) => R(e.target.value)}
                />
              </label>
              <button>Registrar solicitud</button>
            </form>
          ) : (
            <button
              onClick={() => {
                Q(o.id);
                R("");
              }}
            >
              Solicitar devolución o reclamo
            </button>
          )}
        </article>
      ))}
    </Page>
  );
}
