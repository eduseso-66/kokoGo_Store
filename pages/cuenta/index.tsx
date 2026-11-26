import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { Page } from "../../components/Store";
import { GoogleButton } from "../../components/GoogleButton";
import { emptyAddress, AddressFields } from "../../components/Address";
import { useShop } from "../../lib/shop";
import { cleanName, credentials, Identity } from "../../lib/auth";
export default function Account() {
  const { s, set, profile, activate, logout } = useShop(),
    router = useRouter();
  const [register, mode] = useState(false),
    [email, E] = useState(""),
    [name, N] = useState(""),
    [password, P] = useState(""),
    [msg, M] = useState(""),
    [busy, B] = useState(false),
    [a, A] = useState(emptyAddress),
    [editing, edit] = useState(-1);
  const addresses =
    profile?.addresses || (profile?.address ? [profile.address] : []);
  useEffect(() => {
    A(
      profile?.address || {
        ...emptyAddress,
        name: cleanName(profile?.name || ""),
      },
    );
  }, [profile]);
  function success(person: Identity) {
    activate(person);
    P("");
    M("");
    const path = String(router.query.volver || "");
    if (
      /^\/(producto\/[a-z]+|carrito|checkout(?:\/confirmacion)?|pedidos|favoritos|admin)\/?$/.test(
        path,
      )
    )
      router.replace({
        pathname: path,
        query: router.query.acabado ? { acabado: router.query.acabado } : {},
      });
  }
  return (
    <Page
      title={
        profile ? "Mi cuenta" : register ? "Crear una cuenta" : "Iniciar sesión"
      }
    >
      <div className="sheet narrow">
        {profile ? (
          <>
            <h2>{profile.name}</h2>
            <p>{profile.email}</p>
            <Link href="/pedidos/">Mis pedidos y seguimiento</Link> ·{" "}
            <Link href="/favoritos/">Mi lista de deseos</Link>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const next = [...addresses];
                if (editing >= 0) next[editing] = a;
                else if (
                  !next.some((x) => JSON.stringify(x) === JSON.stringify(a))
                )
                  next.push(a);
                set((m) => ({
                  ...m,
                  profiles: [{ ...profile, address: a, addresses: next }],
                }));
                edit(
                  next.findIndex(
                    (x) => JSON.stringify(x) === JSON.stringify(a),
                  ),
                );
                M("Dirección guardada.");
              }}
            >
              <h3>Direcciones de entrega</h3>
              {addresses.map((address, i) => (
                <p key={i}>
                  {address.street}, {address.city}, {address.cp}{" "}
                  <button
                    type="button"
                    onClick={() => {
                      edit(i);
                      A(address);
                    }}
                  >
                    Editar
                  </button>
                </p>
              ))}
              <button
                type="button"
                onClick={() => {
                  edit(-1);
                  A({ ...emptyAddress, name: profile.name });
                }}
              >
                Nueva dirección
              </button>
              <AddressFields a={a} update={A} />
              <button>Guardar dirección</button>
            </form>
            <button
              onClick={() => {
                logout();
                M("");
                mode(false);
              }}
            >
              Cerrar sesión
            </button>
          </>
        ) : (
          <>
            {router.query.volver && <p>Inicia sesión para continuar.</p>}
            <GoogleButton success={success} error={M} />
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (busy) return;
                B(true);
                M("");
                try {
                  success(
                    await credentials(
                      email,
                      password,
                      register ? name : undefined,
                    ),
                  );
                } catch (e) {
                  M(
                    e instanceof Error
                      ? e.message
                      : "No se pudo iniciar sesión.",
                  );
                } finally {
                  B(false);
                }
              }}
            >
              {register && (
                <label>
                  Nombre
                  <input
                    autoComplete="name"
                    required
                    maxLength={80}
                    value={name}
                    onChange={(e) => N(cleanName(e.target.value))}
                  />
                </label>
              )}
              <label>
                Correo electrónico
                <input
                  required
                  type="email"
                  maxLength={254}
                  autoComplete="email"
                  value={email}
                  onChange={(e) => E(e.target.value)}
                />
              </label>
              <label>
                Contraseña
                <input
                  type="password"
                  required
                  minLength={register ? 10 : 1}
                  maxLength={128}
                  autoComplete={register ? "new-password" : "current-password"}
                  value={password}
                  onChange={(e) => P(e.target.value)}
                />
              </label>
              {register && (
                <p>
                  Usa al menos 10 caracteres. Consulta el{" "}
                  <Link href="/ayuda/privacidad/">aviso de privacidad</Link> y
                  los <Link href="/ayuda/terminos/">términos de uso</Link>.
                </p>
              )}
              <button disabled={busy} className="cta">
                {busy ? "Un momento…" : register ? "Crear cuenta" : "Entrar"}
              </button>
            </form>
            <button
              onClick={() => {
                mode(!register);
                P("");
                M("");
              }}
            >
              {register ? "Ya tengo una cuenta" : "Crear una cuenta"}
            </button>
          </>
        )}
        <p role="status">{msg}</p>
      </div>
    </Page>
  );
}
