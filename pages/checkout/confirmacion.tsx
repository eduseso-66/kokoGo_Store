import { useRouter } from "next/router";
import Link from "next/link";
import { Page } from "../../components/Store";
import { useShop } from "../../lib/shop";
import { mx } from "../../lib/catalog";
export default function Confirmation() {
  const { s, identity } = useShop();
  const id = useRouter().query.pedido,
    o = s.orders.find((x) => x.id === id && x.owner === s.owner);
  return (
    <Page title={o ? "Pedido confirmado" : "Confirmación"}>
      {o && (
        <p>
          Pedido {o.id} · {o.method} · {mx(o.total)} MXN. Entrega estimada en{" "}
          {o.days}.
        </p>
      )}
      <Link className="cta" href={identity ? "/pedidos/" : "/busqueda/"}>
        {identity ? "Ver mis pedidos" : "Volver al catálogo"}
      </Link>
    </Page>
  );
}
