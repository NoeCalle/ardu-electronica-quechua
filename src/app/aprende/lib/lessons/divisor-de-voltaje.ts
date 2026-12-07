import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "divisor-de-voltaje",
  image: "/aprende/models/ldr.webp",
  thumb: "series",
  title: "El divisor de voltaje",
  subtitle: "Repartir la pila",
  ready: true,
  intro:
    "Dos resistencias en fila se reparten el voltaje de la pila, y la más grande se lleva la parte más grande. Si una de ellas cambia con la luz, ese reparto se convierte en un sensor. Con eso y un transistor harás una luz que se enciende sola de noche, sin programar nada.",
  assembly: "divisor",
  widget: "divider",
  widgetHint:
    "Baja la luz con el deslizador y mira cómo sube el voltaje del medio. Luego cambia R1 para elegir cuándo se enciende el LED.",
  highlights: [
    {
      icon: "resistor",
      text: "Dos resistencias en serie se reparten el voltaje: la mayor se queda con más",
    },
    { icon: "bolt", text: "Un LDR baja su resistencia cuando recibe luz" },
    {
      icon: "led",
      text: "Con 0,7 V en la base, el transistor enciende la luz de noche",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "night-on",
      prompt:
        "Haz que anochezca: baja la luz hasta que el LED se encienda de noche.",
      hint: "Lleva la luz a 15 % o menos.",
    },
    {
      kind: "flag",
      flag: "half",
      prompt:
        "Reparte la pila por la mitad: deja el voltaje del medio entre 4 y 5 V.",
      hint: "Cuando el LDR vale lo mismo que R1, cada uno se queda con la mitad. Mueve la luz hasta que se parezcan.",
    },
    {
      kind: "flag",
      flag: "cloudy-on",
      prompt:
        "Encuentra el error: consigue que la luz de noche esté encendida con el cielo nublado (luz de 60 % o más).",
      hint: "Una R1 pequeña hace que el LED se encienda con muy poca oscuridad.",
    },
    {
      kind: "flag",
      flag: "only-night",
      prompt:
        "Arréglalo: elige la R1 que deja el LED apagado al atardecer (luz entre 35 y 50 %).",
      hint: "Cuanto más grande es R1, más oscuridad hace falta para encender el LED.",
    },
  ],
  circuitParts: [
    {
      model: "resistencia",
      name: "Resistencia fija (R1)",
      summary:
        "No cambia nunca. Su tamaño decide con cuánta oscuridad se enciende la luz.",
    },
    {
      model: "ldr",
      name: "Sensor de luz (LDR)",
      summary:
        "Una resistencia que cambia con la luz: mucha resistencia a oscuras, muy poca a pleno sol.",
    },
    {
      model: "transistor",
      name: "Transistor",
      summary:
        "Hace de interruptor: cuando el voltaje del medio pasa de 0,7 V, deja pasar la corriente del LED.",
    },
    {
      model: "led",
      name: "LED con su resistencia",
      summary:
        "La luz de noche. Su resistencia de 470 Ω lo protege, como en la lección de la ley de Ohm.",
    },
  ],
  sections: [
    {
      title: "Un reparto según el tamaño",
      body: [
        "Cuando dos resistencias están en serie, por las dos pasa la misma corriente. Pero el voltaje de la pila se reparte entre ellas: cada una se queda con una parte según su tamaño.",
        "Si son iguales, cada una se queda con la mitad. Si una es nueve veces más grande que la otra, se queda con nueve de cada diez partes. El punto entre las dos es la salida del divisor.",
      ],
    },
    {
      title: "Un sensor hecho de resistencia",
      body: [
        "Un LDR es una resistencia sensible a la luz. A oscuras se resiste muchísimo, cientos de miles de ohmios. Con sol, apenas unos cientos.",
        "Ponlo en un divisor y el reparto cambia solo: al oscurecer, el LDR crece, se queda con más voltaje y el punto del medio sube. Has convertido la luz en un voltaje.",
      ],
    },
    {
      title: "La luz de noche",
      body: [
        "Ese voltaje del medio va a la base de un transistor. Cuando pasa de unos 0,7 V, el transistor se abre y enciende el LED. Nadie aprieta nada: lo decide la luz.",
        "La resistencia fija elige el momento. Si es pequeña, el LED se enciende hasta con el cielo nublado y la pila se gasta. Si es grande, espera a que sea de noche. Con la misma idea funciona la maceta que avisa: allí la tierra húmeda hace de resistencia que cambia.",
      ],
    },
  ],
  quiz: [
    {
      question:
        "Dos resistencias iguales en serie con una pila de 9 V. ¿Qué voltaje hay en el punto del medio?",
      options: ["9 V", "4,5 V", "0 V"],
      answer: 1,
      explanation:
        "Si son iguales, se reparten la pila por la mitad: 4,5 V para cada una.",
    },
    {
      question: "¿Qué le pasa a un LDR cuando oscurece?",
      options: ["Su resistencia aumenta", "Su resistencia baja", "Se apaga"],
      answer: 0,
      explanation:
        "A oscuras el LDR se resiste mucho más. Por eso se queda con más voltaje del divisor.",
    },
    {
      question: "La luz de noche se enciende también de día. ¿Qué cambiarías?",
      options: [
        "Poner una pila más grande",
        "Usar una R1 más grande",
        "Quitar el LED",
      ],
      answer: 1,
      explanation:
        "Con una R1 más grande, el LDR necesita mucha más oscuridad para ganar el reparto y pasar de 0,7 V.",
    },
  ],
};

export default lesson;
