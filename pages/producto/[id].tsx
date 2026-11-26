import { useCatalog } from "../../lib/catalog-source";
import { useRouter } from "next/router";
import { postal } from "../../lib/auth";
import { useState } from "react";
import Link from "next/link";
import Gallery from "../../components/Gallery";
import Reviews from "../../components/Reviews";
import { Cards, Page } from "../../components/Store";
import { catalog as bundled, mx, quote } from "../../lib/catalog";
import { useShop } from "../../lib/shop";
export const getStaticPaths = () => ({
  paths: bundled.map((p) => ({ params: { id: p.id } })),
  fallback: false,
});
export const getStaticProps = ({ params }: { params: { id: string } }) => ({
  props: { id: params.id },
});
function Product({ id }: { id: string }) {
  const router = useRouter();
  const { find, catalog } = useCatalog();
  const p = find(id),
    shop = useShop();
  const [v, V] = useState(
      p.variants.includes(String(router.query.acabado))
        ? String(router.query.acabado)
        : p.variants[0],
    ),
    [cp, C] = useState(""),
    [msg, M] = useState("");
  return (
    <Page title={p.name}>
      <div className="split">
        <Gallery p={p} variant={v} />
        <div>
          <small>
            {p.category} · {p.brand}
          </small>
          <h2>{mx(p.price)} MXN</h2>
          <p>{p.description}</p>
          <p>{p.long}</p>
          <label>
            Acabado
            <select value={v} onChange={(e) => V(e.target.value)}>
              {p.variants.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <p>
            {p.stock} unidades disponibles · {p.rating}/5
          </p>
          <button
            className="cta"
            disabled={shop.units(id) >= p.stock}
            onClick={() => {
              if (!shop.identity) {
                router.push({
                  pathname: "/cuenta/",
                  query: { volver: "/producto/" + id + "/", acabado: v },
                });
                return;
              }
              shop.adjust(id, v, 1);
              M("Agregado a tu bolsa.");
            }}
          >
            Agregar a la bolsa
          </button>{" "}
          <button
            aria-pressed={shop.s.favorites.includes(id)}
            onClick={() =>
              shop.identity
                ? shop.favorite(id)
                : router.push({
                    pathname: "/cuenta/",
                    query: { volver: "/producto/" + id + "/" },
                  })
            }
          >
            {shop.s.favorites.includes(id)
              ? "Quitar de favoritos"
              : "Guardar en favoritos"}
          </button>
          {!shop.identity && (
            <button
              disabled={!shop.ready || shop.units(id) >= p.stock}
              onClick={() => {
                shop.adjust(id, v, 1);
                router.push("/carrito/");
              }}
            >
              Comprar como invitado
            </button>
          )}
          <p role="status">
            {msg} {msg && <Link href="/carrito/">Ver bolsa</Link>}
          </p>
          <label>
            Estimar envío por código postal
            <input
              value={cp}
              maxLength={5}
              inputMode="numeric"
              placeholder="Ej. 86500"
              onChange={(e) => C(postal(e.target.value))}
            />
          </label>
          {/^\d{5}$/.test(cp) && (
            <p>
              Estándar · {quote(cp, false).days} · {mx(quote(cp, false).fee)}
            </p>
          )}
        </div>
      </div>
      <section className="sheet">
        <h2>Especificaciones técnicas</h2>
        <dl>
          {[
            ["Marca", p.brand],
            ["Tipo", p.sub],
            ["Característica", p.feature],
            ["Especificación", p.spec],
            ["Acabados", p.variants.join(", ")],
          ].map(([k, v]) => (
            <div className="specrow" key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Reviews id={id} />
      <details>
        <summary>Preguntas sobre el producto</summary>
        <p>
          ¿Quién prepara mi pedido? El proveedor asignado para este artículo es{" "}
          {p.supplier}.
        </p>
      </details>
      <section>
        <h2>Completa tu equipo</h2>
        <Cards
          items={catalog
            .filter((x) => x.id !== id)
            .sort(
              (a, b) =>
                Number(b.category === p.category) -
                Number(a.category === p.category),
            )
            .slice(0, 3)}
        />
      </section>
    </Page>
  );
}
export default function ProductPage({ id }: { id: string }) {
  const { catalog, status } = useCatalog();
  if (!catalog.some((p) => p.id === id))
    return (
      <Page
        title={
          status === "cargando" ? "Cargando producto" : "Producto no disponible"
        }
      >
        <Link href="/busqueda/">Volver al catálogo</Link>
      </Page>
    );
  return <Product key={id} id={id} />;
}
