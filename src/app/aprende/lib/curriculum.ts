export type Widget = "board" | "energy" | "ohm";

export type QuizQuestion = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

export type LessonSection = {
  title: string;
  body: string[];
};

export type Thumb =
  | "board"
  | "energy"
  | "ohm"
  | "series"
  | "heat"
  | "resistor"
  | "capacitor"
  | "led"
  | "transistor"
  | "signal"
  | "gate"
  | "mcu"
  | "arduino"
  | "blink"
  | "button"
  | "sensor";

export type HighlightIcon = "chip" | "bolt" | "book" | "flame" | "resistor" | "led" | "trace";

export type Challenge =
  | { prompt: string; kind: "part"; target: string }
  | { prompt: string; kind: "current"; min: number; max: number }
  | { prompt: string; kind: "burn" };

export type Lesson = {
  slug: string;
  title: string;
  subtitle: string;
  ready: boolean;
  thumb: Thumb;
  highlights?: { icon: HighlightIcon; text: string }[];
  challenges?: Challenge[];
  circuitParts?: { name: string; summary: string }[];
  intro?: string;
  widget?: Widget;
  widgetHint?: string;
  sections?: LessonSection[];
  quiz?: QuizQuestion[];
};

export type Module = {
  id: string;
  title: string;
  lessons: Lesson[];
};

export const modules: Module[] = [
  {
    id: "placa",
    title: "La placa por dentro",
    lessons: [
      {
        slug: "conoce-la-placa-madre",
        thumb: "board",
        highlights: [
          { icon: "chip", text: "12 piezas para explorar, del procesador a la pila CMOS" },
          { icon: "trace", text: "Pistas de cobre: las calles que unen todo" },
          { icon: "book", text: "3 preguntas para comprobar lo aprendido" },
        ],
        challenges: [
          { kind: "part", target: "cmos", prompt: "Toca la pieza que guarda la hora cuando la computadora está apagada." },
          { kind: "part", target: "ram", prompt: "Encuentra la memoria que se borra al apagar." },
          { kind: "part", target: "atx", prompt: "¿Por dónde entra la energía de la fuente de poder?" },
          { kind: "part", target: "pcie", prompt: "¿Dónde conectarías una tarjeta de video?" },
        ],
        title: "Conoce la placa madre",
        subtitle: "El mapa de una computadora",
        ready: true,
        intro:
          "Toda computadora tiene una placa principal donde se conectan las demás piezas. Antes de hablar de voltios o resistencias, vamos a recorrerla y entender qué hace cada zona.",
        widget: "board",
        widgetHint:
          "Toca los puntos turquesa para ver qué es cada pieza. Usa las flechas para girar la placa.",
        sections: [
          {
            title: "Una ciudad en miniatura",
            body: [
              "La placa madre es una lámina de fibra de vidrio con caminos de cobre muy finos, llamados pistas. Esos caminos llevan energía y datos de un componente a otro, como las calles de una ciudad.",
              "Cada pieza tiene un trabajo: el procesador calcula, la memoria RAM recuerda por un rato, el chipset reparte el tráfico y los conectores dejan entrar la energía.",
            ],
          },
          {
            title: "Lo que vas a reconocer siempre",
            body: [
              "Aunque cambie la marca o el modelo, casi todas las placas tienen las mismas zonas: el zócalo del procesador, las ranuras de memoria, el conector de energía, las ranuras PCIe y los puertos de almacenamiento.",
              "Aprender a ubicarlas es el primer paso para entender cualquier circuito, incluso uno tan pequeño como un Arduino.",
            ],
          },
        ],
        quiz: [
          {
            question: "¿Qué pieza hace los cálculos de la computadora?",
            options: ["La memoria RAM", "El procesador (CPU)", "La pila CMOS"],
            answer: 1,
            explanation:
              "El procesador ejecuta las instrucciones de los programas. La RAM solo guarda datos mientras trabajas.",
          },
          {
            question: "¿Qué son las pistas de una placa?",
            options: [
              "Caminos de cobre que conectan componentes",
              "Etiquetas para identificar piezas",
              "Ranuras para tarjetas de video",
            ],
            answer: 0,
            explanation:
              "Las pistas son líneas de cobre impresas en la placa que llevan energía y señales.",
          },
          {
            question: "¿Qué pasa con los datos de la RAM al apagar la computadora?",
            options: ["Se guardan para siempre", "Se borran", "Pasan a la pila CMOS"],
            answer: 1,
            explanation:
              "La RAM es memoria volátil: necesita energía para mantener los datos. Por eso guardamos los archivos en un disco.",
          },
        ],
      },
      {
        slug: "el-camino-de-la-energia",
        thumb: "energy",
        highlights: [
          { icon: "bolt", text: "12 V entran por el conector ATX y el de 8 pines" },
          { icon: "chip", text: "Los VRM los bajan a ≈ 1,2 V para el procesador" },
          { icon: "flame", text: "Convertir energía siempre genera calor" },
        ],
        challenges: [
          { kind: "part", target: "eps", prompt: "Encuentra el conector que alimenta solo al procesador." },
          { kind: "part", target: "vrm", prompt: "Toca las piezas que bajan el voltaje para la CPU." },
          { kind: "part", target: "cpu", prompt: "¿Qué pieza trabaja con apenas ≈ 1,2 V?" },
        ],
        title: "El camino de la energía",
        subtitle: "De la fuente al procesador",
        ready: true,
        intro:
          "La fuente de poder entrega 12 V, pero el procesador trabaja con poco más de 1 V. En esta lección seguimos la energía desde que entra a la placa hasta que llega a cada pieza.",
        widget: "energy",
        widgetHint:
          "Las líneas naranjas muestran por dónde viaja la energía. Toca el conector ATX, los VRM y el procesador para ver cada etapa.",
        sections: [
          {
            title: "Entra por el conector ATX",
            body: [
              "La fuente de poder se conecta a la placa con un conector grande de 24 pines. Por ahí llegan varias tensiones: 12 V, 5 V y 3,3 V. También hay un conector extra de 8 pines, cerca del procesador, solo para él.",
            ],
          },
          {
            title: "Los VRM bajan el voltaje",
            body: [
              "El procesador es delicado: si le llegaran 12 V se dañaría al instante. Los VRM (módulos reguladores de voltaje) convierten esos 12 V en alrededor de 1,2 V, justo lo que necesita.",
              "Mientras más trabaja el procesador, más corriente piden los VRM. Por eso suelen tener disipadores de metal encima: convertir energía genera calor.",
            ],
          },
          {
            title: "Voltaje y corriente, en una frase",
            body: [
              "El voltaje es el empuje que mueve la electricidad; la corriente es cuánta electricidad pasa realmente. En la siguiente unidad vamos a medirlos y jugar con ellos.",
            ],
          },
        ],
        quiz: [
          {
            question: "¿Por qué el procesador no recibe directamente 12 V?",
            options: [
              "Porque trabaja con un voltaje mucho menor y se dañaría",
              "Porque 12 V es muy poco para él",
              "Porque solo funciona con pilas",
            ],
            answer: 0,
            explanation:
              "Los procesadores modernos usan alrededor de 1 a 1,4 V. Los VRM se encargan de bajar el voltaje.",
          },
          {
            question: "¿Para qué tienen disipadores los VRM?",
            options: [
              "Para verse mejor",
              "Para eliminar el calor que generan al convertir energía",
              "Para guardar energía",
            ],
            answer: 1,
            explanation:
              "Ninguna conversión es perfecta: parte de la energía se pierde como calor y hay que sacarlo.",
          },
        ],
      },
    ],
  },
  {
    id: "electricidad",
    title: "Electricidad básica",
    lessons: [
      {
        slug: "voltaje-corriente-resistencia",
        thumb: "ohm",
        highlights: [
          { icon: "bolt", text: "V = I × R: la ley de Ohm en una línea" },
          { icon: "resistor", text: "La resistencia limita cuánta corriente pasa" },
          { icon: "led", text: "Un LED común aguanta unos 20 mA" },
        ],
        challenges: [
          { kind: "current", min: 15, max: 20, prompt: "Haz que pasen entre 15 y 20 mA: brillo máximo sin forzar el LED." },
          { kind: "burn", prompt: "Ahora quema el LED. En la simulación no cuesta nada." },
          { kind: "current", min: 0, max: 0, prompt: "Deja el LED apagado bajando el voltaje por debajo de 2 V." },
        ],
        circuitParts: [
          { name: "Batería", summary: "Da el empuje: el voltaje. En el simulador va de 0 a 12 V." },
          { name: "Resistencia", summary: "Frena la corriente. Usamos valores comerciales de 47 Ω a 2,2 kΩ." },
          { name: "LED", summary: "Un diodo que emite luz. Necesita ≈ 2 V para encender y aguanta ≈ 20 mA." },
          { name: "Cables", summary: "Cierran el circuito: si el camino se corta, no pasa corriente." },
        ],
        title: "Voltaje, corriente y resistencia",
        subtitle: "La ley de Ohm",
        ready: true,
        intro:
          "Tres palabras explican casi toda la electrónica. Aquí las vas a ver en acción con tu primer circuito simulado: una batería, una resistencia y un LED.",
        widget: "ohm",
        widgetHint:
          "Mueve los controles. Mira cómo cambia la corriente y el brillo del LED, y qué pasa si quitas demasiada resistencia.",
        sections: [
          {
            title: "La analogía del agua",
            body: [
              "Imagina una tubería. El voltaje (V) es la presión que empuja el agua. La corriente (I) es cuánta agua pasa por segundo. La resistencia (R) es qué tan angosta es la tubería.",
              "Más presión, más agua. Tubería más angosta, menos agua. Eso es todo lo que dice la ley de Ohm.",
            ],
          },
          {
            title: "La fórmula",
            body: [
              "V = I × R. Si despejas la corriente, I = V ÷ R. El voltaje se mide en voltios (V), la corriente en amperios (A) y la resistencia en ohmios (Ω).",
              "Un LED se come unos 2 V para encenderse, así que la corriente del circuito es I = (V − 2 V) ÷ R. Un LED común aguanta unos 20 mA (0,020 A); más que eso y se quema.",
            ],
          },
        ],
        quiz: [
          {
            question: "Si subes la resistencia y el voltaje queda igual, la corriente…",
            options: ["Sube", "Baja", "No cambia"],
            answer: 1,
            explanation: "I = V ÷ R: si R crece, I se hace más pequeña.",
          },
          {
            question: "Con 5 V, un LED (2 V) y una resistencia de 150 Ω, ¿cuánta corriente pasa?",
            options: ["Unos 20 mA", "Unos 33 mA", "Unos 2 mA"],
            answer: 0,
            explanation: "(5 − 2) ÷ 150 = 0,020 A, es decir 20 mA: justo el límite del LED.",
          },
          {
            question: "¿Para qué sirve la resistencia junto al LED?",
            options: [
              "Para que brille de otro color",
              "Para limitar la corriente y que no se queme",
              "Para guardar energía",
            ],
            answer: 1,
            explanation:
              "Sin resistencia, la corriente solo estaría limitada por la batería y el LED se dañaría.",
          },
        ],
      },
      { slug: "serie-y-paralelo", thumb: "series", title: "Serie y paralelo", subtitle: "Cómo se conectan las piezas", ready: false },
      { slug: "potencia-y-calor", thumb: "heat", title: "Potencia y calor", subtitle: "Por qué se calientan las cosas", ready: false },
    ],
  },
  {
    id: "componentes",
    title: "Componentes",
    lessons: [
      { slug: "resistencias", thumb: "resistor", title: "Resistencias", subtitle: "El código de colores", ready: false },
      { slug: "condensadores", thumb: "capacitor", title: "Condensadores", subtitle: "Pequeños depósitos de energía", ready: false },
      { slug: "diodos-y-leds", thumb: "led", title: "Diodos y LEDs", subtitle: "Calles de un solo sentido", ready: false },
      { slug: "transistores", thumb: "transistor", title: "Transistores", subtitle: "Interruptores sin manos", ready: false },
    ],
  },
  {
    id: "digital",
    title: "Lo digital",
    lessons: [
      { slug: "senales-digitales", thumb: "signal", title: "Señales digitales", subtitle: "Ceros y unos", ready: false },
      { slug: "compuertas-logicas", thumb: "gate", title: "Compuertas lógicas", subtitle: "Y, O, NO", ready: false },
      { slug: "el-microcontrolador", thumb: "mcu", title: "El microcontrolador", subtitle: "Una computadora en un chip", ready: false },
    ],
  },
  {
    id: "arduino",
    title: "Arduino",
    lessons: [
      { slug: "conoce-el-arduino", thumb: "arduino", title: "Conoce el Arduino", subtitle: "Arduino Uno", ready: false },
      { slug: "parpadea-un-led", thumb: "blink", title: "Parpadea un LED", subtitle: "Tu primer programa", ready: false },
      { slug: "pulsa-un-boton", thumb: "button", title: "Pulsa un botón", subtitle: "Entradas digitales", ready: false },
      { slug: "lee-un-sensor", thumb: "sensor", title: "Lee un sensor", subtitle: "Entradas analógicas", ready: false },
    ],
  },
];

export const lessons: (Lesson & { number: number; moduleTitle: string })[] = modules.flatMap(
  (module) => module.lessons.map((lesson) => ({ ...lesson, moduleTitle: module.title })),
).map((lesson, index) => ({ ...lesson, number: index + 1 }));

export function getLesson(slug: string) {
  return lessons.find((lesson) => lesson.slug === slug);
}

export function getNextLesson(slug: string) {
  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  return index >= 0 ? lessons[index + 1] : undefined;
}

export const lessonNumberLabel = (number: number) => number.toString().padStart(2, "0");
