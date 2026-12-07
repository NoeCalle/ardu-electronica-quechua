import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "proyecto-puerta-del-gallinero",
  image: "/aprende/models/servo.webp",
  thumb: "sensor",
  title: "Proyecto: puerta del gallinero",
  subtitle: "Abre al amanecer, cierra al anochecer",
  ready: true,
  intro:
    "Las gallinas madrugan más que tú, y de noche hay que protegerlas del zorro. En este proyecto vas a construir una puerta que se abre sola al amanecer y se cierra sola al anochecer. Usarás un sensor de luz, un servo y dos ideas nuevas: dos límites distintos y una espera.",
  assembly: "gallinero",
  widget: "coop",
  widgetHint:
    "Deja correr el día con los ajustes como están y mira el fallo. Luego cambia los dos límites y la espera hasta que todas las gallinas duerman a salvo.",
  highlights: [
    {
      icon: "chip",
      text: "Un LDR mira el cielo y un servo mueve la puerta",
    },
    {
      icon: "book",
      text: "Dos límites distintos: uno para abrir y otro para cerrar",
    },
    {
      icon: "bolt",
      text: "Una espera de minutos para que una nube o una linterna no la muevan",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "dance",
      prompt:
        "Mira el fallo: con los dos límites en 400 y sin espera, deja que la puerta se mueva 6 veces o más en un día.",
      hint: "No cambies nada. Al amanecer y al atardecer la luz tiembla cerca de 400 y la puerta baila.",
    },
    {
      kind: "flag",
      flag: "all-safe",
      prompt:
        "Termina un día con las 5 gallinas adentro y sin que entre el zorro.",
      hint: "Baja «Cerrar bajo» a 150 para que cierre cuando ya entró la última, y pon una espera de 10 min para que la linterna no abra la puerta.",
    },
    {
      kind: "flag",
      flag: "two-moves",
      prompt:
        "Logra un día a salvo en que la puerta se mueva solo 2 veces: una para abrir y otra para cerrar.",
      hint: "Ni el nubarrón de la 1 de la tarde ni la linterna de la noche deben moverla. Separa los dos límites y usa la espera.",
    },
    {
      kind: "flag",
      flag: "early",
      prompt:
        "Las gallinas madrugan: que la puerta abra antes de las 06:00, con todas a salvo y solo 2 movimientos.",
      hint: "Baja «Abrir sobre» a 200. Con un límite tan bajo, solo la espera impide que la linterna abra la puerta de noche.",
    },
  ],
  circuitParts: [
    {
      model: "arduino-uno",
      name: "Arduino Uno",
      summary:
        "El cerebro. Lee la luz una vez por segundo y decide si ya es de día o de noche.",
    },
    {
      model: "ldr",
      name: "Sensor de luz (LDR)",
      summary:
        "Mira el cielo. Con una resistencia de 10 kΩ forma un divisor de voltaje que entrega un número de 0 a 1023.",
    },
    {
      model: "servo",
      name: "Servomotor",
      summary:
        "El músculo. Con un palito largo y un hilo, sube y baja la puerta.",
    },
    {
      model: "resistencia",
      name: "Resistencias",
      summary:
        "Dos de 10 kΩ: una para el divisor del LDR y otra para el botón.",
    },
    {
      model: "pulsador",
      name: "Botón manual",
      summary: "Para abrir o cerrar la puerta a mano cuando tú lo decidas.",
    },
  ],
  sections: [
    {
      title: "Qué vas a construir",
      body: [
        "Una puerta pequeña para el gallinero, que sube y baja sola. Un sensor de luz mira el cielo. Cuando amanece, un servo levanta la puerta y las gallinas salen a comer. Cuando anochece y ya todas entraron, el servo la baja.",
        "En tu casa ya saben cuándo encerrar a las gallinas, y lo hacen bien. Esta puerta no reemplaza ese cuidado. Ayuda el día que la familia vuelve tarde de la chacra o sale de viaje, porque el zorro no perdona una noche con la puerta abierta.",
        "Hazla primero como maqueta, con una caja de cartón. Cuando funcione varios días seguidos, recién llévala al gallinero de verdad.",
      ],
    },
    {
      title: "Qué necesitas",
      body: [
        "Un Arduino Uno, un LDR, dos resistencias de 10 kΩ, un servomotor, un botón, una protoboard y cables. Para la energía: el cable USB con un banco de energía, y un portapilas de 4 pilas AA para el servo.",
        "Para la puerta: una lámina liviana de cartón grueso, plástico corrugado o triplay delgado, dos listones de madera como guías, un palito de unos 15 cm, hilo de pescar y un contrapeso, que puede ser una bolsita con piedras.",
        "Casi todo se consigue sin gastar: el cartón de una caja, los listones de una jaba de fruta, el hilo de un costal. En la pestaña Piezas está el detalle de cada pieza electrónica.",
      ],
    },
    {
      title: "Cómo se mueve la puerta",
      body: [
        "La puerta sube y baja entre dos guías, como una compuerta de acequia. Así el zorro no puede abrirla empujando con el hocico.",
        "El brazo del servo es muy corto: solo movería la puerta unos centímetros. Por eso se le pega un palito de 15 cm. Cuando el servo gira de 0 a 90 grados, la punta del palito sube unos 20 cm y jala la puerta con un hilo.",
        "Pero un palito largo le quita fuerza al servo. Un servo pequeño levanta apenas unos 50 gramos en la punta de ese palito. La solución es un contrapeso: otro hilo sale de la puerta, pasa por un clavo liso arriba y termina en una bolsita con piedras. El contrapeso carga casi todo el peso y el servo solo hace la diferencia.",
        "Deja la puerta un poco más pesada que el contrapeso. Así, si se acaba la energía, la puerta tiende a bajar y no a subir.",
      ],
    },
    {
      title: "Pasos de armado",
      body: [
        "1. Sin conectar la energía, pon el LDR en la protoboard. Una pata va a 5 V. La otra pata va al pin A0 y también a una resistencia de 10 kΩ que termina en GND. Es el divisor de voltaje de Luz y distancia: más luz, número más alto.",
        "2. Conecta el servo: el cable naranja o amarillo va al pin 9, el rojo al positivo del portapilas y el marrón o negro al negativo.",
        "3. Une el negativo del portapilas con un pin GND del Arduino. Sin esa tierra común, el servo no entiende la señal.",
        "4. Pon el botón: una pata a 5 V y la otra al pin 2. Del pin 2 sale también una resistencia de 10 kΩ a GND, como en Pulsa un botón.",
        "5. Pega el palito al brazo del servo y fija el servo arriba de la puerta. Amarra el hilo de la punta del palito a la puerta y arma el contrapeso.",
        "6. Saca el LDR afuera con dos cables largos. Ponlo mirando al cielo, lejos de focos y de ventanas con luz, y tápalo con un pedazo de botella transparente para que no se moje.",
        "7. Pide a una persona adulta que te ayude a cortar la madera y a clavar las guías. Revisa todo y recién entonces conecta el USB.",
      ],
    },
    {
      title: "Dos límites y una espera",
      body: [
        "La idea más simple sería una sola regla: si la luz pasa de 400, abre; si baja de 400, cierra. Pruébala en el simulador. Al amanecer y al atardecer la luz tiembla cerca de 400, y la puerta sube y baja sin parar.",
        "Primer arreglo: dos límites distintos, como en el fitotoldo. Abrir cuando la luz pasa de 200 y cerrar recién cuando baja de 150. Entre los dos números, la puerta se queda como está. Eso se llama histéresis.",
        "Pero los dos límites no bastan. A media tarde pasa un nubarrón y la luz cae de golpe. De noche alguien cruza el patio con una linterna y el sensor cree que amaneció. Si la puerta se abre a las 9 de la noche, el zorro entra.",
        "Segundo arreglo: una espera. El programa no le cree a la luz hasta que el cambio dura 10 minutos seguidos. Una nube pasa y una linterna se va, pero el amanecer y el anochecer se quedan.",
        "Cerrar con un límite bajo tiene otra ventaja: da tiempo a las rezagadas. Las gallinas vuelven solas cuando la luz baja, pero siempre hay una que llega al final. Si la puerta cierra muy temprano, esa gallina se queda afuera.",
      ],
    },
    {
      title: "El programa, línea por línea",
      body: [
        "Arriba de todo van los ajustes: const int ABRIR = 200, CERRAR = 150, ESPERA = 600; Son los dos límites de luz y la espera en segundos: 600 segundos son 10 minutos.",
        "Luego, la memoria: bool dia = false; int cuenta = 0; int angulo = 0; El programa recuerda si cree que es de día, cuántos segundos lleva dudando y dónde está la puerta.",
        "En void setup() van dos órdenes: puerta.attach(9); y pinMode(2, INPUT); Preparan el servo en el pin 9 y el botón en el pin 2. Lo que sigue va dentro de void loop() { }.",
        "int luz = analogRead(A0); Lee el LDR: un número de 0 a 1023.",
        "if (luz > ABRIR && !dia) cuenta++; Si hay mucha luz y el programa cree que es de noche, suma un segundo a la cuenta. El signo ! quiere decir «no».",
        "else if (luz < CERRAR && dia) cuenta++; Lo mismo al revés: hay poca luz y el programa cree que es de día.",
        "else cuenta = 0; Si la luz vuelve a estar de acuerdo con lo que el programa cree, la cuenta empieza de nuevo. Por eso una nube corta nunca llega a 600.",
        "if (cuenta > ESPERA) { dia = !dia; mover(dia); cuenta = 0; } Si la duda duró más de 10 minutos, el programa cambia de idea y mueve la puerta: la abre si ahora es de día y la cierra si es de noche.",
        "if (digitalRead(2) == HIGH) mover(angulo == 0); El botón manual: si la puerta está abajo, la sube; si está arriba, la baja.",
        "delay(1000); Espera un segundo y vuelve a empezar.",
      ],
    },
    {
      title: "Cerrar despacio",
      body: [
        "La orden mover no lleva el servo de golpe. Primero elige la meta: 90 grados para abrir y 0 para cerrar. Después repite una línea hasta llegar: while (angulo != meta) { angulo += paso; puerta.write(angulo); delay(80); }",
        "La palabra while quiere decir «mientras»: mientras el ángulo no sea la meta, avanza un grado y espera 80 milisegundos. El paso vale 1 para subir y -1 para bajar. La puerta tarda unos 7 segundos en cerrar.",
        "Así, si una gallina está justo en la entrada, siente la puerta y tiene tiempo de moverse. Y el servo no da tirones que rompan el hilo, como viste en Motores y servos.",
      ],
    },
    {
      title: "Cómo probarla",
      body: [
        "No esperes al amanecer. Con todo armado, tapa el LDR con la mano y luego alúmbralo. Para probar rápido, cambia ESPERA a 5: la puerta debe moverse a los 5 segundos, no antes.",
        "Después mide tu propia luz. Los números 200 y 150 son del simulador: tu LDR y tu patio darán otros. Usa Serial.println(luz), como en Guardar y enviar datos, y anota cuánto marca cuando las gallinas piden salir y cuánto cuando ya entró la última.",
        "Pon ABRIR un poco por encima de la primera lectura y CERRAR un poco por debajo de la segunda. Vuelve ESPERA a 600 y deja la maqueta funcionando tres días seguidos antes de confiar en ella.",
      ],
    },
    {
      title: "Llévala al gallinero",
      body: [
        "El Arduino tiene que estar encendido día y noche. Usa un banco de energía por USB, o la batería con panel solar de Energía solar y baterías. Nunca conectes nada al enchufe de la pared.",
        "Guarda el Arduino y las pilas en una caja de plástico, arriba, donde no lleguen la lluvia ni el polvo. Las gallinas picotean todo cable que cuelga: sujétalos bien a la pared.",
        "Las primeras semanas, revisa cada noche que la puerta cerró y que todas están adentro. Si un día falla, el botón manual y tus manos siguen ahí. Una máquina ayuda, pero quien cuida a los animales eres tú.",
      ],
    },
    {
      title: "Si no funciona",
      body: [
        "El servo tiembla o el Arduino se reinicia cuando la puerta se mueve: el servo le quita energía a la placa. Dale sus propias 4 pilas y une los negativos.",
        "La puerta no sube: pesa demasiado para el servo. Aligera la puerta, añade piedritas al contrapeso o acorta el palito.",
        "Abre y cierra muchas veces al amanecer: tus dos límites están muy juntos o la espera es muy corta.",
        "Se abre de noche: algún foco alumbra al LDR. Gíralo hacia el cielo o cámbialo de lugar.",
        "Abre cuando debería cerrar: el LDR y la resistencia están cambiados de lugar. Con el LDR hacia 5 V, más luz da un número más alto.",
      ],
    },
  ],
  quiz: [
    {
      question:
        "¿Para qué sirven dos límites distintos, uno para abrir y otro para cerrar?",
      options: [
        "Para que la puerta no suba y baje cuando la luz tiembla cerca del límite",
        "Para que el servo tenga más fuerza",
        "Para que el LDR mida más rápido",
      ],
      answer: 0,
      explanation:
        "Entre los dos límites la puerta se queda como está. Ese espacio se llama histéresis.",
    },
    {
      question:
        "Son las 9 de la noche y alguien alumbra el sensor con una linterna durante un minuto. La espera es de 10 minutos. ¿Qué hace la puerta?",
      options: [
        "Se abre un minuto y se vuelve a cerrar",
        "Nada: la cuenta no llega a 10 minutos y vuelve a cero",
        "Se queda abierta hasta el amanecer",
      ],
      answer: 1,
      explanation:
        "El programa solo cambia de idea si la luz dura más que la espera. Una linterna de un minuto no alcanza.",
    },
    {
      question: "¿Por qué la puerta debe bajar despacio?",
      options: [
        "Para gastar menos pilas",
        "Porque el LDR es lento",
        "Para dar tiempo a una gallina que esté en la entrada y no dar tirones al hilo",
      ],
      answer: 2,
      explanation:
        "Un grado cada vez, con una pequeña espera, cuida a las gallinas, al hilo y al servo.",
    },
    {
      question:
        "El servo tiembla y el Arduino se reinicia cada vez que la puerta se mueve. ¿Qué haces?",
      options: [
        "Le doy al servo sus propias pilas y uno los negativos",
        "Lo conecto al enchufe de la pared",
        "Quito la resistencia del LDR",
      ],
      answer: 0,
      explanation:
        "Un servo que hace fuerza pide más corriente de la que da la placa. Con su propia fuente y los GND unidos, el problema se va.",
    },
  ],
};

export default lesson;
