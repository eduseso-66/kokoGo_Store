import { useEffect, useState } from "react";
import Link from "next/link";
import { useShop } from "../lib/shop";
export default function Welcome() {
  const { ready, identity } = useShop(),
    [open, show] = useState(false);
  useEffect(() => {
    if (!ready || identity) return;
    try {
      if (localStorage.getItem("kokogo:welcome")) return;
      localStorage.setItem("kokogo:welcome", "1");
    } catch {}
    show(true);
  }, [ready, identity]);
  if (!open || identity) return null;
  return (
    <aside className="welcome" aria-label="Bienvenida">
      <span>
        <b>Bienvenido a KokoGO.</b> Entra a tu cuenta para guardar tus favoritos
        y conservar tu bolsa entre visitas.
      </span>
      <Link href="/cuenta/">Iniciar sesión</Link>
      <button aria-label="Cerrar bienvenida" onClick={() => show(false)}>
        ×
      </button>
    </aside>
  );
}
