import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "motores-y-servos",
  image: "/aprende/models/servo.webp",
  thumb: "pwm",
  title: "Motores y servos",
  subtitle: "Girar y abrir",
  ready: true,
  intro:
    "Un motor común gira y gira mientras tenga energía. Un servo es distinto: va hasta el ángulo que le pides y se queda ahí. Con eso puedes abrir una puerta, mover una palanca o voltear los huevos de una incubadora.",
  assembly: "servo",
  widget: "servo",
  widgetHint:
    "Mueve el ángulo y mira el brazo. Luego cambia a Puerta y haz de día y de noche.",
  highlights: [
    {
      icon: "chip",
      text: "servo.write(90) lleva el brazo a 90° y lo deja ahí",
    },
    { icon: "trace", text: "Tres cables: 5 V, GND y señal" },
    { icon: "book", text: "Moverlo de a pocos evita golpes" },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "angle-90",
      prompt: "Lleva el brazo exactamente a 90°.",
    },
    {
      kind: "flag",
      flag: "full-sweep",
      prompt: "Recorre todo el camino: llega a 0° y también a 180°.",
      hint: "Espera a que el brazo llegue a cada extremo antes de mover otra vez.",
    },
    {
      kind: "flag",
      flag: "door-open",
      prompt:
        "Cambia a Puerta y haz de día: espera a que la puerta se abra del todo.",
      hint: "Sube la luz hasta que la lectura pase de 500.",
    },
    {
      kind: "flag",
      flag: "door-night",
      prompt: "Ahora haz de noche y espera a que la puerta se cierre sola.",
      hint: "Baja la luz hasta que la lectura sea 500 o menos.",
    },
  ],
  circuitParts: [
    {
      model: "servo",
      name: "Servomotor",
      summary:
        "Un motor con engranajes y un sensor adentro. Gira hasta el ángulo que le pides, entre 0° y 180°.",
    },
    {
      name: "Cable de señal",
      summary:
        "El cable naranja o amarillo. Por él el Arduino manda unos 50 pulsos por segundo: el largo de cada pulso le dice el ángulo.",
    },
    {
      name: "Librería Servo",
      summary:
        "Código ya hecho que viene con Arduino. Con servo.attach(9) eliges el pin y con servo.write(angulo) lo mueves.",
    },
    {
      model: "motor",
      name: "Motor común",
      summary:
        "Gira sin parar mientras tenga energía. Sirve para bombas y ventiladores, pero no sabe en qué posición está.",
    },
  ],
  sections: [
    {
      title: "Un motor que sabe dónde está",
      body: [
        "Dentro de un servo hay un motor pequeño, unos engranajes que le dan fuerza y una perilla escondida que mide en qué posición está el brazo. Un circuito compara esa posición con la que tú pediste y mueve el motor hasta que coincidan.",
        "Por eso el servo no da vueltas completas: va de 0° a 180°, media vuelta. Y si algo empuja el brazo, el servo hace fuerza para volver a su sitio.",
      ],
    },
    {
      title: "Tres cables y dos líneas",
      body: [
        "El servo tiene tres cables: rojo a 5 V, marrón o negro a GND y naranja a un pin del Arduino. Por el cable naranja viaja la señal: un pulso corto, de cerca de 1 milisegundo, significa 0°; uno largo, de cerca de 2 milisegundos, significa 180°.",
        "No tienes que contar milisegundos. La librería Servo lo hace por ti: servo.attach(9) dice en qué pin está el servo y servo.write(90) lo lleva a 90°. Un servo pequeño puede usar los 5 V del Arduino. Si usas varios o uno grande, dales su propia fuente de 5 V y une los GND.",
      ],
    },
    {
      title: "De a pocos, sin golpes",
      body: [
        "Si le pides al servo saltar de 0° a 90°, va lo más rápido que puede y da un golpe. Para una puerta eso es malo. Mejor avanzar un grado, esperar un momento con delay(15) y repetir: así la puerta sube suave.",
        "Con un sensor de luz y un servo ya tienes la puerta del gallinero: se abre al amanecer y se cierra al anochecer, para que el zorro no entre. Cuida tus dedos y no fuerces el brazo con la mano: los engranajes son pequeños y se pueden romper.",
      ],
    },
  ],
  quiz: [
    {
      question: "¿Qué hace servo.write(90)?",
      options: [
        "Hace girar el servo 90 vueltas",
        "Lleva el brazo a 90° y lo deja ahí",
        "Enciende el servo durante 90 segundos",
      ],
      answer: 1,
      explanation:
        "El número es un ángulo. El servo va hasta esa posición y la sujeta.",
    },
    {
      question: "¿Cuántos cables tiene un servo?",
      options: [
        "Dos: positivo y negativo",
        "Tres: 5 V, GND y señal",
        "Cuatro: uno por cada lado",
      ],
      answer: 1,
      explanation:
        "Dos cables le dan energía y el tercero lleva la señal que le dice el ángulo.",
    },
    {
      question: "¿Por qué conviene mover la puerta de a pocos?",
      options: [
        "Para gastar más pila",
        "Porque el servo no puede ir rápido",
        "Para que no golpee ni se dañe",
      ],
      answer: 2,
      explanation:
        "Un grado cada vez, con una pequeña espera, hace un movimiento suave que cuida la puerta y los engranajes.",
    },
  ],
};

export default lesson;
