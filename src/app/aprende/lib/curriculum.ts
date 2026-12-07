import proyectoPilaDePapas from "./lessons/proyecto-pila-de-papas";
import proyectoMacetaQueAvisa from "./lessons/proyecto-maceta-que-avisa";
import proyectoLuzDeNoche from "./lessons/proyecto-luz-de-noche";
import proyectoDadoElectronico from "./lessons/proyecto-dado-electronico";
import proyectoJuegoDeReflejos from "./lessons/proyecto-juego-de-reflejos";
import proyectoPianoDePapas from "./lessons/proyecto-piano-de-papas";
import proyectoAlarmaDeHelada from "./lessons/proyecto-alarma-de-helada";
import proyectoContadorDeAlpacas from "./lessons/proyecto-contador-de-alpacas";
import proyectoRiegoAutomatico from "./lessons/proyecto-riego-automatico";
import proyectoBebederoAutomatico from "./lessons/proyecto-bebedero-automatico";
import proyectoPuertaDelGallinero from "./lessons/proyecto-puerta-del-gallinero";
import proyectoIncubadora from "./lessons/proyecto-incubadora";
import proyectoEstacionDelClima from "./lessons/proyecto-estacion-del-clima";
import proyectoVigiaDelReservorio from "./lessons/proyecto-vigia-del-reservorio";
import proyectoCarritoEsquiva from "./lessons/proyecto-carrito-esquiva";
import proyectoLamparaSolar from "./lessons/proyecto-lampara-solar";
import divisorDeVoltaje from "./lessons/divisor-de-voltaje";
import elMultimetro from "./lessons/el-multimetro";
import energiaSolar from "./lessons/energia-solar";
import guardarDatos from "./lessons/guardar-datos";
import humedadDelSuelo from "./lessons/humedad-del-suelo";
import laProtoboard from "./lessons/la-protoboard";
import luzYDistancia from "./lessons/luz-y-distancia";
import motoresYServos from "./lessons/motores-y-servos";
import proyectoFitotoldo from "./lessons/proyecto-fitotoldo";
import relesYBombas from "./lessons/reles-y-bombas";
import sonidosYPantallas from "./lessons/sonidos-y-pantallas";
import temperaturaYHumedad from "./lessons/temperatura-y-humedad";

export type Widget =
  | "board"
  | "energy"
  | "ohm"
  | "series"
  | "power"
  | "resistor"
  | "capacitor"
  | "diode"
  | "transistor"
  | "bits"
  | "gates"
  | "mcu"
  | "uno"
  | "blink"
  | "button"
  | "sensor"
  | "pwm"
  | "traffic"
  | "protoboard"
  | "multimeter"
  | "divider"
  | "dht"
  | "soil"
  | "distance"
  | "relay"
  | "servo"
  | "buzzer"
  | "solar"
  | "logger"
  | "greenhouse"
  | "potato"
  | "plantalert"
  | "nightlight"
  | "dice"
  | "reflex"
  | "piano"
  | "frost"
  | "counter"
  | "irrigation"
  | "trough"
  | "coop"
  | "incubator"
  | "weather"
  | "tank"
  | "rover"
  | "lamp";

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
  | "sensor"
  | "pwm"
  | "traffic";

export type HighlightIcon =
  | "chip"
  | "bolt"
  | "book"
  | "flame"
  | "resistor"
  | "led"
  | "trace";

export type Challenge =
  | { prompt: string; kind: "part"; target: string }
  | { prompt: string; kind: "current"; min: number; max: number }
  | { prompt: string; kind: "burn" }
  // `flag` es un estado que el simulador de la lección reporta como alcanzado.
  | { prompt: string; kind: "flag"; flag: string; hint?: string };

export type Lesson = {
  slug: string;
  title: string;
  subtitle: string;
  ready: boolean;
  thumb: Thumb;
  highlights?: { icon: HighlightIcon; text: string }[];
  challenges?: Challenge[];
  circuitParts?: { name: string; summary: string; model?: string }[];
  intro?: string;
  widget?: Widget;
  widgetHint?: string;
  // Escena del modo "Armar" (lib/assembly.ts) y miniatura 3D de la lección.
  assembly?: string;
  image?: string;
  sections?: LessonSection[];
  quiz?: QuizQuestion[];
};

export type LevelId = "basico" | "intermedio" | "avanzado";

export type Level = {
  id: LevelId;
  title: string;
  tagline: string;
  description: string;
};

// Los tres niveles del curso. Cada módulo pertenece a uno.
export const levels: Level[] = [
  {
    id: "basico",
    title: "Básico",
    tagline: "Descubre cómo funciona",
    description:
      "Sin programar todavía: conoce las piezas, entiende la electricidad y arma tus primeros circuitos.",
  },
  {
    id: "intermedio",
    title: "Intermedio",
    tagline: "Dale órdenes a un chip",
    description:
      "Del mundo digital a tu primer programa: enciende luces, lee botones y sensores con un Arduino.",
  },
  {
    id: "avanzado",
    title: "Avanzado",
    tagline: "Construye cosas que ayudan",
    description:
      "Sensores, motores y energía para proyectos de verdad: cuidar plantas, animales y tu casa.",
  },
];

export type Module = {
  id: string;
  level: LevelId;
  title: string;
  lessons: Lesson[];
};

export const modules: Module[] = [
  {
    id: "placa",
    level: "basico",
    title: "La placa por dentro",
    lessons: [
      {
        slug: "conoce-la-placa-madre",
        image: "/aprende/board-0.webp",
        assembly: "placa",
        thumb: "board",
        highlights: [
          {
            icon: "chip",
            text: "12 piezas para explorar, del procesador a la pila CMOS",
          },
          { icon: "trace", text: "Pistas de cobre: las calles que unen todo" },
          { icon: "book", text: "3 preguntas para comprobar lo aprendido" },
        ],
        challenges: [
          {
            kind: "part",
            target: "cmos",
            prompt:
              "Toca la pieza que guarda la hora cuando la computadora está apagada.",
          },
          {
            kind: "part",
            target: "ram",
            prompt: "Encuentra la memoria que se borra al apagar.",
          },
          {
            kind: "part",
            target: "atx",
            prompt: "¿Por dónde entra la energía de la fuente de poder?",
          },
          {
            kind: "part",
            target: "pcie",
            prompt: "¿Dónde conectarías una tarjeta de video?",
          },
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
            question:
              "¿Qué pasa con los datos de la RAM al apagar la computadora?",
            options: [
              "Se guardan para siempre",
              "Se borran",
              "Pasan a la pila CMOS",
            ],
            answer: 1,
            explanation:
              "La RAM es memoria volátil: necesita energía para mantener los datos. Por eso guardamos los archivos en un disco.",
          },
        ],
      },
      {
        slug: "el-camino-de-la-energia",
        image: "/aprende/models/conector-atx.webp",
        assembly: "placa",
        thumb: "energy",
        highlights: [
          {
            icon: "bolt",
            text: "12 V entran por el conector ATX y el de 8 pines",
          },
          {
            icon: "chip",
            text: "Los VRM los bajan a ≈ 1,2 V para el procesador",
          },
          { icon: "flame", text: "Convertir energía siempre genera calor" },
        ],
        challenges: [
          {
            kind: "part",
            target: "eps",
            prompt: "Encuentra el conector que alimenta solo al procesador.",
          },
          {
            kind: "part",
            target: "vrm",
            prompt: "Toca las piezas que bajan el voltaje para la CPU.",
          },
          {
            kind: "part",
            target: "cpu",
            prompt: "¿Qué pieza trabaja con apenas ≈ 1,2 V?",
          },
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
    level: "basico",
    title: "Electricidad básica",
    lessons: [
      {
        slug: "voltaje-corriente-resistencia",
        image: "/aprende/models/bateria-9v.webp",
        thumb: "ohm",
        highlights: [
          { icon: "bolt", text: "V = I × R: la ley de Ohm en una línea" },
          {
            icon: "resistor",
            text: "La resistencia limita cuánta corriente pasa",
          },
          { icon: "led", text: "Un LED común aguanta unos 20 mA" },
        ],
        challenges: [
          {
            kind: "current",
            min: 15,
            max: 20,
            prompt:
              "Haz que pasen entre 15 y 20 mA: brillo máximo sin forzar el LED.",
          },
          {
            kind: "burn",
            prompt: "Ahora quema el LED. En la simulación no cuesta nada.",
          },
          {
            kind: "current",
            min: 0,
            max: 0,
            prompt: "Deja el LED apagado bajando el voltaje por debajo de 2 V.",
          },
        ],
        circuitParts: [
          {
            model: "bateria-9v",
            name: "Batería",
            summary:
              "Da el empuje: el voltaje. En el simulador va de 0 a 12 V.",
          },
          {
            model: "resistencia",
            name: "Resistencia",
            summary:
              "Frena la corriente. Usamos valores comerciales de 47 Ω a 2,2 kΩ.",
          },
          {
            model: "led",
            name: "LED",
            summary:
              "Un diodo que emite luz. Necesita ≈ 2 V para encender y aguanta ≈ 20 mA.",
          },
          {
            name: "Cables",
            summary:
              "Cierran el circuito: si el camino se corta, no pasa corriente.",
          },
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
            question:
              "Si subes la resistencia y el voltaje queda igual, la corriente…",
            options: ["Sube", "Baja", "No cambia"],
            answer: 1,
            explanation: "I = V ÷ R: si R crece, I se hace más pequeña.",
          },
          {
            question:
              "Con 5 V, un LED (2 V) y una resistencia de 150 Ω, ¿cuánta corriente pasa?",
            options: ["Unos 20 mA", "Unos 33 mA", "Unos 2 mA"],
            answer: 0,
            explanation:
              "(5 − 2) ÷ 150 = 0,020 A, es decir 20 mA: justo el límite del LED.",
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
        image: "/aprende/models/foco.webp",
        thumb: "series",
        title: "Serie y paralelo",
        subtitle: "Cómo se conectan las piezas",
        ready: true,
        intro:
          "Hay dos maneras básicas de conectar piezas: una detrás de otra (en serie) o cada una en su propio camino (en paralelo). Con dos focos y una batería de 9 V vas a ver por qué las luces de tu casa no se apagan todas cuando se quema una.",
        widget: "series",
        widgetHint:
          "Cambia entre serie y paralelo, mueve la resistencia de cada foco y prueba a quitar uno.",
        highlights: [
          {
            icon: "trace",
            text: "En serie hay un solo camino: la corriente es la misma",
          },
          {
            icon: "bolt",
            text: "En paralelo cada rama recibe el voltaje completo",
          },
          {
            icon: "resistor",
            text: "En serie las resistencias se suman; en paralelo, el total baja",
          },
        ],
        challenges: [
          {
            kind: "flag",
            flag: "parallel",
            prompt: "Conecta los dos focos en paralelo.",
          },
          {
            kind: "flag",
            flag: "parallel-open",
            prompt: "En paralelo, quita el foco 2. ¿El foco 1 sigue encendido?",
          },
          {
            kind: "flag",
            flag: "series-open",
            prompt:
              "Ahora pasa a serie con el foco 2 quitado y mira qué le pasa al foco 1.",
          },
          {
            kind: "flag",
            flag: "series-r1-brighter",
            prompt:
              "En serie y con los dos focos puestos, haz que el foco 1 brille más que el foco 2.",
          },
        ],
        circuitParts: [
          {
            model: "bateria-9v",
            name: "Batería de 9 V",
            summary: "Mantiene el mismo voltaje en los dos tipos de conexión.",
          },
          {
            model: "foco",
            name: "Foco 1 y foco 2",
            summary:
              "Cada foco se comporta como una resistencia: mientras más potencia recibe, más brilla.",
          },
          {
            name: "Rama",
            summary:
              "Cada camino separado por donde puede ir la corriente. En serie hay una sola; en paralelo, una por foco.",
          },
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
            explanation:
              "En serie hay un solo camino. Si se corta en cualquier punto, deja de pasar corriente por todo el circuito.",
          },
          {
            question: "Dos resistencias de 100 Ω en serie equivalen a…",
            options: ["50 Ω", "100 Ω", "200 Ω"],
            answer: 2,
            explanation:
              "En serie las resistencias se suman: 100 Ω + 100 Ω = 200 Ω. En paralelo, esas mismas dos darían 50 Ω.",
          },
          {
            question: "En paralelo, cada foco recibe…",
            options: [
              "El voltaje completo de la batería",
              "La mitad del voltaje",
              "Un voltaje distinto según su resistencia",
            ],
            answer: 0,
            explanation:
              "Cada rama va conectada directamente a la batería, así que todas reciben el mismo voltaje.",
          },
        ],
      },
      {
        slug: "potencia-y-calor",
        image: "/aprende/models/chipset.webp",
        thumb: "heat",
        title: "Potencia y calor",
        subtitle: "Por qué se calientan las cosas",
        ready: true,
        intro:
          "Toda pieza por la que pasa corriente convierte parte de la energía en calor. La potencia nos dice cuánta. Aquí vas a calentar una resistencia, y hasta quemarla, sin ningún riesgo.",
        widget: "power",
        widgetHint:
          "Sube el voltaje o baja los ohmios y mira cómo cambia el color. Luego prueba con una resistencia más grande.",
        highlights: [
          {
            icon: "bolt",
            text: "P = V × I: la potencia se mide en vatios (W)",
          },
          {
            icon: "flame",
            text: "En una resistencia, toda la potencia se vuelve calor",
          },
          {
            icon: "resistor",
            text: "Cada pieza tiene una potencia máxima que aguanta",
          },
        ],
        challenges: [
          {
            kind: "flag",
            flag: "warm",
            prompt: "Haz que la resistencia disipe entre 0,1 y 0,25 W.",
          },
          {
            kind: "flag",
            flag: "overload",
            prompt: "Ahora sobrecárgala: pásate de su potencia máxima.",
          },
          {
            kind: "flag",
            flag: "big-safe",
            prompt:
              "Disipa más de 0,5 W sin sobrecargarla. Vas a necesitar una resistencia más grande.",
          },
        ],
        circuitParts: [
          {
            name: "Batería",
            summary:
              "En el simulador va de 0 a 12 V. Más voltaje empuja más corriente.",
          },
          {
            model: "resistencia",
            name: "Resistencia",
            summary:
              "Convierte la energía eléctrica en calor. Su valor en ohmios decide cuánta corriente pasa.",
          },
          {
            name: "Potencia máxima",
            summary:
              "Lo que la resistencia puede disipar sin dañarse: 1/4 W, 1/2 W, 1 W o 2 W. A más potencia, más grande es.",
          },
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
            explanation:
              "La potencia es el voltaje multiplicado por la corriente. V ÷ I es la resistencia.",
          },
          {
            question:
              "Una pieza trabaja con 5 V y por ella pasan 0,5 A. ¿Cuánta potencia usa?",
            options: ["2,5 W", "10 W", "5,5 W"],
            answer: 0,
            explanation: "5 V × 0,5 A = 2,5 W.",
          },
          {
            question:
              "Si a la misma resistencia le duplicas el voltaje, la potencia…",
            options: ["Se duplica", "Se multiplica por cuatro", "No cambia"],
            answer: 1,
            explanation:
              "Al duplicar el voltaje también se duplica la corriente, y 2 × 2 = 4.",
          },
        ],
      },
    ],
  },
  {
    id: "componentes",
    level: "basico",
    title: "Componentes",
    lessons: [
      {
        slug: "resistencias",
        image: "/aprende/models/resistencia.webp",
        thumb: "resistor",
        title: "Resistencias",
        subtitle: "El código de colores",
        ready: true,
        intro:
          "Las resistencias son tan pequeñas que no cabe un número impreso. Por eso llevan bandas de colores que dicen cuántos ohmios tienen. En esta lección aprendes a leerlas.",
        widget: "resistor",
        widgetHint:
          "Elige una banda y cámbiale el color. Mira cómo cambia el valor de la resistencia.",
        highlights: [
          {
            icon: "resistor",
            text: "Dos cifras, un multiplicador y una tolerancia",
          },
          { icon: "book", text: "Diez colores, del negro (0) al blanco (9)" },
          {
            icon: "bolt",
            text: "Dorado significa ±5 %: el valor real varía un poco",
          },
        ],
        challenges: [
          {
            kind: "flag",
            flag: "r-220",
            prompt: "Arma una resistencia de 220 Ω: rojo, rojo, marrón.",
            hint: "Cambia los colores de las bandas.",
          },
          {
            kind: "flag",
            flag: "r-10000",
            prompt: "Ahora arma una de 10 kΩ (10 000 Ω).",
            hint: "Cambia los colores de las bandas.",
          },
          {
            kind: "flag",
            flag: "r-4700-1",
            prompt: "Arma una de 4,7 kΩ con tolerancia del 1 %.",
            hint: "Cambia los colores de las bandas.",
          },
        ],
        circuitParts: [
          {
            model: "resistencia",
            name: "Bandas 1 y 2",
            summary:
              "Las dos primeras cifras del valor. Rojo y rojo son 2 y 2: veintidós.",
          },
          {
            name: "Banda 3: multiplicador",
            summary:
              "Cuántos ceros se agregan. Marrón agrega uno: 22 pasa a ser 220 Ω.",
          },
          {
            name: "Banda 4: tolerancia",
            summary:
              "Cuánto puede alejarse el valor real del marcado. Va separada de las otras tres.",
          },
        ],
        sections: [
          {
            title: "Cómo se lee",
            body: [
              "Pon la resistencia con la banda separada a la derecha. Las dos primeras bandas son cifras; la tercera dice cuántos ceros agregar.",
              "Ejemplo: marrón (1), negro (0), rojo (dos ceros) = 1000 Ω, que también se escribe 1 kΩ.",
            ],
          },
          {
            title: "Los colores",
            body: [
              "Negro 0, marrón 1, rojo 2, naranja 3, amarillo 4, verde 5, azul 6, violeta 7, gris 8 y blanco 9. Del rojo al violeta siguen el orden del arcoíris, lo que ayuda a recordarlos.",
            ],
          },
          {
            title: "Tolerancia y valores comerciales",
            body: [
              "Ninguna resistencia es exacta. La última banda dice cuánto puede variar: dorado ±5 %, marrón ±1 %. Una de 220 Ω con ±5 % puede medir entre 209 y 231 Ω.",
              "Por eso no se fabrican todos los valores, sino una serie escalonada: 100, 220, 330, 470, 1 k, 2,2 k, 4,7 k, 10 k… Son los mismos números que ya usaste en los simuladores.",
            ],
          },
        ],
        quiz: [
          {
            question: "¿Qué valor tiene una resistencia marrón, negro, rojo?",
            options: ["102 Ω", "1000 Ω (1 kΩ)", "100 Ω"],
            answer: 1,
            explanation:
              "Marrón es 1, negro es 0 y rojo agrega dos ceros: 1000 Ω.",
          },
          {
            question: "¿Qué indica la banda dorada?",
            options: [
              "Que la resistencia es de oro",
              "Una tolerancia de ±5 %",
              "Que soporta más potencia",
            ],
            answer: 1,
            explanation:
              "La última banda es la tolerancia. Dorado significa que el valor real puede variar hasta un 5 %.",
          },
          {
            question: "¿Qué colores tiene una resistencia de 470 Ω?",
            options: [
              "Amarillo, violeta, marrón",
              "Amarillo, violeta, negro",
              "Verde, azul, marrón",
            ],
            answer: 0,
            explanation:
              "Amarillo es 4, violeta es 7 y marrón agrega un cero: 470 Ω.",
          },
        ],
      },
      {
        slug: "condensadores",
        image: "/aprende/models/condensador.webp",
        thumb: "capacitor",
        title: "Condensadores",
        subtitle: "Pequeños depósitos de energía",
        ready: true,
        intro:
          "Un condensador guarda un poco de energía eléctrica y la devuelve cuando hace falta. Aquí vas a cargar y descargar uno, y a ver por qué no lo hace de golpe.",
        widget: "capacitor",
        widgetHint:
          "Pulsa Cargar y mira la curva. Luego cambia la resistencia o el condensador y repite.",
        highlights: [
          {
            icon: "bolt",
            text: "Se carga rápido al inicio y cada vez más lento",
          },
          {
            icon: "resistor",
            text: "τ = R × C: el tiempo que tarda en llegar al 63 %",
          },
          {
            icon: "chip",
            text: "En la placa madre, suavizan el voltaje del procesador",
          },
        ],
        challenges: [
          {
            kind: "flag",
            flag: "charged",
            prompt: "Carga el condensador hasta que llegue a 9 V.",
          },
          {
            kind: "flag",
            flag: "discharged",
            prompt: "Ahora descárgalo por completo.",
          },
          {
            kind: "flag",
            flag: "tau-1",
            prompt:
              "Combina resistencia y condensador para que τ sea exactamente 1 segundo.",
          },
        ],
        circuitParts: [
          {
            model: "condensador",
            name: "Condensador",
            summary:
              "Dos placas de metal separadas por un aislante. Su capacidad se mide en faradios (F); lo normal son microfaradios (µF).",
          },
          {
            name: "Resistencia",
            summary:
              "Limita la corriente de carga. Mientras más grande, más lento se llena el condensador.",
          },
          {
            name: "Interruptor",
            summary:
              "En Cargar conecta la batería. En Descargar la quita y deja que el condensador se vacíe por la resistencia.",
          },
        ],
        sections: [
          {
            title: "Un balde con una manguera",
            body: [
              "Piensa en un balde que se llena con una manguera. El condensador es el balde, la capacidad es su tamaño y la resistencia es qué tan angosta es la manguera.",
              "Al principio el balde está vacío y el agua entra con fuerza. A medida que se llena, la diferencia de presión baja y entra cada vez más despacio. Por eso la curva sube rápido y luego se aplana.",
            ],
          },
          {
            title: "La constante de tiempo",
            body: [
              "El producto τ = R × C da un tiempo en segundos. En un τ el condensador llega al 63 % de la carga; en unos cinco τ está prácticamente lleno.",
              "Con 1 kΩ y 1000 µF, τ = 1 segundo. Con 10 kΩ y el mismo condensador, 10 segundos.",
            ],
          },
          {
            title: "¿Para qué sirven?",
            body: [
              "Suavizan el voltaje: cuando el procesador pide corriente de golpe, los condensadores cercanos se la dan al instante. Son los cilindros que viste junto a los VRM en la placa madre.",
              "También sirven para medir tiempos y para filtrar ruido. Ojo: los electrolíticos tienen polaridad, con una pata positiva y otra negativa, y no deben conectarse al revés.",
            ],
          },
        ],
        quiz: [
          {
            question: "¿Qué hace un condensador?",
            options: [
              "Guarda energía y la devuelve",
              "Frena la corriente",
              "Convierte corriente en luz",
            ],
            answer: 0,
            explanation:
              "Almacena carga eléctrica entre sus placas y la entrega cuando el circuito la necesita.",
          },
          {
            question: "Si aumentas la resistencia, el condensador se carga…",
            options: ["Más rápido", "Más lento", "Igual"],
            answer: 1,
            explanation:
              "τ = R × C. Más resistencia significa menos corriente y, por tanto, más tiempo.",
          },
          {
            question: "Después de un tiempo τ, ¿cuánta carga tiene?",
            options: ["El 100 %", "Alrededor del 63 %", "El 10 %"],
            answer: 1,
            explanation:
              "En una constante de tiempo llega al 63 %. Hacen falta unas cinco para considerarlo lleno.",
          },
        ],
      },
      {
        slug: "diodos-y-leds",
        image: "/aprende/models/diodo.webp",
        thumb: "led",
        title: "Diodos y LEDs",
        subtitle: "Calles de un solo sentido",
        ready: true,
        intro:
          "Un diodo deja pasar la corriente en un solo sentido. Un LED es un diodo que, además, emite luz. Aquí vas a darle la vuelta a uno y a ver qué voltaje necesita cada color.",
        widget: "diode",
        widgetHint:
          "Dale la vuelta al diodo, cambia de tipo y sube el voltaje para ver cuándo empieza a conducir.",
        highlights: [
          { icon: "trace", text: "La corriente solo pasa de ánodo a cátodo" },
          { icon: "bolt", text: "Un diodo de silicio se queda con unos 0,7 V" },
          {
            icon: "led",
            text: "Cada color de LED necesita un voltaje distinto",
          },
        ],
        challenges: [
          {
            kind: "flag",
            flag: "reverse",
            prompt:
              "Dale la vuelta al diodo con al menos 3 V y comprueba que la corriente se corta.",
          },
          {
            kind: "flag",
            flag: "rojo-on",
            prompt: "Ponlo al derecho y enciende un LED rojo.",
          },
          {
            kind: "flag",
            flag: "azul-on",
            prompt:
              "Enciende un LED azul. Vas a necesitar más voltaje que con el rojo.",
          },
        ],
        circuitParts: [
          {
            model: "diodo",
            name: "Diodo",
            summary:
              "Tiene dos patas: ánodo (+) y cátodo (−). En el símbolo, la flecha apunta hacia donde puede ir la corriente.",
          },
          {
            model: "led",
            name: "LED",
            summary:
              "Diodo que emite luz. La pata larga es el ánodo; el lado plano de la cápsula marca el cátodo.",
          },
          {
            model: "resistencia",
            name: "Resistencia de 330 Ω",
            summary:
              "Limita la corriente para que el diodo no se queme, como viste en la ley de Ohm.",
          },
        ],
        sections: [
          {
            title: "Una válvula para la corriente",
            body: [
              "Un diodo se comporta como una válvula antirretorno: en un sentido deja pasar, en el otro bloquea. Por eso importa cómo lo conectas.",
              "Para que conduzca hay que vencer un pequeño umbral, llamado voltaje directo. En un diodo de silicio son unos 0,7 V.",
            ],
          },
          {
            title: "Los LEDs y sus colores",
            body: [
              "En un LED, la energía que pierde la corriente al cruzar se convierte en luz. El color depende del material, y cada color tiene su voltaje: rojo unos 1,8 V, verde unos 2,1 V, azul y blanco unos 3 V.",
              "Por eso un LED azul no enciende con dos pilas gastadas, y uno rojo sí.",
            ],
          },
          {
            title: "¿Dónde se usan?",
            body: [
              "Los diodos protegen circuitos contra conexiones al revés y convierten la corriente alterna del enchufe en continua dentro de los cargadores.",
              "Los LEDs están en todas partes: indicadores, pantallas, focos. En la placa madre, los pequeños LEDs de diagnóstico son exactamente esto.",
            ],
          },
        ],
        quiz: [
          {
            question: "¿Qué pasa si conectas un diodo al revés?",
            options: [
              "Conduce el doble",
              "No deja pasar corriente",
              "Se convierte en resistencia",
            ],
            answer: 1,
            explanation:
              "El diodo solo conduce de ánodo a cátodo. En sentido contrario bloquea.",
          },
          {
            question: "¿Qué pata de un LED es el positivo (ánodo)?",
            options: ["La más larga", "La más corta", "Cualquiera"],
            answer: 0,
            explanation:
              "La pata larga es el ánodo. El cátodo es la corta y coincide con el lado plano de la cápsula.",
          },
          {
            question: "Con 2,5 V, ¿qué LED puede encender?",
            options: ["El azul (3 V)", "El rojo (1,8 V)", "Ninguno"],
            answer: 1,
            explanation:
              "El rojo necesita unos 1,8 V, así que 2,5 V alcanzan. El azul necesita unos 3 V.",
          },
        ],
      },
      {
        slug: "transistores",
        image: "/aprende/models/transistor.webp",
        thumb: "transistor",
        title: "Transistores",
        subtitle: "Interruptores sin manos",
        ready: true,
        intro:
          "Un transistor es un interruptor que se acciona con electricidad en lugar de con el dedo. Con una señal pequeña controla una corriente grande. Es la pieza con la que se construyen todos los chips.",
        widget: "transistor",
        widgetHint:
          "Sube la señal de control poco a poco y mira cuánta corriente llega al foco.",
        highlights: [
          { icon: "chip", text: "Tres patas: base, colector y emisor" },
          { icon: "bolt", text: "Una corriente pequeña controla una grande" },
          {
            icon: "led",
            text: "Un procesador tiene miles de millones de transistores",
          },
        ],
        challenges: [
          {
            kind: "flag",
            flag: "saturated",
            prompt: "Sube la señal hasta encender el foco al máximo.",
          },
          {
            kind: "flag",
            flag: "half",
            prompt: "Déjalo a medias: entre 80 y 120 mA por el foco.",
          },
          {
            kind: "flag",
            flag: "cutoff-with-signal",
            prompt:
              "Encuentra una señal mayor que cero que todavía no encienda el foco.",
          },
        ],
        circuitParts: [
          {
            model: "transistor",
            name: "Base (B)",
            summary:
              "La entrada de control. Necesita unos 0,7 V para empezar a abrir el transistor.",
          },
          {
            name: "Colector (C) y emisor (E)",
            summary:
              "El camino de la corriente grande. Se abre o se cierra según lo que diga la base.",
          },
          {
            name: "Resistencia de base",
            summary:
              "Limita la corriente que entra por la base, para proteger el transistor y la señal que lo controla.",
          },
          {
            model: "foco",
            name: "Foco",
            summary:
              "La carga: pide hasta 200 mA, diez veces más de lo que puede dar un pin de Arduino.",
          },
        ],
        sections: [
          {
            title: "Un grifo eléctrico",
            body: [
              "Imagina un grifo: con poca fuerza en la llave controlas un chorro grande. En el transistor, la llave es la base y el chorro va del colector al emisor.",
              "Sin señal en la base, el transistor está en corte: no pasa nada. Con suficiente señal, está en saturación: abierto del todo. En medio, deja pasar una corriente proporcional, unas 100 veces la de la base.",
            ],
          },
          {
            title: "Para qué sirve",
            body: [
              "Un pin de Arduino entrega como mucho unos 20 mA. Un motor o una tira de LEDs piden mucho más. El transistor hace de intermediario: el pin controla la base y la corriente grande viene de la fuente.",
            ],
          },
          {
            title: "De uno a miles de millones",
            body: [
              "Si usas el transistor solo en sus dos extremos, apagado o encendido, tienes un 0 y un 1. Eso es la base de todo lo digital.",
              "Los chips usan un tipo llamado MOSFET, que se controla con voltaje en vez de corriente, pero la idea es la misma. El procesador de la primera lección tiene miles de millones.",
            ],
          },
        ],
        quiz: [
          {
            question: "¿Qué pata controla al transistor?",
            options: ["El colector", "La base", "El emisor"],
            answer: 1,
            explanation:
              "Una pequeña corriente en la base decide cuánta corriente pasa del colector al emisor.",
          },
          {
            question:
              "¿Por qué se usa un transistor para mover un motor con Arduino?",
            options: [
              "Porque el pin no puede dar tanta corriente",
              "Porque el motor necesita más resistencia",
              "Para que el motor gire al revés",
            ],
            answer: 0,
            explanation:
              "El pin controla la base con muy poca corriente y el transistor maneja la corriente grande del motor.",
          },
          {
            question: "Un transistor en saturación se comporta como…",
            options: [
              "Un interruptor cerrado",
              "Un interruptor abierto",
              "Una batería",
            ],
            answer: 0,
            explanation:
              "En saturación deja pasar toda la corriente que la carga pida, como un interruptor cerrado.",
          },
        ],
      },
    ],
  },
  {
    id: "taller",
    level: "basico",
    title: "Manos a la obra",
    lessons: [laProtoboard, elMultimetro, divisorDeVoltaje],
  },
  {
    id: "proyectos-basico",
    level: "basico",
    title: "Primeros proyectos",
    lessons: [proyectoPilaDePapas, proyectoMacetaQueAvisa, proyectoLuzDeNoche],
  },
  {
    id: "digital",
    level: "intermedio",
    title: "Lo digital",
    lessons: [
      {
        slug: "senales-digitales",
        image: "/aprende/models/ram.webp",
        thumb: "signal",
        title: "Señales digitales",
        subtitle: "Ceros y unos",
        ready: true,
        intro:
          "Dentro de un chip no importa el voltaje exacto: solo si es bajo o alto, 0 o 1. Con muchos ceros y unos se escribe cualquier número, texto o imagen.",
        widget: "bits",
        widgetHint:
          "Mueve el voltaje para ver cuándo se lee 0 o 1. Luego toca los bits para formar números.",
        highlights: [
          { icon: "bolt", text: "Bajo es 0, alto es 1: solo dos estados" },
          {
            icon: "chip",
            text: "Un bit es un 0 o un 1; ocho bits forman un byte",
          },
          {
            icon: "book",
            text: "Con 4 bits se cuentan 16 valores: del 0 al 15",
          },
        ],
        challenges: [
          {
            kind: "flag",
            flag: "high",
            prompt: "Sube el voltaje hasta que el chip lea un 1.",
          },
          {
            kind: "flag",
            flag: "undefined",
            prompt:
              "Ahora déjalo en la zona indefinida, donde no es ni 0 ni 1.",
          },
          {
            kind: "flag",
            flag: "n-5",
            prompt: "Escribe el número 5 con los cuatro bits.",
            hint: "Toca los bits para encenderlos.",
          },
          {
            kind: "flag",
            flag: "n-10",
            prompt: "Escribe el número 10.",
            hint: "Toca los bits para encenderlos.",
          },
        ],
        circuitParts: [
          {
            name: "Nivel bajo (0)",
            summary:
              "En un sistema de 5 V, cualquier voltaje por debajo de 1,5 V se lee como 0.",
          },
          {
            name: "Nivel alto (1)",
            summary: "Cualquier voltaje por encima de 3 V se lee como 1.",
          },
          {
            name: "Bit",
            summary:
              "La unidad mínima de información: un solo 0 o 1. Cada bit vale el doble que el de su derecha.",
          },
        ],
        sections: [
          {
            title: "Analógico y digital",
            body: [
              "Una señal analógica puede tomar cualquier valor, como el volumen de una perilla. Una señal digital solo tiene dos: bajo o alto.",
              "La ventaja es la resistencia al ruido. Si un cable de 5 V llega con 4,6 V por una interferencia, sigue siendo un 1 sin ninguna duda.",
            ],
          },
          {
            title: "Contar con dos dedos",
            body: [
              "Nosotros contamos en decimal: cada posición vale diez veces la anterior (1, 10, 100…). En binario, cada posición vale el doble: 1, 2, 4, 8…",
              "El número 0101 es 4 + 1 = 5. El 1010 es 8 + 2 = 10. Con 4 bits llegas hasta 15; con 8 bits, hasta 255.",
            ],
          },
          {
            title: "De vuelta a la placa",
            body: [
              "Las pistas de la placa madre llevan justamente esto: millones de ceros y unos por segundo entre el procesador, la memoria y los demás chips.",
              "Y cada bit que guarda la RAM es, en el fondo, un condensador diminuto cargado o descargado.",
            ],
          },
        ],
        quiz: [
          {
            question: "¿Cuántos valores puede tener un bit?",
            options: ["Dos", "Ocho", "Diez"],
            answer: 0,
            explanation: "Un bit solo puede ser 0 o 1.",
          },
          {
            question: "¿Qué número decimal es 0110 en binario?",
            options: ["3", "6", "110"],
            answer: 1,
            explanation: "Los bits encendidos valen 4 y 2: 4 + 2 = 6.",
          },
          {
            question: "¿Por qué las señales digitales resisten mejor el ruido?",
            options: [
              "Porque usan más voltaje",
              "Porque solo importa si el nivel es alto o bajo, no el valor exacto",
              "Porque viajan más lento",
            ],
            answer: 1,
            explanation:
              "Una pequeña variación no cambia la lectura: 4,6 V sigue siendo un 1.",
          },
        ],
      },
      {
        slug: "compuertas-logicas",
        image: "/aprende/models/chip-logico.webp",
        thumb: "gate",
        title: "Compuertas lógicas",
        subtitle: "Y, O, NO",
        ready: true,
        intro:
          "Una compuerta lógica toma uno o dos bits y entrega otro, según una regla simple. Combinando millones de ellas, un chip puede sumar, comparar y decidir.",
        widget: "gates",
        widgetHint:
          "Elige una compuerta y cambia las entradas A y B. La tabla muestra todas las combinaciones.",
        highlights: [
          { icon: "chip", text: "Y: las dos entradas deben ser 1" },
          { icon: "trace", text: "O: basta con que una sea 1" },
          { icon: "bolt", text: "NO: invierte la entrada" },
        ],
        challenges: [
          {
            kind: "flag",
            flag: "and-on",
            prompt: "Con la compuerta Y, consigue un 1 en la salida.",
          },
          {
            kind: "flag",
            flag: "or-single",
            prompt:
              "Con la compuerta O, enciende la salida usando una sola entrada.",
          },
          {
            kind: "flag",
            flag: "not-on",
            prompt: "Con la compuerta NO, consigue un 1 en la salida.",
          },
          {
            kind: "flag",
            flag: "xor-both",
            prompt:
              "Con XOR, pon las dos entradas en 1 y mira qué pasa con la salida.",
          },
        ],
        circuitParts: [
          {
            model: "chip-logico",
            name: "Y (AND)",
            summary:
              "Salida 1 solo si todas las entradas son 1. Como dos interruptores en serie.",
          },
          {
            name: "O (OR)",
            summary:
              "Salida 1 si al menos una entrada es 1. Como dos interruptores en paralelo.",
          },
          {
            name: "NO (NOT)",
            summary: "Una sola entrada. La salida es siempre lo contrario.",
          },
          {
            name: "O exclusiva (XOR)",
            summary:
              "Salida 1 cuando las entradas son distintas. Es la base de los circuitos que suman.",
          },
        ],
        sections: [
          {
            title: "Decisiones simples",
            body: [
              "Una alarma que suena si la puerta está abierta Y el sistema está activado es una compuerta Y. Una luz que se enciende con el interruptor de arriba O el de abajo es una compuerta O.",
              "Cada compuerta se describe con una tabla de verdad: la lista de todas las combinaciones de entradas y la salida de cada una.",
            ],
          },
          {
            title: "Hechas con transistores",
            body: [
              "Una compuerta no es magia: son unos pocos transistores usados como interruptores. Dos en serie hacen una Y; dos en paralelo, una O.",
              "Ya conoces esas dos palabras: son las mismas conexiones que viste con los focos.",
            ],
          },
          {
            title: "De compuertas a computadoras",
            body: [
              "Con una XOR y una Y se puede sumar dos bits. Encadenando sumadores se suman números grandes; con más compuertas se compara, se guarda y se decide.",
              "Un procesador es eso: miles de millones de compuertas organizadas para seguir instrucciones.",
            ],
          },
        ],
        quiz: [
          {
            question: "En una compuerta Y, la salida es 1 cuando…",
            options: [
              "Alguna entrada es 1",
              "Todas las entradas son 1",
              "Ninguna entrada es 1",
            ],
            answer: 1,
            explanation:
              "La Y necesita que las dos entradas sean 1 al mismo tiempo.",
          },
          {
            question: "Si a una compuerta NO le entra un 1, sale…",
            options: ["1", "0", "Depende"],
            answer: 1,
            explanation:
              "La NO siempre invierte: 1 se vuelve 0 y 0 se vuelve 1.",
          },
          {
            question: "¿Qué diferencia a la XOR de la O?",
            options: [
              "La XOR da 0 cuando las dos entradas son 1",
              "La XOR tiene una sola entrada",
              "No hay diferencia",
            ],
            answer: 0,
            explanation:
              "La O da 1 con las dos entradas en 1. La XOR solo da 1 si son distintas.",
          },
        ],
      },
      {
        slug: "el-microcontrolador",
        image: "/aprende/models/microcontrolador.webp",
        thumb: "mcu",
        title: "El microcontrolador",
        subtitle: "Una computadora en un chip",
        ready: true,
        intro:
          "Un microcontrolador junta procesador, memoria y conexiones en un solo chip barato. No sirve para navegar por internet, pero es perfecto para repetir una tarea: leer, decidir y actuar.",
        widget: "mcu",
        widgetHint:
          "Cambia la temperatura y el límite del programa. Mira cómo el chip repite sus tres pasos.",
        highlights: [
          { icon: "chip", text: "Procesador, memoria y pines en un solo chip" },
          { icon: "trace", text: "Entradas para sentir, salidas para actuar" },
          { icon: "book", text: "Un programa que se repite sin parar" },
        ],
        challenges: [
          {
            kind: "flag",
            flag: "fan-on",
            prompt: "Sube la temperatura hasta que el ventilador arranque.",
          },
          {
            kind: "flag",
            flag: "off-above-30",
            prompt:
              "Consigue que el ventilador esté apagado con más de 30 °C. Tendrás que cambiar el programa.",
          },
          {
            kind: "flag",
            flag: "limit-35-on",
            prompt: "Pon el límite en 35 °C o más y haz que arranque igual.",
          },
        ],
        circuitParts: [
          {
            name: "Entrada",
            summary:
              "Un sensor, un botón, una perilla: todo lo que le da información al chip.",
          },
          {
            model: "microcontrolador",
            name: "Programa",
            summary:
              "Las instrucciones guardadas en la memoria del chip. Decide qué hacer con lo que lee.",
          },
          {
            name: "Salida",
            summary:
              "Un LED, un motor, un zumbador: todo lo que el chip puede encender o mover.",
          },
        ],
        sections: [
          {
            title: "La placa madre, en miniatura",
            body: [
              "En la primera lección viste procesador, memoria y conectores repartidos por una placa grande. Un microcontrolador mete versiones pequeñas de todo eso dentro de un solo chip.",
              "Es mucho menos potente: el de un Arduino Uno tiene 2 KB de memoria RAM, millones de veces menos que una computadora. Pero cuesta muy poco y gasta poquísima energía.",
            ],
          },
          {
            title: "Leer, decidir, actuar",
            body: [
              "Casi todos los programas de un microcontrolador hacen lo mismo en bucle: leen sus entradas, deciden según las reglas del programa y escriben sus salidas. Y lo repiten miles de veces por segundo.",
              "Lo importante: el comportamiento está en el programa, no en los cables. Cambias un número y el mismo circuito se comporta distinto.",
            ],
          },
          {
            title: "Están en todas partes",
            body: [
              "Un microondas, un control remoto, una lavadora, el teclado de la computadora: todos llevan un microcontrolador. Un auto moderno tiene decenas.",
              "Arduino es una placa que hace fácil usar uno. Es lo que viene en el siguiente módulo.",
            ],
          },
        ],
        quiz: [
          {
            question: "¿Qué tiene un microcontrolador dentro de un solo chip?",
            options: [
              "Solo un procesador",
              "Procesador, memoria y pines de entrada y salida",
              "Solo memoria",
            ],
            answer: 1,
            explanation:
              "Esa es su gracia: todo lo necesario para funcionar está en un único chip.",
          },
          {
            question:
              "¿Qué hace normalmente el programa de un microcontrolador?",
            options: [
              "Se ejecuta una vez y se apaga",
              "Repite sin parar: leer, decidir, actuar",
              "Espera a que lo conecten a internet",
            ],
            answer: 1,
            explanation:
              "El programa corre en un bucle infinito mientras el chip tenga energía.",
          },
          {
            question:
              "Si quieres que el ventilador arranque a otra temperatura, cambias…",
            options: ["El ventilador", "El sensor", "Un número en el programa"],
            answer: 2,
            explanation:
              "El comportamiento vive en el programa. El circuito queda igual.",
          },
        ],
      },
    ],
  },
  {
    id: "arduino",
    level: "intermedio",
    title: "Arduino",
    lessons: [
      {
        slug: "conoce-el-arduino",
        image: "/aprende/models/arduino-uno.webp",
        thumb: "arduino",
        title: "Conoce el Arduino",
        subtitle: "Arduino Uno",
        ready: true,
        intro:
          "El Arduino Uno es una placa pequeña con un microcontrolador y todo lo necesario para usarlo: energía, USB y pines listos para conectar piezas. Recórrela como hiciste con la placa madre.",
        widget: "uno",
        widgetHint:
          "Toca los puntos turquesa de la placa para ver qué es cada zona.",
        highlights: [
          { icon: "chip", text: "Un microcontrolador ATmega328P a 16 MHz" },
          { icon: "trace", text: "14 pines digitales y 6 entradas analógicas" },
          {
            icon: "bolt",
            text: "Funciona con 5 V, por USB o con fuente externa",
          },
        ],
        challenges: [
          {
            kind: "flag",
            flag: "uno-usb",
            prompt:
              "¿Por dónde se le envían los programas desde la computadora?",
            hint: "Toca la zona en la placa.",
          },
          {
            kind: "flag",
            flag: "uno-mcu",
            prompt: "Toca el chip que guarda y ejecuta tu programa.",
            hint: "Toca la zona en la placa.",
          },
          {
            kind: "flag",
            flag: "uno-analog",
            prompt:
              "¿Dónde conectarías un sensor que entrega voltajes intermedios?",
            hint: "Toca la zona en la placa.",
          },
          {
            kind: "flag",
            flag: "uno-led",
            prompt: "Encuentra el LED que ya viene conectado al pin 13.",
            hint: "Toca la zona en la placa.",
          },
        ],
        circuitParts: [
          {
            model: "microcontrolador",
            name: "Microcontrolador",
            summary:
              "ATmega328P: el chip largo de 28 patas. Guarda tu programa aunque desconectes la placa.",
          },
          {
            model: "arduino-uno",
            name: "Pines digitales",
            summary:
              "Del 0 al 13. Leen o escriben 0 V o 5 V. Los marcados con ~ pueden hacer PWM.",
          },
          {
            name: "Entradas analógicas",
            summary: "De A0 a A5. Miden voltajes entre 0 y 5 V.",
          },
          {
            name: "Energía",
            summary:
              "USB o conector de 7 a 12 V. Los pines 5 V y GND alimentan tu circuito.",
          },
        ],
        sections: [
          {
            title: "Qué es Arduino",
            body: [
              "Arduino es una familia de placas con un microcontrolador ya montado, más un programa gratuito para escribirle instrucciones desde la computadora.",
              "Nació en 2005 en Italia para que estudiantes sin experiencia pudieran hacer proyectos de electrónica. El modelo Uno es el más usado para aprender.",
            ],
          },
          {
            title: "Lo que ya conoces",
            body: [
              "Mira la placa con lo que sabes: tiene un conector de energía y un regulador que baja el voltaje, como el ATX y los VRM. Tiene un chip central, como el procesador. Y tiene un cristal que marca el ritmo.",
              "La diferencia es que aquí los pines están a la vista, listos para que conectes tus propias piezas.",
            ],
          },
          {
            title: "Reglas para no dañarlo",
            body: [
              "Cada pin entrega como mucho unos 20 mA: suficiente para un LED con su resistencia, no para un motor. Para eso está el transistor.",
              "Nunca metas más de 5 V en un pin, y conecta siempre el GND de tu circuito con el GND del Arduino. Sin ese camino de vuelta, nada funciona.",
            ],
          },
        ],
        quiz: [
          {
            question: "¿Cuál es el cerebro del Arduino Uno?",
            options: [
              "El puerto USB",
              "El microcontrolador ATmega328P",
              "El cristal de 16 MHz",
            ],
            answer: 1,
            explanation:
              "El microcontrolador guarda y ejecuta el programa. El cristal solo le marca el ritmo.",
          },
          {
            question: "¿Para qué sirven los pines A0 a A5?",
            options: [
              "Para medir voltajes entre 0 y 5 V",
              "Para alimentar motores",
              "Para conectar el USB",
            ],
            answer: 0,
            explanation:
              "Son entradas analógicas: convierten un voltaje en un número de 0 a 1023.",
          },
          {
            question: "¿Qué es GND?",
            options: [
              "Un pin de 5 V",
              "El punto de 0 V al que vuelve la corriente",
              "El botón de reinicio",
            ],
            answer: 1,
            explanation:
              "GND (tierra) es la referencia de 0 V. Todo circuito necesita volver a él para cerrarse.",
          },
        ],
      },
      {
        slug: "parpadea-un-led",
        image: "/aprende/models/led.webp",
        assembly: "parpadeo",
        thumb: "blink",
        title: "Parpadea un LED",
        subtitle: "Tu primer programa",
        ready: true,
        intro:
          "El primer programa de casi todo el mundo en Arduino hace parpadear un LED. Son diez líneas, pero tienen todo: preparar un pin, escribir en él y esperar.",
        widget: "blink",
        widgetHint:
          "Cambia los tiempos y mira cómo cambian el código, el LED y la señal.",
        highlights: [
          {
            icon: "book",
            text: "setup() se ejecuta una vez; loop() se repite siempre",
          },
          {
            icon: "led",
            text: "digitalWrite pone un pin en HIGH (5 V) o LOW (0 V)",
          },
          { icon: "bolt", text: "delay(1000) espera un segundo" },
        ],
        challenges: [
          {
            kind: "flag",
            flag: "fast",
            prompt:
              "Haz que parpadee rápido: 200 ms o menos, tanto encendido como apagado.",
          },
          {
            kind: "flag",
            flag: "beacon",
            prompt:
              "Imita un faro: un destello corto (200 ms o menos) y una pausa larga (1000 ms o más).",
          },
          {
            kind: "flag",
            flag: "one-hz",
            prompt:
              "Consigue un parpadeo por segundo, con el mismo tiempo encendido que apagado.",
          },
        ],
        circuitParts: [
          {
            model: "arduino-uno",
            name: "pinMode(13, OUTPUT)",
            summary:
              "Le dice al chip que el pin 13 se usará como salida. Se hace una sola vez, en setup().",
          },
          {
            name: "digitalWrite(13, HIGH)",
            summary: "Pone el pin 13 en 5 V. Con LOW lo pone en 0 V.",
          },
          {
            name: "delay(ms)",
            summary:
              "Detiene el programa la cantidad de milisegundos indicada. 1000 ms son un segundo.",
          },
        ],
        sections: [
          {
            title: "Dos bloques",
            body: [
              "Todo programa de Arduino tiene dos partes. setup() se ejecuta una sola vez al encender: ahí se prepara todo. loop() se repite una y otra vez mientras haya energía.",
              "Es el bucle leer, decidir, actuar de la lección anterior, escrito en el lenguaje de Arduino.",
            ],
          },
          {
            title: "Línea por línea",
            body: [
              "pinMode(13, OUTPUT) configura el pin 13 como salida. digitalWrite(13, HIGH) lo pone en 5 V y el LED se enciende. delay(1000) espera un segundo. digitalWrite(13, LOW) lo apaga, y otro delay espera antes de volver a empezar.",
              "Cada instrucción termina en punto y coma, y las llaves { } marcan dónde empieza y termina cada bloque.",
            ],
          },
          {
            title: "En un Arduino real",
            body: [
              "Escribes el programa en la computadora, conectas la placa por USB y pulsas Subir. En unos segundos el programa queda guardado en el chip y empieza a correr.",
              "No necesitas ninguna pieza extra: el LED marcado con la L ya está conectado al pin 13.",
            ],
          },
        ],
        quiz: [
          {
            question: "¿Cuántas veces se ejecuta setup()?",
            options: ["Una sola vez, al encender", "Sin parar", "Cada segundo"],
            answer: 0,
            explanation:
              "setup() corre una vez al arrancar. Lo que se repite es loop().",
          },
          {
            question: "¿Cuánto espera delay(500)?",
            options: ["500 segundos", "Medio segundo", "5 segundos"],
            answer: 1,
            explanation:
              "delay cuenta en milisegundos: 500 ms son medio segundo.",
          },
          {
            question: "¿Qué hace digitalWrite(13, LOW)?",
            options: [
              "Pone el pin 13 en 0 V",
              "Pone el pin 13 en 5 V",
              "Lee el pin 13",
            ],
            answer: 0,
            explanation: "LOW es 0 V: el LED conectado al pin se apaga.",
          },
        ],
      },
      {
        slug: "pulsa-un-boton",
        image: "/aprende/models/pulsador.webp",
        assembly: "boton",
        thumb: "button",
        title: "Pulsa un botón",
        subtitle: "Entradas digitales",
        ready: true,
        intro:
          "Hasta ahora el Arduino solo hablaba. Con un botón aprende a escuchar: lee si un pin está en 0 o en 1 y decide qué hacer.",
        widget: "button",
        widgetHint:
          "Mantén pulsado el botón y mira el LED. Luego cambia de programa sin tocar el circuito.",
        highlights: [
          {
            icon: "trace",
            text: "digitalRead lee si un pin está en HIGH o LOW",
          },
          {
            icon: "resistor",
            text: "Una resistencia a GND evita lecturas al azar",
          },
          {
            icon: "book",
            text: "if … else: el programa elige entre dos caminos",
          },
        ],
        challenges: [
          {
            kind: "flag",
            flag: "direct-on",
            prompt:
              "En modo Directo, enciende el LED manteniendo el botón pulsado.",
            hint: "Usa el botón del simulador.",
          },
          {
            kind: "flag",
            flag: "inverted-off",
            prompt: "Cambia al programa Invertido y apaga el LED con el botón.",
            hint: "Usa el botón del simulador.",
          },
          {
            kind: "flag",
            flag: "latched-on",
            prompt:
              "Con el programa Interruptor, deja el LED encendido sin tener el dedo en el botón.",
            hint: "Usa el botón del simulador.",
          },
        ],
        circuitParts: [
          {
            model: "pulsador",
            name: "Botón",
            summary:
              "Al pulsarlo une sus dos contactos y deja pasar los 5 V hacia el pin 2.",
          },
          {
            name: "Resistencia de 10 kΩ a GND",
            summary:
              "Mantiene el pin en 0 V mientras el botón está suelto. Se le llama resistencia pull-down.",
          },
          {
            name: "digitalRead(2)",
            summary:
              "Devuelve HIGH si el pin 2 está en 5 V y LOW si está en 0 V.",
          },
        ],
        sections: [
          {
            title: "Leer un pin",
            body: [
              "digitalRead(2) mira el voltaje del pin 2 y responde HIGH o LOW. Es la versión en código de la señal digital que ya conoces.",
              "Con if … else, el programa toma un camino si el botón está pulsado y otro si no.",
            ],
          },
          {
            title: "Por qué hace falta la resistencia",
            body: [
              "Con el botón suelto, el pin quedaría conectado a nada. Un pin al aire capta interferencias y lee 0 o 1 al azar.",
              "La resistencia de 10 kΩ lo une suavemente a GND: mientras nadie pulse, lee 0. Al pulsar, los 5 V ganan y lee 1.",
            ],
          },
          {
            title: "Mismo circuito, otro comportamiento",
            body: [
              "Los tres programas del simulador usan exactamente el mismo cableado. Lo único que cambia es el código.",
              "El modo Interruptor necesita memoria: guarda en una variable si el LED está encendido y la cambia solo en el instante en que el botón pasa de suelto a pulsado.",
            ],
          },
        ],
        quiz: [
          {
            question: "¿Qué instrucción lee el estado de un botón?",
            options: ["digitalWrite", "digitalRead", "delay"],
            answer: 1,
            explanation:
              "digitalRead(pin) devuelve HIGH o LOW según el voltaje del pin.",
          },
          {
            question: "¿Para qué sirve la resistencia de 10 kΩ a GND?",
            options: [
              "Para que el pin lea 0 mientras el botón está suelto",
              "Para que el LED brille más",
              "Para proteger el USB",
            ],
            answer: 0,
            explanation:
              "Sin ella, el pin quedaría al aire y leería valores al azar.",
          },
          {
            question:
              "Para cambiar del modo Directo al Invertido, hay que cambiar…",
            options: ["El botón", "Los cables", "Solo el programa"],
            answer: 2,
            explanation:
              "El circuito es el mismo. El comportamiento lo decide el código.",
          },
        ],
      },
      {
        slug: "lee-un-sensor",
        image: "/aprende/models/potenciometro.webp",
        assembly: "sensor",
        thumb: "sensor",
        title: "Lee un sensor",
        subtitle: "Entradas analógicas",
        ready: true,
        intro:
          "El mundo real no es solo 0 o 1: la luz, la temperatura o el giro de una perilla cambian poco a poco. Las entradas analógicas le permiten al Arduino medir esos valores intermedios.",
        widget: "sensor",
        widgetHint:
          "Gira la perilla y mira cómo el voltaje se convierte en un número. Luego cambia de programa.",
        highlights: [
          {
            icon: "bolt",
            text: "analogRead convierte de 0 a 5 V en un número de 0 a 1023",
          },
          {
            icon: "resistor",
            text: "Una perilla es una resistencia que cambia al girar",
          },
          {
            icon: "book",
            text: "Comparar con un umbral convierte una medida en una decisión",
          },
        ],
        challenges: [
          {
            kind: "flag",
            flag: "half",
            prompt: "Deja la lectura cerca de la mitad: entre 480 y 540.",
          },
          {
            kind: "flag",
            flag: "max",
            prompt: "Llega a la lectura máxima: 1023.",
          },
          {
            kind: "flag",
            flag: "alarm-on",
            prompt: "Cambia al programa Alarma y haz que se dispare.",
          },
        ],
        circuitParts: [
          {
            model: "potenciometro",
            name: "Potenciómetro",
            summary:
              "Una perilla con tres patas: 5 V, GND y una del medio que entrega un voltaje entre ambos según el giro.",
          },
          {
            name: "analogRead(A0)",
            summary:
              "Mide el voltaje del pin A0 y devuelve un número de 0 (0 V) a 1023 (5 V).",
          },
          {
            name: "Umbral",
            summary:
              "Un número con el que el programa compara la lectura para decidir: por encima hace una cosa, por debajo otra.",
          },
        ],
        sections: [
          {
            title: "De voltaje a número",
            body: [
              "El Arduino tiene un conversor que divide el rango de 0 a 5 V en 1024 escalones. Cada escalón mide unos 0,005 V. analogRead(A0) te dice en qué escalón está el voltaje.",
              "Así, 2,5 V se leen como 512 y 5 V como 1023.",
            ],
          },
          {
            title: "Sensores de verdad",
            body: [
              "Un potenciómetro es un divisor de voltaje: dos resistencias en serie cuyo reparto cambia al girar. Es la lección de serie y paralelo puesta a trabajar.",
              "Muchos sensores funcionan igual: una fotorresistencia cambia con la luz, un termistor con la temperatura. Para el Arduino, todos son un voltaje en un pin analógico.",
            ],
          },
          {
            title: "Qué hacer con la lectura",
            body: [
              "Puedes usarla directamente, por ejemplo para regular un brillo, o compararla con un umbral para tomar una decisión: si está oscuro, enciende la luz.",
              "Ese segundo caso es el termostato de la lección del microcontrolador, ahora con el código real.",
            ],
          },
        ],
        quiz: [
          {
            question: "¿Qué rango de números devuelve analogRead?",
            options: ["De 0 a 1", "De 0 a 255", "De 0 a 1023"],
            answer: 2,
            explanation: "El conversor tiene 1024 escalones: del 0 al 1023.",
          },
          {
            question: "Si el pin A0 recibe 2,5 V, la lectura será de unos…",
            options: ["512", "250", "1023"],
            answer: 0,
            explanation:
              "2,5 V es la mitad de 5 V, así que la lectura es la mitad de 1023.",
          },
          {
            question: "¿Qué pin usarías para leer un sensor de luz?",
            options: ["Uno analógico, como A0", "El pin 13", "El pin GND"],
            answer: 0,
            explanation:
              "El sensor entrega un voltaje intermedio, y eso solo lo miden las entradas analógicas.",
          },
        ],
      },
    ],
  },
  {
    id: "control",
    level: "intermedio",
    title: "Control y proyectos",
    lessons: [
      {
        slug: "regula-con-pwm",
        assembly: "pwm",
        image: "/aprende/models/motor.webp",
        thumb: "pwm",
        title: "Regula con PWM",
        subtitle: "Brillo y velocidad",
        ready: true,
        intro:
          "Un pin digital solo sabe dar 0 V o 5 V. Entonces, ¿cómo se baja el brillo de un LED o la velocidad de un motor? Encendiendo y apagando muy rápido. Eso es PWM.",
        widget: "pwm",
        widgetHint:
          "Mueve el porcentaje y mira la señal. Luego cambia el LED por un motor.",
        highlights: [
          {
            icon: "bolt",
            text: "PWM: encender y apagar cientos de veces por segundo",
          },
          {
            icon: "led",
            text: "El porcentaje de tiempo encendido decide el brillo",
          },
          { icon: "book", text: "analogWrite acepta valores de 0 a 255" },
        ],
        challenges: [
          {
            kind: "flag",
            flag: "half",
            prompt: "Deja la señal encendida exactamente la mitad del tiempo.",
          },
          {
            kind: "flag",
            flag: "dim",
            prompt: "Consigue un brillo tenue: entre 5 % y 20 %.",
          },
          {
            kind: "flag",
            flag: "motor-full",
            prompt: "Cambia al motor y ponlo a toda velocidad.",
          },
        ],
        circuitParts: [
          {
            model: "motor",
            name: "Ciclo de trabajo",
            summary:
              "El porcentaje del tiempo que la señal está en 5 V. 25 % significa encendida un cuarto del tiempo.",
          },
          {
            name: "analogWrite(pin, valor)",
            summary:
              "Genera la señal PWM. El valor va de 0 (siempre apagado) a 255 (siempre encendido).",
          },
          {
            name: "Pines con ~",
            summary:
              "En el Uno, solo los pines 3, 5, 6, 9, 10 y 11 pueden hacer PWM.",
          },
        ],
        sections: [
          {
            title: "Un truco de velocidad",
            body: [
              "PWM significa modulación por ancho de pulso. El pin cambia entre 0 V y 5 V unas 490 veces por segundo, y lo que se ajusta es cuánto dura cada pulso.",
              "Como el cambio es tan rápido, el ojo solo percibe el promedio: con pulsos cortos, un brillo tenue; con pulsos largos, un brillo fuerte.",
            ],
          },
          {
            title: "En el código",
            body: [
              "analogWrite(9, 127) deja el pin 9 encendido la mitad del tiempo. A pesar del nombre, no produce un voltaje intermedio: sigue siendo una señal digital.",
              "En la lección del sensor dividiste la lectura entre 4. Ahora se entiende: es para pasar del rango 0 a 1023 de la entrada al rango 0 a 255 de la salida.",
            ],
          },
          {
            title: "Más allá del LED",
            body: [
              "Con un transistor de por medio, la misma señal regula la velocidad de un motor o la potencia de una tira de LEDs.",
              "Y de vuelta a la placa madre: los ventiladores de una computadora se controlan con PWM, y los VRM usan la misma idea para bajar 12 V a 1,2 V sin desperdiciar tanta energía en calor.",
            ],
          },
        ],
        quiz: [
          {
            question: "¿Qué hace realmente una señal PWM?",
            options: [
              "Entrega un voltaje intermedio fijo",
              "Se enciende y apaga muy rápido",
              "Cambia la resistencia del LED",
            ],
            answer: 1,
            explanation:
              "El pin solo da 0 V o 5 V. Lo que cambia es cuánto tiempo pasa en cada uno.",
          },
          {
            question:
              "¿Qué valor de analogWrite da aproximadamente la mitad del brillo?",
            options: ["50", "127", "512"],
            answer: 1,
            explanation:
              "El rango va de 0 a 255, así que la mitad es alrededor de 127.",
          },
          {
            question: "¿Qué pines del Arduino Uno pueden hacer PWM?",
            options: ["Todos", "Los marcados con ~", "Solo los analógicos"],
            answer: 1,
            explanation:
              "Son los pines 3, 5, 6, 9, 10 y 11, señalados con el símbolo ~ en la placa.",
          },
        ],
      },
      {
        slug: "proyecto-semaforo",
        assembly: "semaforo",
        image: "/aprende/models/semaforo.webp",
        thumb: "traffic",
        title: "Proyecto: semáforo",
        subtitle: "Todo junto",
        ready: true,
        intro:
          "Para cerrar el curso, un proyecto completo: un semáforo con botón para peatones. Tiene salidas, una entrada, tiempos y un programa que debe estar atento mientras espera.",
        widget: "traffic",
        widgetHint:
          "Mira un ciclo completo, cambia los tiempos y pulsa el botón del peatón mientras está en verde.",
        highlights: [
          {
            icon: "led",
            text: "Tres LEDs como salidas y un botón como entrada",
          },
          {
            icon: "book",
            text: "Una secuencia de estados: verde, amarillo, rojo",
          },
          {
            icon: "bolt",
            text: "millis() permite esperar sin dejar de escuchar",
          },
        ],
        challenges: [
          {
            kind: "flag",
            flag: "cycle",
            prompt:
              "Observa un ciclo completo hasta que vuelva a ponerse en verde.",
            hint: "Espera y observa el semáforo.",
          },
          {
            kind: "flag",
            flag: "ped-request",
            prompt:
              "Pide paso: pulsa el botón del peatón mientras está en verde.",
            hint: "Usa el botón del peatón.",
          },
          {
            kind: "flag",
            flag: "red-longer",
            prompt:
              "Dale prioridad a los peatones: haz que el rojo dure más que el verde.",
          },
        ],
        circuitParts: [
          {
            model: "led",
            name: "Tres LEDs",
            summary:
              "Rojo, amarillo y verde, cada uno en un pin digital con su resistencia de 220 Ω.",
          },
          {
            model: "pulsador",
            name: "Botón del peatón",
            summary:
              "En un pin de entrada con su resistencia a GND, igual que en la lección del botón.",
          },
          {
            name: "Estado",
            summary:
              "Una variable que recuerda en qué luz está el semáforo. El programa pasa de un estado al siguiente.",
          },
        ],
        sections: [
          {
            title: "Una máquina de estados",
            body: [
              "El semáforo siempre está en uno de tres estados y pasa de uno a otro en orden. A esto se le llama máquina de estados, y es la forma más común de organizar programas que controlan cosas.",
              "Cada estado dice qué salidas encender y cuánto durar antes de pasar al siguiente.",
            ],
          },
          {
            title: "El problema de delay()",
            body: [
              "Si el programa hiciera delay(5000) durante el verde, estaría cinco segundos sin mirar el botón. El peatón pulsaría y nadie lo notaría.",
              "La solución es millis(), que devuelve cuántos milisegundos lleva encendido el Arduino. En vez de quedarse detenido, el programa anota la hora de inicio y en cada vuelta de loop() pregunta: ¿ya pasó el tiempo?, ¿pulsaron el botón?",
            ],
          },
          {
            title: "Lo que ya sabes hacer",
            body: [
              "Repasa lo que hay en este proyecto: resistencias que protegen LEDs, señales digitales, entradas con resistencia a GND, un microcontrolador que lee, decide y actúa.",
              "Con estas piezas puedes armar una alarma, un riego automático o una lámpara que se enciende sola. El siguiente paso es hacerlo con un Arduino de verdad.",
            ],
          },
        ],
        quiz: [
          {
            question: "¿Por qué no conviene usar delay() en este proyecto?",
            options: [
              "Porque gasta más energía",
              "Porque mientras espera, el programa no puede leer el botón",
              "Porque solo funciona con LEDs rojos",
            ],
            answer: 1,
            explanation:
              "delay() detiene todo. Con millis() el programa puede esperar y seguir atento a las entradas.",
          },
          {
            question: "¿Qué devuelve millis()?",
            options: [
              "Los milisegundos desde que se encendió el Arduino",
              "El voltaje de un pin",
              "La hora del reloj de la computadora",
            ],
            answer: 0,
            explanation: "Es un cronómetro que arranca al encender la placa.",
          },
          {
            question: "¿Qué es una máquina de estados?",
            options: [
              "Un tipo de motor",
              "Un programa que pasa por situaciones definidas, una a la vez",
              "Un sensor de temperatura",
            ],
            answer: 1,
            explanation:
              "El programa siempre está en un estado y tiene reglas claras para pasar al siguiente.",
          },
        ],
      },
    ],
  },
  {
    id: "proyectos-arduino",
    level: "intermedio",
    title: "Proyectos con Arduino",
    lessons: [
      proyectoDadoElectronico,
      proyectoJuegoDeReflejos,
      proyectoPianoDePapas,
      proyectoAlarmaDeHelada,
      proyectoContadorDeAlpacas,
    ],
  },
  {
    id: "sensores",
    level: "avanzado",
    title: "Sensores del mundo real",
    lessons: [temperaturaYHumedad, humedadDelSuelo, luzYDistancia],
  },
  {
    id: "actuadores",
    level: "avanzado",
    title: "Mover y avisar",
    lessons: [relesYBombas, motoresYServos, sonidosYPantallas],
  },
  {
    id: "energia-datos",
    level: "avanzado",
    title: "Energía y datos",
    lessons: [energiaSolar, guardarDatos],
  },
  {
    id: "proyectos-sierra",
    level: "avanzado",
    title: "Proyectos de la sierra",
    lessons: [
      proyectoFitotoldo,
      proyectoRiegoAutomatico,
      proyectoBebederoAutomatico,
      proyectoPuertaDelGallinero,
      proyectoIncubadora,
      proyectoEstacionDelClima,
      proyectoVigiaDelReservorio,
    ],
  },
  {
    id: "proyectos-mas",
    level: "avanzado",
    title: "Más proyectos",
    lessons: [proyectoCarritoEsquiva, proyectoLamparaSolar],
  },
];

export const lessons: (Lesson & {
  number: number;
  moduleTitle: string;
  level: LevelId;
})[] = modules
  .flatMap((module) =>
    module.lessons.map((lesson) => ({
      ...lesson,
      moduleTitle: module.title,
      level: module.level,
    })),
  )
  .map((lesson, index) => ({ ...lesson, number: index + 1 }));

export function getLesson(slug: string) {
  return lessons.find((lesson) => lesson.slug === slug);
}

// Las lecciones que ya se pueden cursar; las demás aparecen como "próximamente".
export const readyLessons = lessons.filter((lesson) => lesson.ready);

export function getNextLesson(slug: string) {
  const index = readyLessons.findIndex((lesson) => lesson.slug === slug);
  return index >= 0 ? readyLessons[index + 1] : undefined;
}

export const lessonNumberLabel = (number: number) =>
  number.toString().padStart(2, "0");
