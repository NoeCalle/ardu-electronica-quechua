import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "guardar-datos",
  image: "/aprende/models/arduino-uno.webp",
  thumb: "mcu",
  title: "Guardar y enviar datos",
  subtitle: "Que el Arduino lleve la cuenta",
  ready: true,
  intro:
    "Un sensor mide lo que pasa ahora, pero no recuerda lo que pasó anoche. Si el Arduino anota cada medida, puedes saber a qué hora heló, cuánto calor hizo o cuándo conviene regar.",
  assembly: "dht",
  widget: "logger",
  widgetHint:
    "Deja correr el día y mira el monitor serie. Luego cambia cada cuánto tiempo mide el programa.",
  highlights: [
    { icon: "chip", text: "Serial.println envía cada medida a la computadora" },
    {
      icon: "trace",
      text: "Medir cada cierto tiempo cuenta la historia del día",
    },
    {
      icon: "book",
      text: "Mínimo, máximo y promedio resumen cientos de medidas",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "day-done",
      prompt: "Deja que el programa registre un día completo.",
      hint: "Espera hasta las 24:00. Puedes pausar y seguir cuando quieras.",
    },
    {
      kind: "flag",
      flag: "frost-caught",
      prompt:
        "De madrugada hubo una helada corta, pero el registro no la muestra. Atrápala.",
      hint: "Mide cada 10 minutos y espera a que pasen las 5:30.",
    },
    {
      kind: "flag",
      flag: "sparse-day",
      prompt: "Ahora mide cada 3 horas y completa el día. ¿Qué se perdió?",
      hint: "Elige «3 h» y espera hasta las 24:00.",
    },
  ],
  circuitParts: [
    {
      model: "arduino-uno",
      name: "Arduino Uno",
      summary:
        "Toma las medidas y las envía a la computadora por el mismo cable USB con el que lo programas.",
    },
    {
      model: "dht11",
      name: "Sensor DHT11",
      summary:
        "Mide la temperatura del aire. El programa le pide un valor cada cierto tiempo.",
    },
    {
      name: "Serial.println(t)",
      summary:
        "Escribe el valor de t en una línea nueva. En la computadora lo ves en el monitor serie.",
    },
    {
      name: "Intervalo",
      summary:
        "El tiempo entre una medida y la siguiente. Corto da más detalle; largo ocupa menos memoria.",
    },
  ],
  sections: [
    {
      title: "El monitor serie",
      body: [
        "El Arduino no tiene pantalla, pero puede escribirle a la computadora por el cable USB. Serial.begin(9600) abre esa conversación y Serial.println envía una línea.",
        "En el programa de Arduino, el monitor serie muestra todo lo que llega. Es la mejor manera de ver qué mide tu sensor y de encontrar errores.",
      ],
    },
    {
      title: "Medir cada cierto tiempo",
      body: [
        "Una sola medida es una foto. Muchas medidas seguidas son una película: muestran cómo sube la temperatura al mediodía y cómo cae de madrugada.",
        "El intervalo importa. Una helada puede durar menos de media hora: si mides cada 3 horas, pasa sin que el registro se entere. Si mides cada 10 minutos, la ves llegar.",
      ],
    },
    {
      title: "De muchos números a una decisión",
      body: [
        "Nadie quiere leer cientos de líneas. Por eso el programa guarda tres resúmenes: el mínimo (el valor más bajo), el máximo (el más alto) y el promedio (la suma de todos dividida entre cuántos son).",
        "Con esos datos se decide mejor: si el mínimo bajó de 0 °C, hubo helada y hay que proteger los cultivos. Para guardar las medidas de muchos días se añade un módulo de tarjeta SD.",
      ],
    },
  ],
  quiz: [
    {
      question: "¿Qué hace Serial.println(t)?",
      options: [
        "Borra el valor de t",
        "Envía el valor de t a la computadora",
        "Apaga el sensor",
      ],
      answer: 1,
      explanation: "Escribe el valor en una línea nueva del monitor serie.",
    },
    {
      question:
        "Una helada dura 20 minutos. ¿Con qué intervalo es seguro que queda registrada?",
      options: ["Cada 10 minutos", "Cada hora", "Cada 3 horas"],
      answer: 0,
      explanation:
        "Midiendo cada 10 minutos, al menos una medida cae dentro de la helada. Con intervalos más largos, la helada puede pasar entre dos medidas.",
    },
    {
      question: "Tres medidas: 2 °C, 10 °C y 18 °C. ¿Cuál es el promedio?",
      options: ["10 °C", "18 °C", "30 °C"],
      answer: 0,
      explanation:
        "Se suman (2 + 10 + 18 = 30) y el resultado se divide entre 3: da 10 °C.",
    },
  ],
};

export default lesson;
