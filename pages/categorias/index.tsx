import Link from "next/link";
import {useCatalog} from "../../lib/catalog-source";
import { Art, Page } from "../../components/Store";
export default function Categories() {
 const {catalog,categories}=useCatalog();
  return (
    <Page title="Categorías">
      <div className="products">
        {categories.map((c) => (
          <Link
            className="card"
            key={c}
            href={{ pathname: "/busqueda/", query: { categoria: c } }}
          >
            <Art id={catalog.find((p) => p.category === c)!.id} />
            <strong>{c}</strong>
          </Link>
        ))}
      </div>
    </Page>
  );
}
