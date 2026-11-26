import Link from "next/link";
import Head from "next/head";
import { Art, Cards } from "../components/Store";
import Newsletter from "../components/Newsletter";
import Welcome from "../components/Welcome";
import {useCatalog,productPath} from "../lib/catalog-source";
export default function Home() {
 const {catalog,categories}=useCatalog();
  return (
    <>
      <Head>
        <title>KokoGO | Tecnología para tu espacio</title>
        <meta
          name="description"
          content="Teclados compactos, audio y accesorios para tu escritorio."
        />
      </Head>
      <Welcome />
      <section className="spotlight">
        <p>Teclado Forma 65</p>
        <h1>Tu escritorio, en armonía.</h1>
        <p className="lead">Teclas compactas. Más espacio para tus ideas.</p>
        <div className="heroactions">
          <Link className="cta" href="/producto/keys/">
            Ver el teclado
          </Link>
          <Link href="/busqueda/">Explorar catálogo</Link>
        </div>
        <div className="showpiece">
          <Art id="keys" />
        </div>
      </section>
      <nav className="catnav" aria-label="Categorías principales">
        {categories.map((c) => (
          <Link
            key={c}
            href={{ pathname: "/busqueda/", query: { categoria: c } }}
          >
            {c}
          </Link>
        ))}
      </nav>
      <section className="pair">
        {[
          {
            id: "audio",
            title: "Audífonos Onda",
            line: "Tu música, sin cables.",
          },
          {
            id: "lamp",
            title: "Lámpara Halo",
            line: "Una luz para cada momento.",
          },
        ].map((p) => (
          <Link
            key={p.id}
            href={productPath(p.id)}
            className={"campaign " + p.id}
          >
            <h2>{p.title}</h2>
            <p>{p.line}</p>
            <Art id={p.id} />
            <span>Descubrir</span>
          </Link>
        ))}
      </section>
      <section className="page">
        <h2>Favoritos del escritorio</h2>
        <Cards items={catalog.slice(0, 4)} />
      </section>
      <section className="page">
        <h2>Ofertas de la colección</h2>
        <p>
          Usa el código <strong>KOKO10</strong> para recibir un 10 % de
          descuento sobre los productos de tu bolsa.
        </p>
        <Cards items={catalog.filter((p) => p.price < p.previous)} />
      </section>
      <section className="trust">
        <div>
          <h3>Envío por código postal</h3>
          <Link href="/ayuda/envios/">Consultar costos y plazos</Link>
        </div>
        <div>
          <h3>Devoluciones</h3>
          <Link href="/ayuda/reembolsos/">Conocer el proceso</Link>
        </div>
        <div>
          <h3>Atención al cliente</h3>
          <Link href="/ayuda/contacto/">Registrar una consulta</Link>
        </div>
      </section>
      <Newsletter />
    </>
  );
}
