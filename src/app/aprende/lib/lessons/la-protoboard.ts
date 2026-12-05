import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "la-protoboard",
  image: "/aprende/models/protoboard.webp",
  thumb: "series",
  title: "La protoboard",
  subtitle: "Armar sin soldar",
  ready: true,
  intro:
    "Para probar un circuito no hace falta soldar nada. La protoboard es una tabla llena de agujeros donde las piezas se enchufan y se sacan cuantas veces quieras. El secreto está en saber qué agujeros están unidos por dentro.",
  widget: "protoboard",
  widgetHint:
    "Primero toca los agujeros para ver cuáles están unidos. Después pasa a Armar y busca dónde poner el LED y el cable para que encienda.",
  highlights: [
    {
      icon: "trace",
      text: "Cada tira de 5 agujeros está unida por dentro con una lámina de metal",
    },
    {
      icon: "bolt",
      text: "Los rieles + y − reparten la energía de la pila por todo el tablero",
    },
    {
      icon: "led",
      text: "Una pieza funciona solo si sus patas están en tiras distintas",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "rail-touched",
      prompt:
        "Toca un agujero del riel + o del riel − y mira hasta dónde llega.",
      hint: "Los rieles son las líneas de arriba y de abajo del tablero.",
    },
    {
      kind: "flag",
      flag: "strip-touched",
      prompt: "Ahora toca un agujero del centro. ¿Cuántos se marcan con él?",
      hint: "Toca cualquier agujero de las columnas numeradas.",
    },
    {
      kind: "flag",
      flag: "led-on",
      prompt: "Pasa a Armar y enciende el LED.",
      hint: "La pata larga va en la tira de la resistencia (columna 3) y el cable debe salir de la tira donde está la pata corta.",
    },
    {
      kind: "flag",
      flag: "bridge-on",
      prompt: "Enciende el LED con una pata a cada lado del canal central.",
      hint: "Elige «Sobre el canal» y saca el cable de la columna 3 de abajo.",
    },
  ],
  circuitParts: [
    {
      model: "protoboard",
      name: "Protoboard",
      summary:
        "Tablero de plástico con agujeros y láminas de metal por dentro. Sirve para armar y desarmar circuitos sin soldar.",
    },
    {
      name: "Rieles de energía",
      summary:
        "Las líneas largas marcadas con + y −. Todos los agujeros de un riel están unidos de un extremo al otro.",
    },
    {
      name: "Tiras de 5",
      summary:
        "En el centro, cada columna tiene 5 agujeros unidos arriba del canal y otros 5 abajo. Una tira no toca a la de al lado.",
    },
    {
      name: "Cables puente",
      summary:
        "Cables cortos con puntas rígidas que unen una tira con otra o con un riel.",
    },
  ],
  sections: [
    {
      title: "Un tablero con secretos",
      body: [
        "Por fuera, la protoboard es una tabla de plástico llena de agujeros. Por dentro tiene laminitas de metal que unen algunos agujeros entre sí. Cuando metes la pata de una pieza, la lámina la aprieta y hace contacto.",
        "Lo mejor es que nada queda pegado. Si te equivocas, sacas la pieza y pruebas en otro lugar. Por eso se usa para experimentar antes de soldar un circuito definitivo.",
      ],
    },
    {
      title: "El mapa de las conexiones",
      body: [
        "En el centro, los agujeros se unen en tiras de 5. Dos patas metidas en la misma tira quedan conectadas, igual que si las hubieras amarrado con un alambre. El canal del medio separa las tiras de arriba de las de abajo.",
        "En los bordes están los rieles, marcados con una línea roja (+) y una azul (−). Un riel une todos sus agujeros a lo largo del tablero: conectas la pila una sola vez y tienes energía cerca de cualquier pieza.",
      ],
    },
    {
      title: "Tres errores de principiante",
      body: [
        "El más común es poner las dos patas de una pieza en la misma tira. El metal las une y la corriente pasa de largo sin entrar a la pieza. Cada pata necesita su propia tira.",
        "Los otros dos: olvidar el cable de regreso al riel −, con lo que el circuito queda abierto, y poner el LED al revés. La pata larga del LED mira hacia el positivo. Y arma siempre con la pila desconectada: conéctala al final.",
      ],
    },
  ],
  quiz: [
    {
      question: "¿Cuántos agujeros une cada tira del centro de la protoboard?",
      options: ["2", "5", "Todos los del tablero"],
      answer: 1,
      explanation:
        "Cada tira del centro une 5 agujeros. Los únicos que recorren todo el tablero son los rieles + y −.",
    },
    {
      question:
        "Pones las dos patas de un LED en la misma tira de 5. ¿Qué pasa?",
      options: [
        "Brilla el doble",
        "No enciende: el metal une las dos patas",
        "Se gasta la pila al instante",
      ],
      answer: 1,
      explanation:
        "La corriente toma el camino de metal y no pasa por el LED. Cada pata debe ir en una tira distinta.",
    },
    {
      question: "¿Para qué sirve el canal del medio?",
      options: [
        "Para separar las tiras de arriba de las de abajo",
        "Para guardar las piezas",
        "Para que pase el aire",
      ],
      answer: 0,
      explanation:
        "El canal corta la conexión entre las dos mitades. Así una pieza puede tener una pata a cada lado sin que queden unidas.",
    },
  ],
};

export default lesson;
