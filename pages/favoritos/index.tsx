import { Cards, Page } from "../../components/Store";
import {useCatalog} from "../../lib/catalog-source";
import { useShop } from "../../lib/shop";
export default function Favorites() {
 const {catalog}=useCatalog();
  const { s } = useShop();
  return (
    <Page title="Tus favoritos">
      {s.favorites.length ? (
        <Cards items={catalog.filter((p) => s.favorites.includes(p.id))} />
      ) : (
        <p>Guarda un producto desde su ficha para encontrarlo aquí.</p>
      )}
    </Page>
  );
}
