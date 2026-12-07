import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "proyecto-fitotoldo",
  image: "/aprende/models/fitotoldo.webp",
  thumb: "sensor",
  title: "Proyecto: fitotoldo inteligente",
  subtitle: "Cuida las plantas día y noche",
  ready: true,
  intro:
    "Un fitotoldo es un invernadero de plástico. Adentro crecen verduras aunque afuera caiga helada. Pero alguien tiene que cuidarlo: abrir cuando hace calor, abrigar cuando hiela y regar a tiempo. En este proyecto ese cuidador será un Arduino, con todo lo que ya aprendiste.",
  assembly: "fitotoldo",
  widget: "greenhouse",
  widgetHint:
    "Deja correr el día y mira cómo están las plantas. Ajusta los tres límites y reinicia el día para probar de nuevo.",
  highlights: [
    {
      icon: "chip",
      text: "Dos sensores: el DHT11 mide el aire y otro mide la tierra",
    },
    {
      icon: "bolt",
      text: "Tres relés: ventilador, luz de calor y bomba de riego",
    },
    {
      icon: "book",
      text: "Límites dobles para que los relés no cambien a cada rato",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "frost-safe",
      prompt:
        "Protege de la helada: que adentro no baje de 4 °C en toda la madrugada.",
      hint: "Sube el límite «Abrigar bajo» a 5 °C o más y reinicia el día. La luz debe encender antes de que haga demasiado frío.",
    },
    {
      kind: "flag",
      flag: "perfect-day",
      prompt:
        "Logra un día completo sin que las plantas pasen frío, calor ni sed.",
      hint: "El resumen del final dice qué falló. Cambia ese límite y reinicia el día.",
    },
    {
      kind: "flag",
      flag: "low-water",
      prompt: "Cuida el agua: termina un día sin sed usando menos de 2 litros.",
      hint: "Regar cuando la tierra todavía está húmeda gasta agua. Baja el límite de riego, pero no tanto que las plantas pasen sed.",
    },
  ],
  circuitParts: [
    {
      model: "arduino-uno",
      name: "Arduino Uno",
      summary:
        "El cerebro. Lee los sensores una y otra vez, compara con los límites y decide qué encender.",
    },
    {
      model: "dht11",
      name: "Sensor DHT11",
      summary:
        "Mide la temperatura y la humedad del aire dentro del fitotoldo.",
    },
    {
      model: "sensor-suelo",
      name: "Sensor de humedad del suelo",
      summary: "Clavado en la tierra, avisa cuando las plantas tienen sed.",
    },
    {
      model: "rele",
      name: "Tres relés",
      summary:
        "Los interruptores que maneja el Arduino. Cada uno enciende una cosa: el ventilador, la luz de calor o la bomba.",
    },
    {
      model: "fitotoldo",
      name: "Ventilador, luz de calor y bomba",
      summary:
        "Los que hacen el trabajo. Todos son de bajo voltaje, de 5 a 12 V, y tienen su propia fuente de energía.",
    },
  ],
  sections: [
    {
      title: "Qué pieza hace qué",
      body: [
        "Los sensores son los sentidos. El DHT11 mide la temperatura y la humedad del aire. El sensor de suelo dice cuánta agua queda en la tierra. El Arduino es el cerebro: lee, compara y decide.",
        "Los relés son las manos. Un pin del Arduino no tiene fuerza para mover un ventilador o una bomba. Por eso cada pin maneja un relé, y el relé enciende la pieza grande con otra fuente de energía.",
      ],
    },
    {
      title: "Tres decisiones",
      body: [
        "El programa repite tres preguntas sin descansar. ¿Hace mucho calor adentro? Enciende el ventilador. ¿Hace mucho frío? Enciende la luz de calor. ¿La tierra está seca? Enciende la bomba.",
        "Cada pregunta es un if con un límite, igual que cuando leíste tu primer sensor. Lo nuevo es que ahora son tres a la vez, y que tú eliges los límites pensando en lo que la planta necesita.",
      ],
    },
    {
      title: "Límites dobles",
      body: [
        "Con un solo límite hay un problema. Si el ventilador enciende a 30 °C y apaga a 29,9 °C, se pasará la tarde encendiendo y apagando. Los relés se gastan con cada cambio.",
        "La solución es usar dos límites: encender por encima de 30 °C y apagar recién por debajo de 28 °C. Ese espacio entre los dos se llama histéresis. Lo mismo vale para la luz de calor y para el riego.",
      ],
    },
    {
      title: "Del simulador a la chacra",
      body: [
        "En un fitotoldo de verdad usa solo bajo voltaje: ventiladores de 12 V, una bomba pequeña de 5 a 12 V y una luz o calentador de 12 V. Nunca conectes nada al enchufe de la pared. Todo puede funcionar con una batería y un panel solar.",
        "Guarda también los datos, como aprendiste antes: la temperatura de cada hora te dirá si tus límites fueron buenos. Empieza con una sola parte, por ejemplo el riego. Cuando funcione bien, suma las otras.",
      ],
    },
  ],
  quiz: [
    {
      question: "¿Por qué el Arduino usa un relé para encender la bomba?",
      options: [
        "Porque la bomba necesita más corriente de la que puede dar un pin",
        "Porque el relé mide la humedad",
        "Porque así la bomba gasta menos agua",
      ],
      answer: 0,
      explanation:
        "Un pin da muy poca corriente. El relé es un interruptor que el pin maneja, y deja pasar la energía de otra fuente.",
    },
    {
      question: "¿Para qué sirven los límites dobles?",
      options: [
        "Para que el sensor mida más rápido",
        "Para que el relé no encienda y apague a cada rato",
        "Para gastar más energía",
      ],
      answer: 1,
      explanation:
        "Con dos límites, el relé enciende en un valor y apaga en otro. Así cambia pocas veces y dura más.",
    },
    {
      question:
        "Esta noche caerá helada. ¿Qué debe hacer el fitotoldo inteligente?",
      options: [
        "Encender el ventilador",
        "Regar más",
        "Encender la luz de calor antes de que adentro haga demasiado frío",
      ],
      answer: 2,
      explanation:
        "La luz de calor sube unos grados la temperatura. Debe encender antes de llegar al frío que daña a las plantas.",
    },
  ],
};

export default lesson;
