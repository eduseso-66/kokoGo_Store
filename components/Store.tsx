import { productPath } from "../lib/catalog-source";
import HelpChat from "./HelpChat";
import Link from "next/link";
import Head from "next/head";
import { ReactNode } from "react";
import { Product, mx } from "../lib/catalog";
import { art } from "../lib/art";
import { useShop } from "../lib/shop";
export function Art({
  id,
  zoom = false,
  tone = 0,
}: {
  id: string;
  zoom?: boolean;
  tone?: number;
}) {
  return (
    <div
      aria-hidden
      className={"thumb " + id + (zoom ? " zoom" : "")}
      style={{ filter: tone ? "saturate(.2) brightness(.89)" : undefined }}
      dangerouslySetInnerHTML={{ __html: art(id) }}
    />
  );
}
export function Cards({ items }: { items: Product[] }) {
  return (
    <div className="products">
      {items.map((p) => (
        <Link className="card" href={productPath(p.id)} key={p.id}>
          <img
            className="thumb cardphoto"
            src={"/productos/" + p.id + ".webp"}
            alt=""
            loading="lazy"
          />
          <small>
            {p.category} · {p.brand}
          </small>
          <strong>{p.name}</strong>
          <span>
            {mx(p.price)} {p.previous > p.price && <del>{mx(p.previous)}</del>}
          </span>
        </Link>
      ))}
    </div>
  );
}
export function Page({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="page">
      <Head>
        <title>{title} | KokoGO</title>
        <meta
          name="description"
          content={title + " en KokoGO, tienda de tecnología."}
        />
      </Head>
      <h1>{title}</h1>
      {children}
    </section>
  );
}
export function Frame({ children }: { children: ReactNode }) {
  const { s } = useShop();
  return (
    <>
      <header>
        <Link className="logo" href="/">
          Koko<span>GO</span>
        </Link>
        <nav aria-label="Tienda">
          <Link href="/categorias/">Categorías</Link>
          <Link href="/busqueda/">Buscar</Link>
          <Link href="/favoritos/">Favoritos</Link>
          <Link href="/cuenta/">Cuenta</Link>
        </nav>
        <Link className="baglink" href="/carrito/">
          Bolsa ({s.cart.reduce((a, l) => a + l.n, 0)})
        </Link>
      </header>
      <main>{children}</main>
      <footer>
        <b>KokoGO</b>
        <div>
          {[
            ["Ayuda", "ayuda"],
            ["Contacto", "ayuda/contacto"],
            ["Sobre KokoGO", "ayuda/empresa"],
            ["Pedidos", "pedidos"],
            ["Privacidad", "ayuda/privacidad"],
            ["Términos", "ayuda/terminos"],
            ["Devoluciones", "ayuda/reembolsos"],
            ["Panel", "admin"],
          ].map(([name, path]) => (
            <Link key={path} href={"/" + path + "/"}>
              {name}
            </Link>
          ))}
          <small>México · MXN</small>
        </div>
      </footer>
      <HelpChat />
    </>
  );
}
