import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "sonidos-y-pantallas",
  image: "/aprende/models/zumbador.webp",
  thumb: "signal",
  title: "Sonidos y pantallas",
  subtitle: "Zumbador y pantalla LCD",
  ready: true,
  intro:
    "Un LED avisa solo si lo estás mirando. Un sonido te despierta aunque duermas, y una pantalla te dice exactamente qué pasa. Con un zumbador y una pantalla LCD, tu Arduino aprende a avisar.",
  assembly: "zumbador",
  widget: "buzzer",
  widgetHint:
    "Toca las teclas y mira cómo cambia la onda. Luego elige qué muestra la pantalla.",
  highlights: [
    {
      icon: "bolt",
      text: "El sonido es una vibración: más vibraciones por segundo, nota más aguda",
    },
    {
      icon: "chip",
      text: "tone(pin, frecuencia, duración) hace sonar una nota",
    },
    { icon: "book", text: "La pantalla LCD muestra 2 filas de 16 letras" },
  ],
  challenges: [
    { kind: "flag", flag: "la", prompt: "Haz sonar la nota La: 440 Hz." },
    {
      kind: "flag",
      flag: "extremes",
      prompt: "Toca la nota más grave y la más aguda. Compara sus ondas.",
      hint: "La más grave es Do y la más aguda es Si.",
    },
    {
      kind: "flag",
      flag: "melody",
      prompt: "Toca la melodía completa: una lista de notas, una tras otra.",
      hint: "Pulsa «Tocar melodía» y espera a que termine.",
    },
    {
      kind: "flag",
      flag: "lcd-alarm",
      prompt: "Haz que la pantalla avise de una helada.",
      hint: "Elige «Alarma» en los botones de la pantalla.",
    },
  ],
  circuitParts: [
    {
      model: "zumbador",
      name: "Zumbador pasivo",
      summary:
        "Un parlante diminuto. Suena cuando el pin lo hace vibrar cientos de veces por segundo. El zumbador activo, en cambio, solo sabe dar un pitido.",
    },
    {
      name: "tone(8, 440, 300)",
      summary:
        "Hace vibrar el pin 8 a 440 Hz durante 300 milisegundos. Con noTone(8) el zumbador se calla antes.",
    },
    {
      name: "Pantalla LCD 16×2",
      summary:
        "Dos filas de 16 letras. lcd.setCursor elige dónde escribir y lcd.print escribe el texto o la medida.",
    },
    {
      name: "Frecuencia",
      summary:
        "Cuántas veces vibra algo en un segundo. Se mide en hercios (Hz).",
    },
  ],
  sections: [
    {
      title: "El sonido es una vibración",
      body: [
        "Cuando golpeas un bombo, el cuero vibra y empuja el aire: eso es el sonido. Un zumbador hace lo mismo con una lámina muy pequeña, que se mueve cada vez que el pin pasa de 0 V a 5 V.",
        "Si el pin cambia 262 veces por segundo, oyes un Do. Si cambia 440 veces, oyes un La. Ese número es la frecuencia y se mide en hercios (Hz): más hercios, sonido más agudo.",
      ],
    },
    {
      title: "De notas a melodías",
      body: [
        "La orden tone(8, 440, 300) hace sonar un La en el pin 8 durante 300 milisegundos. Con noTone(8) el zumbador se calla.",
        "Una melodía es solo una lista de notas con su duración. El programa las toca una por una, igual que tú lees una fila de números. Así se hace una alarma, un timbre o la música de un juego.",
      ],
    },
    {
      title: "Una pantalla para explicar",
      body: [
        "Un pitido dice que algo pasa, pero no dice qué. La pantalla LCD de 16×2 tiene dos filas de 16 letras: alcanza para una medida, un aviso o un saludo.",
        "Primero eliges el lugar con lcd.setCursor(columna, fila) y luego escribes con lcd.print. Juntos hacen una buena alarma de helada: el zumbador te despierta y la pantalla te dice cuánto frío hace.",
      ],
    },
  ],
  quiz: [
    {
      question: "¿Qué cambia cuando una nota es más aguda?",
      options: [
        "El pin entrega más voltaje",
        "El pin vibra más veces por segundo",
        "El zumbador gasta menos energía",
      ],
      answer: 1,
      explanation:
        "La nota depende de la frecuencia: más vibraciones por segundo, sonido más agudo. El voltaje sigue siendo 0 V o 5 V.",
    },
    {
      question: "¿Qué hace tone(8, 262, 500)?",
      options: [
        "Enciende 262 LEDs",
        "Hace sonar un Do en el pin 8 durante medio segundo",
        "Espera 500 segundos",
      ],
      answer: 1,
      explanation:
        "El primer número es el pin, el segundo la frecuencia en Hz y el tercero la duración en milisegundos.",
    },
    {
      question: "¿Cuántas letras caben en una pantalla LCD de 16×2?",
      options: ["16", "18", "32"],
      answer: 2,
      explanation:
        "Son 2 filas de 16 letras: 32 en total. Por eso los mensajes deben ser cortos.",
    },
  ],
};

export default lesson;
