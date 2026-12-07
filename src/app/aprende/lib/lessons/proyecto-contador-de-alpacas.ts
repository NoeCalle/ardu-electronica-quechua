import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "proyecto-contador-de-alpacas",
  image: "/aprende/models/ldr.webp",
  thumb: "sensor",
  title: "Proyecto: contador de alpacas",
  subtitle: "¿Volvieron todas al corral?",
  ready: true,
  intro:
    "Al atardecer el rebaño vuelve de los pastos y entra al corral. ¿Volvieron todas? Quien pastorea las conoce una por una, pero contar cuarenta alpacas que caminan juntas no es fácil. En este proyecto la puerta ayuda: una barrera de luz siente cada animal que pasa y una pantalla muestra la cuenta.",
  assembly: "contador",
  widget: "counter",
  widgetHint:
    "Suelta alpacas y compara la pantalla con las que entraron de verdad. Después cambia el programa y prueba otra vez con una sola, con dos pegadas y con un rebaño.",
  highlights: [
    {
      icon: "led",
      text: "Un LED alumbra a un LDR: cada animal que pasa corta la luz",
    },
    {
      icon: "book",
      text: "El programa suma solo en el cambio de claro a oscuro",
    },
    {
      icon: "chip",
      text: "Una pantalla LCD muestra la cuenta y un botón la vuelve a cero",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "overcount",
      prompt:
        "Con el programa «Si está oscuro», suelta una alpaca y descubre el error: la pantalla cuenta más de las que entraron.",
      hint: "Pulsa «Una alpaca» y compara el número de la pantalla con «Entraron de verdad».",
    },
    {
      kind: "flag",
      flag: "exact-five",
      prompt:
        "Arregla el programa: haz entrar 5 alpacas o más y que la pantalla diga el número exacto.",
      hint: "Elige «Solo en el cambio» y pulsa «Rebaño de 5». Espera a que entre la última.",
    },
    {
      kind: "flag",
      flag: "glued",
      prompt:
        "Engaña a la barrera: con el programa bueno, logra que la pantalla cuente menos alpacas de las que entraron.",
      hint: "Con «Solo en el cambio», pulsa «Dos pegadas». Entre las dos la luz no vuelve a pasar.",
    },
    {
      kind: "flag",
      flag: "blind",
      prompt:
        "Deja ciego al contador: que pasen 3 alpacas o más y la pantalla siga en 0.",
      hint: "Baja el «Límite de oscuro» hasta 100. Con una alpaca delante el sensor marca unos 150, y eso no es menos que 100.",
    },
  ],
  circuitParts: [
    {
      model: "arduino-uno",
      name: "Arduino Uno",
      summary:
        "El cerebro. Mira el sensor de luz muchas veces por segundo y suma uno cada vez que la luz se corta.",
    },
    {
      model: "ldr",
      name: "Sensor de luz (LDR)",
      summary:
        "El ojo de la barrera. Va en un poste de la puerta, dentro de un tubito negro que apunta a la luz del otro poste.",
    },
    {
      model: "led",
      name: "LED de la barrera",
      summary:
        "La luz que mira el sensor. Siempre está encendida. En la mesa basta un LED común. Para una puerta ancha hace falta un LED de alto brillo o una linterna.",
    },
    {
      model: "resistencia",
      name: "Resistencias: dos de 10 kΩ y una de 220 Ω",
      summary:
        "Una de 10 kΩ forma el divisor con el LDR y la otra acompaña al botón. La de 220 Ω protege al LED.",
    },
    {
      name: "Pantalla LCD 16×2 con adaptador I2C",
      summary:
        "Muestra la cuenta. Con el adaptador I2C soldado atrás solo necesita cuatro cables. Sin adaptador pide doce cables y un potenciómetro.",
    },
    {
      model: "pulsador",
      name: "Botón",
      summary:
        "Vuelve la cuenta a cero antes de que llegue el rebaño. Se conecta igual que en Pulsa un botón.",
    },
    {
      model: "protoboard",
      name: "Protoboard y cables",
      summary:
        "Para armar sin soldar. Además hacen falta dos cables largos de dos hilos, uno para cada poste de la puerta.",
    },
  ],
  sections: [
    {
      title: "Qué vas a construir",
      body: [
        "Un contador para la puerta del corral. En un poste va una luz y en el otro un sensor que la mira. Cada animal que entra corta la luz por un momento, y el Arduino suma uno.",
        "Una pantalla muestra la cuenta. Un botón la vuelve a cero antes de que llegue el rebaño.",
        "El contador no conoce a las alpacas: no sabe cuál es la Chaska ni cuál acaba de parir. Eso lo sabe quien las cuida. Lo que da es un número rápido. Si dice 38 y son 40, ya sabes que hay que salir a buscar antes de que oscurezca.",
      ],
    },
    {
      title: "Cómo funciona la barrera de luz",
      body: [
        "El sensor es un LDR, la resistencia que cambia con la luz. Junto con una resistencia de 10 kΩ forma un divisor, como viste en El divisor de voltaje y en Luz y distancia.",
        "Aquí el LDR va hacia los 5 V y la resistencia fija hacia GND. Conectado así, más luz da un número más alto en A0.",
        "Con la luz del LED llegando al sensor, analogRead entrega un número alto, por ejemplo 800. Cuando un animal se pone en medio, baja a unos 150. El programa llama oscuro a todo lo que esté por debajo de un límite, por ejemplo 400.",
      ],
    },
    {
      title: "Contar una sola vez",
      body: [
        "Parece fácil: si está oscuro, suma uno. Pero el loop se repite miles de veces por segundo y una alpaca tarda uno o dos segundos en pasar. El Arduino sumaría muchísimas veces por cada animal.",
        "La solución es sumar solo en el cambio: cuando ahora está oscuro y en la vuelta anterior estaba claro. Para eso el programa guarda en la variable antes lo que vio la última vez.",
        "Es la misma idea del programa Interruptor de Pulsa un botón: lo que importa es el instante en que algo cambia. En el simulador puedes ver los dos programas, el que cuenta mal y el que cuenta bien.",
      ],
    },
    {
      title: "Qué necesitas",
      body: [
        "Un Arduino Uno con su cable USB, un LDR, un LED, dos resistencias de 10 kΩ, una de 220 Ω, una pantalla LCD de 16×2 con adaptador I2C, un botón, una protoboard y cables.",
        "Si no tienes pantalla, puedes empezar sin ella. Usa Serial.println(cuenta) y mira el número en la computadora, como en Guardar y enviar datos.",
        "Para la puerta de verdad necesitas dos cables largos de dos hilos y un tubito negro de unos 5 cm para el LDR. Sirve un pedazo de manguera negra o una cartulina negra enrollada.",
      ],
    },
    {
      title: "Pasos de armado",
      body: [
        "1. Con el Arduino desconectado, une el pin 5V con la línea roja de la protoboard y un pin GND con la línea azul.",
        "2. Pon el LDR con una pata en la fila 5 y la otra en la fila 8. Un cable une la fila 5 con la línea roja. Una resistencia de 10 kΩ va de la fila 8 a la línea azul. Otro cable une la fila 8 con el pin A0.",
        "3. Pon el LED con la pata larga en la fila 14 y la corta en la fila 15. La resistencia de 220 Ω va de la línea roja a la fila 14. Un cable une la fila 15 con la línea azul. Este LED no usa ningún pin: queda siempre encendido.",
        "4. Pon el botón sobre el canal del centro, en las filas 20 y 22. Un cable une la fila 20 con la línea roja y otro une la fila 22 con el pin 2. La otra resistencia de 10 kΩ va de la fila 22 a la línea azul.",
        "5. Conecta la pantalla con cuatro cables: GND a GND, VCC a 5V, SDA al pin A4 y SCL al pin A5.",
        "6. Dobla las patas del LED y del LDR para que se miren de frente, a unos 5 cm. Revisa todo y conecta el USB.",
      ],
    },
    {
      title: "El programa, línea por línea",
      body: [
        "Antes de empezar instala la biblioteca LiquidCrystal I2C desde el menú Programa, Incluir biblioteca, Administrar bibliotecas. La pantalla LCD la verás con calma en Sonidos y pantallas. Aquí solo usas tres órdenes.",
        "#include <LiquidCrystal_I2C.h> y LiquidCrystal_I2C lcd(0x27, 16, 2); Las dos primeras líneas presentan la pantalla: su dirección y su tamaño, 16 letras en 2 filas.",
        "int cuenta = 0; y bool antes = false; Dos cajitas de memoria. Una guarda cuántos animales van. La otra recuerda si en la vuelta anterior estaba oscuro.",
        "void setup() { lcd.init(); lcd.backlight(); } Se hace una sola vez: despierta la pantalla y enciende su luz. Las líneas que siguen van dentro de void loop() { }, en este orden.",
        "int luz = analogRead(A0); Lee el sensor de luz.",
        "bool oscuro = luz < 400; Vale verdadero si algo tapa la luz.",
        "if (oscuro && !antes) cuenta++; Suma uno solo si ahora está oscuro y antes no lo estaba. El signo ! quiere decir «no».",
        "antes = oscuro; Guarda lo que vio, para la próxima vuelta.",
        "if (digitalRead(2) == HIGH) cuenta = 0; Si alguien pulsa el botón, la cuenta vuelve a cero.",
        'lcd.setCursor(0, 0); y lcd.print("Alpacas: " + String(cuenta) + "  "); Van al comienzo de la primera fila y escriben la cuenta. Los espacios del final borran números viejos.',
        "delay(20); Un descanso muy corto. Así un parpadeo de la luz no se cuenta dos veces.",
      ],
    },
    {
      title: "Cómo probarlo",
      body: [
        "Primero elige tu límite. Añade por un rato estas dos líneas al final del loop: lcd.setCursor(0, 1); y lcd.print(luz); Así la segunda fila muestra lo que lee el sensor.",
        "Anota el número con la luz llegando y el número con tu mano en medio. El límite debe quedar en la mitad de los dos. Si lees 800 y 150, un límite de 400 o 500 está bien.",
        "Ahora pasa la mano despacio: la cuenta debe subir de uno en uno. Deja la mano quieta en medio: no debe seguir subiendo. Pulsa el botón: vuelve a cero.",
        "Por último pasa dos dedos juntos y luego separados. Vas a ver con tus propios ojos cuándo la barrera cuenta uno y cuándo cuenta dos.",
      ],
    },
    {
      title: "Llévalo al corral",
      body: [
        "La luz de un LED común solo alcanza unos centímetros. Para una puerta de un metro usa una linterna LED o un LED de alto brillo, bien apuntado al tubito del sensor. No uses punteros láser: dañan los ojos de las personas y de los animales.",
        "Estrecha la entrada con palos para que las alpacas pasen de una en una. Así también es más fácil mirarlas.",
        "Pon la luz y el sensor a la altura del pecho de las alpacas, a unos 60 cm del suelo. Amarra los cables por detrás de los postes, o mételos en una manguera: a los animales les gusta rascarse y morder.",
        "El Arduino y la pantalla van en un táper con tapa transparente, colgado alto y bajo un techito. Dales energía por el USB con una batería externa. Pide ayuda a una persona adulta para cortar y pelar los cables largos.",
        "De día el sol alumbra tanto al sensor que la sombra de un animal casi no se nota. Por eso el tubito negro ayuda, y por eso funciona mejor al atardecer: justo cuando vuelve el rebaño.",
      ],
    },
    {
      title: "Lo que el contador no sabe",
      body: [
        "Dos alpacas que entran pegadas tapan la luz una sola vez. Para la barrera son un solo animal.",
        "Una cría pequeña puede pasar por debajo de la luz. Un perro, o tú mismo, cuentan como una alpaca más. Y si una alpaca entra y vuelve a salir, cuenta dos veces.",
        "Por eso el número de la pantalla es una ayuda, no la verdad. Si no coincide con el rebaño, mira y cuenta otra vez. Los ojos de quien pastorea siguen mandando.",
      ],
    },
    {
      title: "Si no funciona",
      body: [
        "La pantalla está encendida pero no se ve nada: gira con un desarmador el tornillito azul de atrás hasta que aparezcan las letras. Si sigue vacía, cambia 0x27 por 0x3F en el programa.",
        "El programa da error en lcd.init(): con algunas bibliotecas esa orden se llama lcd.begin().",
        "No cuenta nada: la luz no le llega al sensor o el límite es muy bajo. Mira la lectura en la segunda fila y vuelve a elegir el límite.",
        "Cuenta de más: el límite quedó muy cerca de una de las dos lecturas, o la luz del sol entra al tubito. Ponlo en la mitad y apunta mejor el sensor.",
        "La cuenta vuelve a cero sola: falta la resistencia de 10 kΩ del botón. Sin ella el pin 2 queda al aire y lee al azar.",
      ],
    },
  ],
  quiz: [
    {
      question:
        "¿Qué le pasa a la lectura de A0 cuando una alpaca cruza la puerta?",
      options: [
        "Sube, porque la alpaca da calor",
        "Baja, porque su cuerpo tapa la luz que llegaba al LDR",
        "No cambia",
      ],
      answer: 1,
      explanation:
        "En este circuito más luz da un número más alto. Cuando el animal tapa la luz, la lectura cae por debajo del límite.",
    },
    {
      question: "Un programa dice if (oscuro) cuenta++; ¿Qué sale mal?",
      options: [
        "Suma muchas veces por cada animal, porque el loop se repite mientras la luz sigue tapada",
        "No suma nunca",
        "Borra la pantalla",
      ],
      answer: 0,
      explanation:
        "El loop da muchas vueltas mientras el animal pasa, y en cada una vuelve a sumar. Hay que sumar solo en el cambio de claro a oscuro.",
    },
    {
      question: "¿Para qué sirve la variable antes?",
      options: [
        "Para guardar el nombre de cada alpaca",
        "Para que la pantalla brille más",
        "Para recordar si en la vuelta anterior estaba oscuro, y así sumar solo en el cambio",
      ],
      answer: 2,
      explanation:
        "Comparando lo de ahora con lo de antes, el programa descubre el instante en que la luz se corta. Solo ahí suma uno.",
    },
    {
      question:
        "Dos alpacas entran pegadas una a la otra. ¿Qué cuenta la barrera?",
      options: [
        "Dos, siempre",
        "Una sola, porque la luz no volvió a pasar entre las dos",
        "Ninguna",
      ],
      answer: 1,
      explanation:
        "La barrera solo ve luz o sombra. Sin un momento de luz entre los dos animales no puede saber que eran dos.",
    },
  ],
};

export default lesson;
