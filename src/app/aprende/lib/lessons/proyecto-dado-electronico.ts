import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "proyecto-dado-electronico",
  image: "/aprende/models/pulsador.webp",
  thumb: "button",
  title: "Proyecto: dado electrónico",
  subtitle: "Siete LEDs y un número al azar",
  ready: true,
  intro:
    "Un dado que nunca se pierde debajo de la mesa. Aprietas un botón y siete LEDs dibujan un número del 1 al 6. El Arduino lo elige al azar. O casi: vas a descubrir un truco que tienen todas las computadoras, y también cómo arreglarlo.",
  assembly: "dado",
  widget: "dice",
  widgetHint:
    "Pulsa «Tirar» y mira qué pines se ponen en HIGH. Después tira 60 veces de golpe y mira las barras. Al final reinicia el Arduino y compara los números de AHORA con los de ANTES.",
  highlights: [
    {
      icon: "led",
      text: "Siete LEDs dibujan los números del 1 al 6 con solo cuatro pines",
    },
    {
      icon: "chip",
      text: "random(1, 7) entrega un número del 1 al 6: el 7 no sale nunca",
    },
    {
      icon: "book",
      text: "randomSeed cambia el comienzo de la lista para que no se repita",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "six",
      prompt: "Tira el dado hasta que salga un 6.",
      hint: "Pulsa «Tirar» varias veces. En un dado justo, el 6 sale más o menos una vez de cada seis.",
    },
    {
      kind: "flag",
      flag: "fair",
      prompt:
        "Comprueba que el dado es justo: tira 60 veces o más, hasta que cada número haya salido al menos 5 veces.",
      hint: "Usa el botón «60 veces». Si una barra queda corta, púlsalo otra vez: con más tiradas las barras se emparejan.",
    },
    {
      kind: "flag",
      flag: "repeat",
      prompt:
        "Descubre el truco: con el programa «Sin semilla», tira 3 veces, pulsa «Reiniciar» y tira 3 veces más. ¿Salen los mismos números?",
      hint: "Compara las líneas ANTES y AHORA, debajo de las barras. Sin semilla, el Arduino empieza siempre la misma lista.",
    },
    {
      kind: "flag",
      flag: "seeded",
      prompt:
        "Arréglalo: elige «Con semilla», tira 3 veces y comprueba que ya no sale la misma lista.",
      hint: "Hace falta una lista anterior para comparar. Si ANTES está vacío, tira 3 veces, pulsa «Reiniciar» y tira 3 veces más.",
    },
  ],
  circuitParts: [
    {
      model: "arduino-uno",
      name: "Arduino Uno",
      summary:
        "El cerebro. Lee el pulsador en el pin 2, elige el número y enciende los LEDs por los pines 3, 4, 5 y 6.",
    },
    {
      model: "led",
      name: "7 LEDs",
      summary:
        "Los puntos del dado. Mejor todos del mismo color. La pata larga es el positivo.",
    },
    {
      model: "pulsador",
      name: "Pulsador",
      summary:
        "Para tirar el dado. Va al pin 2, igual que en la lección Pulsa un botón.",
    },
    {
      model: "resistencia",
      name: "Resistencias: 7 de 330 Ω y 1 de 10 kΩ",
      summary:
        "Cada LED lleva su propia resistencia de 330 Ω. La de 10 kΩ mantiene el pin 2 en LOW mientras nadie aprieta el pulsador.",
    },
    {
      model: "protoboard",
      name: "Protoboard y cables",
      summary:
        "Para armar sin soldar. Necesitas unos diez cables. El Arduino se alimenta por el cable USB.",
    },
  ],
  sections: [
    {
      title: "Qué vas a construir",
      body: [
        "Un dado electrónico. Aprietas el pulsador y siete LEDs muestran un número del 1 al 6, con los mismos dibujos de puntos de un dado de verdad.",
        "Sirve para jugar ludo o cualquier juego de mesa. También para sortear a quién le toca dar de comer a los cuyes, o para hacer experimentos de azar en la clase de matemática.",
        "Vas a usar lo que aprendiste en Parpadea un LED y en Pulsa un botón, y una orden nueva: random.",
      ],
    },
    {
      title: "Cómo se dibujan los números",
      body: [
        "Un dado tiene siete lugares para los puntos: tres a la izquierda, uno al centro y tres a la derecha. Con esos siete se dibujan los seis números.",
        "No hacen falta siete pines. Mira un dado: los puntos se encienden casi siempre de dos en dos. Por eso los LEDs van en cuatro grupos.",
        "El pin 3 enciende el LED del centro. El pin 4 enciende una diagonal: arriba a la izquierda y abajo a la derecha. El pin 5 enciende la otra diagonal. El pin 6 enciende los dos del medio.",
        "El 1 es solo el centro. El 2 es una diagonal. El 3 es una diagonal y el centro. El 4 son las dos diagonales. El 5 son las dos diagonales y el centro. El 6 son las dos diagonales y los dos del medio.",
      ],
    },
    {
      title: "Qué necesitas",
      body: [
        "Un Arduino Uno con su cable USB, 7 LEDs, 7 resistencias de 330 Ω, un pulsador, una resistencia de 10 kΩ, una protoboard y cables.",
        "Si no tienes resistencias de 330 Ω, sirven de 470 Ω: los LEDs brillan un poco menos. No uses resistencias más pequeñas, porque cada pin enciende dos LEDs a la vez y no debe dar más de 20 mA.",
        "Si no tienes pulsador, usa dos cables: tocar una punta con la otra hace lo mismo. Para que parezca un dado, puedes hacer siete huecos en una tapa de cartón y asomar por ahí los LEDs.",
        "Para usarlo sin computadora, alimenta el Arduino con un cargador USB o con una pila de 9 V en su conector redondo.",
      ],
    },
    {
      title: "Pasos de armado",
      body: [
        "Arma todo con el Arduino desconectado. En la protoboard los LEDs van en fila, por parejas. Después, si quieres, los pasas a la tapa de cartón.",
        "1. Lleva un cable del pin GND del Arduino al riel azul del lado izquierdo de la protoboard. Lleva otro cable del pin 5V al riel rojo de ese mismo lado.",
        "2. Pon los 7 LEDs del lado izquierdo, con la pata larga en las filas 3, 5, 9, 11, 15, 17 y 21. La pata corta de cada uno va al riel azul.",
        "3. Primera diagonal: pon una resistencia de 330 Ω desde la fila 3 de la izquierda hasta la fila 4 de la derecha, cruzando el canal del centro. Pon otra desde la fila 5 de la izquierda hasta esa misma fila 4. Lleva un cable de la fila 4 de la derecha al pin 4.",
        "4. Segunda diagonal: haz lo mismo con las filas 9 y 11, que se juntan en la fila 10 de la derecha. De ahí sale un cable al pin 5.",
        "5. Los dos del medio: las filas 15 y 17 se juntan, con sus resistencias, en la fila 16 de la derecha. De ahí sale un cable al pin 6.",
        "6. El centro: pon la última resistencia de 330 Ω desde la fila 21 de la izquierda hasta la fila 21 de la derecha. De ahí sale un cable al pin 3.",
        "7. Pon el pulsador cruzando el canal del centro, con sus patas en las filas 26 y 28. Une la fila 26 con el riel rojo. Lleva un cable de la fila 28 al pin 2 y pon la resistencia de 10 kΩ entre la fila 28 y el riel azul.",
        "8. Deja el pin A0 sin nada conectado. Más abajo verás para qué sirve.",
      ],
    },
    {
      title: "El programa, línea por línea",
      body: [
        "El programa tiene 15 líneas. Aquí van en orden, cada una con su explicación. En el simulador no aparecen las dos líneas de pinMode, para que todo quepa en la pantalla.",
        "void setup() { abre la parte que corre una sola vez, al encender.",
        "for (int pin = 3; pin <= 6; pin++) pinMode(pin, OUTPUT); repite la misma orden para los pines 3, 4, 5 y 6: los cuatro son salidas, porque encienden LEDs.",
        "pinMode(2, INPUT); dice que el pin 2 es una entrada. Por ahí el Arduino escucha al pulsador.",
        "randomSeed(analogRead(A0)); elige en qué parte de la lista de números va a empezar el dado. Es la semilla. Más abajo verás por qué hace falta. Después va una llave } que cierra el setup.",
        "void loop() { abre la parte que se repite sin parar.",
        "if (digitalRead(2) == HIGH) { pregunta si el pulsador está apretado. Solo en ese caso se ejecutan las líneas de adentro.",
        "int n = random(1, 7); guarda en n un número al azar. El primero, 1, puede salir. El segundo, 7, no sale nunca. Por eso n va del 1 al 6.",
        "digitalWrite(3, n % 2); maneja el LED del centro. n % 2 es lo que sobra al dividir n entre 2: sobra 1 si n es impar y 0 si es par. Para el Arduino, 1 es HIGH y 0 es LOW. Así el centro solo enciende con 1, 3 y 5.",
        "digitalWrite(4, n >= 2); enciende la primera diagonal si n es 2 o más. Una comparación vale 1 cuando es cierta y 0 cuando es falsa.",
        "digitalWrite(5, n >= 4); enciende la segunda diagonal si n es 4 o más.",
        "digitalWrite(6, n == 6); enciende los dos del medio solo cuando n es 6.",
        "delay(300); espera 300 milisegundos para que te dé tiempo de soltar el pulsador. Si lo mantienes apretado, el dado cambia tres veces por segundo, como si rodara.",
        "Las dos últimas líneas son llaves }: la primera cierra el if y la segunda cierra el loop.",
      ],
    },
    {
      title: "El truco del azar y la semilla",
      body: [
        "Una computadora no sabe inventar números. La orden random los calcula con una fórmula, uno a partir del anterior. Salen tan mezclados que parecen al azar, pero en realidad forman una lista fija.",
        "Sin semilla, el Arduino empieza esa lista siempre en el mismo lugar. Cada vez que lo enciendes, tu dado saca los mismos números y en el mismo orden. Quien se los aprenda puede hacer trampa.",
        "La orden randomSeed le dice a la lista dónde empezar. Pero necesita un número que cambie cada vez. Para eso sirve el pin A0 sin nada conectado: un pin al aire recoge ruido eléctrico, y analogRead(A0) lee un número entre 0 y 1023 difícil de adivinar.",
        "Con esa semilla, cada vez que enciendes el Arduino el dado empieza en otro lugar de la lista.",
      ],
    },
    {
      title: "Cómo probarlo",
      body: [
        "Conecta el Arduino por USB, copia el programa y pulsa Subir. Al comienzo todos los LEDs están apagados.",
        "Aprieta el pulsador y suéltalo. Debe aparecer un número del 1 al 6. Aprieta varias veces y busca los seis dibujos.",
        "Haz la prueba del dado justo. Tira 60 veces y anota en tu cuaderno cuántas veces sale cada número. Deben salir unas 10 veces cada uno, aunque nunca exactamente igual.",
        "Haz también la prueba de la semilla. Borra la línea de randomSeed, sube el programa y anota los cinco primeros números. Pulsa el botón RESET del Arduino y tira otra vez: salen los mismos. Vuelve a poner la línea y repite la prueba.",
      ],
    },
    {
      title: "Si no funciona",
      body: [
        "Si un LED no enciende nunca, revisa que no esté al revés: la pata corta va al riel azul. Mira también que su resistencia toque la misma fila que su pata larga.",
        "Si se enciende un dibujo equivocado, hay cables cambiados. Revisa que el centro vaya al pin 3, las diagonales a los pines 4 y 5, y los dos del medio al pin 6.",
        "Si el número cambia solo, sin que toques nada, falta la resistencia de 10 kΩ entre el pin 2 y el riel azul, o está suelta.",
        "Si no pasa nada al apretar, revisa que el pulsador cruce el canal del centro y que una de sus patas llegue al riel rojo.",
        "Si el dado cambia sin parar aunque no aprietes, saca el pulsador, gíralo un cuarto de vuelta y ponlo otra vez.",
        "Si con la semilla salen siempre los mismos números, mira que no haya ningún cable en el pin A0.",
        "Usa solo el cable USB o pilas. Nunca conectes el circuito al enchufe de la pared. Pide ayuda a una persona adulta si hay que cortar o pelar cables.",
      ],
    },
  ],
  quiz: [
    {
      question: "¿Qué números puede entregar random(1, 7)?",
      options: ["Del 1 al 7", "Del 1 al 6", "Del 0 al 7"],
      answer: 1,
      explanation:
        "El primer número puede salir, pero el segundo no. Por eso para un dado se escribe random(1, 7).",
    },
    {
      question: "Sin randomSeed, ¿qué pasa cada vez que reinicias el Arduino?",
      options: [
        "El dado saca los mismos números en el mismo orden",
        "El dado deja de funcionar",
        "Sale siempre el 6",
      ],
      answer: 0,
      explanation:
        "random calcula sus números con una fórmula. Sin semilla empieza siempre en el mismo lugar de la lista.",
    },
    {
      question: "¿Por qué el pin A0 se deja sin nada conectado?",
      options: [
        "Para ahorrar cables",
        "Porque ese pin está malogrado",
        "Porque al aire recoge ruido, y ese número distinto sirve de semilla",
      ],
      answer: 2,
      explanation:
        "Un pin al aire lee un valor que cambia sin orden. randomSeed lo usa para empezar la lista en otro lugar cada vez.",
    },
    {
      question: "En el programa, ¿con qué números enciende el LED del centro?",
      options: ["Con 2, 4 y 6", "Solo con el 1", "Con 1, 3 y 5"],
      answer: 2,
      explanation:
        "n % 2 vale 1 cuando n es impar. Por eso el centro enciende con 1, 3 y 5, igual que en un dado de verdad.",
    },
  ],
};

export default lesson;
