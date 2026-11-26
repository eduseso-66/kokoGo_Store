import { supabase } from "../../lib/supabase";
import { useState } from "react";
import { Page } from "../../components/Store";
export default function Contact() {
  const [msg, M] = useState("");
  return (
    <Page title="Contacto">
      <form
        className="sheet narrow"
        onSubmit={async (e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const data = new FormData(form);
          try {
            const { error } = await supabase
              .from("contact_requests")
              .insert({
                email: String(data.get("correo")).trim(),
                subject: data.get("asunto"),
                message: String(data.get("mensaje")).trim(),
              });
            if (error) throw error;
            M("Tu consulta quedó registrada.");
            form.reset();
          } catch {
            M("No se pudo guardar la consulta.");
          }
        }}
      >
        <p>Tu consulta se registra en KokoGO para su revisión.</p>
        <label>
          Correo electrónico
          <input name="correo" required type="email" maxLength={254} />
        </label>
        <label>
          Asunto
          <select name="asunto">
            {["Productos", "Pedido", "Devolución", "Otra consulta"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          Mensaje
          <textarea name="mensaje" required minLength={5} maxLength={1000} />
        </label>
        <button className="cta">Registrar consulta</button>
        <p role="status">{msg}</p>
      </form>
    </Page>
  );
}
