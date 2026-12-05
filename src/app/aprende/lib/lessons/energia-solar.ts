import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "energia-solar",
  image: "/aprende/models/panel-solar.webp",
  thumb: "energy",
  title: "Energía solar y baterías",
  subtitle: "Electrónica lejos del enchufe",
  ready: true,
  intro:
    "En la chacra, en el corral o junto al reservorio no hay enchufes. Pero en la sierra sobra otra cosa: sol. Con un panel pequeño y una batería, tu proyecto puede trabajar solo, de día y de noche.",
  widget: "solar",
  widgetHint:
    "Elige qué vas a alimentar y cuántas horas de noche. Mira si el sol del día alcanza para pagar el consumo.",
  highlights: [
    {
      icon: "bolt",
      text: "El panel solo da energía con sol; la batería la guarda para la noche",
    },
    { icon: "book", text: "La cuenta clave: mAh = mA × horas" },
    {
      icon: "flame",
      text: "Una batería dura más años si nunca la vacías del todo",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "day-ok",
      prompt: "Deja pasar un día soleado completo sin que la batería se agote.",
      hint: "Con el Arduino y 8 horas de noche alcanza. Solo espera a que el día termine.",
    },
    {
      kind: "flag",
      flag: "blackout",
      prompt:
        "Ahora agota la batería: elige un consumo y unas horas que el panel no pueda pagar.",
      hint: "La bomba gasta 300 mA. Ponla a trabajar muchas horas.",
    },
    {
      kind: "flag",
      flag: "pump-ok",
      prompt: "Haz trabajar la bomba 4 horas o más de noche sin que se apague.",
      hint: "Haz la cuenta antes: 300 mA × horas no debe pasar de lo que hay en la batería al anochecer.",
    },
    {
      kind: "flag",
      flag: "cloudy-balance",
      prompt:
        "Día nublado con el Arduino: termina el día con la batería igual o más llena que al empezar.",
      hint: "Con nubes entra más o menos la tercera parte. Baja las horas hasta que lo que sale sea menos que lo que entra.",
    },
  ],
  circuitParts: [
    {
      model: "panel-solar",
      name: "Panel solar pequeño",
      summary:
        "Convierte la luz del sol en electricidad. Uno de 6 V y cerca de 1 W entrega hasta unos 200 mA a pleno sol, y nada de noche.",
    },
    {
      name: "Módulo de carga",
      summary:
        "Una plaquita que va entre el panel y la batería. Deja de cargar cuando la batería está llena y la protege para que no se vacíe del todo.",
    },
    {
      name: "Batería recargable",
      summary:
        "El depósito de energía. Su tamaño se mide en mAh: una de 2000 mAh puede dar 100 mA durante 20 horas.",
    },
    {
      model: "arduino-uno",
      name: "El consumo",
      summary:
        "Todo lo que gasta energía: el Arduino, los sensores, un LED, una bomba. Se mide en mA. Cuanto más gasta, más rápido vacía la batería.",
    },
  ],
  sections: [
    {
      title: "El sol como enchufe",
      body: [
        "Un panel solar convierte la luz en electricidad. No tiene piezas que se muevan ni hace ruido. Mientras le dé el sol, entrega corriente: mucha al mediodía, poca al amanecer y nada de noche.",
        "En la sierra el sol rinde más que en la costa. El aire es más delgado y limpio, hay menos neblina y el cielo pasa muchos meses despejado. Por eso un panel pequeño, bien orientado hacia el sol del mediodía, da bastante energía.",
      ],
    },
    {
      title: "La batería es el depósito",
      body: [
        "Como el sol se va cada tarde, hace falta guardar energía. La batería recargable es como un reservorio de agua: de día se llena y de noche se gasta.",
        "El tamaño de ese reservorio se mide en miliamperios hora, mAh. Una batería de 2000 mAh puede dar 2000 mA durante 1 hora, 200 mA durante 10 horas o 20 mA durante 100 horas.",
      ],
    },
    {
      title: "La cuenta que hay que hacer",
      body: [
        "Lo que sale: multiplica el consumo por las horas de uso. Un Arduino con sensores gasta unos 60 mA. En 8 horas de noche son 60 × 8 = 480 mAh. Lo que entra: un panel de 200 mA no da 200 mA todo el día. En un día soleado junta unos 1500 mAh, y en uno nublado apenas la tercera parte.",
        "Si entra más de lo que sale, el proyecto puede funcionar todos los días. Si sale más de lo que entra, tarde o temprano se apaga. En la vida real siempre se pierde un poco en el camino, así que deja margen: que entre bastante más de lo que sale.",
      ],
    },
    {
      title: "Cuida tu batería",
      body: [
        "A las baterías no les gusta quedarse vacías ni cargarse de más: se malogran y duran pocos años. Por eso nunca se conecta el panel directo a la batería. En medio va un módulo de carga, que corta cuando está llena y apaga el consumo antes de que se vacíe.",
        "Todo esto trabaja con voltajes bajos, de 4 a 6 V, que no dan descarga. Pero una batería maltratada puede calentarse mucho: no la golpees, no la perfores y nunca juntes sus dos polos con un cable. Pide a un adulto que te ayude a conectarla.",
      ],
    },
  ],
  quiz: [
    {
      question:
        "Una batería de 2000 mAh alimenta un circuito que gasta 100 mA. ¿Cuánto dura, más o menos?",
      options: ["2 horas", "20 horas", "200 horas"],
      answer: 1,
      explanation:
        "2000 mAh ÷ 100 mA = 20 horas. Los mAh se dividen entre el consumo en mA.",
    },
    {
      question: "¿Qué pasa con el panel en un día muy nublado?",
      options: [
        "Da la misma energía que con sol",
        "Da mucha menos energía",
        "Se malogra",
      ],
      answer: 1,
      explanation:
        "Con nubes llega menos luz, así que el panel entrega mucha menos corriente. Por eso se calcula con margen.",
    },
    {
      question: "¿Para qué sirve el módulo de carga?",
      options: [
        "Para que el panel dé más voltaje",
        "Para proteger la batería: corta cuando está llena y antes de que se vacíe",
        "Para que la batería pese menos",
      ],
      answer: 1,
      explanation:
        "El módulo cuida la batería. Sin él puede cargarse de más o vaciarse del todo, y se malogra.",
    },
  ],
};

export default lesson;
