import { useState } from "react";
import type { Product } from "../lib/catalog";
export default function Gallery({
  p,
  variant,
}: {
  p: Product;
  variant: string;
}) {
  const [view, V] = useState("Completa"),
    [zoom, Z] = useState(false);
  return (
    <div>
      <div className={"photoframe " + (zoom ? "magnified" : "")}>
        <img
          src={
            "/productos/" +
            p.id +
            (view === "Detalle" ? "-detalle" : "") +
            ".webp"
          }
          alt={
            p.name + ", vista " + view.toLowerCase() + " en " + p.variants[0]
          }
        />
      </div>
      <div className="gallerytools">
        {["Completa", "Detalle"].map((x) => (
          <button
            key={x}
            aria-pressed={view === x}
            onClick={() => {
              V(x);
              Z(false);
            }}
          >
            {x}
          </button>
        ))}
        <button aria-pressed={zoom} onClick={() => Z(!zoom)}>
          {zoom ? "Reducir" : "Ampliar"}
        </button>
      </div>
      {variant !== p.variants[0] && (
        <small>
          Imagen del acabado {p.variants[0]}. Selección: {variant}.
        </small>
      )}
    </div>
  );
}
