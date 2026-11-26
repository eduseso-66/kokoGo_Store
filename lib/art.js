const rows = [
  "Esc 1 2 3 4 5 6 7 8 9 0 - = ⌫",
  "Tab Q W E R T Y U I O P [ ]",
  "Caps A S D F G H J K L ; ↵",
  "Shift Z X C V B N M , . / ↑",
  "Ctrl Win Alt _____ Alt Fn ← ↓ →",
];
export function art(id) {
  if (id === "keys")
    return (
      '<div aria-hidden="true" class="board">' +
      rows
        .map(
          (row) =>
            '<div class="row">' +
            row
              .split(" ")
              .map(
                (key) =>
                  '<i class="' +
                  (key === "_____" ? "space" : key.length > 1 ? "wide" : "") +
                  '">' +
                  (key === "_____" ? "" : key) +
                  "</i>",
              )
              .join("") +
            "</div>",
        )
        .join("") +
      "</div>"
    );
  return '<div aria-hidden="true" class="object ' + id + '"><b></b></div>';
}
