import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "el-multimetro",
  image: "/aprende/models/multimetro.webp",
  thumb: "ohm",
  title: "El multímetro",
  subtitle: "Ver lo invisible",
  ready: true,
  intro:
    "La electricidad no se ve. El multímetro es el instrumento que te la muestra en números: cuánto voltaje hay, cuánta resistencia tiene una pieza y si un cable está entero o roto por dentro.",
  widget: "multimeter",
  widgetHint:
    "Elige qué medir y en qué puntos apoyar cada punta. Para medir resistencia o continuidad, quita primero la pila.",
  highlights: [
    {
      icon: "bolt",
      text: "El voltaje se mide entre dos puntos, con el circuito encendido",
    },
    {
      icon: "resistor",
      text: "La resistencia y la continuidad se miden con el circuito apagado",
    },
    {
      icon: "trace",
      text: "El «bip» de continuidad encuentra cables rotos en segundos",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "battery-9v",
      prompt: "Mide el voltaje de la pila: punta roja en A y punta negra en E.",
      hint: "Usa el modo V con la pila puesta.",
    },
    {
      kind: "flag",
      flag: "led-drop",
      prompt: "Mide cuánto voltaje se queda en el LED.",
      hint: "Punta roja en C y negra en D, con el circuito sano y la pila puesta.",
    },
    {
      kind: "flag",
      flag: "resistor-ohms",
      prompt:
        "Mide la resistencia de la pieza que está entre B y C: debe dar 330 Ω.",
      hint: "Quita la pila, elige Ω y pon las puntas en B y C.",
    },
    {
      kind: "flag",
      flag: "found-break",
      prompt: "Elige «Con falla» y encuentra el cable roto con el bip.",
      hint: "Sin pila, prueba cada cable: de A a B y de D a E. El que no suena está roto.",
    },
  ],
  circuitParts: [
    {
      model: "multimetro",
      name: "Multímetro",
      summary:
        "Instrumento que mide voltaje, resistencia y continuidad. Tiene una perilla para elegir qué medir y una pantalla que muestra el número.",
    },
    {
      name: "Puntas de prueba",
      summary:
        "Dos cables con punta de metal. La negra va en el conector COM y la roja en el marcado con V y Ω. Agárralas solo por el mango de plástico.",
    },
    {
      model: "resistencia",
      name: "Resistencia de 330 Ω",
      summary:
        "Limita la corriente del LED. En ella se quedan 7 de los 9 V de la pila.",
    },
    {
      name: "Puntos de medición",
      summary:
        "Las letras de la A a la E marcan dónde puedes apoyar las puntas: a cada lado de cada pieza.",
    },
  ],
  sections: [
    {
      title: "Tres medidas para empezar",
      body: [
        "Voltaje (V): es la diferencia de empuje entre dos puntos. Se mide con el circuito encendido y una punta a cada lado de la pieza, sin desarmar nada. Si pones las puntas al revés aparece un signo menos: no se daña nada, solo te avisa.",
        "Resistencia (Ω) y continuidad (el bip): aquí el multímetro usa su propia pila para mandar una corriente pequeñita. Por eso el circuito tiene que estar apagado. Si no, la lectura sale mal y el instrumento puede dañarse.",
      ],
    },
    {
      title: "Leer un circuito con números",
      body: [
        "En el circuito del simulador la pila da 9 V. El LED se queda con unos 2 V y la resistencia con los otros 7 V. Si sumas lo que se queda en cada pieza, siempre te da el voltaje de la pila.",
        "Un buen cable marca 0 V entre sus extremos, porque casi no gasta nada. Si en un cable aparece voltaje, algo anda mal en ese cable.",
      ],
    },
    {
      title: "Detective de fallas",
      body: [
        "Un cable puede romperse por dentro y verse perfecto por fuera. Con la pila quitada, pon una punta en cada extremo: si suena el bip, el camino de metal está entero. Si aparece OL, está cortado.",
        "Es lo primero que revisa quien repara una radio, un cargador o la bomba de riego de la chacra. Y una regla de seguridad: en este curso medimos solo circuitos de pilas o USB. El enchufe de la pared se deja a las personas adultas que saben.",
      ],
    },
  ],
  quiz: [
    {
      question: "¿Cómo debe estar el circuito para medir resistencia?",
      options: ["Encendido", "Apagado, sin pila", "Da lo mismo"],
      answer: 1,
      explanation:
        "El multímetro usa su propia pila para medir resistencia. Con el circuito encendido la lectura sale mal y el instrumento puede dañarse.",
    },
    {
      question: "Mides voltaje y aparece −9 V. ¿Qué significa?",
      options: [
        "La pila está malograda",
        "Las puntas están al revés",
        "El multímetro se rompió",
      ],
      answer: 1,
      explanation:
        "El signo menos solo indica que la punta roja está en el lado negativo. Cambia las puntas de lugar y leerás 9 V.",
    },
    {
      question:
        "Pruebas un cable en continuidad y la pantalla muestra OL, sin sonido. ¿Qué pasa?",
      options: [
        "El cable está entero",
        "El cable está roto por dentro",
        "Falta voltaje",
      ],
      answer: 1,
      explanation:
        "OL quiere decir que no hay camino para la corriente: el cable está cortado en algún punto.",
    },
  ],
};

export default lesson;
