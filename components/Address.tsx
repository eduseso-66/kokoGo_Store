import { cleanName, postal } from "../lib/auth";
import { Address as Fields } from "../lib/shop";
export const emptyAddress: Fields = { name: "", street: "", city: "", cp: "" };
export function AddressFields({
  a,
  update,
}: {
  a: Fields;
  update: (v: Fields) => void;
}) {
  return (
    <>
      {(["name", "street", "city", "cp"] as const).map((k, i) => (
        <label key={k}>
          {
            [
              "Nombre del destinatario",
              "Calle y número",
              "Ciudad",
              "Código postal",
            ][i]
          }
          <input
            required
            pattern={k === "cp" ? "[0-9]{5}" : ".*\\S.*"}
            maxLength={k === "cp" ? 5 : 100}
            inputMode={k === "cp" ? "numeric" : "text"}
            value={a[k]}
            onChange={(e) =>
              update({
                ...a,
                [k]:
                  k === "cp"
                    ? postal(e.target.value)
                    : k === "name" || k === "city"
                      ? cleanName(e.target.value)
                      : e.target.value,
              })
            }
          />
        </label>
      ))}
    </>
  );
}
