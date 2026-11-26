import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { catalog as bundled, Product } from "./catalog";
import { supabase } from "./supabase";
const Context = createContext({ catalog: bundled, status: "cargando" });
export function CatalogProvider({ children }: { children: ReactNode }) {
  const [state, set] = useState({ catalog: bundled, status: "cargando" });
  useEffect(() => {
    let active = true;
    async function load() {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("arrival");
      if (active)
        set(
          error
            ? { catalog: bundled, status: "Catálogo de respaldo" }
            : { catalog: data as Product[], status: "Supabase" },
        );
    }
    load().catch(() => {
      if (active) set({ catalog: bundled, status: "Catálogo de respaldo" });
    });
    return () => {
      active = false;
    };
  }, []);
  return <Context.Provider value={state}>{children}</Context.Provider>;
}
export function useCatalog() {
  const { catalog, status } = useContext(Context);
  const find = (id: string) =>
    catalog.find((p) => p.id === id) ||
    bundled.find((p) => p.id === id) || {
      ...bundled[0],
      id,
      name: "Artículo fuera de catálogo",
      stock: 0,
      price: 0,
    };
  return {
    catalog,
    status,
    find,
    categories: [...new Set(catalog.map((p) => p.category))],
  };
}
export const productPath = (id: string) =>
  bundled.some((p) => p.id === id)
    ? "/producto/" + id + "/"
    : "/producto/?id=" + encodeURIComponent(id);
