export const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";
export const cleanName = (s: string) =>
  s
    .normalize("NFC")
    .replace(/[^\p{L} ]/gu, "")
    .replace(/ {2,}/g, " ")
    .trimStart();
export const postal = (s: string) => s.replace(/\D/g, "").slice(0, 5);
export type Identity = { id: string; email: string; name: string };
type Member = Identity & { salt: string; digest: string };
const accounts = "kokogo:members";
const current = "kokogo:session";
const members = (): Member[] =>
  JSON.parse(localStorage.getItem(accounts) || "[]");
const hex = (bytes: ArrayBuffer) =>
  Array.from(new Uint8Array(bytes), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
async function derive(password: string, salt: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  return hex(
    await crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        salt: new TextEncoder().encode(salt),
        iterations: 600000,
        hash: "SHA-256",
      },
      key,
      256,
    ),
  );
}
export async function credentials(
  email: string,
  password: string,
  name?: string,
): Promise<Identity> {
  const mail = email.trim().toLowerCase();
  let person = members().find((u) => u.email === mail);
  if (name !== undefined) {
    if (person) throw Error("Ya existe una cuenta con ese correo.");
    if (
      !cleanName(name).trim() ||
      name !== cleanName(name) ||
      password.length < 10
    )
      throw Error(
        "Revisa el nombre y usa una contraseña de al menos 10 caracteres.",
      );
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)).buffer);
    person = {
      id: crypto.randomUUID(),
      email: mail,
      name: name.trim(),
      salt,
      digest: await derive(password, salt),
    };
    const list = members();
    if (list.some((u) => u.email === mail))
      throw Error("Ese correo ya está registrado.");
    localStorage.setItem(accounts, JSON.stringify([...list, person]));
  } else if (!person || (await derive(password, person.salt)) !== person.digest)
    throw Error("El correo o la contraseña son incorrectos.");
  const { id, email: address, name: display } = person;
  sessionStorage.setItem(
    current,
    JSON.stringify({ id, until: Date.now() + 8 * 3600000 }),
  );
  return { id, email: address, name: display };
}
export async function enterGoogle(token: string) {
  if (!clientId) throw Error("Google aún no está disponible.");
  const { jwtVerify, createRemoteJWKSet } = await import("jose");
  const { payload } = await jwtVerify(
    token,
    createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs")),
    {
      issuer: ["https://accounts.google.com", "accounts.google.com"],
      audience: clientId,
      algorithms: ["RS256"],
      requiredClaims: ["sub", "exp", "iat"],
    },
  );
  if (
    !payload.email_verified ||
    typeof payload.email !== "string" ||
    !payload.sub
  )
    throw Error("Google no pudo verificar el correo.");
  sessionStorage.setItem(
    current,
    JSON.stringify({ token, until: Number(payload.exp) * 1000 }),
  );
  return {
    id: "google-" + payload.sub,
    email: payload.email,
    name: cleanName(String(payload.name || "")) || "Mi cuenta",
  };
}
export async function restore(): Promise<Identity | null> {
  try {
    const v = JSON.parse(sessionStorage.getItem(current) || "null");
    if (!v || v.until <= Date.now()) return null;
    if (v.token) return await enterGoogle(v.token);
    const p = members().find((u) => u.id === v.id);
    return p ? { id: p.id, email: p.email, name: p.name } : null;
  } catch {
    return null;
  }
}
export function lifetime() {
  return (
    Number(JSON.parse(sessionStorage.getItem(current) || "{}").until || 0) -
    Date.now()
  );
}
export function forget() {
  sessionStorage.removeItem(current);
}
