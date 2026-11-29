// Coordenadas en "milímetros" de una placa ATX simplificada (x hacia la derecha, y hacia abajo, z hacia arriba).
export const BOARD = { width: 320, depth: 260, thickness: 6 };

export type Detail = { x: number; y: number; w: number; d: number; color: string };

export type Box = {
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
  color: string;
  z?: number;
  details?: Detail[];
};

export type PartFact = { label: string; value: string };

// Modelo 3D de la pieza suelta (tools/blender), para verla de cerca y girarla.
export type PartModel = {
  src: string;
  notes: { title: string; text: string }[];
};

export type Part = {
  id: string;
  model?: PartModel;
  name: string;
  label: string;
  // Las piezas principales muestran etiqueta también en pantallas pequeñas.
  primary?: boolean;
  summary: string;
  body: string;
  facts: PartFact[];
  hotspot: { x: number; y: number };
  boxes: Box[];
};

const SLOT = "#2b3445";
const METAL = "#d4d7dc";
const HEATSINK = "#56627a";
const CREAM = "#efe7d6";

const fins = (x: number, y: number, w: number, d: number, count: number, vertical: boolean): Detail[] =>
  Array.from({ length: count }, (_, i) =>
    vertical
      ? { x: x + 2, y: y + 3 + (i * (d - 6)) / count, w: w - 4, d: (d - 6) / count / 2, color: "#414c61" }
      : { x: x + 3 + (i * (w - 6)) / count, y: y + 2, w: (w - 6) / count / 2, d: d - 4, color: "#414c61" },
  );

const ramChips = (x: number, y: number, d: number): Detail[] =>
  Array.from({ length: 8 }, (_, i) => ({ x: x + 1, y: y + 4 + i * ((d - 8) / 8), w: 4, d: (d - 8) / 8 - 3, color: "#1f2b3d" }));

export const parts: Part[] = [
  {
    id: "cpu",
    primary: true,
    name: "Procesador (CPU)",
    label: "Procesador",
    summary: "El cerebro: ejecuta las instrucciones de cada programa.",
    body: "El procesador hace miles de millones de operaciones por segundo. Va encajado en un zócalo con cientos de contactos que lo conectan con el resto de la placa. Encima lleva una tapa metálica que reparte el calor hacia el disipador.",
    facts: [
      { label: "Voltaje", value: "≈ 1,2 V" },
      { label: "Velocidad", value: "3–5 GHz" },
    ],
    hotspot: { x: 144, y: 80 },
    boxes: [
      { x: 108, y: 44, w: 72, d: 72, h: 5, color: "#cfc6b3" },
      {
        x: 120,
        y: 56,
        w: 48,
        d: 48,
        h: 6,
        z: 5,
        color: METAL,
        details: [{ x: 128, y: 74, w: 32, d: 12, color: "#c1c5cc" }],
      },
    ],
  },
  {
    id: "vrm",
    primary: true,
    name: "VRM (reguladores de voltaje)",
    label: "VRM",
    summary: "Bajan los 12 V de la fuente al voltaje exacto del procesador.",
    body: "Los VRM son un grupo de bobinas, transistores y condensadores que convierten 12 V en poco más de 1 V con mucha corriente. Generan calor, por eso van cubiertos con disipadores de aluminio.",
    facts: [
      { label: "Entrada", value: "12 V" },
      { label: "Salida", value: "≈ 1,2 V" },
    ],
    hotspot: { x: 80, y: 70 },
    boxes: [
      { x: 66, y: 38, w: 28, d: 84, h: 18, color: HEATSINK, details: fins(66, 38, 28, 84, 7, true) },
      { x: 104, y: 14, w: 86, d: 22, h: 18, color: HEATSINK, details: fins(104, 14, 86, 22, 8, false) },
    ],
  },
  {
    id: "eps",
    name: "Conector de 8 pines (EPS)",
    label: "8 pines CPU",
    summary: "Energía extra de 12 V solo para el procesador.",
    body: "Este conector llega directo desde la fuente y alimenta a los VRM. Existe porque el procesador puede pedir más energía de la que el conector principal puede llevar por sí solo.",
    facts: [
      { label: "Voltaje", value: "12 V" },
      { label: "Pines", value: "8" },
    ],
    hotspot: { x: 60, y: 14 },
    boxes: [
      {
        x: 48,
        y: 7,
        w: 24,
        d: 13,
        h: 12,
        color: CREAM,
        details: Array.from({ length: 4 }, (_, i) => ({ x: 50 + i * 5.5, y: 9, w: 3.5, d: 9, color: "#b8ad96" })),
      },
    ],
  },
  {
    id: "ram",
    model: {
      src: "/aprende/models/ram.glb",
      notes: [
        { title: "Contactos dorados", text: "288 contactos bañados en oro, 144 por cara. Por ahí entran la energía y los datos." },
        { title: "Muesca", text: "No está en el centro: así el módulo solo entra en la ranura en una posición." },
        { title: "Chips de memoria", text: "Los ocho rectángulos negros. Guardan los datos mientras la computadora está encendida." },
        { title: "Etiqueta", text: "Dale la vuelta al módulo: indica su capacidad y su velocidad." },
      ],
    },
    primary: true,
    name: "Memoria RAM",
    label: "Memoria RAM",
    summary: "Memoria rápida de trabajo. Se borra al apagar.",
    body: "La RAM guarda los datos que el procesador está usando en este momento: el navegador abierto, el documento que escribes. Es muy rápida, pero volátil: sin energía pierde todo. Se instala en ranuras largas con seguros a los lados.",
    facts: [
      { label: "Voltaje", value: "1,1–1,35 V" },
      { label: "Ranuras", value: "4" },
    ],
    hotspot: { x: 236, y: 60 },
    boxes: [
      ...[212, 224, 236, 248].map((x) => ({ x, y: 30, w: 7, d: 118, h: 7, color: SLOT })),
      ...[224, 248].map((x) => ({
        x: x + 1,
        y: 33,
        w: 5,
        d: 112,
        h: 30,
        z: 4,
        color: "#3f7f60",
        details: ramChips(x + 1, 33, 112),
      })),
    ],
  },
  {
    id: "atx",
    primary: true,
    name: "Conector ATX de 24 pines",
    label: "Conector ATX",
    summary: "Por aquí entra la energía de la fuente de poder.",
    body: "Es el conector más grande de la placa. Trae varias tensiones desde la fuente: 12 V para las piezas que más consumen, 5 V y 3,3 V para chips y puertos. Todo lo que se enciende en la placa empieza aquí.",
    facts: [
      { label: "Tensiones", value: "12 / 5 / 3,3 V" },
      { label: "Pines", value: "24" },
    ],
    hotspot: { x: 297, y: 84 },
    boxes: [
      {
        x: 288,
        y: 52,
        w: 18,
        d: 64,
        h: 14,
        color: CREAM,
        details: Array.from({ length: 12 }, (_, i) => ({ x: 291, y: 55 + i * 5, w: 12, d: 3, color: "#b8ad96" })),
      },
    ],
  },
  {
    id: "chipset",
    name: "Chipset",
    label: "Chipset",
    summary: "Reparte el tráfico entre el procesador, discos y puertos.",
    body: "El chipset es como un centro de distribución: conecta al procesador con los puertos USB, los discos SATA, el audio y la red. Suele llevar un pequeño disipador encima.",
    facts: [
      { label: "Conecta", value: "USB · SATA · red" },
      { label: "Consumo", value: "≈ 6 W" },
    ],
    hotspot: { x: 218, y: 190 },
    boxes: [
      {
        x: 196,
        y: 168,
        w: 44,
        d: 44,
        h: 10,
        color: "#5d6c84",
        details: [{ x: 210, y: 182, w: 16, d: 16, color: "#2a9d8f" }],
      },
    ],
  },
  {
    id: "pcie",
    primary: true,
    name: "Ranuras PCIe",
    label: "Ranuras PCIe",
    summary: "Aquí se conectan la tarjeta de video y otras tarjetas.",
    body: "PCIe es una autopista de datos muy rápida. La ranura larga (x16) se usa para la tarjeta de video; las cortas (x1) para tarjetas de red, sonido o captura. Cada carril envía datos en ambos sentidos al mismo tiempo.",
    facts: [
      { label: "Carriles", value: "x16 · x1" },
      { label: "Energía", value: "hasta 75 W" },
    ],
    hotspot: { x: 110, y: 162 },
    boxes: [
      { x: 40, y: 158, w: 150, d: 9, h: 9, color: SLOT, details: [{ x: 178, y: 159, w: 10, d: 7, color: "#2a9d8f" }] },
      { x: 40, y: 204, w: 52, d: 7, h: 8, color: SLOT },
      { x: 40, y: 232, w: 150, d: 9, h: 9, color: SLOT },
    ],
  },
  {
    id: "m2",
    name: "Ranura M.2 con SSD",
    label: "SSD M.2",
    summary: "Almacenamiento rápido: guarda tus archivos aunque apagues.",
    body: "Un SSD M.2 es una tarjeta del tamaño de un chicle que guarda el sistema operativo y tus archivos. A diferencia de la RAM, no se borra al apagar. Se conecta directamente a carriles PCIe del procesador.",
    facts: [
      { label: "Voltaje", value: "3,3 V" },
      { label: "Memoria", value: "no volátil" },
    ],
    hotspot: { x: 116, y: 138 },
    boxes: [
      { x: 64, y: 131, w: 108, d: 13, h: 3, color: "#3a4a5e" },
      {
        x: 70,
        y: 132.5,
        w: 96,
        d: 10,
        h: 3,
        z: 3,
        color: "#1f2b3d",
        details: [
          { x: 80, y: 134, w: 18, d: 7, color: "#3b4a60" },
          { x: 104, y: 134, w: 18, d: 7, color: "#3b4a60" },
          { x: 128, y: 134, w: 24, d: 7, color: "#efe7d6" },
        ],
      },
    ],
  },
  {
    id: "sata",
    name: "Puertos SATA",
    label: "SATA",
    summary: "Conectan discos duros, SSD de 2,5″ y lectoras.",
    body: "Los puertos SATA usan un cable plano para comunicarse con discos. Son más lentos que M.2, pero muy comunes para guardar mucha información a bajo costo.",
    facts: [
      { label: "Velocidad", value: "6 Gb/s" },
      { label: "Puertos", value: "4" },
    ],
    hotspot: { x: 296, y: 198 },
    boxes: [
      {
        x: 286,
        y: 172,
        w: 20,
        d: 52,
        h: 12,
        color: SLOT,
        details: Array.from({ length: 4 }, (_, i) => ({ x: 290, y: 175 + i * 12.5, w: 12, d: 7, color: "#2a9d8f" })),
      },
    ],
  },
  {
    id: "cmos",
    name: "Pila CMOS",
    label: "Pila CMOS",
    summary: "Mantiene la hora y la configuración con la PC apagada.",
    body: "Es una pila de reloj (CR2032) de 3 V. Alimenta un pequeño circuito que guarda la fecha, la hora y la configuración del BIOS cuando la computadora está desconectada. Dura varios años.",
    facts: [
      { label: "Voltaje", value: "3 V" },
      { label: "Modelo", value: "CR2032" },
    ],
    hotspot: { x: 144, y: 218 },
    boxes: [
      { x: 132, y: 206, w: 24, d: 24, h: 4, color: METAL, details: [{ x: 138, y: 212, w: 12, d: 12, color: "#c1c5cc" }] },
    ],
  },
  {
    id: "bios",
    name: "Chip del BIOS",
    label: "BIOS",
    summary: "El primer programa que corre al encender.",
    body: "Este chip de memoria guarda el firmware (BIOS o UEFI). Al encender, revisa que las piezas respondan y luego le pasa el control al sistema operativo. Es como el encargado que abre la tienda cada mañana.",
    facts: [
      { label: "Memoria", value: "flash" },
      { label: "Tamaño", value: "≈ 32 MB" },
    ],
    hotspot: { x: 260, y: 236 },
    boxes: [{ x: 252, y: 228, w: 16, d: 16, h: 3, color: "#1f2b3d" }],
  },
  {
    id: "io",
    primary: true,
    name: "Panel de puertos traseros",
    label: "Puertos traseros",
    summary: "USB, red, video y audio: lo que asoma por detrás del case.",
    body: "Es la parte de la placa que ves por detrás de la computadora. Agrupa puertos USB, el conector de red (Ethernet), salidas de video y audio. Cada puerto está unido por pistas al chipset o al procesador.",
    facts: [
      { label: "USB", value: "5 V" },
      { label: "Puertos", value: "≈ 10" },
    ],
    hotspot: { x: 23, y: 60 },
    boxes: [
      {
        x: 4,
        y: 14,
        w: 38,
        d: 112,
        h: 28,
        color: "#bfc3ca",
        details: [
          { x: 10, y: 20, w: 26, d: 14, color: "#3b4a60" },
          { x: 10, y: 40, w: 26, d: 10, color: "#2a9d8f" },
          { x: 10, y: 56, w: 26, d: 10, color: "#2a9d8f" },
          { x: 10, y: 72, w: 26, d: 18, color: "#3b4a60" },
          { x: 10, y: 96, w: 26, d: 22, color: "#e5713a" },
        ],
      },
    ],
  },
];

// Piezas decorativas sin ficha (condensadores, cabezales, tornillos).
export const decorations: Box[] = [
  ...[44, 52, 60].flatMap((y) => [{ x: 98, y: y + 8, w: 5, d: 5, h: 8, color: "#7c8696" }]),
  ...[118, 130, 142, 154, 166].map((x) => ({ x, y: 38, w: 5, d: 5, h: 8, color: "#7c8696" })),
  { x: 196, y: 6, w: 14, d: 6, h: 7, color: CREAM },
  { x: 250, y: 160, w: 22, d: 6, h: 6, color: SLOT },
  { x: 290, y: 236, w: 22, d: 8, h: 6, color: SLOT },
];

export const screwHoles = [
  { x: 10, y: 140 },
  { x: 200, y: 140 },
  { x: 300, y: 140 },
  { x: 200, y: 10 },
  { x: 10, y: 250 },
  { x: 300, y: 250 },
];

export type Trace = { id: string; points: [number, number][]; from: string; to: string };

// Caminos de energía usados en el modo "flujo".
export const traces: Trace[] = [
  { id: "atx-vrm", from: "atx", to: "vrm", points: [[288, 106], [276, 106], [276, 152], [58, 152], [58, 96], [66, 96]] },
  { id: "eps-vrm", from: "eps", to: "vrm", points: [[60, 20], [60, 28], [80, 28], [80, 38]] },
  { id: "vrm-cpu-l", from: "vrm", to: "cpu", points: [[94, 80], [108, 80]] },
  { id: "vrm-cpu-t", from: "vrm", to: "cpu", points: [[147, 36], [147, 44]] },
  { id: "atx-ram", from: "atx", to: "ram", points: [[288, 62], [256, 62]] },
  { id: "atx-pcie", from: "atx", to: "pcie", points: [[276, 152], [194, 152], [194, 162], [190, 162]] },
  { id: "atx-chipset", from: "atx", to: "chipset", points: [[288, 112], [264, 112], [264, 190], [240, 190]] },
  { id: "chipset-sata", from: "chipset", to: "sata", points: [[240, 200], [286, 200]] },
  { id: "atx-m2", from: "atx", to: "m2", points: [[194, 152], [172, 152], [172, 138]] },
];
