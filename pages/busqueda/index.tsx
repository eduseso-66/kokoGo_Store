import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { Page, Cards } from "../../components/Store";
import {useCatalog} from "../../lib/catalog-source";
export default function Search() {
 const {catalog,categories}=useCatalog();
  const router = useRouter();
  const [q, Q] = useState(""),
    [cat, C] = useState(""),
    [brand, B] = useState(""),
    [price, P] = useState(""),
    [fast, F] = useState(false),
    [stars, S] = useState("");
  const [sub, U] = useState(""),
    [feature, H] = useState(""),
    [sort, O] = useState("Popularidad"),
    [list, L] = useState(false);
  useEffect(() => {
    if (router.isReady) C(String(router.query.categoria || ""));
  }, [router.isReady, router.query.categoria]);
  const norm = (v: string) =>
    v
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  const items = catalog
    .filter(
      (p) =>
        norm(
          p.name +
            " " +
            p.category +
            " " +
            p.brand +
            " " +
            p.sub +
            " " +
            p.feature +
            " " +
            p.spec,
        ).includes(norm(q.trim())) &&
        (!cat || p.category === cat) &&
        (!sub || p.sub === sub) &&
        (!feature || p.feature === feature) &&
        (!brand || p.brand === brand) &&
        (!price || p.price <= Number(price)) &&
        (!fast || p.fast) &&
        p.rating >= Number(stars),
    )
    .sort((a, b) =>
      sort === "Precio ascendente"
        ? a.price - b.price
        : sort === "Precio descendente"
          ? b.price - a.price
          : sort === "Novedad"
            ? b.arrival - a.arrival
            : b.popularity - a.popularity,
    );
  return (
    <Page title="Encuentra tu equipo">
      <div className="filterbar">
        <label>
          Búsqueda
          <input
            type="search"
            list="suggestions"
            value={q}
            onChange={(e) => Q(e.target.value)}
            placeholder="Producto o marca"
          />
        </label>
        <datalist id="suggestions">
          {catalog.map((p) => (
            <option key={p.id}>{p.name}</option>
          ))}
        </datalist>
        <label>
          Categoría
          <select
            value={cat}
            onChange={(e) => {
              C(e.target.value);
              U("");
            }}
          >
            <option value="">Todas</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Subcategoría
          <select value={sub} onChange={(e) => U(e.target.value)}>
            <option value="">Todas</option>
            {catalog
              .filter((p) => !cat || p.category === cat)
              .map((p) => (
                <option key={p.id}>{p.sub}</option>
              ))}
          </select>
        </label>
        <label>
          Característica
          <select value={feature} onChange={(e) => H(e.target.value)}>
            <option value="">Todas</option>
            {[...new Set(catalog.map((p) => p.feature))].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          Marca
          <select value={brand} onChange={(e) => B(e.target.value)}>
            <option value="">Todas</option>
            {[...new Set(catalog.map((p) => p.brand))].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Precio máximo (MXN)
          <input
            type="number"
            min="0"
            value={price}
            onChange={(e) => P(e.target.value)}
          />
        </label>
        <label>
          Calificación
          <select value={stars} onChange={(e) => S(e.target.value)}>
            <option value="">Todas</option>
            <option value="4.5">4.5 o más</option>
            <option value="4.7">4.7 o más</option>
          </select>
        </label>
        <label>
          <input
            type="checkbox"
            checked={fast}
            onChange={(e) => F(e.target.checked)}
          />{" "}
          Envío exprés
        </label>
      </div>
      <p aria-live="polite">{items.length} productos</p>
      <div className="viewcontrols">
        <label>
          Ordenar por
          <select value={sort} onChange={(e) => O(e.target.value)}>
            {[
              "Popularidad",
              "Novedad",
              "Precio ascendente",
              "Precio descendente",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <button aria-pressed={!list} onClick={() => L(false)}>
          Parrilla
        </button>
        <button aria-pressed={list} onClick={() => L(true)}>
          Lista
        </button>
      </div>
      <div className={list ? "listview" : ""}>
        <Cards items={items} />
      </div>
      {!items.length && <p>Prueba otra búsqueda o ajusta los filtros.</p>}
    </Page>
  );
}
