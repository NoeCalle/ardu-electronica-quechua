import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "humedad-del-suelo",
  image: "/aprende/models/sensor-suelo.webp",
  thumb: "sensor",
  title: "Humedad del suelo",
  subtitle: "¿Tiene sed la planta?",
  ready: true,
  intro:
    "Regar de menos seca la planta. Regar de más pudre la raíz y gasta agua. Un sensor clavado en la tierra le dice al Arduino cuánta agua queda, para regar solo cuando hace falta.",
  assembly: "suelo",
  widget: "soil",
  widgetHint:
    "Riega, deja pasar el sol y guarda las lecturas de tierra seca y de tierra mojada. Luego mira el porcentaje.",
  highlights: [
    {
      icon: "trace",
      text: "La tierra mojada conduce la electricidad mejor que la seca",
    },
    {
      icon: "bolt",
      text: "analogRead entrega un número de 0 a 1023, no un porcentaje",
    },
    { icon: "book", text: "Calibrar es medir tu propia tierra seca y mojada" },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "cal-dry",
      prompt: "Deja la tierra bien seca y guarda esa lectura como SECO.",
      hint: "Usa «Día de sol» hasta que la tierra se vea clara.",
    },
    {
      kind: "flag",
      flag: "cal-wet",
      prompt: "Riega hasta empapar la tierra y guarda esa lectura como MOJADO.",
      hint: "Guárdala apenas termines de regar: aquí la tierra se seca rápido.",
    },
    {
      kind: "flag",
      flag: "thirsty",
      prompt:
        "Ya calibrado, deja que la planta tenga sed: que la humedad baje del límite.",
    },
    {
      kind: "flag",
      flag: "just-right",
      prompt: "Riega sin pasarte: deja la humedad entre 50 % y 70 %.",
      hint: "Riega de a pocos y mira el porcentaje después de cada chorrito.",
    },
  ],
  circuitParts: [
    {
      model: "sensor-suelo",
      name: "Sensor de humedad del suelo",
      summary:
        "Dos puntas de metal que se clavan en la tierra. Entre ellas pasa una corriente muy pequeña: con más agua, pasa más corriente.",
    },
    {
      name: "Pin analógico A0",
      summary:
        "Recibe el voltaje del sensor y lo convierte en un número de 0 a 1023.",
    },
    {
      name: "SECO y MOJADO",
      summary:
        "Dos números que mides tú con tu propia tierra. Con ellos el programa sabe qué lectura es 0 % y cuál es 100 %.",
    },
    {
      name: "map()",
      summary:
        "Una función que cambia de escala: convierte la lectura del sensor en un porcentaje fácil de entender.",
    },
  ],
  sections: [
    {
      title: "El agua deja pasar la corriente",
      body: [
        "La tierra seca casi no conduce la electricidad. La tierra mojada sí, porque el agua lleva sales disueltas. El sensor tiene dos puntas y mide qué tan fácil pasa la corriente entre ellas.",
        "El Arduino recibe ese resultado como un voltaje en un pin analógico. En los sensores más comunes, la tierra seca da un número alto y la tierra mojada un número bajo.",
      ],
    },
    {
      title: "Calibrar con tu propia tierra",
      body: [
        "Cada tierra es distinta: la de la chacra, la de una maceta y la arena no dan el mismo número. Por eso hay que calibrar: mides una vez con la tierra seca y otra vez con la tierra recién regada.",
        "Con esos dos números, la función map() convierte cualquier lectura en un porcentaje: la lectura de SECO vale 0 % y la de MOJADO vale 100 %.",
      ],
    },
    {
      title: "Regar lo justo",
      body: [
        "Con el porcentaje ya puedes decidir. Si baja de un límite, por ejemplo 30 %, la planta tiene sed y toca regar. Si pasa de 80 %, mejor esperar: con demasiada agua la raíz se pudre.",
        "En la sierra el agua vale mucho. Un sensor así es el corazón de un riego automático, que enciende la bomba solo cuando la tierra lo pide.",
      ],
    },
  ],
  quiz: [
    {
      question:
        "¿Por qué la tierra mojada da una lectura distinta que la seca?",
      options: [
        "Porque pesa más",
        "Porque el agua deja pasar mejor la corriente",
        "Porque está más fría",
      ],
      answer: 1,
      explanation:
        "El agua de la tierra lleva sales y conduce. Con más agua pasa más corriente entre las puntas.",
    },
    {
      question: "¿Para qué sirve calibrar el sensor?",
      options: [
        "Para que mida más rápido",
        "Para saber qué número da tu tierra seca y cuál tu tierra mojada",
        "Para que gaste menos pila",
      ],
      answer: 1,
      explanation:
        "Cada tierra da números distintos. Sin calibrar, el porcentaje sale equivocado.",
    },
    {
      question: "El sensor marca 85 % y el límite de sed es 30 %. ¿Qué haces?",
      options: [
        "Regar un poco más",
        "No regar: la tierra tiene agua de sobra",
        "Cambiar el sensor",
      ],
      answer: 1,
      explanation:
        "Con 85 % hay agua de sobra. Regar más gasta agua y puede pudrir la raíz.",
    },
  ],
};

export default lesson;
