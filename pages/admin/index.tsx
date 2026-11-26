import { useState } from "react";
import { useShop } from "../../lib/shop";
import { mx } from "../../lib/catalog";
import {useCatalog} from "../../lib/catalog-source";
import { Page } from "../../components/Store";
const tabs = [
  "Resumen",
  "Productos",
  "Categorías",
  "Proveedores",
  "Pedidos",
  "Clientes",
  "Reclamos",
];
const states = ["Confirmado", "En tránsito", "Entregado"];
export default function Admin() {
 const {catalog,categories,find,status}=useCatalog();
  const { s, set } = useShop(),
    [tab, T] = useState(tabs[0]);
  const sales = catalog
    .map((p) => ({
      p,
      n: s.orders.reduce(
        (n, o) =>
          n + o.lines.filter((l) => l.id === p.id).reduce((v, l) => v + l.n, 0),
        0,
      ),
    }))
    .sort((a, b) => b.n - a.n);
  return (
    <Page title="Panel de administración">
      <p>Fuente del catálogo: {status}</p><div className="tabbar">
        {tabs.map((t) => (
          <button aria-pressed={tab === t} key={t} onClick={() => T(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="sheet">
        <h2>{tab}</h2>
        {tab === "Resumen" && (
          <>
            <p>
              Pedidos registrados <b>{s.orders.length}</b>
            </p>
            <p>
              Ventas de productos{" "}
              <b>{mx(s.orders.reduce((n, o) => n + o.total - o.fee, 0))}</b>
            </p>
            <p>
              Margen estimado (30 %){" "}
              <b>
                {mx(s.orders.reduce((n, o) => n + (o.total - o.fee) * 0.3, 0))}
              </b>
            </p>
            <h3>Productos más vendidos</h3>
            {sales.some((x) => x.n) ? (
              sales
                .filter((x) => x.n)
                .map((x) => (
                  <p key={x.p.id}>
                    {x.p.name} · {x.n} unidades
                  </p>
                ))
            ) : (
              <p>Aún no hay ventas.</p>
            )}
          </>
        )}
        {tab === "Productos" &&
          catalog.map((p) => (
            <p key={p.id}>
              {p.name} · {mx(p.price)} · {p.stock} unidades · {p.supplier}
            </p>
          ))}
        {tab === "Categorías" &&
          categories.map((c) => (
            <p key={c}>
              {c} · {catalog.filter((p) => p.category === c).length} productos
            </p>
          ))}
        {tab === "Proveedores" &&
          [...new Set(catalog.map((p) => p.supplier))].map((x) => (
            <div key={x}>
              <h3>{x}</h3>
              <p>
                {catalog
                  .filter((p) => p.supplier === x)
                  .map((p) => p.name)
                  .join(", ")}
              </p>
            </div>
          ))}
        {tab === "Clientes" &&
          (s.profiles.length ? (
            s.profiles.map((p) => (
              <p key={p.email}>
                {p.name} · {p.email}
              </p>
            ))
          ) : (
            <p>Aún no hay perfiles locales.</p>
          ))}
        {tab === "Pedidos" &&
          (s.orders.length ? (
            s.orders.map((o) => (
              <div className="entry" key={o.id}>
                <b>
                  {o.id} · {mx(o.total)}
                </b>
                <p>
                  {[...new Set(o.lines.map((l) => find(l.id).supplier))].join(
                    ", ",
                  )}
                </p>
                <label>
                  Seguimiento
                  <select
                    value={o.status}
                    onChange={(e) =>
                      set((m) => ({
                        ...m,
                        orders: m.orders.map((x) =>
                          x.id === o.id ? { ...x, status: e.target.value } : x,
                        ),
                      }))
                    }
                  >
                    {states.map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>
              </div>
            ))
          ) : (
            <p>Aún no hay pedidos.</p>
          ))}
        {tab === "Reclamos" &&
          (s.claims.length ? (
            s.claims.map((c) => (
              <div key={c.order}>
                <b>{c.order}</b>
                <p>{c.reason}</p>
                <label>
                  Estado
                  <select
                    value={c.status}
                    onChange={(e) =>
                      set((m) => ({
                        ...m,
                        claims: m.claims.map((x) =>
                          x.order === c.order
                            ? { ...x, status: e.target.value }
                            : x,
                        ),
                      }))
                    }
                  >
                    {["Recibida", "En revisión", "Resuelta"].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>
              </div>
            ))
          ) : (
            <p>Aún no hay solicitudes.</p>
          ))}
      </div>
    </Page>
  );
}
