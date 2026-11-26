import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { restore, forget, lifetime, Identity } from "./auth";
import {useCatalog} from "./catalog-source";
export type Line = { id: string; v: string; n: number };
export type Address = {
  name: string;
  street: string;
  city: string;
  cp: string;
};
export type Order = {
  id: string;
  owner: string;
  lines: Line[];
  total: number;
  fee: number;
  date: string;
  method: string;
  days: string;
  status: string;
};
export type Profile = {
  email: string;
  name: string;
  address?: Address;
  addresses?: Address[];
};
type Model = {
  coupon?: string;
  postalCode?: string;
  cart: Line[];
  favorites: string[];
  profiles: Profile[];
  owner: string;
  orders: Order[];
  claims: { order: string; reason: string; status: string }[];
};
const blank: Model = {
  cart: [],
  favorites: [],
  profiles: [],
  owner: "",
  orders: [],
  claims: [],
};
function useModel() {
 const {find}=useCatalog();
  const [s, set] = useState<Model>(blank),
    [ready, loaded] = useState(false),
    [identity, identify] = useState<Identity | null>(null);
  function activate(person: Identity | null) {
    let data = blank;
    if (person) {
      try {
        data =
          JSON.parse(
            localStorage.getItem("kokogo:shop:" + person.id) || "null",
          ) || blank;
      } catch {}
      const profile = data.profiles.find((p) => p.email === person.email) || {
        email: person.email,
        name: person.name,
      };
      data = {
        ...blank,
        ...data,
        owner: person.email,
        profiles: [profile],
        orders: data.orders.filter((o) => o.owner === person.email),
      };
    }
    if (!person) {
      try {
        data = {
          ...blank,
          ...JSON.parse(sessionStorage.getItem("kokogo:guest") || "{}"),
          owner: "",
          profiles: [],
        };
      } catch {}
    }
    identify(person);
    set(data);
    loaded(true);
  }
  function logout() {
    forget();
    activate(null);
  }
  useEffect(() => {
    let active = true;
    restore().then((p) => {
      if (active) activate(p);
    });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    if (!identity) return;
    const timer = setTimeout(logout, Math.max(0, lifetime()));
    return () => clearTimeout(timer);
  }, [identity]);
  useEffect(() => {
    if (ready)
      try {
        if (!identity) {
          sessionStorage.setItem("kokogo:guest", JSON.stringify(s));
          return;
        }
        localStorage.setItem("kokogo:shop:" + identity.id, JSON.stringify(s));
      } catch {}
  }, [s, ready, identity]);
  const units = (id: string) =>
    s.cart.filter((l) => l.id === id).reduce((a, l) => a + l.n, 0);
  function adjust(id: string, v: string, delta: number) {
    if (!ready || (identity && lifetime() <= 0)) return;
    set((m) => {
      const cart = m.cart.map((l) => ({ ...l }));
      const l = cart.find((l) => l.id === id && l.v === v);
      if (
        delta > 0 &&
        cart.filter((l) => l.id === id).reduce((a, l) => a + l.n, 0) >=
          find(id).stock
      )
        return m;
      if (l) l.n += delta;
      else if (delta > 0) cart.push({ id, v, n: 1 });
      return { ...m, cart: cart.filter((l) => l.n > 0) };
    });
  }
  function favorite(id: string) {
    set((m) => ({
      ...m,
      favorites: m.favorites.includes(id)
        ? m.favorites.filter((f) => f !== id)
        : [...m.favorites, id],
    }));
  }
  const subtotal = s.cart.reduce((a, l) => a + find(l.id).price * l.n, 0);
  return {
    discount: s.coupon === "KOKO10" ? Math.round(subtotal * 0.1) : 0,
    s,
    set,
    ready,
    identity,
    activate,
    logout,
    units,
    adjust,
    favorite,
    profile: s.profiles.find((p) => p.email === s.owner),
    subtotal,
  };
}
const Context = createContext<ReturnType<typeof useModel> | null>(null);
export function Provider({ children }: { children: ReactNode }) {
  return <Context.Provider value={useModel()}>{children}</Context.Provider>;
}
export function useShop() {
  return useContext(Context)!;
}
