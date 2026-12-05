import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "proyecto-carrito-esquiva",
  image: "/aprende/models/motor.webp",
  thumb: "arduino",
  title: "Proyecto: carrito que esquiva",
  subtitle: "Anda solo y no se choca",
  ready: true,
  intro:
    "Un carrito que anda solo por el patio y no se choca con nada. Lleva dos motores, un sensor que mide lo que tiene delante y un Arduino que decide: avanzar, frenar o girar. Primero pruébalo aquí, donde chocar no rompe nada.",
  widget: "rover",
  widgetHint:
    "El carrito ya está andando. El cono naranja es lo que ve el sensor. Cambia la velocidad, la distancia de frenado y la forma de girar, y fíjate en los choques y en cuánto patio recorre.",
  highlights: [
    {
      icon: "chip",
      text: "Un sensor de ultrasonido mide la distancia a lo que hay delante",
    },
    {
      icon: "bolt",
      text: "Un controlador de motores da la fuerza que los pines no tienen",
    },
    {
      icon: "book",
      text: "Cuanto más rápido va, desde más lejos tiene que frenar",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "safe-30",
      prompt:
        "Con la velocidad en PWM 200 o más, logra que el carrito ande 30 segundos sin chocar.",
      hint: "El recuadro dice cuántos centímetros necesita para frenar. La distancia «Frena a» tiene que ser mayor que ese número.",
    },
    {
      kind: "flag",
      flag: "full-speed",
      prompt: "A toda velocidad: con PWM 250 o más, 30 segundos sin chocar.",
      hint: "A más velocidad, más largo el frenado. A 255 necesita casi 30 cm: sube «Frena a» hasta pasar ese número.",
    },
    {
      kind: "flag",
      flag: "loop",
      prompt:
        "Descubre una trampa: haz que el carrito pase 20 segundos sin pisar terreno nuevo.",
      hint: "Elige «Alterna» y espera. Gira a un lado y después al otro: un giro deshace al anterior, y va y viene entre las mismas paredes. Con «Rápido» el tiempo corre más.",
    },
    {
      kind: "flag",
      flag: "explore",
      prompt: "Haz que recorra el 60 % del patio sin un solo choque.",
      hint: "Primero arregla el frenado. Después elige «Al azar»: cada giro sale distinto y tarde o temprano entra a todos los rincones.",
    },
  ],
  circuitParts: [
    {
      model: "arduino-uno",
      name: "Arduino Uno",
      summary:
        "El cerebro. Lee el sensor, decide y da órdenes al controlador de motores.",
    },
    {
      model: "ultrasonido",
      name: "Sensor de ultrasonido HC-SR04",
      summary:
        "Los ojos del carrito. Va adelante y mide la distancia a lo que tiene enfrente.",
    },
    {
      model: "motor",
      name: "2 motores con ruedas",
      summary:
        "Uno a cada lado. Si los dos giran igual, el carrito avanza. Si uno gira al revés, el carrito da la vuelta en su sitio.",
    },
    {
      model: "chip-logico",
      name: "Controlador de motores (L298N o L293D)",
      summary:
        "Trae dos puentes H, uno por motor. Recibe las órdenes del Arduino y entrega a los motores la corriente de las pilas, hacia adelante o hacia atrás.",
    },
    {
      model: "bateria-9v",
      name: "Pilas",
      summary:
        "Seis pilas AA en un portapilas para los motores y una batería de 9 V para el Arduino. Los negativos de todo van unidos.",
    },
  ],
  sections: [
    {
      title: "Qué vas a construir",
      body: [
        "Un carrito de tres ruedas que anda solo. Avanza derecho y, cuando su sensor ve algo a menos de 20 cm, frena, retrocede un poco, gira y sigue por otro lado. Así recorre el patio sin chocar con las piedras, el balde ni la pared.",
        "Es un robot pequeño, pero de verdad: tiene ojos (el sensor), cerebro (el Arduino) y músculos (los motores).",
        "Aquí juntas tres cosas que ya aprendiste: medir con eco en Luz y distancia, dar más o menos fuerza en Regula con PWM y mover cosas en Motores y servos.",
      ],
    },
    {
      title: "Cómo funciona",
      body: [
        "Un motor pide mucha más corriente de la que da un pin del Arduino. Por eso un motor nunca se conecta directo a un pin: el pin se malogra. Además, este carrito necesita que cada motor gire hacia adelante y hacia atrás.",
        "Un motor cambia de sentido cuando le cambias el positivo por el negativo. El puente H hace ese cambio sin mover los cables. Son cuatro interruptores hechos con transistores, puestos como una letra H, con el motor al medio. Si se cierran dos en diagonal, la corriente pasa en un sentido. Si se cierran los otros dos, pasa al revés.",
        "El controlador de motores trae dos puentes H, uno para cada motor. El módulo L298N y el chip L293D son los más fáciles de conseguir. El Arduino solo da órdenes: con dos pines dice el sentido de cada motor y con un pin de PWM dice la fuerza. La corriente fuerte sale de las pilas, no del Arduino.",
        "El sensor HC-SR04 va adelante. Manda un sonido que no oímos y mide cuánto tarda el eco. Ve en forma de cono: lo que está al frente lo ve bien, lo que está muy de costado no.",
      ],
    },
    {
      title: "Qué necesitas",
      body: [
        "Un Arduino Uno, un sensor HC-SR04, dos motores amarillos con engranajes y sus ruedas, un controlador L298N, un portapilas de 6 pilas AA, una batería de 9 V con su broche, un interruptor y cables. En la pestaña Piezas está el detalle de cada cosa.",
        "El L298N se queda con casi 2 V en el camino. Por eso con 4 pilas los motores andan sin fuerza: usa 6. Las pilas recargables van muy bien. Si consigues un controlador más pequeño, como el L9110S, casi no pierde voltaje y bastan 4 pilas.",
        "El cuerpo puede ser de cartón grueso, de triplay o una botella de plástico echada. Las ruedas pueden ser tapas de botella pegadas al eje. Atrás va una tercera rueda que gire libre: sirve una canica dentro de una tapa, o un pedazo de plástico redondo que resbale.",
        "Los motores sueltos de un juguete viejo giran muy rápido y casi no tienen fuerza. Los amarillos con engranajes giran más lento y empujan más: esos sirven para un carrito.",
      ],
    },
    {
      title: "Pasos de armado",
      body: [
        "Arma todo con las pilas fuera del portapilas.",
        "1. Pega los dos motores debajo del cartón, uno a cada lado, con las ruedas hacia afuera. Atrás pon la tercera rueda.",
        "2. Sujeta arriba el Arduino, el controlador y los portapilas con cinta o ligas. Pon el sensor adelante, mirando al frente, a unos 5 cm del suelo.",
        "3. Conecta los dos cables del motor izquierdo a las borneras OUT1 y OUT2 del L298N. Los del motor derecho van a OUT3 y OUT4.",
        "4. Quita los dos puentecitos de plástico que tapan ENA y ENB. Une el Arduino con el controlador: pin 5 a ENA, pin 7 a IN1, pin 8 a IN2, pin 9 a IN3, pin 10 a IN4 y pin 6 a ENB.",
        "5. Conecta el sensor: VCC a 5 V, GND a GND, TRIG al pin 12 y ECHO al pin 11.",
        "6. Lleva el positivo del portapilas al interruptor y del interruptor a la bornera de 12 V del L298N. El negativo va a la bornera GND. La bornera de 5 V queda libre.",
        "7. Une con un cable esa misma bornera GND con un pin GND del Arduino. Sin esta unión, el controlador no entiende las órdenes.",
        "8. Conecta la batería de 9 V al conector redondo del Arduino. Revisa todo con calma y recién entonces pon las pilas.",
        "Pide ayuda a una persona adulta para pelar cables, usar silicona caliente o soldar los cables de los motores.",
      ],
    },
    {
      title: "El programa, línea por línea",
      body: [
        "El programa repite una sola pregunta: ¿hay algo cerca? Primero mide: int d = medir(); guarda en d la distancia en centímetros. La función medir() es la de Luz y distancia: manda un pulso por TRIG, espera el eco con pulseIn(11, HIGH, 30000) y divide el tiempo entre 58.",
        "El 30000 es para no quedarse esperando un eco que nunca llega. En ese caso pulseIn devuelve 0. Por eso sigue la línea if (d == 0) d = 400; que significa: si no hubo eco, el camino está libre.",
        "Si no hay nada cerca, avanza: if (d > 20) avanzar(150);. La función avanzar pone el motor izquierdo hacia adelante con digitalWrite(7, HIGH) y digitalWrite(8, LOW), hace lo mismo con los pines 9 y 10 para el derecho, y da la fuerza con analogWrite(5, 150) y analogWrite(6, 150). Ese número va de 0 a 255.",
        "Si hay algo cerca, hace cuatro cosas en orden. parar() pone la fuerza en 0. retroceder(150) invierte los dos motores y delay(400) lo deja retroceder casi medio segundo. girar(150) pone un motor hacia adelante y el otro hacia atrás: el carrito da la vuelta en su sitio.",
        "El tiempo del giro decide el ángulo. Con delay(500) gira siempre lo mismo. Con delay(random(300, 700)) gira un poco distinto cada vez. Para elegir también el lado se usa random(2), que da 0 o 1. En el simulador verás por qué eso ayuda.",
        "Al final va delay(60) antes de medir otra vez. Así el eco anterior se apaga y no confunde al sensor.",
      ],
    },
    {
      title: "Cómo probarlo",
      body: [
        "Primero prueba sin que se escape: pon el carrito sobre una caja, con las ruedas en el aire, y enciéndelo. Las dos ruedas deben girar hacia adelante. Si una gira al revés, cambia de lugar sus dos cables en la bornera.",
        "Acerca la mano al sensor. Las ruedas deben parar, girar al revés un momento y después girar una para cada lado. Con Serial.println(d) puedes ver en la computadora la distancia que mide.",
        "Recién entonces bájalo al suelo, en un patio plano. Empieza lento, con 120 de fuerza, y sube de a pocos. Si choca, haz lo mismo que en el simulador: baja la velocidad o frena desde más lejos.",
      ],
    },
    {
      title: "Si no funciona",
      body: [
        "Si no se mueve nada, revisa las pilas, el interruptor y el cable que une los GND. Mira que ENA y ENB estén en los pines 5 y 6.",
        "Si los motores zumban pero no giran, les falta fuerza. Sube el número de analogWrite o cambia las pilas. Con menos de 80 casi ningún motor arranca.",
        "Si da vueltas en vez de avanzar, un motor está al revés. Cambia de lugar sus dos cables.",
        "Si se va de costado, es normal: no hay dos motores iguales. Dale un poco más de fuerza al lado lento, por ejemplo 150 a uno y 165 al otro.",
        "Si el Arduino se reinicia cuando arrancan los motores, los motores le están quitando energía. Por eso llevan sus propias pilas. Revisa que el Arduino tenga su batería aparte.",
        "Si choca con las patas de una silla o con una tela, no es tu programa. El ultrasonido casi no ve las cosas muy delgadas o blandas, porque no devuelven eco. Tampoco ve lo que está muy de costado.",
        "Cuidado: usa solo pilas. No acerques los dedos ni el pelo a las ruedas y los engranajes. Si un cable se calienta o algo huele a quemado, apaga y revisa: hay un corto.",
      ],
    },
  ],
  quiz: [
    {
      question: "¿Para qué sirve el puente H?",
      options: [
        "Para que el Arduino mida la distancia",
        "Para dar a los motores la corriente de las pilas y poder cambiarles el sentido",
        "Para cargar las pilas",
      ],
      answer: 1,
      explanation:
        "Un pin no tiene fuerza para un motor. El puente H le pasa la corriente de las pilas y puede invertirla para que el motor gire al revés.",
    },
    {
      question: "Subiste la velocidad del carrito y ahora choca. ¿Qué cambias?",
      options: [
        "Lo hago frenar desde más lejos",
        "Lo hago girar más grados",
        "Pongo el sensor atrás",
      ],
      answer: 0,
      explanation:
        "A más velocidad, más largo el frenado. Si el aviso llega muy cerca del obstáculo, no alcanza a detenerse.",
    },
    {
      question:
        "¿Por qué se unen los GND del Arduino, del controlador y de las pilas?",
      options: [
        "Para que las pilas duren más",
        "Para que el carrito pese menos",
        "Para que todos midan el voltaje desde el mismo punto y se entiendan",
      ],
      answer: 2,
      explanation:
        "Una señal es un voltaje medido contra GND. Si los GND no están unidos, el controlador no puede leer las órdenes del Arduino.",
    },
    {
      question:
        "El carrito gira una vez a la izquierda y otra a la derecha, siempre el mismo ángulo, y se queda yendo y viniendo. ¿Qué lo arregla?",
      options: [
        "Ponerle pilas nuevas",
        "Girar un ángulo distinto cada vez, con random",
        "Subir la velocidad",
      ],
      answer: 1,
      explanation:
        "Si los giros son siempre iguales, el camino se repite. Con un poco de azar, cada vuelta sale distinta y el carrito escapa.",
    },
  ],
};

export default lesson;
