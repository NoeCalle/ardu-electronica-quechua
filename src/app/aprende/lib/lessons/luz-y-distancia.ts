import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "luz-y-distancia",
  image: "/aprende/models/ultrasonido.webp",
  thumb: "sensor",
  title: "Luz y distancia",
  subtitle: "Ver sin ojos",
  ready: true,
  intro:
    "Un Arduino no tiene ojos, pero puede saber si es de día y a qué distancia está algo. Para la luz usa un LDR. Para la distancia hace lo mismo que un murciélago: lanza un sonido y cuenta cuánto tarda en volver el eco.",
  assembly: "distancia",
  widget: "distance",
  widgetHint:
    "Empieza en el modo Luz y haz que amanezca. Después cambia a Distancia y mueve el objeto para ver cuánto tarda el eco.",
  highlights: [
    {
      icon: "bolt",
      text: "Un LDR en un divisor convierte la luz en un número de 0 a 1023",
    },
    {
      icon: "trace",
      text: "El HC-SR04 mide cuánto tarda el eco de un sonido que no oímos",
    },
    { icon: "book", text: "Distancia = tiempo × velocidad del sonido ÷ 2" },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "door-open",
      prompt:
        "En el modo Luz, haz que amanezca hasta que la puerta del gallinero se abra.",
      hint: "El programa abre la puerta cuando la lectura pasa de 300.",
    },
    {
      kind: "flag",
      flag: "d-30",
      prompt:
        "En el modo Distancia, deja el objeto a 30 cm del sensor (entre 28 y 32).",
    },
    {
      kind: "flag",
      flag: "echo-long",
      prompt: "Aleja el objeto hasta que el eco tarde más de 10 000 µs.",
      hint: "Cada 1000 µs de eco son unos 17 cm de distancia.",
    },
    {
      kind: "flag",
      flag: "tank-low",
      prompt:
        "En el modo Reservorio, baja el agua hasta que se encienda el aviso de poca agua.",
      hint: "El aviso se enciende cuando el nivel baja de 20 %.",
    },
  ],
  circuitParts: [
    {
      model: "ldr",
      name: "Sensor de luz (LDR)",
      summary:
        "Va en un divisor de voltaje conectado al pin A0. Más luz, número más alto.",
    },
    {
      model: "ultrasonido",
      name: "Sensor de ultrasonido HC-SR04",
      summary:
        "Tiene dos «ojos»: uno lanza un sonido muy agudo y el otro escucha el eco. Mide de 2 cm a 4 metros.",
    },
    {
      name: "pulseIn(ECHO, HIGH)",
      summary:
        "Cuenta, en millonésimas de segundo, cuánto tiempo estuvo esperando el eco.",
    },
    {
      model: "arduino-uno",
      name: "Arduino Uno",
      summary:
        "Lanza el pulso, mide el tiempo y hace la cuenta para convertirlo en centímetros.",
    },
  ],
  sections: [
    {
      title: "Medir la luz",
      body: [
        "Ya conoces el truco: un LDR y una resistencia fija forman un divisor de voltaje. El punto del medio va al pin A0 y analogRead lo convierte en un número de 0 a 1023.",
        "Con ese número el programa decide. Si pasa de cierto límite, es de día: se abre la puerta del gallinero. Si baja, es de noche: se cierra y las gallinas quedan a salvo del zorro.",
      ],
    },
    {
      title: "Medir con eco",
      body: [
        "Grita frente a un cerro y cuenta: el eco tarda más cuanto más lejos está el cerro. El sensor HC-SR04 hace eso mismo, pero con un sonido tan agudo que no lo oímos: ultrasonido.",
        "El Arduino le pide un pulso por el pin TRIG y espera en el pin ECHO. El sonido viaja a unos 343 metros por segundo, o 0,0343 cm cada millonésima de segundo. Como va y vuelve, se divide entre dos.",
      ],
    },
    {
      title: "Qué puedes hacer con esto",
      body: [
        "Con la distancia puedes saber si algo se acerca, contar lo que pasa por una puerta o hacer que un carrito frene antes de chocar.",
        "También sirve para medir agua sin mojarse: pon el sensor arriba del reservorio, mirando hacia abajo. Si el agua está cerca del sensor, el reservorio está lleno. Si está lejos, queda poca y toca avisar.",
      ],
    },
  ],
  quiz: [
    {
      question: "¿Por qué se divide entre 2 al calcular la distancia?",
      options: [
        "Porque el sonido va y vuelve",
        "Porque hay dos sensores",
        "Porque el Arduino cuenta doble",
      ],
      answer: 0,
      explanation:
        "El tiempo medido incluye la ida hasta el objeto y la vuelta del eco. La distancia es solo la mitad del recorrido.",
    },
    {
      question: "El eco tarda más que antes. ¿Qué pasó con el objeto?",
      options: ["Se acercó", "Se alejó", "Se hizo más grande"],
      answer: 1,
      explanation:
        "Más tiempo de viaje significa más camino recorrido: el objeto está más lejos.",
    },
    {
      question:
        "El sensor está arriba del reservorio y mide una distancia pequeña hasta el agua. ¿Cómo está el reservorio?",
      options: ["Casi vacío", "Casi lleno", "No se puede saber"],
      answer: 1,
      explanation:
        "Si el agua está cerca del sensor es porque ha subido mucho: el reservorio está casi lleno.",
    },
  ],
};

export default lesson;
