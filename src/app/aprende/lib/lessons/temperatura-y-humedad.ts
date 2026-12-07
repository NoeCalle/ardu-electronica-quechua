import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "temperatura-y-humedad",
  image: "/aprende/models/dht11.webp",
  thumb: "sensor",
  title: "Temperatura y humedad",
  subtitle: "El sensor DHT11",
  ready: true,
  intro:
    "¿Hace frío o calor? ¿El aire está seco o húmedo? Las plantas y los animales lo sienten todo el día. Con un sensor DHT11, tu Arduino también puede saberlo y avisarte a tiempo.",
  assembly: "dht",
  widget: "dht",
  widgetHint:
    "Cambia el clima con las escenas o con los controles. El sensor tarda hasta 2 segundos en enterarse.",
  highlights: [
    {
      icon: "chip",
      text: "El DHT11 mide temperatura y humedad del aire con un solo cable de datos",
    },
    {
      icon: "book",
      text: "Se le pregunta cada 2 segundos: es un sensor lento",
    },
    {
      icon: "bolt",
      text: "Comparar con límites convierte la medida en una decisión: ventilar o abrigar",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "abrigar",
      prompt:
        "Lleva el ambiente a una madrugada fría: que el sensor lea menos de 5 °C.",
      hint: "Después de cambiar el clima, espera la siguiente lectura.",
    },
    {
      kind: "flag",
      flag: "vent",
      prompt: "Calienta el fitotoldo hasta que el programa pida ventilar.",
      hint: "El programa ventila cuando la temperatura pasa de 28 °C.",
    },
    {
      kind: "flag",
      flag: "vent-humid",
      prompt: "Ahora haz que ventile solo por la humedad, sin pasar de 28 °C.",
      hint: "Con más de 80 % de humedad también hay que ventilar.",
    },
    {
      kind: "flag",
      flag: "floor",
      prompt: "Baja el ambiente a menos de 0 °C. ¿Qué número marca el sensor?",
      hint: "El DHT11 no mide bajo cero.",
    },
  ],
  circuitParts: [
    {
      model: "dht11",
      name: "Sensor DHT11",
      summary:
        "Una cajita azul con rejilla. Adentro tiene un medidor de humedad, un medidor de temperatura y un chip que convierte todo en números.",
    },
    {
      name: "Pata de datos",
      summary:
        "Por un solo cable el sensor envía los dos números al Arduino. Va a un pin digital, por ejemplo el 2.",
    },
    {
      name: "Librería DHT",
      summary:
        "Un programa ya hecho por otras personas que sabe hablar con el sensor. Tú solo pides readTemperature() y readHumidity().",
    },
    {
      model: "arduino-uno",
      name: "Arduino Uno",
      summary:
        "Le da 5 V al sensor, recibe los números y decide qué hacer con ellos.",
    },
  ],
  sections: [
    {
      title: "Dos medidas en una cajita",
      body: [
        "El DHT11 tiene tres patas: una para 5 V, una para GND y una de datos. Adentro lleva dos sensores pequeños: uno que cambia con la humedad del aire y otro que cambia con la temperatura.",
        "Lo mejor es que no tienes que convertir voltajes. Un chip dentro del sensor hace la cuenta y le manda al Arduino los números ya listos: 18 grados, 60 por ciento de humedad.",
      ],
    },
    {
      title: "Una lectura cada 2 segundos",
      body: [
        "El DHT11 es lento: necesita un momento para medir. Por eso el programa le pregunta cada 2 segundos, con un delay(2000). Si le preguntas más rápido, repite el dato anterior.",
        "Para hablar con él se usa una librería: un programa que otra persona ya escribió y compartió. Con ella basta pedir sensor.readTemperature() y sensor.readHumidity().",
      ],
    },
    {
      title: "De la medida a la decisión",
      body: [
        "Un número solo no cuida a nadie. Lo útil es compararlo con un límite: si en el fitotoldo pasa de 28 °C, hay que ventilar; si baja de 5 °C, hay que abrigar. Y con el aire muy húmedo, más de 80 %, aparecen hongos.",
        "Ojo con los límites del propio sensor: mide de 0 a 50 °C, con un error de unos 2 grados, y de 20 a 90 % de humedad, con un error de unos 5 puntos. No mide bajo cero: para vigilar heladas fuertes se usa su hermano mayor, el DHT22.",
      ],
    },
  ],
  quiz: [
    {
      question:
        "¿Cuántos cables de datos usa el DHT11 para enviar temperatura y humedad?",
      options: [
        "Uno solo",
        "Dos, uno para cada medida",
        "Seis, como los pines analógicos",
      ],
      answer: 0,
      explanation:
        "Los dos números viajan por la misma pata de datos, uno detrás del otro.",
    },
    {
      question: "¿Por qué el programa espera 2 segundos entre lecturas?",
      options: [
        "Para ahorrar pilas",
        "Porque el sensor es lento y necesita ese tiempo para medir",
        "Porque el Arduino se cansa",
      ],
      answer: 1,
      explanation:
        "El DHT11 necesita tiempo para medir. Si le preguntas más rápido, repite el dato anterior o da error.",
    },
    {
      question: "Quieres una alarma para heladas de −5 °C. ¿Sirve el DHT11?",
      options: [
        "Sí, mide cualquier temperatura",
        "No: solo mide de 0 a 50 °C",
        "Sí, pero solo de noche",
      ],
      answer: 1,
      explanation:
        "Bajo cero el DHT11 se queda en 0. Para eso se usa un sensor que mida temperaturas negativas, como el DHT22.",
    },
  ],
};

export default lesson;
