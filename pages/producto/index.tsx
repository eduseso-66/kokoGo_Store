import { useRouter } from "next/router";
import ProductPage from "./[id]";
export default function Detail() {
  const router = useRouter();
  return router.isReady ? (
    <ProductPage id={String(router.query.id || "")} />
  ) : null;
}
