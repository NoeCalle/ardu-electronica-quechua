import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "proyecto-luz-de-noche",
  image: "/aprende/models/led.webp",
  thumb: "led",
  title: "Proyecto: luz de noche automática",
  subtitle: "Una lámpara que se enciende sola al oscurecer",
  ready: true,
  intro:
    "Vas a armar una lámpara que nadie tiene que prender. Cuando el sol se va, un sensor de luz lo nota y un transistor enciende el LED. Cuando amanece, se apaga sola. No lleva Arduino ni programa: solo cinco piezas y una pila.",
  assembly: "noche",
  widget: "nightlight",
  widgetHint:
    "Elige dónde pones la lámpara y coloca el LDR en su sitio. Luego gira la perilla y mueve la hora para recorrer el día. Las barras naranjas muestran cuándo alumbra, y arriba ves cuántas noches dura la pila.",
  highlights: [
    {
      icon: "trace",
      text: "El LDR va abajo en el divisor: al oscurecer, el voltaje del medio sube",
    },
    {
      icon: "bolt",
      text: "El transistor enciende el LED cuando el divisor pasa de 0,7 V",
    },
    {
      icon: "resistor",
      text: "La perilla R1 elige a qué hora del atardecer se enciende la lámpara",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "wired",
      prompt:
        "Arma bien el divisor: la lámpara debe estar apagada a mediodía y encendida a medianoche.",
      hint: "Mira qué pasa con el LDR arriba. Después elige «LDR abajo»: a oscuras el LDR crece y el voltaje del medio sube.",
    },
    {
      kind: "flag",
      flag: "dusk",
      prompt:
        "En la ventana, ajusta la perilla para que la lámpara no se encienda antes de las 18:00.",
      hint: "Sube la perilla R1 hasta 380 kΩ o más. Las barras naranjas no deben empezar antes de las 18:00.",
    },
    {
      kind: "flag",
      flag: "room",
      prompt:
        "Lleva la lámpara al cuarto. Debe apagarse sola cuando prenden el foco, a las 20:00, y volver a alumbrar a las 22:00.",
      hint: "El cuarto es más oscuro que la ventana. Si la lámpara alumbra a mediodía, sube la perilla hasta 310 kΩ o más.",
    },
    {
      kind: "flag",
      flag: "nights",
      prompt:
        "En el corral no hay enchufe. Consigue que la pila dure 12 noches o más.",
      hint: "Menos corriente en el LED, más noches. Prueba la resistencia de 2,2 kΩ o sube la perilla. El LED brilla menos, pero dura más.",
    },
  ],
  circuitParts: [
    {
      model: "ldr",
      name: "Sensor de luz (LDR)",
      summary:
        "El ojo de la lámpara. Con luz deja pasar la corriente; a oscuras casi no. No tiene lado: va en cualquier sentido.",
    },
    {
      model: "transistor",
      name: "Transistor NPN",
      summary:
        "El interruptor. Sirve un 2N2222 o un BC547. Recibe un poquito de corriente en la base y enciende el LED.",
    },
    {
      model: "led",
      name: "LED",
      summary:
        "La lámpara. Uno amarillo o rojo gasta poco. Uno blanco alumbra más. La pata larga es el positivo.",
    },
    {
      model: "resistencia",
      name: "Resistencias de 10 kΩ y 470 Ω",
      summary:
        "La de 10 kΩ va junto a la perilla y cuida la base del transistor. La de 470 Ω protege al LED. Ten a mano una de 1 kΩ y otra de 2,2 kΩ para ahorrar pila.",
    },
    {
      model: "potenciometro",
      name: "Potenciómetro de 1 MΩ",
      summary:
        "La perilla de ajuste. Con la resistencia de 10 kΩ forma R1. Al girarla eliges con cuánta oscuridad se enciende la lámpara.",
    },
    {
      model: "bateria-9v",
      name: "Pila de 9 V",
      summary:
        "Da la energía. De día casi no se gasta. De noche dura entre 5 y 15 noches, según cuánto brille el LED.",
    },
    {
      model: "protoboard",
      name: "Protoboard y cables",
      summary:
        "Para armar sin soldar. Los rieles rojo y azul de los bordes reparten el positivo y el negativo de la pila.",
    },
  ],
  sections: [
    {
      title: "Qué vas a construir",
      body: [
        "Una luz de noche automática. De día está apagada y casi no gasta pila. Cuando oscurece se enciende sola, y al amanecer se vuelve a apagar.",
        "Sirve junto a la cama, en el pasillo o al lado de la puerta. También en el corral, para ver a los cuyes o a las alpacas sin dejar una linterna prendida todo el día.",
        "No vas a programar nada. Usarás dos ideas que ya conoces: el divisor de voltaje y el transistor.",
      ],
    },
    {
      title: "Cómo funciona",
      body: [
        "En la lección El divisor de voltaje viste que dos resistencias en serie se reparten el voltaje de la pila. Aquí una de las dos es el LDR, que cambia con la luz.",
        "Arriba, pegada al positivo, va R1: la resistencia de 10 kΩ más la perilla. Abajo, pegado al negativo, va el LDR. El punto del medio va a la base del transistor.",
        "De día el LDR es pequeño, de unos cientos de ohmios. Casi todo el voltaje se queda en R1 y al medio llegan pocas centésimas de voltio. El transistor no conduce y el LED está apagado.",
        "Al oscurecer el LDR crece hasta cientos de miles de ohmios. El voltaje del medio sube. Cuando pasa de 0,7 V, entra corriente a la base y, como viste en Transistores, el transistor enciende el LED.",
        "Si pones el LDR arriba y R1 abajo, todo sale al revés: la lámpara alumbra de día y se apaga de noche. Por eso importa quién va arriba y quién va abajo.",
      ],
    },
    {
      title: "Qué necesitas",
      body: [
        "Un LDR, un transistor NPN, un LED, una resistencia de 10 kΩ, otra de 470 Ω, un potenciómetro de 1 MΩ, una pila de 9 V con su broche, una protoboard y cables.",
        "Si no tienes potenciómetro, usa en su lugar una resistencia fija de 470 kΩ. Funciona bien en una ventana, aunque ya no podrás ajustar la hora.",
        "El LDR se puede rescatar de una lámpara solar de jardín malograda. Cuatro pilas AA en un portapilas dan 6 V y también sirven: duran más que la pila de 9 V.",
        "Si no tienes protoboard, une las patas enrollando los cables y cubre cada unión con cinta aislante. En la pestaña Piezas está el detalle de cada cosa.",
      ],
    },
    {
      title: "Pasos de armado",
      body: [
        "Trabaja con la pila desconectada. En La protoboard viste que cada tira de cinco huecos está unida por dentro. Aquí las llamamos filas y las contamos con los números impresos en la protoboard. Los rieles largos de los bordes reparten el positivo y el negativo.",
        "1. Pon el transistor con la cara plana hacia ti: una pata en la fila 10, otra en la 11 y otra en la 12. En el 2N2222 quedan así: emisor en la 10, base en la 11 y colector en la 12. En el BC547 el emisor y el colector van al revés.",
        "2. Lleva un cable desde la fila del emisor hasta el riel azul, que será el negativo.",
        "3. Pon la pata corta del LED en la fila del colector y la pata larga en la fila 16. Une la fila 16 con el riel rojo usando la resistencia de 470 Ω.",
        "4. Pon el LDR con una pata en la fila de la base y la otra en el riel azul. Este es el LDR abajo.",
        "5. Pon el potenciómetro con sus tres patas en las filas 20, 21 y 22. Une la fila 20 con el riel rojo usando la resistencia de 10 kΩ.",
        "6. Lleva un cable desde la fila 21, la pata del medio del potenciómetro, hasta la fila de la base. La pata de la fila 22 queda libre.",
        "7. Revisa todo con calma. Al final conecta el broche de la pila: cable rojo al riel rojo y cable negro al riel azul.",
        "Pide ayuda a una persona adulta si hay que cortar o pelar cables.",
      ],
    },
    {
      title: "Cómo probarlo y ajustarlo",
      body: [
        "Con buena luz en la mesa, gira la perilla hasta que el LED quede apagado. Si no se apaga, acércate a una ventana. Ahora tapa el LDR con la mano: el LED debe encender. Destápalo y debe apagarse. Si pasa eso, tu lámpara funciona.",
        "Para ajustar la hora, espera al atardecer. Cuando haya la poca luz con la que quieres que alumbre, gira la perilla despacio hasta que el LED apenas encienda. Listo: mañana se encenderá a esa misma hora.",
        "Más resistencia en la perilla hace que la lámpara espere a que esté más oscuro. Menos resistencia hace que se encienda más temprano.",
        "Esta lámpara no se enciende de golpe. Mientras oscurece, el LED va subiendo de brillo poco a poco. Es normal en un circuito tan sencillo.",
      ],
    },
    {
      title: "Dónde ponerla y cuánto dura la pila",
      body: [
        "El LDR debe mirar hacia la luz del día, por ejemplo hacia la ventana. No lo apuntes al LED de la propia lámpara: si su luz le cae encima, el LDR cree que es de día y la lámpara alumbra a medias.",
        "En un cuarto oscuro hay menos luz que afuera, así que necesitas más perilla para que no alumbre de día. Y si alguien prende el foco, la lámpara se apaga sola. Eso es bueno: no gasta cuando no hace falta.",
        "La pila de 9 V guarda poca energía. Con el LED a 4 mA durante 12 horas, dura unas 10 noches. Con más corriente brilla más, pero se acaba antes.",
        "Hay dos formas de ahorrar. Una resistencia más grande para el LED, de 1 kΩ o 2,2 kΩ, le pone un tope a la corriente. Y más perilla manda menos corriente a la base. En el simulador puedes probar las dos.",
      ],
    },
    {
      title: "Si no funciona",
      body: [
        "Si el LED nunca enciende, revisa que no esté al revés: la pata larga va hacia la resistencia de 470 Ω. Revisa también las patas del transistor. Prueba con una pila nueva.",
        "Si el LED nunca se apaga, gira la perilla hacia más resistencia. Si sigue igual, mira que el LDR una la base con el negativo y que no esté suelto.",
        "Si alumbra de día y se apaga de noche, cambiaste de sitio el LDR y R1. Desconecta la pila y arma otra vez los pasos 4, 5 y 6.",
        "Si alumbra muy débil, tienes demasiada resistencia en la perilla. Bájala un poco: la lámpara se encenderá algo más temprano, pero con más brillo.",
        "Nunca quites la resistencia de 10 kΩ. Sin ella, con la perilla en cero, la base recibe los 9 V directos y el transistor se malogra.",
        "Usa solo pilas. Nunca conectes este circuito al enchufe de la pared.",
      ],
    },
  ],
  quiz: [
    {
      question: "¿Por qué la lámpara se enciende cuando oscurece?",
      options: [
        "Porque la pila tiene más fuerza de noche",
        "Porque el LDR crece, el voltaje del medio sube y el transistor conduce",
        "Porque el LED siente el frío",
      ],
      answer: 1,
      explanation:
        "A oscuras el LDR vale cientos de miles de ohmios y se queda con más voltaje. Cuando el punto del medio pasa de 0,7 V, el transistor enciende el LED.",
    },
    {
      question:
        "La lámpara alumbra de día y se apaga de noche. ¿Qué pasó al armarla?",
      options: [
        "El LDR quedó arriba y R1 abajo",
        "La pila está al revés",
        "Falta la resistencia del LED",
      ],
      answer: 0,
      explanation:
        "Con el LDR arriba el divisor trabaja al revés: con luz sube el voltaje del medio. El LDR debe ir abajo, entre la base y el negativo.",
    },
    {
      question:
        "Quieres que se encienda más tarde, cuando ya esté bien oscuro. ¿Qué haces?",
      options: [
        "Cambias el LED por uno más grande",
        "Giras la perilla hacia menos resistencia",
        "Giras la perilla hacia más resistencia",
      ],
      answer: 2,
      explanation:
        "Con R1 más grande, el LDR tiene que crecer más para que el medio llegue a 0,7 V. Eso solo pasa cuando hay menos luz.",
    },
    {
      question: "¿Cómo haces que la pila dure más noches?",
      options: [
        "Dejando pasar menos corriente por el LED",
        "Poniendo dos LEDs en lugar de uno",
        "Quitando el LDR",
      ],
      answer: 0,
      explanation:
        "La pila guarda una cantidad fija de energía. Si el LED usa menos corriente, brilla un poco menos y la pila alcanza para más noches.",
    },
  ],
};

export default lesson;
