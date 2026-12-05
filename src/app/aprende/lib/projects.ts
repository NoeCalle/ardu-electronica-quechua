import type { LevelId } from "./curriculum";

export type ProjectTheme = "sierra" | "juego" | "casa";
export type ProjectIcon =
  | "papa"
  | "brote"
  | "luna"
  | "semaforo"
  | "dado"
  | "rayo"
  | "nota"
  | "copo"
  | "alpaca"
  | "puerta"
  | "termometro"
  | "gota"
  | "bebedero"
  | "huevo"
  | "nube"
  | "olas"
  | "carrito"
  | "sol";

export type Project = {
  id: string;
  level: LevelId;
  theme: ProjectTheme;
  icon: ProjectIcon;
  title: string;
  // El problema o la idea, en una frase.
  hook: string;
  // Lo que se construye.
  build: string;
  parts: string[];
  // Lo que se usa de las lecciones.
  skills: string[];
  // Lección donde ya se puede hacer; sin ella el proyecto está "próximamente".
  lesson?: string;
};

export const projectThemes: { id: ProjectTheme; title: string }[] = [
  { id: "sierra", title: "Vida en la sierra" },
  { id: "juego", title: "Para jugar" },
  { id: "casa", title: "Casa y escuela" },
];

export const projects: Project[] = [
  // ── Básico: sin programar ──
  {
    id: "pila-de-papas",
    lesson: "proyecto-pila-de-papas",
    level: "basico",
    theme: "sierra",
    icon: "papa",
    title: "Pila de papas",
    hook: "¿Puede una papa encender una luz? Con varias en fila, sí.",
    build: "Una batería hecha con papas, clavos y cobre que enciende un LED.",
    parts: ["4 papas", "Clavos galvanizados", "Alambre de cobre", "LED rojo"],
    skills: ["Voltaje", "Circuitos en serie"],
  },
  {
    id: "maceta-que-avisa",
    lesson: "proyecto-maceta-que-avisa",
    level: "basico",
    theme: "sierra",
    icon: "brote",
    title: "La maceta que avisa",
    hook: "Las plantas no hablan, pero su tierra puede pedir agua por ellas.",
    build:
      "Dos clavos en la tierra y un transistor encienden un LED cuando la maceta está seca.",
    parts: ["Transistor", "2 clavos", "LED", "Resistencias", "Pila de 9 V"],
    skills: ["Transistores", "Resistencias"],
  },
  {
    id: "luz-de-noche",
    lesson: "proyecto-luz-de-noche",
    level: "basico",
    theme: "casa",
    icon: "luna",
    title: "Luz de noche automática",
    hook: "Una luz que se enciende sola cuando oscurece.",
    build: "Un sensor de luz y un transistor prenden un LED al anochecer.",
    parts: ["Sensor de luz (LDR)", "Transistor", "LED", "Resistencias"],
    skills: ["Transistores", "Divisor de voltaje"],
  },
  // ── Intermedio: primeros programas ──
  {
    id: "semaforo",
    level: "intermedio",
    theme: "casa",
    icon: "semaforo",
    title: "Semáforo con botón",
    hook: "¿Cómo sabe un semáforo cuándo dejar pasar a la gente?",
    build: "Un semáforo de tres luces que atiende el botón del peatón.",
    parts: ["Arduino Uno", "3 LEDs", "Pulsador", "Resistencias"],
    skills: ["Salidas digitales", "Botones", "Programas por pasos"],
    lesson: "proyecto-semaforo",
  },
  {
    id: "dado-electronico",
    lesson: "proyecto-dado-electronico",
    level: "intermedio",
    theme: "juego",
    icon: "dado",
    title: "Dado electrónico",
    hook: "Un dado que nunca se pierde debajo de la mesa.",
    build:
      "Siete LEDs muestran un número al azar cada vez que presionas el botón.",
    parts: ["Arduino Uno", "7 LEDs", "Pulsador", "Resistencias"],
    skills: ["Salidas digitales", "Botones", "Números al azar"],
  },
  {
    id: "juego-de-reflejos",
    lesson: "proyecto-juego-de-reflejos",
    level: "intermedio",
    theme: "juego",
    icon: "rayo",
    title: "¿Quién es más rápido?",
    hook: "Dos jugadores, una luz sorpresa y un solo ganador.",
    build:
      "Un juego de reflejos: gana quien presiona primero cuando se enciende la luz.",
    parts: ["Arduino Uno", "2 pulsadores", "3 LEDs", "Zumbador"],
    skills: ["Entradas digitales", "Medir el tiempo"],
  },
  {
    id: "piano-de-papas",
    lesson: "proyecto-piano-de-papas",
    level: "intermedio",
    theme: "juego",
    icon: "nota",
    title: "Piano de papas",
    hook: "Toca un huayno… tocando papas.",
    build:
      "Cada papa es una tecla: al tocarla, el zumbador suena una nota distinta.",
    parts: ["Arduino Uno", "5 papas", "Zumbador", "Resistencias", "Cables"],
    skills: ["Entradas analógicas", "Sonidos"],
  },
  {
    id: "alarma-de-helada",
    lesson: "proyecto-alarma-de-helada",
    level: "intermedio",
    theme: "sierra",
    icon: "copo",
    title: "Alarma de helada",
    hook: "La helada llega de madrugada, cuando todos duermen, y quema los cultivos.",
    build:
      "Un sensor mide el frío y una alarma suena antes de que la temperatura llegue a 0 °C.",
    parts: ["Arduino Uno", "Sensor de temperatura", "Zumbador", "LED"],
    skills: ["Entradas analógicas", "Comparar con un límite"],
  },
  {
    id: "contador-de-alpacas",
    lesson: "proyecto-contador-de-alpacas",
    level: "intermedio",
    theme: "sierra",
    icon: "alpaca",
    title: "Contador de alpacas",
    hook: "¿Volvieron todas al corral? Que las cuente la puerta.",
    build:
      "Una barrera de luz en la entrada del corral cuenta cada animal que pasa.",
    parts: ["Arduino Uno", "LED", "Sensor de luz (LDR)", "Pantalla LCD"],
    skills: ["Sensores de luz", "Contar con un programa"],
  },
  // ── Avanzado: sensores, motores y energía ──
  {
    id: "fitotoldo-inteligente",
    lesson: "proyecto-fitotoldo",
    level: "avanzado",
    theme: "sierra",
    icon: "termometro",
    title: "Fitotoldo inteligente",
    hook: "Dentro del fitotoldo las hortalizas crecen aunque afuera haga frío, si alguien cuida el calor y la humedad.",
    build:
      "Un control que mide temperatura y humedad y enciende un ventilador o una luz para cuidar las plantas.",
    parts: [
      "Arduino Uno",
      "Sensor DHT11",
      "Ventilador de 5 V",
      "Relé",
      "Pantalla LCD",
    ],
    skills: ["Temperatura y humedad", "Relés", "Decisiones con límites"],
  },
  {
    id: "riego-automatico",
    lesson: "proyecto-riego-automatico",
    level: "avanzado",
    theme: "sierra",
    icon: "gota",
    title: "Riego que no desperdicia",
    hook: "En la sierra el agua vale oro: hay que regar solo cuando hace falta.",
    build:
      "Un sensor en la tierra enciende una pequeña bomba solo cuando el suelo está seco.",
    parts: [
      "Arduino Uno",
      "Sensor de humedad del suelo",
      "Bomba de 5 V",
      "Relé",
      "Manguera",
    ],
    skills: ["Humedad del suelo", "Relés y bombas"],
  },
  {
    id: "bebedero-automatico",
    lesson: "proyecto-bebedero-automatico",
    level: "avanzado",
    theme: "sierra",
    icon: "bebedero",
    title: "Bebedero para cuyes y gallinas",
    hook: "Los animales necesitan agua limpia todo el día, también cuando no estás.",
    build: "Un bebedero que se llena solo cuando el nivel de agua baja.",
    parts: ["Arduino Uno", "Sensor de nivel de agua", "Bomba de 5 V", "Relé"],
    skills: ["Sensores de nivel", "Relés y bombas"],
  },
  {
    id: "puerta-del-gallinero",
    lesson: "proyecto-puerta-del-gallinero",
    level: "avanzado",
    theme: "sierra",
    icon: "puerta",
    title: "Puerta del gallinero",
    hook: "Las gallinas madrugan más que tú, y de noche hay que protegerlas del zorro.",
    build: "Una puerta que se abre al amanecer y se cierra al anochecer.",
    parts: ["Arduino Uno", "Sensor de luz (LDR)", "Servomotor", "Resistencias"],
    skills: ["Sensores de luz", "Motores y servos"],
  },
  {
    id: "incubadora",
    lesson: "proyecto-incubadora",
    level: "avanzado",
    theme: "sierra",
    icon: "huevo",
    title: "Incubadora de huevos",
    hook: "Un huevo necesita 21 días de calor parejo para convertirse en pollito.",
    build: "Una caja que mantiene 37,5 °C y voltea los huevos sola.",
    parts: [
      "Arduino Uno",
      "Sensor DHT22",
      "Foco de 12 V",
      "Relé",
      "Servomotor",
    ],
    skills: ["Temperatura y humedad", "Relés", "Motores y servos"],
  },
  {
    id: "estacion-del-clima",
    lesson: "proyecto-estacion-del-clima",
    level: "avanzado",
    theme: "sierra",
    icon: "nube",
    title: "Estación del clima de la chacra",
    hook: "¿Lloverá? ¿Helará? Los datos de tu propia chacra ayudan a decidir cuándo sembrar.",
    build:
      "Una estación que mide temperatura, humedad, luz y lluvia, y guarda los datos de cada día.",
    parts: [
      "Arduino Uno",
      "Sensor DHT11",
      "Sensor de lluvia",
      "Sensor de luz (LDR)",
      "Pantalla LCD",
    ],
    skills: ["Varios sensores a la vez", "Guardar datos"],
  },
  {
    id: "vigia-del-reservorio",
    lesson: "proyecto-vigia-del-reservorio",
    level: "avanzado",
    theme: "sierra",
    icon: "olas",
    title: "Vigía del reservorio",
    hook: "¿Cuánta agua queda para regar? Mejor saberlo sin subir hasta el reservorio.",
    build:
      "Un medidor que calcula el nivel del agua con ultrasonido y lo muestra con luces.",
    parts: ["Arduino Uno", "Sensor de ultrasonido", "5 LEDs", "Zumbador"],
    skills: ["Medir distancias", "Avisos con luces y sonido"],
  },
  {
    id: "carrito-esquiva",
    lesson: "proyecto-carrito-esquiva",
    level: "avanzado",
    theme: "juego",
    icon: "carrito",
    title: "Carrito que esquiva",
    hook: "Un carrito que anda solo y no se choca con nada.",
    build:
      "Un robot con dos motores que ve los obstáculos y gira antes de chocar.",
    parts: [
      "Arduino Uno",
      "2 motores con ruedas",
      "Sensor de ultrasonido",
      "Controlador de motores",
      "Pilas",
    ],
    skills: ["Motores", "Medir distancias", "PWM"],
  },
  {
    id: "lampara-solar",
    lesson: "proyecto-lampara-solar",
    level: "avanzado",
    theme: "casa",
    icon: "sol",
    title: "Lámpara solar para estudiar",
    hook: "El sol de la sierra es fuerte: guarda su energía de día para leer de noche.",
    build:
      "Una lámpara que carga su batería con un panel solar y se enciende cuando oscurece.",
    parts: [
      "Panel solar pequeño",
      "Batería recargable",
      "LEDs blancos",
      "Sensor de luz (LDR)",
    ],
    skills: ["Energía solar y baterías", "Sensores de luz"],
  },
];
