import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "proyecto-maceta-que-avisa",
  image: "/aprende/models/transistor.webp",
  thumb: "transistor",
  title: "Proyecto: la maceta que avisa",
  subtitle: "La tierra pide agua con una luz",
  ready: true,
  intro:
    "Las plantas no hablan, pero su tierra puede avisar por ellas. Con dos clavos, un transistor y un LED vas a armar una luz que se enciende cuando la maceta está seca. Sin Arduino y sin programar: solo con lo que ya sabes de transistores y divisores de voltaje.",
  assembly: "maceta",
  widget: "plantalert",
  widgetHint:
    "Cambia la humedad de la tierra y mira cuándo enciende el LED. Después prueba otra resistencia R1 para decidir qué tan seca debe estar la tierra antes de avisar.",
  highlights: [
    {
      icon: "trace",
      text: "La tierra húmeda conduce la electricidad; la tierra seca casi no",
    },
    {
      icon: "bolt",
      text: "El transistor enciende el LED cuando la corriente ya no se escapa por la tierra",
    },
    {
      icon: "resistor",
      text: "La resistencia R1 decide qué tan seca debe estar la tierra para avisar",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "dry-on",
      prompt:
        "Deja secar la tierra hasta 30 % o menos y mira cómo el LED pide agua.",
      hint: "Baja la humedad con el deslizador o pulsa «Día de sol» varias veces.",
    },
    {
      kind: "flag",
      flag: "wet-off",
      prompt: "Ahora riega hasta que el LED se apague, con 70 % o más.",
      hint: "Pulsa «Regar». Con R1 de 100 kΩ hace falta empapar la tierra.",
    },
    {
      kind: "flag",
      flag: "false-alarm",
      prompt:
        "Provoca una falsa alarma: que el LED pida agua con la tierra todavía húmeda, a 60 % o más.",
      hint: "Una R1 pequeña manda mucha corriente a la base. La tierra tiene que estar empapada para llevársela toda.",
    },
    {
      kind: "flag",
      flag: "late-alarm",
      prompt:
        "Haz que avise solo cuando de verdad falta agua: apagado con 45 % de humedad y encendido entre 30 % y 40 %.",
      hint: "Solo una de las tres R1 deja el LED apagado a 45 %. Elígela y baja la humedad poco a poco.",
    },
  ],
  circuitParts: [
    {
      model: "transistor",
      name: "Transistor NPN",
      summary:
        "El interruptor del circuito. Sirve un 2N2222 o un BC547. Con un poquito de corriente en la base enciende el LED.",
    },
    {
      name: "2 clavos",
      summary:
        "Son la sonda. Clavados en la tierra, a unos 3 cm uno del otro, sienten cuánto conduce. Mejor galvanizados: se oxidan menos.",
    },
    {
      model: "led",
      name: "LED rojo",
      summary: "El aviso. Encendido quiere decir: la tierra está seca.",
    },
    {
      model: "resistencia",
      name: "Resistencias de 470 kΩ y 470 Ω",
      summary:
        "La de 470 kΩ es R1: lleva corriente a la base. La de 470 Ω protege al LED. Ten a mano también una de 100 kΩ y una de 1 MΩ para ajustar.",
    },
    {
      model: "bateria-9v",
      name: "Pila de 9 V",
      summary:
        "Da la energía. Mientras la tierra está húmeda casi no se gasta.",
    },
    {
      model: "protoboard",
      name: "Protoboard y cables",
      summary:
        "Para armar sin soldar. Dos cables largos van desde la protoboard hasta los clavos.",
    },
  ],
  sections: [
    {
      title: "Qué vas a construir",
      body: [
        "Un aviso de riego. Dos clavos en la tierra sienten si está húmeda o seca. Cuando se seca, un LED rojo se enciende y te dice: hay que regar.",
        "Sirve para una maceta, para un almácigo o para una cama pequeña de hortalizas. No riega solo: eso lo harás más adelante con un Arduino y una bomba. Este circuito solo avisa, pero lo hace con muy pocas piezas.",
      ],
    },
    {
      title: "Cómo funciona",
      body: [
        "El agua de la tierra lleva sales disueltas, y por eso la tierra húmeda conduce la electricidad. La tierra seca casi no conduce. Entre los dos clavos, la tierra se comporta como una resistencia que cambia: pequeña si está mojada, enorme si está seca.",
        "Es el mismo divisor de voltaje de la luz de noche, pero en el lugar del LDR está la tierra. La resistencia R1 trae un poco de corriente desde el positivo hasta la base del transistor. Los clavos unen esa misma base con el negativo, pasando por la tierra.",
        "Con la tierra húmeda, la corriente de R1 se escapa por la tierra. A la base le queda muy poco voltaje, el transistor no conduce y el LED está apagado.",
        "Con la tierra seca, la corriente ya no tiene por dónde escapar y entra a la base. Como viste en Transistores, un poquito de corriente en la base deja pasar mucha por el LED. Por eso este circuito se enciende cuando falta algo.",
      ],
    },
    {
      title: "Qué necesitas",
      body: [
        "Un transistor NPN, un LED rojo, una resistencia de 470 kΩ, otra de 470 Ω, una pila de 9 V con su broche, una protoboard, cables y dos clavos largos.",
        "Los clavos pueden ser de cualquier ferretería. Si no tienes protoboard, puedes unir las patas enrollando los cables y cubriendo cada unión con cinta aislante. En la pestaña Piezas está el detalle de cada cosa.",
      ],
    },
    {
      title: "Pasos de armado",
      body: [
        "1. Pon el transistor en la protoboard con la cara plana hacia ti. En el 2N2222 las patas son, de izquierda a derecha: emisor, base y colector. En el BC547 van al revés.",
        "2. Une el emisor con el negativo de la pila.",
        "3. Conecta la pata corta del LED al colector. La pata larga va a la resistencia de 470 Ω, y la otra punta de esa resistencia va al positivo.",
        "4. Pon la resistencia R1, de 470 kΩ, entre el positivo y la base.",
        "5. Lleva un cable largo desde la base hasta un clavo, y otro cable largo desde el negativo hasta el otro clavo. Pide ayuda a una persona adulta para cortar y pelar los cables.",
        "6. Clava los dos clavos en la tierra, a unos 3 cm uno del otro. No deben tocarse.",
        "7. Conecta la pila al final, cuando todo lo demás esté en su sitio.",
      ],
    },
    {
      title: "Cómo probarlo",
      body: [
        "Antes de ir a la maceta, deja los clavos al aire. El aire no conduce, igual que la tierra muy seca: el LED debe encender.",
        "Ahora junta los dos clavos hasta que se toquen. Toda la corriente de R1 se va por ahí y el LED debe apagarse. Si pasa eso, tu circuito funciona.",
        "Clava los clavos en tierra recién regada: el LED queda apagado. Deja pasar los días sin regar y un día lo verás encendido.",
      ],
    },
    {
      title: "Si no funciona, y cómo ajustarlo",
      body: [
        "Si el LED nunca enciende, ni con los clavos al aire, revisa que no esté al revés y que las patas del transistor estén en su lugar.",
        "Si pide agua aunque acabas de regar, la tierra no alcanza a llevarse la corriente. Acerca los clavos, húndelos más o cambia R1 por una de 1 MΩ.",
        "Si no avisa aunque la tierra ya está seca, haz lo contrario: separa los clavos o usa una R1 más pequeña. Con una R1 muy grande el LED brilla menos, porque llega menos corriente a la base.",
        "Con las semanas los clavos se oxidan y conducen peor. Líjalos o cámbialos de vez en cuando.",
        "Con el LED apagado la pila dura meses. Encendido la gasta en pocos días. Así que cuando avise, riega.",
        "Usa solo la pila. Nunca conectes este circuito al enchufe de la pared.",
      ],
    },
  ],
  quiz: [
    {
      question: "¿Por qué el LED se apaga cuando riegas?",
      options: [
        "Porque el agua moja el LED",
        "Porque la tierra húmeda conduce y se lleva la corriente que iba a la base",
        "Porque la pila se descansa",
      ],
      answer: 1,
      explanation:
        "La tierra húmeda es un camino fácil hacia el negativo. La base se queda sin corriente y el transistor deja de conducir.",
    },
    {
      question: "El LED pide agua aunque acabas de regar. ¿Qué puedes hacer?",
      options: [
        "Usar una R1 más grande o acercar los clavos",
        "Poner una pila más grande",
        "Quitar la resistencia del LED",
      ],
      answer: 0,
      explanation:
        "Con una R1 más grande llega menos corriente a la base, y con los clavos más cerca la tierra se lleva más. Las dos cosas hacen que avise más tarde.",
    },
    {
      question: "Sacas los clavos de la tierra y los dejas al aire. ¿Qué pasa?",
      options: [
        "El LED se apaga",
        "El transistor se quema",
        "El LED se enciende, porque el aire no conduce",
      ],
      answer: 2,
      explanation:
        "El aire se comporta como la tierra muy seca: no se lleva la corriente de R1. Toda entra a la base y el LED enciende.",
    },
    {
      question: "¿Para qué sirve la resistencia de 470 Ω?",
      options: [
        "Para medir la humedad",
        "Para proteger al LED de demasiada corriente",
        "Para que la tierra conduzca mejor",
      ],
      answer: 1,
      explanation:
        "Como en todos los circuitos con LED, una resistencia en serie limita la corriente para que no se queme.",
    },
  ],
};

export default lesson;
