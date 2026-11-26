import { supabase } from "../lib/supabase";
import { useState } from "react";
import Link from "next/link";
export default function Newsletter() {
  const [email, E] = useState(""),
    [msg, M] = useState("");
  return (
    <section className="newsletter">
      <div>
        <h2>El correo de KokoGO</h2>
        <p>Elige recibir novedades de audio, gaming y accesorios.</p>
      </div>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const mail = email.trim().toLowerCase();
          try {
            const { error } = await supabase.rpc("subscribe_newsletter", {
              address: mail,
            });
            if (error) throw error;
            M("Suscripción registrada.");
            E("");
          } catch {
            M("No se pudo guardar la preferencia.");
          }
        }}
      >
        <label>
          Correo electrónico
          <input
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={email}
            onChange={(e) => E(e.target.value)}
          />
        </label>
        <label>
          <input type="checkbox" required /> Acepto el{" "}
          <Link href="/ayuda/privacidad/">aviso de privacidad</Link>.
        </label>
        <button className="cta">Suscribirme</button>
        <p role="status">{msg}</p>
      </form>
    </section>
  );
}
