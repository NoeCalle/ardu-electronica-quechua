export type Widget = "board" | "energy" | "ohm" | "series" | "power";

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
  | { prompt: string; kind: "burn" }
  // `flag` es un estado que el simulador de la lección reporta como alcanzado.
  | { prompt: string; kind: "flag"; flag: string };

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
      {
        slug: "serie-y-paralelo",
        thumb: "series",
        title: "Serie y paralelo",
        subtitle: "Cómo se conectan las piezas",
        ready: true,
        intro:
          "Hay dos maneras básicas de conectar piezas: una detrás de otra (en serie) o cada una en su propio camino (en paralelo). Con dos focos y una batería de 9 V vas a ver por qué las luces de tu casa no se apagan todas cuando se quema una.",
        widget: "series",
        widgetHint: "Cambia entre serie y paralelo, mueve la resistencia de cada foco y prueba a quitar uno.",
        highlights: [
          { icon: "trace", text: "En serie hay un solo camino: la corriente es la misma" },
          { icon: "bolt", text: "En paralelo cada rama recibe el voltaje completo" },
          { icon: "resistor", text: "En serie las resistencias se suman; en paralelo, el total baja" },
        ],
        challenges: [
          { kind: "flag", flag: "parallel", prompt: "Conecta los dos focos en paralelo." },
          { kind: "flag", flag: "parallel-open", prompt: "En paralelo, quita el foco 2. ¿El foco 1 sigue encendido?" },
          { kind: "flag", flag: "series-open", prompt: "Ahora pasa a serie con el foco 2 quitado y mira qué le pasa al foco 1." },
          { kind: "flag", flag: "series-r1-brighter", prompt: "En serie y con los dos focos puestos, haz que el foco 1 brille más que el foco 2." },
        ],
        circuitParts: [
          { name: "Batería de 9 V", summary: "Mantiene el mismo voltaje en los dos tipos de conexión." },
          { name: "Foco 1 y foco 2", summary: "Cada foco se comporta como una resistencia: mientras más potencia recibe, más brilla." },
          { name: "Rama", summary: "Cada camino separado por donde puede ir la corriente. En serie hay una sola; en paralelo, una por foco." },
        ],
        sections: [
          {
            title: "En serie: un solo camino",
            body: [
              "En serie, la corriente tiene un único camino y pasa por todas las piezas, una tras otra. Por eso la corriente es la misma en todo el circuito.",
              "Las resistencias se suman: R total = R1 + R2. El voltaje de la batería se reparte, y a la pieza con más resistencia le toca más voltaje. Si una pieza se desconecta, el camino se corta y todo se apaga.",
            ],
          },
          {
            title: "En paralelo: un camino para cada una",
            body: [
              "En paralelo, cada pieza tiene su propia rama conectada directamente a la batería. Todas reciben el mismo voltaje y cada una toma la corriente que necesita.",
              "Agregar ramas hace que la resistencia total baje, porque la corriente tiene más caminos por donde pasar. Y si una rama se desconecta, las demás siguen funcionando.",
            ],
          },
          {
            title: "¿Dónde lo ves?",
            body: [
              "Los enchufes y focos de una casa están en paralelo: por eso puedes apagar una lámpara sin apagar la refrigeradora. En la placa madre pasa lo mismo: cada pieza se conecta en paralelo a las líneas de energía que seguimos en la lección 2.",
              "La serie también se usa a propósito. La resistencia que protege a un LED va en serie con él, para que toda la corriente tenga que pasar por ella.",
            ],
          },
        ],
        quiz: [
          {
            question: "En un circuito en serie, si quitas un foco, el otro…",
            options: ["Brilla más", "Se apaga", "Sigue igual"],
            answer: 1,
            explanation: "En serie hay un solo camino. Si se corta en cualquier punto, deja de pasar corriente por todo el circuito.",
          },
          {
            question: "Dos resistencias de 100 Ω en serie equivalen a…",
            options: ["50 Ω", "100 Ω", "200 Ω"],
            answer: 2,
            explanation: "En serie las resistencias se suman: 100 Ω + 100 Ω = 200 Ω. En paralelo, esas mismas dos darían 50 Ω.",
          },
          {
            question: "En paralelo, cada foco recibe…",
            options: ["El voltaje completo de la batería", "La mitad del voltaje", "Un voltaje distinto según su resistencia"],
            answer: 0,
            explanation: "Cada rama va conectada directamente a la batería, así que todas reciben el mismo voltaje.",
          },
        ],
      },
      {
        slug: "potencia-y-calor",
        thumb: "heat",
        title: "Potencia y calor",
        subtitle: "Por qué se calientan las cosas",
        ready: true,
        intro:
          "Toda pieza por la que pasa corriente convierte parte de la energía en calor. La potencia nos dice cuánta. Aquí vas a calentar una resistencia, y hasta quemarla, sin ningún riesgo.",
        widget: "power",
        widgetHint: "Sube el voltaje o baja los ohmios y mira cómo cambia el color. Luego prueba con una resistencia más grande.",
        highlights: [
          { icon: "bolt", text: "P = V × I: la potencia se mide en vatios (W)" },
          { icon: "flame", text: "En una resistencia, toda la potencia se vuelve calor" },
          { icon: "resistor", text: "Cada pieza tiene una potencia máxima que aguanta" },
        ],
        challenges: [
          { kind: "flag", flag: "warm", prompt: "Haz que la resistencia disipe entre 0,1 y 0,25 W." },
          { kind: "flag", flag: "overload", prompt: "Ahora sobrecárgala: pásate de su potencia máxima." },
          { kind: "flag", flag: "big-safe", prompt: "Disipa más de 0,5 W sin sobrecargarla. Vas a necesitar una resistencia más grande." },
        ],
        circuitParts: [
          { name: "Batería", summary: "En el simulador va de 0 a 12 V. Más voltaje empuja más corriente." },
          { name: "Resistencia", summary: "Convierte la energía eléctrica en calor. Su valor en ohmios decide cuánta corriente pasa." },
          { name: "Potencia máxima", summary: "Lo que la resistencia puede disipar sin dañarse: 1/4 W, 1/2 W, 1 W o 2 W. A más potencia, más grande es." },
        ],
        sections: [
          {
            title: "Potencia: energía por segundo",
            body: [
              "La potencia (P) mide cuánta energía usa una pieza cada segundo. Se mide en vatios (W) y se calcula multiplicando voltaje por corriente: P = V × I.",
              "Para tener una idea: un foco LED de casa usa unos 9 W, un cargador de celular entrega entre 5 y 20 W, y una hervidora eléctrica ronda los 2000 W.",
            ],
          },
          {
            title: "Todo termina en calor",
            body: [
              "En una resistencia, toda esa potencia se convierte en calor. Si duplicas el voltaje, la corriente también se duplica, así que la potencia se multiplica por cuatro.",
              "Cada pieza tiene una potencia máxima. Las resistencias pequeñas más comunes aguantan 1/4 de vatio. Si necesitas disipar más, usas una más grande, que tiene más superficie para soltar el calor.",
            ],
          },
          {
            title: "De vuelta a la placa",
            body: [
              "Ahora se entiende por qué el procesador lleva un disipador con ventilador: uno potente puede pedir unos 100 A a 1,2 V, es decir, 120 W concentrados en un chip más pequeño que una galleta.",
              "Y por qué los VRM llevan disipadores: al convertir 12 V en 1,2 V, pierden una parte de la energía en forma de calor.",
            ],
          },
        ],
        quiz: [
          {
            question: "¿Cómo se calcula la potencia?",
            options: ["P = V × I", "P = V ÷ I", "P = V + I"],
            answer: 0,
            explanation: "La potencia es el voltaje multiplicado por la corriente. V ÷ I es la resistencia.",
          },
          {
            question: "Una pieza trabaja con 5 V y por ella pasan 0,5 A. ¿Cuánta potencia usa?",
            options: ["2,5 W", "10 W", "5,5 W"],
            answer: 0,
            explanation: "5 V × 0,5 A = 2,5 W.",
          },
          {
            question: "Si a la misma resistencia le duplicas el voltaje, la potencia…",
            options: ["Se duplica", "Se multiplica por cuatro", "No cambia"],
            answer: 1,
            explanation: "Al duplicar el voltaje también se duplica la corriente, y 2 × 2 = 4.",
          },
        ],
      },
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
