import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "proyecto-piano-de-papas",
  image: "/aprende/models/zumbador.webp",
  thumb: "signal",
  title: "Proyecto: piano de papas",
  subtitle: "Música con cinco papas",
  ready: true,
  intro:
    "Toca un huayno… tocando papas. Cada papa es una tecla: al tocarla, el zumbador suena una nota distinta. El secreto está en tu cuerpo, que deja pasar una corriente pequeñísima, y en el Arduino, que sabe medirla.",
  assembly: "piano",
  widget: "piano",
  widgetHint:
    "Toca las papas con el dedo o con las teclas 1 a 5. Cambia la piel y mueve el umbral para ver cuándo suena.",
  highlights: [
    {
      icon: "trace",
      text: "Cada papa va a una entrada analógica, de A0 a A4",
    },
    {
      icon: "resistor",
      text: "Una resistencia de 1 MΩ mantiene cada entrada cerca de 1023",
    },
    {
      icon: "book",
      text: "Un umbral decide si la lectura bajó lo suficiente para sonar",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "scale",
      prompt: "Toca la escala completa: las papas 1, 2, 3, 4 y 5, en orden.",
      hint: "De izquierda a derecha, sin saltarte ninguna y soltando cada papa antes de tocar la siguiente. Si te equivocas, empieza otra vez desde la papa 1.",
    },
    {
      kind: "flag",
      flag: "tune",
      prompt: "Repite la tonada: papas 4, 5, 4, 3, 2 y 1.",
      hint: "Pulsa «Escuchar tonada» para oírla primero. Los círculos de abajo se pintan con cada nota correcta.",
    },
    {
      kind: "flag",
      flag: "dry-fix",
      prompt:
        "Con piel «Seca» el piano se queda mudo. Ajusta el umbral para que vuelva a sonar.",
      hint: "Toca una papa y mira su lectura. El umbral tiene que quedar un poco por encima de ese número, pero no hasta el tope.",
    },
    {
      kind: "flag",
      flag: "ghost",
      prompt:
        "Sube el umbral hasta que el piano suene solo, sin que nadie lo toque.",
      hint: "Una entrada suelta no marca 1023 exacto: baila un poco. Si el umbral queda por encima de ese baile, el programa cree que hay un dedo.",
    },
  ],
  circuitParts: [
    {
      model: "arduino-uno",
      name: "Arduino Uno",
      summary:
        "Lee las cinco entradas analógicas, de A0 a A4, y decide qué nota suena.",
    },
    {
      name: "Cinco papas",
      summary:
        "Las teclas. Una papa es húmeda y un poco salada por dentro: por eso deja pasar algo de corriente.",
    },
    {
      model: "resistencia",
      name: "Cinco resistencias de 1 MΩ",
      summary:
        "Una por papa, entre la entrada y 5 V. Mantienen la lectura arriba mientras nadie toca. Sus colores: marrón, negro y verde.",
    },
    {
      model: "zumbador",
      name: "Zumbador",
      summary: "Convierte en sonido la vibración del pin 8.",
    },
    {
      name: "Cable de tierra",
      summary:
        "Un cable largo que sale de GND. Lo sujetas con la otra mano: sin él, el circuito no se cierra.",
    },
    {
      name: "Umbral",
      summary:
        "El número que separa «tocada» de «suelta». Hay que ajustarlo para cada persona.",
    },
  ],
  sections: [
    {
      title: "Qué vas a construir",
      body: [
        "Un piano de cinco teclas, y cada tecla es una papa. Con una mano sujetas un cable. Con la otra tocas las papas, y el zumbador suena una nota distinta por cada una.",
        "Las cinco notas son La, Do, Re, Mi y Sol. Juntas forman una escala pentatónica, que quiere decir «de cinco notas». Muchos huaynos y otras melodías de los Andes se tocan con escalas así. Por eso, toques lo que toques, sonará un poco a música de la sierra.",
      ],
    },
    {
      title: "Cómo funciona",
      body: [
        "Cada papa está unida a una entrada analógica. Esa misma entrada está unida a 5 V por una resistencia muy grande, de 1 MΩ. Mientras nadie toca, la entrada queda en casi 5 V y analogRead() devuelve un número cerca de 1023.",
        "Con la otra mano sujetas un cable que viene de GND. Cuando tocas una papa, el circuito se cierra a través de ti: de la entrada a la papa, de la papa a tu cuerpo y de tu cuerpo a GND. La lectura baja.",
        "Tu cuerpo y la resistencia de 1 MΩ forman un divisor de voltaje, como el de la lección «Divisor de voltaje». Cuanta menos resistencia pone tu piel, más baja la lectura.",
        "¿Es peligroso? No. La resistencia de 1 MΩ deja pasar, como máximo, 5 millonésimas de amperio: no se siente nada. Eso sí, el Arduino se alimenta solo por USB o con pilas. Nunca del enchufe de la pared.",
      ],
    },
    {
      title: "Qué necesitas",
      body: [
        "Un Arduino Uno con su cable USB, una protoboard, 5 papas, 5 resistencias de 1 MΩ, un zumbador, 6 cables largos y unos cables puente.",
        "Si no tienes resistencias de 1 MΩ, sirven otras grandes, de 470 kΩ para arriba. Las cinco deben ser iguales. En lugar de papas puedes usar ocas, ollucos o limones: cualquier cosa húmeda.",
        "Para el cable de tierra, amarra la punta pelada a una cuchara de metal: se sujeta mejor. Pide ayuda a una persona adulta para cortar y pelar los cables.",
        "Las papas que uses ya no se comen. Cuando termines, échalas al compost o entiérralas.",
      ],
    },
    {
      title: "Pasos de armado",
      body: [
        "Arma todo con el Arduino desconectado. Conéctalo recién al final.",
        "1. Une el pin 5V del Arduino con el riel + de la protoboard, y el pin GND con el riel −.",
        "2. Pon una resistencia de 1 MΩ entre el riel + y una tira libre. Desde esa tira, lleva un cable puente al pin A0.",
        "3. Desde la misma tira, lleva un cable largo hasta la primera papa y clava en ella la punta pelada.",
        "4. Repite los pasos 2 y 3 con las otras cuatro papas, en los pines A1, A2, A3 y A4. Cada papa necesita su propia tira y su propia resistencia.",
        "5. Conecta el zumbador: la pata marcada con + va al pin 8 y la otra al riel −.",
        "6. Conecta un cable largo al riel −. Es el cable de tierra: lo sujetarás con la mano que no toca las papas.",
        "7. Separa las papas para que no se toquen entre sí y conecta el USB.",
      ],
    },
    {
      title: "El programa, línea por línea",
      body: [
        "Línea 1: la lista nota guarda las cinco frecuencias, en hercios: La, Do, Re, Mi y Sol.",
        "Línea 2: UMBRAL es el límite. Una lectura por debajo de él significa «alguien está tocando».",
        "Líneas 4 a 7: el programa empieza suponiendo que nadie toca, y por eso papa vale -1. Luego revisa las cinco entradas, de la última a la primera. analogRead(A0 + i) lee la entrada número i. Si la lectura está por debajo del umbral, anota esa papa.",
        "Líneas 8 y 9: si hay una papa tocada, tone(8, nota[papa]) hace sonar su nota. Si no hay ninguna, noTone(8) calla el zumbador.",
        "tone(pin, frecuencia) hace vibrar un pin esa cantidad de veces por segundo, y el zumbador convierte la vibración en sonido. Lo aprenderás a fondo en «Sonidos y pantallas».",
        "Este piano toca una sola nota a la vez. Si tocas dos papas, gana la de número más bajo, porque es la última que el programa revisa.",
        "El programa completo lleva además un setup() vacío: void setup() {}. No hay nada que preparar, porque las entradas analógicas ya vienen listas y tone() prepara sola el pin 8.",
      ],
    },
    {
      title: "Cómo probarlo y ajustarlo",
      body: [
        "Lo primero es conocer tus números. Agrega Serial.begin(9600) en setup() y Serial.println(analogRead(A0)) en loop(). Sube el programa y abre el monitor serie.",
        "Mira la lectura sin tocar la papa: estará cerca de 1023. Ahora sujeta el cable de tierra y tócala: bajará. Cuánto baja depende de tu piel y de la papa. Con dedos húmedos puede llegar a 300. Con dedos secos puede quedarse en 900.",
        "Elige un umbral a medio camino entre los dos números. Si sin tocar lees 1015 y tocando lees 700, un buen umbral es 850. Cada persona puede necesitar un umbral distinto. Es normal: así se ajustan los sensores de verdad.",
      ],
    },
    {
      title: "Si no funciona",
      body: [
        "No suena nunca: ¿estás sujetando el cable de tierra? Si lo sujetas y sigue mudo, tu lectura no baja lo suficiente. Sube el umbral, moja un poco tus dedos o aprieta más la cuchara.",
        "Suena solo: el umbral está demasiado alto, o alguna papa quedó sin su resistencia de 1 MΩ. Una entrada al aire lee cualquier cosa.",
        "Suena la papa vecina: con resistencias tan grandes, a veces una lectura se contagia de la anterior. Un truco de ingeniería: lee cada entrada dos veces seguidas y usa solo la segunda.",
        "Suena muy bajito: es normal en los zumbadores pequeños. Ponlo sobre una caja o una lata vacía para que se oiga más.",
      ],
    },
  ],
  quiz: [
    {
      question: "¿Por qué baja la lectura cuando tocas una papa?",
      options: [
        "Porque la papa se calienta",
        "Porque tu cuerpo cierra el circuito hacia GND",
        "Porque la papa da electricidad, como una pila",
      ],
      answer: 1,
      explanation:
        "Tu cuerpo une la papa con el cable de tierra. La entrada, que estaba cerca de 5 V, baja.",
    },
    {
      question:
        "Con dedos secos tu lectura al tocar es 880, y el umbral es 800. ¿Qué pasa?",
      options: [
        "No suena: 880 no está por debajo de 800",
        "Suena más agudo",
        "Suena más fuerte",
      ],
      answer: 0,
      explanation:
        "El programa solo toca la nota si la lectura es menor que el umbral. Hay que subir el umbral, por ejemplo a 950.",
    },
    {
      question: "Pones el umbral en 1020. ¿Qué puede pasar?",
      options: [
        "El piano no suena nunca",
        "Las notas suenan más graves",
        "El piano suena solo, aunque nadie lo toque",
      ],
      answer: 2,
      explanation:
        "Una entrada suelta baila entre 1000 y 1023. Con un umbral tan alto, ese baile parece un dedo.",
    },
    {
      question: "¿Qué es una escala pentatónica?",
      options: [
        "Una escala de cinco notas",
        "Una escala que solo tiene notas graves",
        "Una escala que solo se puede tocar con zumbador",
      ],
      answer: 0,
      explanation:
        "«Penta» quiere decir cinco. Muchas melodías andinas usan escalas de cinco notas.",
    },
  ],
};

export default lesson;
