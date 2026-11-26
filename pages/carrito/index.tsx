import { useState } from "react";
import { postal } from "../../lib/auth";
import Link from "next/link";
import { Page } from "../../components/Store";
import { mx, quote } from "../../lib/catalog";
import {useCatalog,productPath} from "../../lib/catalog-source";
import { useShop } from "../../lib/shop";
export default function Cart() {
 const {find}=useCatalog();
  const { s, set, adjust, subtotal, units, discount, identity } = useShop();
  const [code, change] = useState(s.coupon || ""),
    [msg, message] = useState("");
  const cp = s.postalCode || "";
  return (
    <Page title="Tu bolsa">
      {s.cart.map((l) => {
        const p = find(l.id);
        return (
          <div className="line" key={l.id + l.v}>
            <Link href={productPath(p.id)}>
              <img
                className="bagphoto"
                src={"/productos/" + p.id + ".webp"}
                alt=""
              />
              <small>
                {p.brand} · {mx(p.price)} por unidad
              </small>
              <br />
              <b>{p.name}</b> · {l.v}
            </Link>
            <b>{mx(p.price * l.n)}</b>
            <div>
              <button
                aria-label={"Quitar una unidad de " + p.name}
                onClick={() => adjust(l.id, l.v, -1)}
              >
                −
              </button>{" "}
              {l.n}{" "}
              <button
                disabled={units(l.id) >= p.stock}
                aria-label={"Agregar una unidad de " + p.name}
                onClick={() => adjust(l.id, l.v, 1)}
              >
                +
              </button>
            </div>
          </div>
        );
      })}
      {s.cart.length ? (
        <>
          <p>
            Subtotal <b>{mx(subtotal)} MXN</b>
          </p>
          <div className="carttools">
            <label>
              Código postal
              <input
                maxLength={5}
                inputMode="numeric"
                value={cp}
                onChange={(e) => {
                  const value = postal(e.target.value);
                  set((m) => ({ ...m, postalCode: value }));
                }}
              />
            </label>
            <p aria-live="polite">
              {cp.length === 5
                ? "Envío estándar " +
                  mx(quote(cp, false).fee) +
                  " · " +
                  quote(cp, false).days
                : "Ingresa cinco dígitos para cotizar."}
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const valid = code.trim().toUpperCase() === "KOKO10";
                set((m) => ({ ...m, coupon: valid ? "KOKO10" : "" }));
                message(valid ? "Cupón aplicado." : "Código no válido.");
              }}
            >
              <label>
                Código de descuento
                <input
                  value={code}
                  onChange={(e) => change(e.target.value)}
                  maxLength={20}
                />
              </label>
              <button>Aplicar cupón</button>
            </form>
            <p role="status">{msg}</p>
            {discount > 0 && (
              <p>
                Descuento KOKO10: −{mx(discount)}{" "}
                <button
                  onClick={() => {
                    set((m) => ({ ...m, coupon: "" }));
                    change("");
                    message("");
                  }}
                >
                  Quitar
                </button>
              </p>
            )}
            {cp.length === 5 && (
              <h3>
                Total estimado {mx(subtotal - discount + quote(cp, false).fee)}
              </h3>
            )}
          </div>
          <Link className="cta" href="/checkout/">
            {identity ? "Continuar al checkout" : "Continuar como invitado"}
          </Link>
        </>
      ) : (
        <>
          <p>Tu bolsa está vacía.</p>
          <Link className="cta" href="/busqueda/">
            Explorar catálogo
          </Link>
        </>
      )}
    </Page>
  );
}
