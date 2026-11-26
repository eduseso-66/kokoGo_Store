import Link from "next/link";
import { Page } from "../../components/Store";
export default function Help() {
  return (
    <Page title="Centro de ayuda">
      {[
        [
          "¿Quién envía mi compra?",
          "En el modelo de dropshipping, cada proveedor prepara y envía sus artículos.",
        ],
        [
          "¿Cómo confirmo un pedido?",
          "Inicia sesión, revisa los artículos en tu bolsa, completa la dirección y confirma el resumen del pedido.",
        ],
        [
          "¿Dónde consulto mi envío?",
          "Abre Mis pedidos desde el mismo perfil. Ahí encontrarás el estado registrado y podrás abrir una solicitud.",
        ],
      ].map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
      <p>
        <Link href="/pedidos/">Consultar pedidos y reclamos</Link>
      </p>
    </Page>
  );
}
