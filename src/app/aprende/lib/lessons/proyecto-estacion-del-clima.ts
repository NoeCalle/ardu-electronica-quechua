import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "proyecto-estacion-del-clima",
  image: "/aprende/models/dht11.webp",
  thumb: "sensor",
  title: "Proyecto: estación del clima de la chacra",
  subtitle: "El tiempo de tu chacra, día por día",
  ready: true,
  intro:
    "¿Lloverá? ¿Helará esta noche? Los mayores lo saben mirando el cielo, el viento y las señas. Tú vas a sumar algo más: los números de tu propia chacra. Con tres sensores y una pantalla armarás una estación que mide la temperatura, la humedad, la luz y la lluvia, y guarda lo que pasó cada día.",
  assembly: "estacion",
  widget: "weather",
  widgetHint:
    "Mira pasar una semana en la chacra. Cambia el lugar de la estación y compara lo que marca el sensor con el aire de verdad. Luego toca los días del cuaderno.",
  highlights: [
    {
      icon: "chip",
      text: "Tres sensores a la vez: DHT11, LDR y sensor de lluvia",
    },
    {
      icon: "flame",
      text: "Bien ubicada: a la sombra, con aire y lejos de las paredes",
    },
    {
      icon: "book",
      text: "Un cuaderno de campo con la mínima, la máxima, la lluvia y el sol",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "sun-error",
      prompt:
        "Deja la estación al sol y encuentra una hora en que el sensor marque 6 °C o más por encima del aire de verdad.",
      hint: "Compara SENSOR y AIRE cerca del mediodía de un día despejado.",
    },
    {
      kind: "flag",
      flag: "week-good",
      prompt:
        "Lleva la estación a la garita y completa una semana entera de medidas.",
      hint: "Elige «Garita»: la semana empieza de nuevo. Espera hasta que termine el domingo.",
    },
    {
      kind: "flag",
      flag: "frost-night",
      prompt:
        "Encuentra en el cuaderno un día con helada y tócalo para ver qué pasó.",
      hint: "Busca una mínima de 0°. Con la estación pegada a la pared la helada no aparece.",
    },
    {
      kind: "flag",
      flag: "rain-day",
      prompt: "Con la semana completa, toca el día en que llovió más horas.",
      hint: "Espera a que termine el domingo y mira la columna «Lluvia».",
    },
  ],
  circuitParts: [
    {
      model: "arduino-uno",
      name: "Arduino Uno",
      summary:
        "El cerebro. Cada hora lee los tres sensores, compara con lo guardado y actualiza la pantalla.",
    },
    {
      model: "dht11",
      name: "Sensor DHT11",
      summary:
        "Mide la temperatura y la humedad del aire. Va al pin 2. Mide de 0 a 50 °C: no baja de cero.",
    },
    {
      name: "Sensor de lluvia",
      summary:
        "Una placa con pistas y un módulo pequeño. Las gotas unen las pistas y el número del pin A1 baja. Dice si llueve, no cuánta agua cae.",
    },
    {
      model: "ldr",
      name: "Sensor de luz (LDR)",
      summary:
        "Con una resistencia de 10 kΩ forma un divisor de voltaje en el pin A0. Sirve para contar las horas de sol fuerte.",
    },
    {
      name: "Pantalla LCD 16×2",
      summary:
        "Muestra las medidas por turnos. Con módulo I2C solo usa cuatro cables: 5V, GND, A4 y A5.",
    },
    {
      model: "resistencia",
      name: "Resistencia de 10 kΩ",
      summary: "La pareja del LDR en el divisor de voltaje.",
    },
    {
      model: "protoboard",
      name: "Protoboard y cables",
      summary:
        "Para armar sin soldar. Los cables de los sensores deben alcanzar desde la caja hasta la garita.",
    },
    {
      name: "Garita y caja",
      summary:
        "La garita es una casita blanca con rendijas para el DHT11. La caja cerrada protege al Arduino y a la pantalla.",
    },
  ],
  sections: [
    {
      title: "Qué vas a construir",
      body: [
        "Una estación del clima pequeña. Mide cuatro cosas: temperatura, humedad del aire, luz y lluvia. Una pantalla LCD las muestra por turnos, una después de otra.",
        "Además guarda lo más importante de cada día: la temperatura mínima, la máxima, cuántas horas llovió y cuántas hubo sol fuerte. Eso lo anotarás en un cuaderno de campo.",
        "¿Para qué sirve? Para decidir mejor. Con varias semanas de datos verás cuándo empiezan las lluvias, qué noches hiela y en qué rincón de la chacra hace más frío. No reemplaza lo que saben los mayores: lo acompaña.",
      ],
    },
    {
      title: "Materiales",
      body: [
        "Un Arduino Uno, un sensor DHT11, un sensor de lluvia con su módulo, un LDR, una resistencia de 10 kΩ, una pantalla LCD 16×2 con módulo I2C, protoboard y cables.",
        "Si no tienes pantalla, igual funciona: verás los datos en la computadora, como en «Guardar y enviar datos». Si no consigues el sensor de lluvia, puedes dibujar pistas con papel de aluminio pegado en un plástico, sin que se toquen.",
        "Para vivir afuera necesita energía. Un Arduino con pantalla gasta unos 70 mA: seis pilas AA duran poco más de un día. Para muchos días usa un cargador USB portátil o un panel pequeño con batería, como en «Energía solar y baterías». Nunca el enchufe de la pared.",
      ],
    },
    {
      title: "Armado paso a paso",
      body: [
        "1. Lleva el 5V y el GND del Arduino a los dos rieles largos de la protoboard. De ahí tomarán energía todas las piezas.",
        "2. DHT11: la pata + al riel de 5V, la pata − al riel de GND y la pata de datos al pin 2. Es el mismo armado de «Temperatura y humedad».",
        "3. LDR: una pata al 5V y la otra al pin A0. De ese mismo pin A0 sale la resistencia de 10 kΩ hasta el GND. Así, más luz da un número más alto, como en «Luz y distancia».",
        "4. Sensor de lluvia: la placa de pistas se une con dos cables a su módulo. Del módulo salen VCC al 5V, GND al GND y AO al pin A1.",
        "5. Pantalla LCD con módulo I2C: VCC al 5V, GND al GND, SDA al pin A4 y SCL al pin A5.",
        "6. Revisa todo con el Arduino desconectado. Recién después conecta el cable USB.",
      ],
    },
    {
      title: "El programa, línea por línea",
      body: [
        "Arriba del programa van las librerías DHT y LiquidCrystal_I2C, y las variables. Empiezan así: minima = 99 y maxima = -99. Con esos valores, la primera medida siempre los reemplaza.",
        "t = dht.readTemperature(); pide la temperatura al DHT11. Con dht.readHumidity() se pide la humedad.",
        "if (t < minima) minima = t; guarda la temperatura solo si es la más baja del día. La línea siguiente hace lo mismo con la más alta.",
        "if (analogRead(A1) < 500) horasLluvia++; revisa el sensor de lluvia. Seco da un número alto, cerca de 1023. Mojado da un número bajo. Si está mojado, suma una hora de lluvia.",
        "if (analogRead(A0) > 500) horasSol++; hace lo mismo con el LDR: si hay mucha luz, suma una hora de sol.",
        "mostrarEnLCD(); es una función que escribes tú. Adentro usa lcd.setCursor y lcd.print, como en «Sonidos y pantallas».",
        "if (++horas == 24) anotarDia(); cuenta las horas. Cuando llegan a 24, anotarDia() envía una línea con Serial.println: mínima, máxima, horas de lluvia y horas de sol. Después deja todo listo para el día siguiente: horas = 0, minima = 99 y maxima = -99.",
        "delay(3600000); espera una hora, que son 3 600 000 milisegundos. Con esa espera la pantalla cambia solo una vez por hora. En el simulador rota cada dos segundos para que la veas trabajar. Para lograrlo de verdad se usa millis(), que cuenta el tiempo sin detener el programa. Es un buen reto para después.",
        "Ojo: el Arduino no sabe qué hora es. Cuenta 24 horas desde que lo enciendes. Enciéndelo al atardecer, por ejemplo a las 6 de la tarde. Así cada cuenta incluye la madrugada fría y la tarde siguiente.",
      ],
    },
    {
      title: "Dónde ponerla: la garita",
      body: [
        "Un termómetro al sol no mide el aire: se mide a sí mismo, calentado por el sol. Pegado a una pared de adobe tampoco sirve, porque la pared guarda el calor del día y lo suelta de noche. Con ese calor prestado, la helada no aparece en tus datos.",
        "Por eso las estaciones usan una garita: una casita blanca, con rendijas, que da sombra y deja pasar el aire. Ponla a un metro y medio del suelo, sobre pasto o tierra, lejos de paredes y de techos de calamina.",
        "Puedes hacerla con una caja de madera pintada de blanco con rendijas, o con platos blancos de plástico apilados y separados un dedo entre sí. Adentro va solo el DHT11.",
        "El LDR va afuera, mirando al cielo, bajo un pedazo de botella transparente. La placa de lluvia va afuera e inclinada, para que las gotas resbalen y se seque rápido. El Arduino y la pantalla van en una caja cerrada, con los cables saliendo por abajo.",
      ],
    },
    {
      title: "Probar y arreglar",
      body: [
        "Prueba cada sensor antes de salir. Sopla sobre el DHT11: la humedad debe subir. Tapa el LDR con la mano: el número de luz debe bajar. Moja la placa con un dedo: debe decir que llueve.",
        "Para probar no esperes una hora. Cambia un momento el delay a 2000 y verás una medida cada dos segundos.",
        "Si la pantalla está encendida pero no se ven letras, gira con cuidado el tornillito azul de atrás: ajusta el contraste. Si sigue en blanco, prueba la dirección 0x3F en lugar de 0x27 en el programa.",
        "Si la temperatura sale como nan, el DHT11 no responde. Revisa su cable de datos y espera dos segundos entre una medida y otra.",
        "El DHT11 no mide bajo cero y se puede equivocar en 2 °C. Cuando marca 0, anota «helada»: pudo hacer más frío. El DHT22 mide hasta −40 °C y se conecta igual, pero cuesta más.",
        "Las pistas del sensor de lluvia se gastan si tienen corriente todo el tiempo. Un truco: conecta el VCC del módulo al pin 7 y enciéndelo solo un momento antes de medir.",
      ],
    },
    {
      title: "El cuaderno de campo",
      body: [
        "Los datos sirven cuando se juntan. Haz una tabla en un cuaderno: fecha, mínima, máxima, horas de lluvia, horas de sol. Agrega una columna más para lo que tú ves: el cielo, el viento, las señas que conocen tus abuelos.",
        "Si hay una computadora conectada, anotarDia() le envía los números por el monitor serie. Si no, copia cada tarde lo que dice la pantalla, un poco antes de que la cuenta vuelva a empezar.",
        "Después de unas semanas, compara. ¿Las heladas llegaron con cielo limpio y aire seco? ¿Cuántos días seguidos llovió antes de que la tierra quedara lista para sembrar? Lleva tu cuaderno a la familia y decidan juntos.",
      ],
    },
  ],
  quiz: [
    {
      question:
        "¿Por qué el DHT11 va dentro de una garita blanca con rendijas?",
      options: [
        "Para que mida el aire, y no el calor del sol o de una pared",
        "Para que la pantalla se vea mejor",
        "Para que gaste menos pilas",
      ],
      answer: 0,
      explanation:
        "La garita da sombra y deja pasar el aire. Así el sensor marca la temperatura del aire y no la suya.",
    },
    {
      question:
        "En la madrugada el DHT11 marcó 0 °C. ¿Qué anotas en el cuaderno?",
      options: [
        "Que el sensor se malogró",
        "Que hubo helada: el DHT11 no baja de 0, pudo hacer más frío",
        "Que hizo exactamente 0 °C",
      ],
      answer: 1,
      explanation:
        "El DHT11 solo mide de 0 a 50 °C. Si marca 0, la temperatura real pudo ser de varios grados bajo cero.",
    },
    {
      question: "¿Qué te dice el sensor de lluvia de pistas?",
      options: [
        "Cuántos litros de agua cayeron",
        "Si lloverá mañana",
        "Si está mojado o seco: por eso contamos horas de lluvia",
      ],
      answer: 2,
      explanation:
        "Las gotas unen las pistas y el número baja. Sabe si llueve, pero no cuánta agua cae. Para eso se usa un pluviómetro.",
    },
    {
      question:
        "Tu cuaderno muestra cielo limpio, aire seco y mínimas que bajan. Los mayores también ven señas de helada. ¿Qué haces?",
      options: [
        "Nada, porque los sensores pueden fallar",
        "Juntar las dos cosas y proteger los cultivos esta noche",
        "Apagar la estación para que no se dañe",
      ],
      answer: 1,
      explanation:
        "Los datos y el saber de los mayores dicen lo mismo. Juntos dan más seguridad para decidir.",
    },
  ],
};

export default lesson;
