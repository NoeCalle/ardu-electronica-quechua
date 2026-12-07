import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "proyecto-juego-de-reflejos",
  image: "/aprende/models/pulsador.webp",
  thumb: "button",
  title: "Proyecto: ¿quién es más rápido?",
  subtitle: "Un juego de reflejos para dos",
  ready: true,
  intro:
    "Dos jugadores, una luz sorpresa y un solo ganador. Nadie sabe cuándo se encenderá la luz amarilla. Cuando por fin se enciende, gana quien presiona primero su botón. El Arduino hace de juez: mide el tiempo en milésimas de segundo y descubre a quien se adelanta.",
  assembly: "reflejos",
  widget: "reflex",
  widgetHint:
    "Pulsa «Empezar ronda» y espera la luz amarilla. Juega con los botones grandes o con las teclas A y L.",
  highlights: [
    {
      icon: "chip",
      text: "Dos pulsadores son las entradas; tres LEDs y un zumbador, las salidas",
    },
    {
      icon: "bolt",
      text: "random() elige una espera distinta en cada ronda",
    },
    {
      icon: "book",
      text: "Restar dos lecturas de millis() mide el tiempo de reacción",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "round-done",
      prompt: "Juega una ronda limpia: espera la luz amarilla y presiona.",
      hint: "Pulsa «Empezar ronda» y no toques nada hasta que la luz amarilla se encienda.",
    },
    {
      kind: "flag",
      flag: "false-start",
      prompt:
        "Haz una salida en falso a propósito: presiona antes de la luz. ¿Quién gana?",
      hint: "Empieza una ronda y presiona de inmediato, cuando la luz amarilla todavía está apagada.",
    },
    {
      kind: "flag",
      flag: "fast",
      prompt: "Reacciona en menos de 400 ms.",
      hint: "Mira solo la luz amarilla y ten el dedo listo sobre el botón. Si te adelantas, la ronda no vale.",
    },
    {
      kind: "flag",
      flag: "three-rounds",
      prompt: "Juega tres rondas limpias seguidas y mira tu promedio.",
      hint: "Una salida en falso pone la cuenta en cero. Más vale esperar que adivinar.",
    },
  ],
  circuitParts: [
    {
      model: "arduino-uno",
      name: "Arduino Uno",
      summary:
        "El juez. Elige la espera al azar, vigila los dos botones y mide el tiempo.",
    },
    {
      model: "pulsador",
      name: "Dos pulsadores",
      summary:
        "Uno por jugador, en los pines 2 y 3. Cada uno lleva su resistencia de 10 kΩ a GND, como en «Pulsa un botón».",
    },
    {
      model: "led",
      name: "Tres LEDs",
      summary:
        "El amarillo del pin 5 da la salida. El verde del pin 6 y el rojo del pin 7 muestran quién ganó. Cada uno lleva su resistencia de 220 Ω.",
    },
    {
      model: "zumbador",
      name: "Zumbador",
      summary:
        "Pita cuando alguien gana. Su pata + va al pin 8 y la otra a GND.",
    },
    {
      name: "millis()",
      summary:
        "Dice cuántos milisegundos lleva encendido el Arduino. Restando dos lecturas sale el tiempo de reacción.",
    },
    {
      name: "random(1500, 4000)",
      summary:
        "Elige un número al azar entre 1500 y 3999. Es la espera sorpresa, en milisegundos.",
    },
  ],
  sections: [
    {
      title: "Qué vas a construir",
      body: [
        "Un juego para dos. Cada jugador tiene un botón y un LED de su color. En el centro hay un LED amarillo: es la señal de salida.",
        "Al empezar la ronda, todo está apagado. El Arduino espera un tiempo al azar, entre un segundo y medio y cuatro segundos. Luego enciende el LED amarillo. Gana quien presiona primero, y su LED se enciende.",
        "Hay una regla más: quien presiona antes de la luz hace una salida en falso y pierde la ronda. Así nadie gana adivinando.",
      ],
    },
    {
      title: "Qué necesitas",
      body: [
        "Un Arduino Uno con su cable USB, una protoboard, 2 pulsadores, 3 LEDs (amarillo, verde y rojo), 3 resistencias de 220 Ω, 2 resistencias de 10 kΩ, un zumbador y unos 12 cables puente.",
        "Si no tienes LEDs de esos colores, usa los que tengas. Si falta el zumbador, el juego funciona igual, solo que en silencio. Y si faltan pulsadores, sirven dos cables sueltos: tocar una punta con la otra hace lo mismo que presionar.",
        "La energía viene del cable USB o de un portapilas. Nunca del enchufe de la pared. Si hay que cortar o pelar cables, pide ayuda a una persona adulta.",
      ],
    },
    {
      title: "Pasos de armado",
      body: [
        "Arma todo con el Arduino desconectado. Conéctalo recién al final.",
        "1. Une el pin 5V del Arduino con el riel + de la protoboard, y el pin GND con el riel −.",
        "2. Pon el pulsador del jugador A sobre el canal del centro. Usa dos patas en diagonal: así funciona siempre. Una pata va al riel +. La otra va al pin 2 y, desde esa misma tira, una resistencia de 10 kΩ va al riel −. Es el circuito de «Pulsa un botón».",
        "3. Haz lo mismo con el pulsador del jugador B, pero esta vez hacia el pin 3.",
        "4. Pon los tres LEDs, cada uno en sus propias tiras. La pata larga del amarillo va al pin 5, la del verde al pin 6 y la del rojo al pin 7. Cada pata corta va al riel − pasando por una resistencia de 220 Ω.",
        "5. Conecta el zumbador: la pata marcada con + va al pin 8 y la otra al riel −.",
        "6. Revisa cada cable con calma y recién entonces conecta el USB.",
      ],
    },
    {
      title: "El programa: antes de loop()",
      body: [
        "El simulador muestra el corazón del juego: lo que va dentro de loop(). Antes van dos partes más. En setup() se preparan los pines: pinMode(2, INPUT) y pinMode(3, INPUT) para los botones, y pinMode con OUTPUT para los pines 5, 6 y 7 de los LEDs. También va Serial.begin(9600), para escribir en la computadora.",
        "La otra parte es una función propia: void gana(int led). Apaga el LED amarillo, enciende el LED que le indicas y hace sonar el zumbador con tone(8, 880, 300). Después espera dos segundos con delay(2000), apaga el LED y espera a que los dos jugadores suelten su botón.",
        "tone(pin, frecuencia) hace vibrar un pin muchas veces por segundo, y el zumbador convierte esa vibración en sonido. Con 880 sale un pitido agudo; lo aprenderás a fondo en «Sonidos y pantallas».",
      ],
    },
    {
      title: "El programa, línea por línea",
      body: [
        "Líneas 1 y 2: random(1500, 4000) elige la espera al azar, en milisegundos. Sumada a millis(), da la hora exacta de la salida, que se guarda en la variable ya.",
        "Líneas 3 a 6: mientras no llegue esa hora, el programa vigila los botones. Si el jugador A presiona el pin 2, es salida en falso: gana(7) enciende el LED de B, y return termina esa vuelta de loop(). Con el pin 3 pasa lo contrario.",
        "Con delay() esto sería imposible, porque delay() no deja mirar los botones. Ya lo viste en el proyecto del semáforo: millis() permite esperar sin dejar de escuchar.",
        "Línea 7: llegó la hora. Se enciende el LED amarillo.",
        "Líneas 8 a 12: el programa lee los dos botones una y otra vez, miles de veces por segundo, hasta que alguno marque HIGH.",
        "Línea 13: millis() menos ya es el tiempo de reacción. Serial.println lo escribe en el monitor serie, en milisegundos.",
        "Línea 14: si a vale 1, ganó el jugador A y se enciende el pin 6. Si no, ganó B y se enciende el pin 7.",
      ],
    },
    {
      title: "Cómo probarlo",
      body: [
        "Sube el programa y abre el monitor serie, a 9600 baudios. Juega una ronda: debe aparecer un número. Es el tiempo de reacción del ganador, en milisegundos.",
        "Un tiempo normal está entre 200 y 400 ms. Menos de 150 ms casi siempre es adivinar, no reaccionar.",
        "Ahora prueba la trampa: presiona antes de la luz amarilla. Debe encenderse el LED del otro jugador.",
        "Para mejorarlo, cuenta los puntos de cada jugador en dos variables y juega a quien llegue primero a cinco. Y si notas que las esperas se repiten cada vez que enciendes el Arduino, agrega randomSeed(analogRead(A5)) en setup(): el ruido de una entrada sin conectar sirve para barajar el azar.",
      ],
    },
    {
      title: "Si no funciona",
      body: [
        "Un LED no enciende: casi siempre está al revés. La pata larga va hacia el pin del Arduino. Revisa también que su resistencia llegue al riel −.",
        "Un jugador gana solo, sin presionar: falta su resistencia de 10 kΩ a GND, o está en otra tira. Sin ella, el pin queda al aire y lee cualquier cosa.",
        "Siempre sale salida en falso: alguien dejó su botón presionado, o un pulsador está mal girado. Sácalo, gíralo un cuarto de vuelta y vuelve a ponerlo.",
        "El zumbador no suena: revisa que su pata + esté en el pin 8 y la otra en el riel −.",
      ],
    },
  ],
  quiz: [
    {
      question: "¿Para qué sirve random(1500, 4000) en este juego?",
      options: [
        "Para que el LED brille más",
        "Para que nadie pueda adivinar cuándo se encenderá la luz",
        "Para medir el tiempo de reacción",
      ],
      answer: 1,
      explanation:
        "La espera cambia en cada ronda. Si fuera siempre igual, bastaría contar en la cabeza para ganar.",
    },
    {
      question:
        "El jugador A presiona antes de que se encienda la luz amarilla. ¿Qué hace el programa?",
      options: [
        "Le da el punto al jugador A",
        "Espera a que la luz se encienda",
        "Termina la ronda y enciende el LED del jugador B",
      ],
      answer: 2,
      explanation:
        "Es una salida en falso. El programa la descubre porque vigila los botones también durante la espera.",
    },
    {
      question:
        "La luz se encendió cuando millis() valía 5200. El jugador presionó cuando valía 5480. ¿Cuál fue su tiempo de reacción?",
      options: ["280 ms", "5480 ms", "10 680 ms"],
      answer: 0,
      explanation:
        "Se restan las dos lecturas: 5480 − 5200 = 280 milisegundos.",
    },
    {
      question: "¿Por qué la espera no se hace con delay()?",
      options: [
        "Porque delay() gasta más energía",
        "Porque delay() solo funciona con LEDs",
        "Porque durante delay() el programa no puede mirar los botones",
      ],
      answer: 2,
      explanation:
        "delay() detiene todo. Con millis() el programa espera y, al mismo tiempo, descubre a quien se adelanta.",
    },
  ],
};

export default lesson;
