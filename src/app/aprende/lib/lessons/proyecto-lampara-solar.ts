import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "proyecto-lampara-solar",
  image: "/aprende/models/panel-solar.webp",
  thumb: "energy",
  title: "Proyecto: lámpara solar para estudiar",
  subtitle: "Sol de día, luz para leer de noche",
  ready: true,
  intro:
    "En muchas casas de la sierra la luz se corta o todavía no llega. Pero sol hay de sobra. En este proyecto armas una lámpara que guarda el sol del día en una batería y lo devuelve de noche, justo sobre tu cuaderno. Antes de comprar nada, diseña la tuya en el simulador.",
  assembly: "lampara",
  widget: "lamp",
  widgetHint:
    "La semana corre sola: de día carga y de noche alumbra. La línea verde es la batería. Toca los días para cambiar el clima y prueba con más o menos LEDs, horas de estudio y lugares para el panel.",
  highlights: [
    {
      icon: "bolt",
      text: "Un panel pequeño de 6 V carga la batería durante el día",
    },
    {
      icon: "flame",
      text: "Una batería de litio nunca se carga sin su módulo de protección",
    },
    {
      icon: "book",
      text: "La cuenta: lo que entra de día contra lo que sale de noche",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "shade-fail",
      prompt:
        "El lugar del panel importa. Pon 5 días de sol, 6 LEDs fuertes y 4 horas. Con el panel en el techo aguanta. Pásalo a la ventana y mira qué noche se apaga.",
      hint: "Toca cada día hasta que todos tengan sol. En la ventana el sol le da pocas horas: entra menos de la mitad y cada noche la batería baja un poco más.",
    },
    {
      kind: "flag",
      flag: "week-ok",
      prompt:
        "Logra una semana completa: 3 horas o más de estudio cada noche, con luz suficiente para leer y sin que la lámpara se apague.",
      hint: "Sube el panel al techo. Para leer bien hacen falta 60 mA de LEDs: 3 fuertes o 6 suaves. Más LEDs dan más luz, pero vacían la batería más rápido.",
    },
    {
      kind: "flag",
      flag: "balance",
      prompt:
        "Una lámpara para todo el año: en una semana con un día nublado y uno de lluvia, estudia 3 horas cada noche y termina con la batería igual o más llena que al empezar.",
      hint: "La batería empieza en 25 %. Suma lo que entra en los 5 días y repártelo entre las 5 noches. Si cada noche sale menos que eso, la batería no baja.",
    },
    {
      kind: "flag",
      flag: "rain-3",
      prompt:
        "Empieza la semana con lluvia: pon lluvia en los días 1, 2 y 3, y aun así estudia 3 horas cada noche con luz suficiente.",
      hint: "La batería empieza con 500 mAh y con lluvia entran apenas 60 mAh al día. Son unos 680 mAh para tres noches. Usa solo la luz justa para leer.",
    },
  ],
  circuitParts: [
    {
      model: "panel-solar",
      name: "Panel solar pequeño de 6 V",
      summary:
        "Del tamaño de una mano. Da hasta 100 mA a pleno sol. No uses paneles de 9 o 12 V: queman el módulo de carga.",
    },
    {
      name: "Batería recargable con su módulo de carga",
      summary:
        "Una batería de litio 18650 y un módulo TP4056 con protección. El módulo deja de cargar cuando está llena y la desconecta antes de que se vacíe del todo.",
    },
    {
      model: "led",
      name: "LEDs blancos",
      summary:
        "De 3 a 6. Cada uno alumbra con unos 20 mA. Van en paralelo, cada uno con su propia resistencia.",
    },
    {
      model: "resistencia",
      name: "Resistencias",
      summary:
        "Una de 56 Ω por cada LED y una de 4,7 kΩ para el sensor de luz.",
    },
    {
      model: "ldr",
      name: "Sensor de luz (LDR)",
      summary:
        "Avisa cuando hay luz de día. Así la lámpara no se queda encendida por descuido.",
    },
    {
      model: "transistor",
      name: "Transistor NPN",
      summary:
        "Un 2N2222 o un S8050. Es el interruptor que el LDR maneja: deja encender los LEDs solo cuando oscurece.",
    },
    {
      name: "Interruptor",
      summary:
        "Para apagar la lámpara cuando terminas la tarea. Así la batería guarda energía para mañana.",
    },
  ],
  sections: [
    {
      title: "Qué vas a construir",
      body: [
        "Una lámpara de mesa que no necesita enchufe. De día, un panel pequeño en el techo carga una batería. De noche, la batería enciende unos LEDs blancos sobre tu cuaderno. Un interruptor la apaga cuando terminas.",
        "No lleva Arduino. Un Arduino gasta unos 50 mA todo el tiempo, más que dos LEDs encendidos. Aquí basta un transistor, y toda la energía se va en dar luz.",
        "Usarás la cuenta de Energía solar y baterías: lo que entra de día contra lo que sale de noche. Y el sensor de luz con transistor del proyecto Luz de noche automática.",
      ],
    },
    {
      title: "Cómo funciona",
      body: [
        "El panel de 6 V entrega su corriente al módulo de carga, y el módulo la pasa a la batería con cuidado. De la batería sale la energía hacia los LEDs.",
        "Cada LED blanco necesita unos 3 V y lleva su propia resistencia de 56 Ω, como viste en Diodos y LEDs. Con la batería llena pasan unos 20 mA por cada LED. Cuando la batería baja, pasa un poco menos y alumbran algo menos.",
        "Entre los LEDs y el negativo va un transistor que hace de interruptor. Lo maneja un divisor de voltaje con un LDR, igual que en la luz de noche: con buena luz de día el transistor corta, y cuando oscurece deja pasar. Si olvidas la lámpara encendida, de día no gasta.",
        "Para tener un brillo suave se pone una resistencia más en el camino de todos los LEDs, de 10 Ω si son 6 LEDs o de 22 Ω si son 3, y un segundo interruptor que la salta. Con esa resistencia en el camino pasa cerca de la mitad de la corriente.",
      ],
    },
    {
      title: "La batería se respeta",
      body: [
        "Una batería de litio guarda mucha energía en poco espacio. Por eso hay que tratarla con respeto. Si se carga de más, se hincha, se calienta y puede prenderse fuego. Si se vacía del todo, se malogra para siempre.",
        "El módulo TP4056 con protección cuida las dos cosas. Deja de cargar cuando la batería llega a 4,2 V y la desconecta si baja demasiado o si hay un corto. Se reconoce porque tiene dos salidas marcadas OUT+ y OUT−. Por eso una batería de litio nunca se conecta directo al panel: siempre va con su módulo.",
        "Reglas que no se rompen: no la perfores ni la golpees, no juntes sus dos polos, no la dejes al sol ni cerca del fuego, y cárgala donde puedas verla. Si está hinchada, abollada o huele raro, no la uses. Trabaja con una persona adulta.",
        "Hay una opción más sencilla y más tranquila: tres pilas recargables AA de NiMH en un portapilas. Juntas dan 3,6 V. Aguantan sin módulo la carga lenta de este panel pequeño: basta un diodo 1N5819 entre el panel y las pilas, con la raya hacia las pilas, para que de noche la energía no se regrese al panel. Guardan un poco menos, pero perdonan los errores.",
      ],
    },
    {
      title: "La cuenta de la luz",
      body: [
        "Lo que sale: cada LED fuerte gasta 20 mA. Tres LEDs son 60 mA. En 3 horas de tarea son 60 × 3 = 180 mAh.",
        "Lo que entra: el panel da 100 mA solo al mediodía, con el sol de frente. Sumando todo el día, un día despejado de la sierra vale como 6 horas de sol fuerte: 100 × 6 = 600 mAh. Un día nublado deja cerca de la tercera parte, y uno de lluvia apenas la décima parte.",
        "Con sol sobra. Pero la cuenta hay que hacerla para la semana mala, no para la buena. La batería es la reserva para los días de lluvia: una de 2000 mAh aguanta varias noches sin sol si no malgastas luz.",
        "Para leer no hace falta alumbrar todo el cuarto. Tres LEDs fuertes a unos 25 cm del cuaderno dan una luz parecida a la de una linterna solar pequeña. Con menos, la vista se cansa.",
      ],
    },
    {
      title: "Qué necesitas",
      body: [
        "Un panel solar de 6 V y 100 mA, una batería de litio 18650 con su portapila, un módulo TP4056 con protección, de 3 a 6 LEDs blancos, una resistencia de 56 Ω por cada LED, un LDR, una resistencia de 4,7 kΩ, un transistor NPN, un interruptor y cables. En la pestaña Piezas está el detalle de cada cosa.",
        "El panel, el LDR y los LEDs se pueden rescatar de lámparas solares de jardín malogradas. Si tu panel es más chico, la cuenta cambia: mira cuántos mA dice su etiqueta. No uses baterías sacadas de aparatos viejos sin que las revise una persona adulta que sepa.",
        "La pantalla puede ser un frasco de vidrio o media botella de plástico. Forra la parte de arriba por dentro con papel de aluminio o con el lado brillante de una bolsa de galletas: rebota la luz hacia el cuaderno. Un alambre grueso o un palo hacen de pie.",
        "Sella con silicona los bordes del panel y la salida de sus cables, para que no entre la lluvia. El módulo y la batería van dentro de la casa, en una cajita seca.",
      ],
    },
    {
      title: "Pasos de armado",
      body: [
        "Arma todo sin la batería. La batería entra al final.",
        "1. Une los LEDs en paralelo. Cada pata larga lleva su resistencia de 56 Ω, y los extremos libres de las resistencias van juntos. Todas las patas cortas van juntas.",
        "2. Lleva el grupo de resistencias a un lado del interruptor. El otro lado del interruptor va a OUT+ del módulo.",
        "3. Lleva las patas cortas de los LEDs al colector del transistor. El emisor va a OUT−.",
        "4. Pon la resistencia de 4,7 kΩ entre el interruptor, del lado de los LEDs, y la base del transistor. Pon el LDR entre la base y OUT−.",
        "5. Conecta el portapila al módulo: positivo a B+ y negativo a B−. Míralo dos veces: al revés, el módulo se quema.",
        "6. Conecta el panel: cable positivo a IN+ y negativo a IN−. Usa un cable largo de dos hilos para llegar del techo a la mesa.",
        "7. Sujeta los LEDs dentro de la pantalla, mirando hacia abajo. El LDR queda fuera de la pantalla, mirando hacia la ventana, para que no le caiga la luz de la propia lámpara.",
        "8. Pide a una persona adulta que revise las conexiones. Recién entonces pon la batería en el portapila, con el positivo hacia el lado marcado +.",
        "9. Sube el panel al techo o a un muro donde le dé el sol todo el día. Inclínalo un poco hacia el norte: en el Perú el sol pasa por ese lado del cielo casi todo el año.",
      ],
    },
    {
      title: "Cómo probarla",
      body: [
        "Con el interruptor encendido, tapa el LDR con la mano: los LEDs deben encender. Destápalo junto a una ventana con sol: deben apagarse.",
        "Pon el panel al sol. En el módulo se enciende una lucecita roja mientras carga, y una azul o verde cuando la batería está llena.",
        "La primera vez deja cargar un día entero de sol antes de usarla. Esa noche mide cuántas horas alumbra y compara con tu cuenta.",
        "Si tienes multímetro, mide la batería como aprendiste en El multímetro: llena marca cerca de 4,2 V y casi vacía, unos 3,3 V.",
      ],
    },
    {
      title: "Si no funciona",
      body: [
        "Si nunca enciende, revisa que los LEDs no estén al revés y que el LDR quede a oscuras. Mide la batería: si marca menos de 3 V, está descargada y el módulo la desconectó. Ponla a cargar al sol.",
        "Si no se apaga de día, al LDR le falta luz. Sácalo de la pantalla y apúntalo a la ventana. En un cuarto muy oscuro es normal que la lámpara encienda de día.",
        "Si parpadea o alumbra a medias, la luz de los LEDs le está cayendo al LDR. Aléjalo o ponle un tubito de cartulina negra.",
        "Si con más de 4 LEDs alumbran poco, cambia la resistencia de 4,7 kΩ por una de 2,2 kΩ: el transistor necesita más corriente en la base para dejar pasar tanta.",
        "Si no carga, mira la lucecita del módulo con el panel a pleno sol. Si no enciende, revisa los cables del panel y que el positivo y el negativo no estén cambiados. Limpia el polvo del panel con un trapo húmedo.",
        "Si alumbra pocas horas, haz la cuenta otra vez. Tal vez el panel está en sombra parte del día, hay muchos LEDs o la batería es vieja y ya guarda poco.",
        "Si la batería o el módulo se calientan tanto que no puedes tocarlos, desconecta el panel y saca la batería con cuidado. No la vuelvas a usar hasta que una persona adulta la revise.",
      ],
    },
  ],
  quiz: [
    {
      question:
        "¿Por qué una batería de litio nunca se carga sin su módulo de protección?",
      options: [
        "Porque sin módulo alumbra menos",
        "Porque si se carga de más puede calentarse y prenderse fuego",
        "Porque el módulo hace que el panel dé más corriente",
      ],
      answer: 1,
      explanation:
        "El módulo corta la carga cuando la batería está llena y la desconecta si se vacía demasiado. Sin él, la batería se daña y puede ser peligrosa.",
    },
    {
      question:
        "Tu lámpara tiene 4 LEDs de 20 mA y estudias 3 horas. ¿Cuánto gasta cada noche?",
      options: ["60 mAh", "80 mAh", "240 mAh"],
      answer: 2,
      explanation:
        "Los 4 LEDs juntos gastan 4 × 20 = 80 mA. En 3 horas son 80 × 3 = 240 mAh.",
    },
    {
      question:
        "Van tres días de lluvia y la lámpara se apaga temprano. ¿Qué conviene hacer?",
      options: [
        "Usar el brillo suave o menos LEDs hasta que vuelva el sol",
        "Poner más LEDs para aprovechar",
        "Tapar el panel para que descanse",
      ],
      answer: 0,
      explanation:
        "Con lluvia entra muy poca energía. Si gastas menos cada noche, la reserva de la batería alcanza hasta que salga el sol.",
    },
    {
      question: "¿Dónde junta más energía el panel?",
      options: [
        "Detrás de la ventana, para que no se moje",
        "Echado boca abajo, para que no se empolve",
        "En el techo, sin sombras, inclinado hacia el norte",
      ],
      answer: 2,
      explanation:
        "El panel rinde cuando el sol le da de frente todo el día. En el Perú el sol pasa por el norte del cielo casi todo el año.",
    },
  ],
};

export default lesson;
