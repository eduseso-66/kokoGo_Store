import { useEffect, useState } from "react";
import Link from "next/link";
import { useShop } from "../lib/shop";
type Review = { author: string; name: string; rating: number; text: string };
export default function Reviews({ id }: { id: string }) {
  const { identity } = useShop(),
    [reviews, show] = useState<Review[]>([]),
    [rating, R] = useState(5),
    [text, T] = useState(""),
    [msg, M] = useState("");
  const key = "kokogo:reviews:" + id;
  useEffect(() => {
    try {
      show(JSON.parse(localStorage.getItem(key) || "[]"));
    } catch {}
  }, [key]);
  return (
    <section className="sheet">
      <h2>Reseñas y calificaciones</h2>
      {reviews.length ? (
        <>
          <b>
            {(
              reviews.reduce((n, r) => n + r.rating, 0) / reviews.length
            ).toFixed(1)}{" "}
            / 5 · {reviews.length} opiniones
          </b>
          {reviews.map((r) => (
            <article key={r.author}>
              <p>
                <b>{r.name}</b> · {r.rating}/5
              </p>
              <p>{r.text}</p>
            </article>
          ))}
        </>
      ) : (
        <p>Sé la primera persona en compartir su opinión.</p>
      )}
      {identity ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!text.trim()) return;
            try {
              const current: Review[] = JSON.parse(
                localStorage.getItem(key) || "[]",
              );
              const next = [
                {
                  author: identity.id,
                  name: identity.name,
                  rating,
                  text: text.trim(),
                },
                ...current.filter((r) => r.author !== identity.id),
              ];
              localStorage.setItem(key, JSON.stringify(next));
              show(next);
              T("");
              M("Tu opinión se guardó en este navegador.");
            } catch {
              M("No se pudo guardar la opinión.");
            }
          }}
        >
          <label>
            Calificación
            <select value={rating} onChange={(e) => R(Number(e.target.value))}>
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} de 5
                </option>
              ))}
            </select>
          </label>
          <label>
            Tu experiencia
            <textarea
              required
              maxLength={600}
              value={text}
              onChange={(e) => T(e.target.value)}
            />
          </label>
          <button>Guardar opinión</button>
          <p role="status">{msg}</p>
        </form>
      ) : (
        <Link href={"/cuenta/?volver=/producto/" + id + "/"}>
          Iniciar sesión para opinar
        </Link>
      )}
    </section>
  );
}
