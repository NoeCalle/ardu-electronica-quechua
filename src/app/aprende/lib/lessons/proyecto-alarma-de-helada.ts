import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "proyecto-alarma-de-helada",
  image: "/aprende/models/zumbador.webp",
  thumb: "sensor",
  title: "Proyecto: alarma de helada",
  subtitle: "Que la helada no te encuentre dormido",
  ready: true,
  intro:
    "La helada llega de madrugada, cuando todos duermen, y quema los cultivos. Los abuelos la ven venir en el cielo limpio y en el aire quieto de la tarde. En este proyecto armas un ayudante que no duerme: un sensor mide el frío junto a las plantas y un zumbador te despierta antes de que la temperatura llegue a 0 °C.",
  assembly: "helada",
  widget: "frost",
  widgetHint:
    "Deja correr la noche y mira cuándo suena la alarma y cuándo llega la helada. Cambia el cielo, el límite de aviso y el programa: la noche empieza de nuevo con cada cambio.",
  highlights: [
    {
      icon: "chip",
      text: "El sensor LM35 entrega 10 milivoltios por cada grado",
    },
    {
      icon: "book",
      text: "La alarma avisa a 3 °C: antes de la helada, no cuando ya llegó",
    },
    {
      icon: "bolt",
      text: "Con dos límites la alarma no se enciende y se apaga a cada rato",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "warned",
      prompt:
        "Deja correr una noche despejada y logra que la alarma avise por lo menos una hora antes de la helada.",
      hint: "Con el cielo despejado, deja avanzar la noche hasta la madrugada. El mensaje de abajo dice con cuánto tiempo avisó.",
    },
    {
      kind: "flag",
      flag: "missed",
      prompt:
        "Busca el punto débil del sensor: consigue que la helada llegue sin que la alarma suene.",
      hint: "El LM35 de este circuito no mide menos de 2 °C. Baja «Avisar bajo» a 1 °C en una noche despejada.",
    },
    {
      kind: "flag",
      flag: "quiet-cloudy",
      prompt:
        "Que nadie se levante por gusto: termina una noche nublada sin ninguna falsa alarma, con un límite que sí sirva para las heladas.",
      hint: "En la noche nublada el aire baja hasta unos 5 °C. Elige «Nublado» y un límite de 2 a 4 °C.",
    },
    {
      kind: "flag",
      flag: "one-ring",
      prompt:
        "Termina una noche despejada con un aviso a tiempo y con la alarma encendida una sola vez.",
      hint: "Con un solo límite la medida baila alrededor del número y la alarma se enciende varias veces. Elige «Dos límites».",
    },
  ],
  circuitParts: [
    {
      model: "arduino-uno",
      name: "Arduino Uno",
      summary:
        "El cerebro. Lee el sensor cada segundo, convierte la lectura en grados y decide si hace sonar la alarma.",
    },
    {
      name: "Sensor de temperatura LM35",
      summary:
        "Parece un transistor: negro, con una cara plana y tres patas. Entrega 10 milivoltios por cada grado. En este circuito mide desde unos 2 °C hacia arriba.",
    },
    {
      model: "zumbador",
      name: "Zumbador pasivo",
      summary:
        "El que te despierta. Suena cuando el pin 8 lo hace vibrar con la orden tone. Si el tuyo es activo, pita con solo recibir 5 V.",
    },
    {
      model: "led",
      name: "LED rojo",
      summary:
        "Una luz que acompaña al sonido. Queda encendida mientras dura la alarma, para ver de lejos que no fue un sueño.",
    },
    {
      model: "resistencia",
      name: "Resistencia de 220 Ω",
      summary:
        "Protege al LED. Sirve cualquiera entre 220 Ω y 1 kΩ: con más ohmios el LED brilla un poco menos.",
    },
    {
      model: "protoboard",
      name: "Protoboard y cables",
      summary:
        "Para armar sin soldar. Además necesitas un cable largo de tres hilos para sacar el sensor hasta las plantas.",
    },
    {
      name: "Caja y energía",
      summary:
        "Un táper con tapa o una botella cortada protege al Arduino. La energía entra por el cable USB, desde un cargador de celular o una batería externa.",
    },
  ],
  sections: [
    {
      title: "Qué vas a construir",
      body: [
        "Una alarma que cuida la chacra de noche. Un sensor mide la temperatura junto a las plantas. Cuando baja de 3 °C, un zumbador suena dentro de la casa y un LED se enciende.",
        "La alarma no detiene la helada. Te despierta a tiempo para que tú y tu familia hagan lo que ya saben hacer.",
        "Tampoco reemplaza a las señas. El cielo limpio lleno de estrellas, el aire quieto y el frío seco de la tarde siguen avisando. La alarma ayuda en la parte más difícil: seguir despierta toda la noche.",
      ],
    },
    {
      title: "Por qué avisar antes de 0 °C",
      body: [
        "La primera razón es el tiempo. Tapar los almácigos o regar toma un buen rato. Si la alarma sonara a 0 °C, la helada ya estaría quemando las hojas.",
        "La segunda razón está en las plantas. En las noches despejadas las hojas pierden su calor mirando al cielo y se enfrían más que el aire. El sensor puede marcar 2 °C cuando la hoja ya está en 0 °C.",
        "La tercera razón es el sensor. El LM35, conectado de esta forma sencilla, no mide por debajo de unos 2 °C. Un límite de 0 °C no sonaría nunca. Por eso avisamos a 3 °C.",
      ],
    },
    {
      title: "Qué hacer cuando suena",
      body: [
        "En cada comunidad se sabe qué hacer. Tapar los almácigos y las plantas tiernas con mantas, plástico o paja. Regar la chacra, porque la tierra mojada guarda mejor el calor del día. Prender fogatas que den humo en los bordes.",
        "Ninguna de estas defensas es segura. En una helada fuerte, de varios grados bajo cero, algo se pierde igual. Lo que más protege es tapar, y solo alcanza para una parte pequeña.",
        "Decidan en familia, antes de la noche, qué se va a cuidar primero. Y si hay que prender fuego, que lo haga una persona adulta.",
      ],
    },
    {
      title: "Qué necesitas",
      body: [
        "Un Arduino Uno con su cable USB, un sensor LM35, un zumbador pasivo, un LED rojo, una resistencia de 220 Ω, una protoboard y cables. Para llegar a las plantas hace falta un cable de tres hilos de 3 a 5 metros.",
        "Si no consigues el LM35, sirve un TMP36. Ese sí mide bajo cero, pero la cuenta cambia: grados = lectura × 500 / 1023 − 50. El DHT11 de Temperatura y humedad no conviene aquí: solo marca grados enteros y se equivoca hasta en 2 °C.",
        "El cable largo puede ser cable de teléfono o de red que ya no se use. Pide ayuda a una persona adulta para cortarlo y pelarlo.",
      ],
    },
    {
      title: "Pasos de armado",
      body: [
        "1. Con el Arduino desconectado, une el pin 5V con la línea roja de la protoboard y un pin GND con la línea azul.",
        "2. Pon el LM35 en las filas 1, 2 y 3, con la cara plana hacia ti. La pata izquierda (fila 1) va a la línea roja. La del medio (fila 2) va al pin A0. La derecha (fila 3) va a la línea azul.",
        "3. Pon el LED con la pata larga en la fila 10 y la pata corta en la fila 11. La resistencia de 220 Ω va de la fila 8 a la fila 10. Un cable une el pin 13 con la fila 8 y otro une la fila 11 con la línea azul.",
        "4. Pon el zumbador con la pata marcada con + en la fila 15 y la otra en la fila 18. Un cable une el pin 8 con la fila 15 y otro une la fila 18 con la línea azul.",
        "5. Revisa cada cable con el dedo, uno por uno. Recién entonces conecta el USB.",
        "6. Toca el LM35 a los pocos segundos. Si quema, está al revés: desconecta el USB en seguida y gíralo.",
      ],
    },
    {
      title: "El programa, línea por línea",
      body: [
        "Arriba de todo va bool alarma = false; Es una cajita de memoria que recuerda si la alarma está encendida. Empieza apagada.",
        "Después va void setup() { pinMode(13, OUTPUT); } Se hace una sola vez: prepara el pin 13 como salida para el LED. Las líneas que siguen van dentro de void loop() { }, en este orden.",
        "int lectura = analogRead(A0); Lee el sensor, como viste en Lee un sensor. Entrega un número de 0 a 1023.",
        "float grados = lectura * 500.0 / 1023; Convierte la lectura en grados. El pin mide hasta 5 V, que son 5000 milivoltios, y el sensor da 10 milivoltios por grado: por eso aparece el 500.",
        "if (grados < 3) alarma = true; Si hace menos de 3 °C, la alarma se enciende.",
        "if (grados > 4) alarma = false; Se apaga recién cuando pasa de 4 °C. Entre 3 y 4 °C se queda como estaba.",
        "digitalWrite(13, alarma); El LED copia a la alarma: encendido o apagado.",
        "if (alarma) tone(8, 2000, 300); Si hay alarma, el zumbador da un pitido agudo de 300 milisegundos. La orden tone la verás a fondo en Sonidos y pantallas.",
        "delay(1000); Espera un segundo y vuelve a medir. Así la alarma pita una vez por segundo.",
      ],
    },
    {
      title: "Por qué dos límites",
      body: [
        "Cada paso de analogRead vale casi medio grado. Además el aire se mueve y el sensor tiembla un poco. Cerca del límite la medida baila: 2,9, luego 3,4, luego 2,9 otra vez.",
        "Con un solo límite la alarma sonaría, callaría y volvería a sonar. Nadie sabría si creerle.",
        "Con dos límites enciende bajo 3 °C y se apaga recién sobre 4 °C. Es la misma histéresis del fitotoldo inteligente. Pruébalo en el simulador con «Un límite» y «Dos límites».",
      ],
    },
    {
      title: "Cómo probarla",
      body: [
        "No hace falta esperar una helada. Cambia por un rato el 3 por un 20 y el 4 por un 21, y carga el programa. Dentro de casa casi siempre hace menos de 20 °C, así que la alarma debe sonar. Si el día está caluroso y no suena, prueba al atardecer.",
        "Ahora aprieta el sensor entre dos dedos. Tu mano lo calienta por encima de 21 °C y la alarma debe callar. Si pasa eso, todo el circuito funciona.",
        "Para ver los grados, añade Serial.println(grados); como aprendiste en Guardar y enviar datos. Compara con un termómetro si hay uno en la posta o en el colegio.",
        "Al terminar, vuelve a poner 3 y 4 y carga el programa otra vez. Una alarma que se quedó en 20 °C sonaría todas las noches.",
      ],
    },
    {
      title: "Llévala a la chacra",
      body: [
        "El Arduino y el zumbador se quedan dentro de la casa, cerca de donde duermes, en un táper con tapa. Solo el sensor sale, al final del cable largo.",
        "Pon el sensor a la altura de las plantas y en la parte más baja de la chacra. El aire frío pesa más y se junta en las hondonadas: ahí hiela primero.",
        "Cubre las tres patas del sensor con cinta aislante o silicona para que el rocío no las junte. Encima ponle un techito pequeño, como media botella de plástico, y amarra el cable a una estaca.",
        "Con un cable de más de 5 metros la medida baila más. Si te pasa, acerca el Arduino a la ventana.",
        "Usa solo el USB. Algunas baterías externas se apagan solas cuando el circuito gasta poco: pruébala una noche entera antes de confiar en ella.",
      ],
    },
    {
      title: "Si no funciona",
      body: [
        "Suena todo el tiempo: el sensor está suelto o el cable largo se cortó. Un pin A0 al aire lee números al azar. También revisa que no hayas dejado los límites de prueba.",
        "Nunca suena: revisa que el zumbador esté en el pin 8 y con la pata + hacia el pin. Recuerda que con un límite de 2 °C o menos el LM35 no llega a avisar.",
        "Marca más de 100 °C o el sensor quema: está al revés. Desconecta y gíralo.",
        "El zumbador apenas se oye: es pequeño. Ponlo cerca de la cama o dentro de un vaso, que hace de bocina.",
      ],
    },
  ],
  quiz: [
    {
      question: "¿Por qué la alarma avisa a 3 °C y no a 0 °C?",
      options: [
        "Porque a 3 °C el zumbador suena más fuerte",
        "Porque así queda tiempo para proteger las plantas, y porque este sensor no mide menos de 2 °C",
        "Porque el Arduino no conoce el número 0",
      ],
      answer: 1,
      explanation:
        "Tapar o regar toma tiempo, las hojas se enfrían más que el aire y el LM35 de este circuito no baja de unos 2 °C. Un aviso a 0 °C llegaría tarde, o no llegaría.",
    },
    {
      question:
        "analogRead(A0) entrega una lectura de 20. ¿Cuántos grados marca el sensor?",
      options: ["Unos 10 °C", "20 °C", "Unos 2 °C"],
      answer: 0,
      explanation:
        "20 × 500 / 1023 da casi 10. Cada paso de la lectura vale cerca de medio grado.",
    },
    {
      question: "¿Para qué sirve el segundo límite, el de 4 °C?",
      options: [
        "Para que el sensor mida más rápido",
        "Para que la alarma suene más fuerte",
        "Para que la alarma no se encienda y se apague a cada rato cuando la medida baila",
      ],
      answer: 2,
      explanation:
        "La alarma enciende bajo 3 °C y se apaga recién sobre 4 °C. Entre los dos números se queda como estaba.",
    },
    {
      question: "¿En qué noches hay más peligro de helada?",
      options: [
        "En las noches nubladas y con lluvia",
        "En las noches despejadas y sin viento",
        "En las noches con mucho viento",
      ],
      answer: 1,
      explanation:
        "Las nubes abrigan como una manta y el viento mezcla el aire. Con cielo limpio y aire quieto, el calor de la tierra se escapa hacia arriba.",
    },
  ],
};

export default lesson;
