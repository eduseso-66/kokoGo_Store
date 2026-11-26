export const categories = [
  "Celulares",
  "Audio",
  "Gaming",
  "Accesorios",
  "Smart home",
];
const rows = [
  [
    "keys",
    "Teclado Forma 65",
    "Gaming",
    "Forma",
    1190,
    1390,
    12,
    4.8,
    "Teclas compactas con conexión USB-C y flechas dedicadas.",
    "Lavanda,Grafito",
  ],
  [
    "mouse",
    "Mouse Órbita",
    "Gaming",
    "Órbita",
    490,
    490,
    8,
    4.5,
    "Perfil bajo, conexión inalámbrica y receptor USB incluido.",
    "Salvia,Grafito",
  ],
  [
    "hub",
    "Hub Nexo 4",
    "Accesorios",
    "Nexo",
    390,
    450,
    6,
    4.7,
    "Cuatro puertos USB-A desde una conexión USB-C.",
    "Plata,Grafito",
  ],
  [
    "pad",
    "Desk mat Plano",
    "Accesorios",
    "Forma",
    350,
    350,
    9,
    4.6,
    "Base antideslizante y superficie textil de 70 × 30 cm.",
    "Terracota,Arena",
  ],
  [
    "phone",
    "Celular Nova Mini",
    "Celulares",
    "Nova",
    3490,
    3490,
    4,
    4.4,
    "Pantalla de 6 pulgadas, 128 GB y carga por USB-C.",
    "Azul,Niebla",
  ],
  [
    "audio",
    "Audífonos Onda",
    "Audio",
    "Órbita",
    790,
    890,
    7,
    4.7,
    "Diadema acolchada con conexión Bluetooth para escuchar en movimiento.",
    "Coral,Grafito",
  ],
  [
    "lamp",
    "Lámpara Halo",
    "Smart home",
    "Nexo",
    590,
    590,
    5,
    4.6,
    "Luz ambiental regulable para el escritorio. Conexión Wi-Fi de 2.4 GHz.",
    "Menta,Marfil",
  ],
] as const;
const details = [
  [
    "Teclados",
    "USB-C",
    "65 %",
    "Distribución compacta con flechas independientes. El cable USB-C permite conectar el teclado a tu equipo de escritorio.",
  ],
  [
    "Ratones",
    "Inalámbrico",
    "Receptor USB",
    "Su perfil bajo acompaña los movimientos de la mano. Conecta el receptor a un puerto USB para trabajar sin cable.",
  ],
  [
    "Hubs",
    "USB-C",
    "4 puertos USB-A",
    "Reúne hasta cuatro periféricos USB-A en una sola conexión USB-C para ordenar el escritorio.",
  ],
  [
    "Tapetes",
    "Textil",
    "70 × 30 cm",
    "La base antideslizante ayuda a mantener el tapete en su lugar mientras deslizas el mouse por su superficie textil.",
  ],
  [
    "Smartphones",
    "USB-C",
    "128 GB",
    "La pantalla de seis pulgadas y el almacenamiento integrado reúnen aplicaciones y contenido en un equipo compacto.",
  ],
  [
    "Audífonos",
    "Bluetooth",
    "Diadema acolchada",
    "La conexión Bluetooth facilita escuchar música sin cable y la diadema acolchada distribuye el apoyo.",
  ],
  [
    "Iluminación",
    "Wi-Fi",
    "2.4 GHz",
    "Ajusta la iluminación ambiental del escritorio con una lámpara compatible con redes Wi-Fi de 2.4 GHz.",
  ],
];
export type Product = {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  previous: number;
  stock: number;
  sub: string;
  feature: string;
  spec: string;
  long: string;
  arrival: number;
  popularity: number;
  rating: number;
  description: string;
  variants: string[];
  fast: boolean;
  supplier: string;
};
export const catalog: Product[] = rows.map(
  (
    [
      id,
      name,
      category,
      brand,
      price,
      previous,
      stock,
      rating,
      description,
      variants,
    ],
    i,
  ) => ({
    id: id as string,
    name,
    category,
    brand,
    price,
    previous,
    stock,
    sub: details[i][0],
    feature: details[i][1],
    spec: details[i][2],
    long: details[i][3],
    arrival: i,
    popularity: [91, 78, 83, 64, 70, 89, 75][i],
    rating,
    description,
    variants: variants.split(","),
    fast: i % 3 !== 2,
    supplier: i % 2 ? "Estudio Norte" : "Tecno Sur",
  }),
);

export const mx = (n: number) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(n);
export const find = (id: string) => catalog.find((p) => p.id === id)!;
export const quote = (cp: string, express: boolean) => ({
  fee: (Number(cp[0]) < 5 ? 59 : 79) + (express ? 60 : 0),
  days: express ? "2–3 días" : "4–7 días",
});
