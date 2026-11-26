import { lifetime, postal, cleanName } from "../../lib/auth";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { Page } from "../../components/Store";
import { AddressFields, emptyAddress } from "../../components/Address";
import { mx, quote } from "../../lib/catalog";
import {useCatalog} from "../../lib/catalog-source";
import { useShop, Order } from "../../lib/shop";
export default function Checkout() {
 const {find}=useCatalog();
  const { s, set, subtotal, discount, profile } = useShop(),
    router = useRouter();
  const [step, S] = useState(1),
    [a, A] = useState(emptyAddress),
    [express, E] = useState(false),
    [method, M] = useState("Tarjeta"),
    [result, R] = useState("Aprobada"),
    [error, X] = useState("");
  const sent = useRef(false);
  useEffect(() => {
    if (profile?.address)
      A({ ...profile.address, cp: s.postalCode || profile.address.cp });
    else if (s.postalCode) A((a) => ({ ...a, cp: s.postalCode! }));
  }, [profile?.address, s.postalCode]);
  const rate = quote(a.cp, express),
    total = subtotal - discount + rate.fee,
    canExpress = s.cart.every((l) => find(l.id).fast);
  function submit() {
    X("");
    if (profile && lifetime() <= 0) {
      router.replace("/cuenta/?volver=/checkout/");
      return;
    }
    if (
      !a.name.trim() ||
      a.name !== cleanName(a.name) ||
      !a.street.trim() ||
      !a.city.trim() ||
      postal(a.cp) !== a.cp ||
      a.cp.length !== 5
    ) {
      S(1);
      X("Revisa los datos de entrega.");
      return;
    }
    if (step < 3) {
      S(step + 1);
      return;
    }
    if (method === "Tarjeta" && result === "Rechazada") {
      X("Tarjeta rechazada. Elige otra tarjeta para continuar.");
      return;
    }
    if (sent.current || !s.cart.length) return;
    sent.current = true;
    const o: Order = {
      id: crypto.randomUUID().slice(0, 8).toUpperCase(),
      owner: s.owner,
      lines: s.cart,
      total,
      fee: rate.fee,
      date: new Date().toISOString(),
      method,
      days: rate.days,
      status: "Confirmado",
    };
    set((m) => ({ ...m, orders: [o, ...m.orders], cart: [], coupon: "" }));
    router.push("/checkout/confirmacion/?pedido=" + o.id);
  }
  return (
    <Page title="Finalizar compra">
      {s.cart.length ? (
        <div className="split">
          <form
            className="sheet"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            {!profile && <p>Compra como invitado</p>}
            <small>Paso {step} de 3</small>
            <h2>{["Dirección", "Envío", "Pago"][step - 1]}</h2>
            {step === 1 ? (
              <>
                <p>Indica dónde quieres recibir tu pedido.</p>
                {profile?.addresses?.length ? (
                  <label>
                    Usar dirección guardada
                    <select
                      defaultValue=""
                      onChange={(e) => {
                        const selected =
                          profile.addresses?.[Number(e.target.value)];
                        if (e.target.value !== "" && selected) A(selected);
                      }}
                    >
                      <option value="">Selecciona una dirección</option>
                      {profile.addresses.map((x, i) => (
                        <option key={i} value={i}>
                          {x.street}, {x.city}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : null}
                <AddressFields a={a} update={A} />
              </>
            ) : step === 2 ? (
              <>
                <p>
                  Entrega a {a.city}, CP {a.cp}.
                </p>
                <label>
                  Modalidad
                  <select
                    value={express ? "express" : "base"}
                    onChange={(e) => E(e.target.value === "express")}
                  >
                    <option value="base">Estándar</option>
                    {canExpress && <option value="express">Exprés</option>}
                  </select>
                </label>
                <p>
                  {rate.days} · {mx(rate.fee)}
                </p>
              </>
            ) : (
              <>
                <p>Al confirmar se registrará el pedido sin efectuar cargos.</p>
                <label>
                  Método
                  <select
                    value={method}
                    onChange={(e) => {
                      M(e.target.value);
                      X("");
                    }}
                  >
                    {["Tarjeta", "SPEI", "OXXO"].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>
                {method === "Tarjeta" ? (
                  <label>
                    Tarjeta
                    <select
                      value={result}
                      onChange={(e) => {
                        R(e.target.value);
                        X("");
                      }}
                    >
                      <option value="Aprobada">•••• 4242</option>
                      <option value="Rechazada">•••• 0002</option>
                    </select>
                  </label>
                ) : (
                  <p>Método seleccionado: {method}.</p>
                )}
              </>
            )}
            <p role="alert">{error}</p>
            {step > 1 && (
              <button
                type="button"
                onClick={() => {
                  S(step - 1);
                  X("");
                }}
              >
                Volver
              </button>
            )}{" "}
            <button className="cta">
              {step === 3 ? "Confirmar pedido" : "Continuar"}
            </button>
          </form>
          <aside className="sheet">
            <h2>Resumen</h2>
            {s.cart.map((l) => (
              <p key={l.id + l.v}>
                {l.n} × {find(l.id).name} · {l.v} · {mx(find(l.id).price * l.n)}
              </p>
            ))}
            <p>Subtotal {mx(subtotal)}</p>
            {discount > 0 && (
              <p>
                Descuento {s.coupon}: −{mx(discount)}
              </p>
            )}
            <p>Envío {step === 1 ? "por calcular" : mx(rate.fee)}</p>
            {step > 1 && <b>Total {mx(total)} MXN</b>}
            <p>
              <Link href="/ayuda/envios/" target="_blank">
                Política de envío
              </Link>{" "}
              ·{" "}
              <Link href="/ayuda/reembolsos/" target="_blank">
                Devoluciones
              </Link>
            </p>
          </aside>
        </div>
      ) : (
        <Link href="/carrito/">Volver a la bolsa</Link>
      )}
    </Page>
  );
}
