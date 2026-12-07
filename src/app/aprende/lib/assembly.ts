// Escenas del modo "Armar": una imagen de fondo y una capa por pieza, renderizadas con Blender
// (tools/blender/render_board.py … layers y render_scenes.py). La posición de cada capa sale de
// assembly-layout.json, que genera tools/blender/layer_manifest.py.
import { parts } from "./board";
import layout from "./assembly-layout.json";

export type AssemblyPiece = { id: string; name: string; hint: string; image: string; box: number[] };

export type AssemblyScene = {
  id: string;
  title: string;
  base: string;
  baseAlt: string;
  aspect: number;
  doneText: string;
  // Imagen opcional que reemplaza al conjunto cuando todo está en su sitio.
  finished?: string;
  // Foto del circuito ya armado (render_scenes.py la genera como <escena>-final.webp).
  final?: string;
  pieces: AssemblyPiece[];
};

type Layout = Record<string, { aspect: number; layers: Record<string, number[]> }>;

function scene(id: string, info: Omit<AssemblyScene, "id" | "base" | "aspect" | "pieces" | "final">, pieces: [string, string, string][]): AssemblyScene {
  const data = (layout as Layout)[id];
  return {
    id,
    ...info,
    // La placa madre se arma con otro script y no tiene foto final.
    final: id === "placa" ? undefined : `/aprende/armar/${id}-final.webp`,
    base: `/aprende/armar/${id}-base.webp`,
    aspect: data?.aspect ?? 1.5,
    // El orden de la lista es el de dibujo: primero lo que queda al fondo.
    pieces: pieces
      .filter(([piece]) => data?.layers[piece])
      .map(([piece, name, hint]) => ({ id: piece, name, hint, image: `/aprende/armar/${id}-${piece}.webp`, box: data.layers[piece] })),
  };
}

const CABLE = "Un cable solo une dos puntos: lleva la electricidad de un lado al otro.";

export const assemblyScenes: Record<string, AssemblyScene> = {
  placa: scene(
    "placa",
    {
      title: "La placa madre, pieza por pieza",
      baseAlt: "Placa madre vacía",
      doneText: "Así queda una placa completa. Ahora recórrela para ver qué hace cada pieza.",
    },
    [...parts]
      .sort((a, b) => a.hotspot.x + a.hotspot.y - (b.hotspot.x + b.hotspot.y))
      .map((part) => [part.id, part.name, part.summary]),
  ),
  parpadeo: scene(
    "parpadeo",
    {
      title: "Un LED en el pin 13",
      baseAlt: "Arduino Uno junto a una protoboard vacía",
      doneText: "El pin 13 alimenta al LED a través de la resistencia, y la corriente vuelve por GND.",
    },
    [
      ["cable-gnd", "Cable negro", "Une el pin GND del Arduino con la pata corta del LED. Es el camino de vuelta."],
      ["cable-13", "Cable rojo", "Sale del pin 13 y lleva los 5 V hasta la resistencia."],
      ["resistencia", "Resistencia de 220 Ω", "Va entre el cable rojo y el LED, para limitar la corriente."],
      ["led", "LED", "La pata larga queda del lado de la resistencia; la corta, del lado del cable negro."],
    ],
  ),
  boton: scene(
    "boton",
    {
      title: "Un botón en el pin 2",
      baseAlt: "Arduino Uno junto a una protoboard vacía",
      doneText: "Al pulsar, los 5 V llegan al pin 2. Con el botón suelto, la resistencia lo mantiene en 0 V.",
    },
    [
      ["cable-2", "Cable amarillo", "Lleva la señal del botón hasta el pin 2, que es el que la lee."],
      ["pulsador", "Pulsador", "Va montado sobre el canal central de la protoboard, con dos patas a cada lado."],
      ["resistencia", "Resistencia de 10 kΩ", "Une la salida del botón con GND: es la resistencia pull-down."],
      ["cable-5v", "Cable rojo", "Trae los 5 V del Arduino hasta una pata del botón."],
      ["cable-gnd", "Cable negro", "Conecta el otro extremo de la resistencia con GND."],
    ],
  ),
  sensor: scene(
    "sensor",
    {
      title: "Una perilla en A0 y un LED en el pin 9",
      baseAlt: "Arduino Uno junto a una protoboard vacía",
      doneText: "La perilla entrega un voltaje a A0 y el programa lo usa para regular el LED del pin 9.",
    },
    [
      ["cable-9", "Cable verde", "Sale del pin 9, que puede hacer PWM, y va hacia la resistencia del LED."],
      ["cable-gnd-led", "Cable negro del LED", "Une GND con la pata corta del LED."],
      ["resistencia", "Resistencia de 220 Ω", "Protege al LED: va entre el cable verde y el LED."],
      ["led", "LED", "Su brillo lo decide el programa según la lectura de la perilla."],
      ["potenciometro", "Potenciómetro", "Sus tres patas entran en tres columnas distintas de la protoboard."],
      ["cable-5v", "Cable rojo", "Lleva 5 V a una pata del extremo del potenciómetro."],
      ["cable-a0", "Cable amarillo", "Une la pata del centro con la entrada analógica A0."],
      ["cable-gnd", "Cable negro de la perilla", `Conecta la otra pata del extremo con GND. ${CABLE}`],
    ],
  ),
  rele: scene(
    "rele",
    {
      title: "Un relé en el pin 7 que prende una bomba",
      baseAlt: "Arduino Uno sobre la mesa",
      doneText: "El Arduino solo manda la orden por el pin 7. La fuerza para la bomba sale de las pilas, y el relé une o separa ese camino.",
    },
    [
      ["cable-gnd", "Cable negro", "Une un pin GND del Arduino con el pin GND del relé."],
      ["cable-7", "Cable amarillo", "Lleva la orden del pin 7 hasta el pin IN del relé."],
      ["cable-5v", "Cable rojo", "Lleva 5 V del Arduino al pin VCC del relé, para su electroimán."],
      ["rele", "Módulo relé", "Sus tres pines miran al Arduino; la bornera verde, hacia la bomba y las pilas."],
      ["portapilas", "Portapilas de 6 V", "Cuatro pilas AA solo para la bomba. Su cable rojo va al borne COM del relé."],
      ["bomba", "Bomba en su vaso de agua", "Su cable rojo va al borne NO del relé; el negro, al negativo de las pilas."],
    ],
  ),
};
