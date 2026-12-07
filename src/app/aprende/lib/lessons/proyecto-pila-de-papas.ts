import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "proyecto-pila-de-papas",
  image: "/aprende/models/led.webp",
  thumb: "series",
  title: "Proyecto: pila de papas",
  subtitle: "Electricidad hecha en casa",
  ready: true,
  intro:
    "¿Puede una papa encender una luz? Una sola no. Cuatro en fila, sí. En este proyecto vas a fabricar tu propia pila con papas, clavos y cobre. No va a alumbrar tu casa, pero vas a ver con tus ojos de dónde sale el voltaje de cualquier pila.",
  assembly: "papas",
  widget: "potato",
  widgetHint:
    "Agrega papas y cambia la forma de conectarlas. Mira el voltaje y la corriente, y busca cuándo enciende el LED.",
  highlights: [
    {
      icon: "bolt",
      text: "Una papa con un clavo de zinc y un cobre da cerca de 0,85 V",
    },
    {
      icon: "trace",
      text: "En serie los voltajes se suman: cuatro papas pasan de 3 V",
    },
    {
      icon: "led",
      text: "Dan muy poca corriente: alcanza para un LED rojo con brillo débil",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "lit-raw",
      prompt: "Enciende el LED con papas crudas.",
      hint: "El LED rojo pide 1,7 V y cada papa da 0,85 V. Además tiene que pasar al menos 0,1 mA.",
    },
    {
      kind: "flag",
      flag: "parallel",
      prompt:
        "Ahora conecta 4 papas o más en paralelo. ¿Qué pasa con el voltaje?",
      hint: "En paralelo todos los cobres van juntos y todos los clavos van juntos.",
    },
    {
      kind: "flag",
      flag: "same-metal",
      prompt:
        "Cambia el cobre por otro clavo de zinc en 2 papas o más. ¿Cuánto voltaje queda?",
      hint: "Elige «Dos de zinc» en los metales.",
    },
    {
      kind: "flag",
      flag: "three-lit",
      prompt: "Enciende el LED con solo 3 papas, con zinc y cobre.",
      hint: "Con 3 papas crudas el voltaje alcanza, pero la corriente es muy poca. Hay una forma de que la papa deje pasar más corriente.",
    },
  ],
  circuitParts: [
    {
      name: "4 papas",
      summary:
        "Cada papa es una celda de la pila. Su jugo deja que los dos metales reaccionen. También sirven limones.",
    },
    {
      name: "Clavos galvanizados",
      summary:
        "Están cubiertos de zinc. Son el lado negativo de cada papa. Un clavo común, sin zinc, da menos voltaje.",
    },
    {
      name: "Alambre de cobre",
      summary:
        "Es el lado positivo. Sirve un trozo grueso de cobre sacado de un cable eléctrico viejo.",
    },
    {
      model: "led",
      name: "LED rojo",
      summary:
        "El rojo es el que menos voltaje pide: unos 1,7 V. Uno azul o blanco necesita casi el doble.",
    },
    {
      name: "Cables",
      summary:
        "Para unir una papa con la siguiente. Sirven cables con pinza o alambre delgado bien enrollado en cada metal.",
    },
    {
      model: "multimetro",
      name: "Multímetro, si tienes",
      summary:
        "Para medir el voltaje de cada papa y encontrar la que está mal conectada.",
    },
  ],
  sections: [
    {
      title: "Qué vas a construir",
      body: [
        "Una pila de verdad, hecha con cuatro papas. Con ella vas a encender un LED rojo. El brillo es débil: se ve mejor con la luz apagada.",
        "No sirve para alumbrar ni para cargar un celular, porque una papa da muy poca corriente. Sirve para algo mejor: entender cómo funciona cualquier pila. La de tu linterna también tiene dos materiales distintos y una pasta húmeda entre ellos.",
      ],
    },
    {
      title: "Por qué funciona",
      body: [
        "El zinc del clavo suelta electrones con más facilidad que el cobre. El jugo de la papa, que es un poco ácido, permite esa reacción. Si unes los dos metales con un cable, los electrones viajan del zinc al cobre: eso ya es corriente.",
        "La energía no sale de la papa. Sale del zinc, que se gasta poco a poco. La papa solo hace de puente entre los dos metales. Por eso con dos metales iguales no pasa nada.",
        "Cada papa da cerca de 0,85 V. Como viste en Serie y paralelo, en serie los voltajes se suman: cuatro papas dan unos 3,4 V. En paralelo el voltaje no sube.",
      ],
    },
    {
      title: "Qué necesitas",
      body: [
        "Todo se consigue en casa o en una ferretería: 4 papas grandes, 4 clavos galvanizados, medio metro de alambre de cobre grueso, un LED rojo y unos cables delgados.",
        "Si no hay papas grandes, sirven limones. Si no tienes cables con pinza, enrolla alambre delgado bien apretado en cada metal. En la pestaña Piezas está el detalle de cada cosa.",
      ],
    },
    {
      title: "Pasos de armado",
      body: [
        "1. Pide ayuda a una persona adulta para cortar y pelar el alambre de cobre. Necesitas 4 trozos de unos 5 cm.",
        "2. Clava en cada papa un clavo galvanizado y un trozo de cobre, separados unos 3 cm. No deben tocarse dentro de la papa.",
        "3. Une con un cable el cobre de la primera papa con el clavo de la segunda. Sigue igual hasta la cuarta: siempre cobre con clavo.",
        "4. Quedan libres un clavo en una punta y un cobre en la otra. Son el negativo y el positivo de tu pila.",
        "5. Conecta la pata larga del LED al cobre libre y la pata corta al clavo libre. Aquí no hace falta resistencia: las papas dan tan poca corriente que el LED no corre peligro.",
        "6. Apaga la luz o tapa el LED con la mano para ver su brillo.",
      ],
    },
    {
      title: "Cómo probarlo",
      body: [
        "Si tienes un multímetro, mide en voltios cada papa: la punta roja en el cobre y la negra en el clavo. Debe marcar entre 0,7 y 0,9 V. Las cuatro en fila deben pasar de 3 V.",
        "Sin multímetro, el LED es tu medidor. Si enciende, la fila está bien armada.",
      ],
    },
    {
      title: "Si no enciende",
      body: [
        "Dale la vuelta al LED. Como viste en Diodos y LEDs, solo deja pasar la corriente en un sentido.",
        "Revisa la fila: cobre con clavo, cobre con clavo. Una papa conectada al revés resta voltaje en vez de sumar.",
        "Mira que el clavo y el cobre no se toquen dentro de la papa, y que los cables aprieten bien el metal.",
        "Si el brillo sigue muy débil, hierve las papas unos 8 minutos y deja que enfríen. La papa cocida deja pasar mucho mejor la corriente.",
        "No comas las papas que usaste: se quedan con restos de zinc y cobre. Al terminar, lávate las manos.",
      ],
    },
  ],
  quiz: [
    {
      question: "¿De dónde sale la energía de la pila de papas?",
      options: [
        "Del almidón de la papa",
        "Del zinc del clavo, que reacciona y se gasta",
        "Del LED",
      ],
      answer: 1,
      explanation:
        "El zinc suelta electrones y se va gastando. La papa solo hace de puente entre el zinc y el cobre.",
    },
    {
      question: "Conectas 4 papas en paralelo. ¿Cuánto voltaje tienes?",
      options: ["Unos 3,4 V", "Unos 0,85 V", "0 V"],
      answer: 1,
      explanation:
        "En paralelo el voltaje no se suma: queda el de una sola papa. Para sumar voltajes hay que conectar en serie.",
    },
    {
      question: "¿Por qué se usa un LED rojo y no uno azul?",
      options: [
        "Porque el rojo gasta más corriente",
        "Porque el rojo necesita menos voltaje para encender",
        "Porque el azul se quema con las papas",
      ],
      answer: 1,
      explanation:
        "El LED rojo enciende desde unos 1,7 V. El azul pide cerca de 3 V, y con tan poca corriente apenas se vería.",
    },
    {
      question:
        "Clavas dos clavos galvanizados iguales en una papa. ¿Qué mide el multímetro?",
      options: ["Casi 0 V", "0,85 V", "9 V"],
      answer: 0,
      explanation:
        "Con dos metales iguales ninguno empuja más que el otro. El voltaje aparece solo cuando los metales son distintos.",
    },
  ],
};

export default lesson;
