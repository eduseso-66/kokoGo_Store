import { useEffect, ReactNode } from "react";
import { useRouter } from "next/router";
import { useShop } from "../lib/shop";
export function Access({ children }: { children: ReactNode }) {
  const router = useRouter(),
    { identity, ready } = useShop();
  const guarded = ["pedidos", "favoritos", "admin"].includes(
    router.pathname.split("/")[1],
  );
  useEffect(() => {
    if (router.isReady && ready && guarded && !identity)
      router.replace({
        pathname: "/cuenta/",
        query: { volver: router.asPath },
      });
  }, [router.isReady, router.asPath, guarded, ready, identity]);
  return guarded && (!ready || !identity) ? (
    <section className="page" role="status">
      Verificando sesión…
    </section>
  ) : (
    <>{children}</>
  );
}
