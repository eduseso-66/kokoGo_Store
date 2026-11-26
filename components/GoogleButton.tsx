import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { clientId, enterGoogle, Identity } from "../lib/auth";
type GIS = {
  initialize: (options: {
    client_id: string;
    callback: (data: { credential: string }) => void;
  }) => void;
  renderButton: (el: HTMLElement, options: object) => void;
};
export function GoogleButton({
  success,
  error,
}: {
  success: (p: Identity) => void;
  error: (m: string) => void;
}) {
  const host = useRef<HTMLDivElement>(null),
    [ready, R] = useState(false),
    callbacks = useRef({ success, error });
  callbacks.current = { success, error };
  useEffect(() => {
    const gis = (window as Window & { google?: { accounts: { id: GIS } } })
      .google?.accounts.id;
    if (!ready || !gis || !host.current) return;
    gis.initialize({
      client_id: clientId,
      callback: async ({ credential }) => {
        try {
          callbacks.current.success(await enterGoogle(credential));
        } catch {
          callbacks.current.error(
            "No pudimos verificar la cuenta de Google. Inténtalo de nuevo.",
          );
        }
      },
    });
    gis.renderButton(host.current, {
      type: "standard",
      theme: "outline",
      size: "large",
      locale: "es",
      shape: "pill",
    });
  }, [ready]);
  if (!clientId) return null;
  return (
    <>
      <Script
        src="https://accounts.google.com/gsi/client"
        onReady={() => R(true)}
        onError={() =>
          error("Google no está disponible. Puedes entrar con correo.")
        }
      />
      <div ref={host} />
    </>
  );
}
