import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "proyecto-riego-automatico",
  image: "/aprende/models/sensor-suelo.webp",
  thumb: "sensor",
  title: "Proyecto: riego que no desperdicia",
  subtitle: "Agua justa, también cuando no estás",
  ready: true,
  intro:
    "En la sierra el agua vale oro: hay que regar solo cuando hace falta. En este proyecto armas un riego pequeño para tu almácigo o un surco. Un sensor mide la tierra y una bomba de 5 V riega con pulsos cortos, sin charcos y sin vaciar el balde.",
  assembly: "riego",
  widget: "irrigation",
  widgetHint:
    "Prueba las tres formas de regar el mismo almácigo durante tres días. Al final de cada una, compara los litros gastados, los litros perdidos y las horas de sed.",
  highlights: [
    {
      icon: "chip",
      text: "Un sensor de suelo calibrado decide cuándo regar",
    },
    {
      icon: "bolt",
      text: "El relé maneja una bomba de 5 V que tiene sus propias pilas",
    },
    {
      icon: "book",
      text: "Pulsos cortos y espera: ni charcos ni balde vacío",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "hand-miss",
      prompt:
        "Riega a mano los tres días, pero falta el día 2. Mira cuántas horas de sed pasa el almácigo.",
      hint: "Deja el riego «A mano» con «Faltar el día 2» marcado y espera el resumen del tercer día. Con la velocidad 4× va más rápido.",
    },
    {
      kind: "flag",
      flag: "puddle",
      prompt:
        "Pasa a «Si está seco» y deja correr los días hasta que se pierdan 3 litros de agua.",
      hint: "Con «Si está seco» la bomba no para hasta que el sensor nota el agua. Mira «Perdido»: sube con cada charco.",
    },
    {
      kind: "flag",
      flag: "pulse-ok",
      prompt:
        "Riega con «Pulsos» los tres días: ninguna hora de sed y que sobre agua en el balde.",
      hint: "Los ajustes del comienzo ya lo logran: regar bajo 40 % y 30 minutos de espera. Compara los litros con los otros dos riegos.",
    },
    {
      kind: "flag",
      flag: "saver",
      prompt: "Ahorra de verdad: tres días sin sed gastando menos de 7 litros.",
      hint: "Marca «Descanso al mediodía» y alarga la espera. Prueba regar bajo 45 % con 90 minutos de espera.",
    },
  ],
  circuitParts: [
    {
      model: "arduino-uno",
      name: "Arduino Uno",
      summary:
        "El cerebro. Mide la tierra cada media hora y decide si toca un pulso de riego.",
    },
    {
      model: "sensor-suelo",
      name: "Sensor de humedad del suelo",
      summary:
        "Clavado en la tierra del almácigo. Con tus números SECO y MOJADO, dice de 0 a 100 % cuánta agua queda.",
    },
    {
      model: "rele",
      name: "Relé",
      summary:
        "El interruptor que maneja el pin 7. Deja pasar la energía de las pilas hacia la bomba.",
    },
    {
      model: "motor",
      name: "Bomba de 5 V",
      summary:
        "Un motor pequeño con una hélice. Va hundida en el balde y empuja el agua por la manguera. Nunca debe girar en seco.",
    },
    {
      name: "Manguera",
      summary:
        "Delgada, de acuario o de suero. Lleva el agua hasta cada planta por huequitos pequeños.",
    },
  ],
  sections: [
    {
      title: "Qué vas a construir",
      body: [
        "Un riego para tu almácigo o tu surco. Un sensor clavado en la tierra mide la humedad. Cuando la tierra se seca, el Arduino enciende una bomba pequeña que saca agua de un balde y la lleva por una manguera hasta las plantas.",
        "Lo especial es cómo riega: da un chorro corto, espera a que el agua baje y recién vuelve a medir. Así no hace charcos ni vacía el balde. Y sigue cuidando las plantas el día que estás en la faena o en la feria.",
        "Vas a usar lo que aprendiste en «Humedad del suelo», calibrar el sensor, y en «Relés y bombas», mover una bomba con un relé.",
      ],
    },
    {
      title: "Qué necesitas",
      body: [
        "Un Arduino Uno con su cable USB. Un sensor de humedad del suelo. Un módulo relé de 5 V. Una bomba sumergible pequeña de 5 V: la venden como «mini bomba de 3 a 6 V». Uno o dos metros de manguera delgada que entre justa en la bomba. Cables y un balde.",
        "La bomba necesita su propia energía: un portapilas de 4 pilas AA. El Arduino va con un cargador de celular o una batería externa.",
        "Alternativas baratas: la manguera puede ser de suero o de acuario. El balde puede ser un bidón cortado. Si no consigues un relé, sirve un transistor, como viste en «Relés y bombas». La caja para guardar todo puede ser un táper.",
      ],
    },
    {
      title: "Pasos de armado",
      body: [
        "1. Calibra el sensor como en «Humedad del suelo»: anota la lectura con la tierra seca (SECO) y con la tierra empapada (MOJADO).",
        "2. Sensor: VCC al pin 5V, GND a GND y la salida analógica (A0 o AOUT) al pin A0 del Arduino.",
        "3. Relé, lado de control: VCC al pin 5V, GND a GND e IN al pin 7.",
        "4. Relé, lado de la bomba: el positivo de las pilas va al borne COM. Del borne NO sale un cable al cable rojo de la bomba. El cable negro de la bomba vuelve al negativo de las pilas.",
        "5. La bomba nunca va directo a un pin del Arduino: pide mucha más corriente de la que un pin puede dar. Con el relé, el circuito de la bomba queda aparte, con sus propias pilas.",
        "6. Hunde la bomba hasta el fondo del balde y ponle la manguera. Tiende la manguera sobre la tierra del almácigo y hazle un huequito junto a cada planta, con una aguja caliente. Cierra la punta con un nudo. La aguja caliente quema: pide ayuda a un adulto.",
        "7. Pon el balde en el suelo, más abajo que la manguera. Si el agua del balde queda más alta que los huequitos, sigue saliendo sola aunque la bomba se apague.",
        "8. Clava el sensor entre dos plantas, a un palmo de la manguera: ni pegado al chorro ni lejos de él.",
      ],
    },
    {
      title: "Regar por pulsos",
      body: [
        "El agua tarda en bajar por la tierra. Si la bomba riega hasta que el sensor diga «mojado», cuando el sensor se entera ya cayó demasiada agua. Se hace charco, se escurre fuera y se pierde.",
        "Por eso el programa da un pulso: 20 segundos de bomba y nada más. Luego espera media hora. Si la tierra sigue seca, da otro pulso. Es lo que hace quien riega bien a mano: poco a poco, mirando cómo la tierra chupa el agua.",
        "Tampoco conviene regar con el sol fuerte del mediodía: buena parte del agua se evapora antes de llegar a la raíz. En la chacra siempre se ha regado temprano o al atardecer. Tu riego puede aprender lo mismo.",
      ],
    },
    {
      title: "El programa, línea por línea",
      body: [
        "const int SECO = 520, MOJADO = 260; Tus dos números de calibración. Cambia estos por los tuyos.",
        "const int LIMITE = 40, RELE = 7; Regar por debajo de 40 % de humedad. El relé está en el pin 7.",
        "int pulsos = 0; La cuenta de pulsos. Es el seguro del balde.",
        "En void setup() van dos órdenes: pinMode(RELE, OUTPUT); y digitalWrite(RELE, LOW); Preparan el pin y dejan la bomba apagada al empezar. Lo que sigue va dentro de void loop() { }.",
        "int h = map(analogRead(A0), SECO, MOJADO, 0, 100); Lee el sensor y convierte la lectura en un porcentaje, como en «Humedad del suelo».",
        "if (h < LIMITE && pulsos < 60) { Si la tierra está seca y todavía queda agua en el balde, toca regar.",
        "digitalWrite(RELE, HIGH); delay(20000); digitalWrite(RELE, LOW); Enciende la bomba, espera 20 segundos y la apaga. Eso es un pulso.",
        "pulsos++; } Suma un pulso a la cuenta y cierra el if.",
        "delay(1800000); Espera 30 minutos antes de volver a medir. Escribe el número completo: si pones 30 * 60 * 1000, el Arduino Uno se equivoca porque el resultado de esa multiplicación no le cabe.",
      ],
    },
    {
      title: "El seguro del balde",
      body: [
        "Una bomba sumergible se malogra si gira sin agua. Y un balde vacío no riega a nadie. Por eso el programa cuenta los pulsos.",
        "Mide cuánta agua da un pulso: deja que la bomba llene una botella durante 20 segundos. Si da unos 200 mililitros, 60 pulsos son 12 litros: un balde entero. Al llegar a 60, el programa deja de regar. Si tu bomba da más agua, acorta el pulso.",
        "Cuando llenes el balde, aprieta el botón RESET del Arduino. La cuenta vuelve a cero.",
      ],
    },
    {
      title: "Cómo probarlo sin agua",
      body: [
        "Primero, sin bomba y sin balde. Conecta solo el Arduino, el sensor y el relé. Para la prueba, cambia la espera larga por delay(5000).",
        "Sostén el sensor en el aire: marca seco, y el relé debe hacer clic y soltar a los 20 segundos. Mete las puntas en un vaso con tierra mojada: el relé debe quedarse quieto.",
        "Si el relé hace lo contrario, tu módulo se activa con LOW. Cambia HIGH por LOW y LOW por HIGH en el programa.",
        "Recién entonces conecta la bomba, hundida en el balde con agua. Mira un pulso completo y revisa que no gotee nada cerca del Arduino. Al final, vuelve a poner la espera larga.",
      ],
    },
    {
      title: "Llévalo a la chacra",
      body: [
        "El agua y la electrónica no se juntan. Guarda el Arduino, el relé y las pilas en un táper con tapa, con un huequito abajo para los cables. Ponlo en alto, sobre una estaca, lejos del balde y del chorro.",
        "Haz que los cables bajen y vuelvan a subir antes de entrar al táper: la gota de lluvia cae en la curva y no entra. Cubre las uniones con cinta aislante.",
        "Las puntas del sensor se oxidan con las semanas. Límpialas con una lija fina y vuelve a calibrar. Duran mucho más si conectas el VCC del sensor a un pin, por ejemplo el 8, y lo enciendes solo un momento para medir.",
        "Para que no riegue al mediodía, el Arduino tiene que saber cuándo hay sol fuerte. Un LDR, como el de «Luz y distancia», se lo puede decir: si hay muchísima luz, el programa espera.",
        "Usa solo pilas, USB o un panel solar pequeño. Nunca el enchufe de la pared: con agua cerca es muy peligroso. Trabaja con un adulto.",
      ],
    },
    {
      title: "Si no funciona",
      body: [
        "La bomba no arranca: revisa sus pilas y los bornes COM y NO. Escucha el relé: si hace clic y la bomba no gira, el problema está en el lado de la bomba.",
        "La bomba suena pero no sale agua: está en seco, tiene aire o la manguera está doblada. Húndela bien y sacúdela un poco bajo el agua.",
        "Riega todo el tiempo: tus números SECO y MOJADO no son los de tu tierra, o el sensor quedó flojo. Vuelve a calibrar y aprieta la tierra alrededor de las puntas.",
        "Nunca riega: mira en el Monitor Serie el número que lee el sensor. Quizá el sensor quedó junto al chorro y siempre está mojado. O la cuenta ya llegó a 60 pulsos: llena el balde y aprieta RESET.",
        "El Arduino se reinicia cuando arranca la bomba: la bomba le está quitando energía. Dale sus propias pilas, separadas del Arduino.",
      ],
    },
  ],
  quiz: [
    {
      question: "¿Por qué el programa riega con un pulso corto y luego espera?",
      options: [
        "Porque la bomba se cansa",
        "Porque el agua tarda en bajar hasta el sensor",
        "Porque el Arduino no sabe contar más de 20 segundos",
      ],
      answer: 1,
      explanation:
        "Si la bomba sigue hasta que el sensor note el agua, ya cayó demasiada. Con pulsos y espera, la tierra recibe solo lo que puede chupar.",
    },
    {
      question: "¿Dónde se conecta la bomba?",
      options: [
        "Directo al pin 7 del Arduino",
        "Al pin A0, junto al sensor",
        "A los bornes COM y NO del relé, con sus propias pilas",
      ],
      answer: 2,
      explanation:
        "Un pin da muy poca corriente. El pin 7 solo maneja el relé, y el relé deja pasar la energía de las pilas hacia la bomba.",
    },
    {
      question: "¿Para qué cuenta los pulsos el programa?",
      options: [
        "Para dejar de bombear cuando el balde ya debe estar vacío",
        "Para regar más rápido",
        "Para calibrar el sensor",
      ],
      answer: 0,
      explanation:
        "Una bomba que gira en seco se malogra. Al llegar a 60 pulsos el programa para, hasta que llenes el balde y aprietes RESET.",
    },
    {
      question: "¿Cuál es el mejor momento para regar?",
      options: [
        "Al mediodía, con el sol más fuerte",
        "Temprano o al atardecer, cuando el agua se evapora menos",
        "Da igual la hora",
      ],
      answer: 1,
      explanation:
        "Con el sol fuerte, buena parte del agua se va al aire antes de llegar a la raíz. Regar temprano o tarde aprovecha cada litro.",
    },
  ],
};

export default lesson;
