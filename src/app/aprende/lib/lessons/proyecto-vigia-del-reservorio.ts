import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "proyecto-vigia-del-reservorio",
  image: "/aprende/models/ultrasonido.webp",
  thumb: "sensor",
  title: "Proyecto: vigía del reservorio",
  subtitle: "Cuánta agua queda, sin subir a mirar",
  ready: true,
  intro:
    "En la sierra el agua llega por turnos y se guarda en el reservorio. ¿Cuánta queda para regar? ¿Ya está por rebalsar? Con un sensor de ultrasonido que mira el agua desde arriba, cinco luces y un zumbador, vas a armar un vigía que lo dice sin que nadie tenga que subir a mirar.",
  assembly: "vigia",
  widget: "tank",
  widgetHint:
    "Abre el turno de agua para llenar y riega para vaciar. Mira cómo las olas mueven la medida y prueba el promedio. La cuenta de abajo dice para cuántas horas de riego alcanza.",
  highlights: [
    {
      icon: "chip",
      text: "Nivel del agua = altura del sensor − distancia que mide el eco",
    },
    {
      icon: "led",
      text: "Cinco LEDs forman una barra: cada luz vale 20 % del reservorio",
    },
    {
      icon: "trace",
      text: "El promedio de varias medidas calma las olas y los rebotes",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "low-alarm",
      prompt:
        "Riega hasta que suene el aviso de poca agua y cierra el riego antes de bajar de 10 %.",
      hint: "Pulsa «Regar». Cuando quede solo la luz roja y suene el zumbador, pulsa otra vez para cerrar.",
    },
    {
      kind: "flag",
      flag: "calm-bar",
      prompt:
        "Mira cómo salta la medida con una sola lectura. Luego cambia al promedio y déjalo trabajar cinco segundos.",
      hint: "Elige «Promedio de 5» y espera sin cambiarlo. Compara los centímetros de la primera línea del programa.",
    },
    {
      kind: "flag",
      flag: "full-stop",
      prompt:
        "Llena el reservorio y cierra el turno cuando suene el aviso de lleno, sin que rebalse ni una gota.",
      hint: "El aviso suena al pasar de 90 %. Si se rebalsó, riega hasta bajar de 85 % y vuelve a intentarlo.",
    },
    {
      kind: "flag",
      flag: "six-hours",
      prompt:
        "Deja agua justo para 6 horas de riego: entre 60 y 70 cm, con el turno y el riego cerrados.",
      hint: "Cada hora de riego baja 10 cm. Mira la cuenta bajo el dibujo y cierra cuando diga 6 horas y un poco más.",
    },
  ],
  circuitParts: [
    {
      model: "arduino-uno",
      name: "Arduino Uno",
      summary:
        "Lanza el pulso, mide el eco, hace las cuentas y decide cuántas luces encender.",
    },
    {
      model: "ultrasonido",
      name: "Sensor de ultrasonido HC-SR04",
      summary:
        "Mira el agua desde arriba. TRIG va al pin 9 y ECHO al pin 10. Mide de 2 cm a 4 metros.",
    },
    {
      model: "led",
      name: "5 LEDs",
      summary:
        "La barra de nivel, en los pines 3 a 7: uno rojo abajo, uno amarillo y tres verdes.",
    },
    {
      model: "resistencia",
      name: "5 resistencias de 220 Ω",
      summary: "Una para cada LED, para que no se quemen.",
    },
    {
      model: "zumbador",
      name: "Zumbador pasivo",
      summary:
        "En el pin 8. Suena cuando queda poca agua y cuando el reservorio está por rebalsar.",
    },
    {
      model: "protoboard",
      name: "Protoboard y cables",
      summary:
        "Para armar sin soldar. Las luces pueden ir lejos del sensor con un cable largo.",
    },
    {
      name: "Caja y techito",
      summary:
        "Protegen de la lluvia y de la humedad. El sensor mira hacia abajo desde un travesaño de madera.",
    },
  ],
  sections: [
    {
      title: "Qué vas a construir",
      body: [
        "Un medidor de nivel para el reservorio. Un sensor de ultrasonido mira el agua desde arriba y mide a qué distancia está. El Arduino convierte esa distancia en nivel de agua y lo muestra con una barra de cinco luces.",
        "También avisa con un zumbador en dos momentos: cuando queda poca agua y cuando el reservorio está por rebalsar. Así no se pierde ni una gota del turno.",
        "El turno de agua lo reparte la comunidad, y eso no cambia. El vigía te ayuda a aprovecharlo: a cerrar la compuerta a tiempo y a saber para cuántas horas de riego alcanza.",
      ],
    },
    {
      title: "Materiales",
      body: [
        "Un Arduino Uno, un sensor de ultrasonido HC-SR04, cinco LEDs (uno rojo, uno amarillo y tres verdes), cinco resistencias de 220 Ω, un zumbador pasivo, protoboard y cables.",
        "Si no tienes LEDs de colores, usa cinco iguales: lo que importa es cuántos están encendidos. Si solo consigues un zumbador activo, también sirve: cambia tone(8, 880) por digitalWrite(8, HIGH).",
        "Para probar en casa basta un balde o una tina con agua. Para el reservorio necesitas además un palo o listón que cruce de borde a borde, una caja con tapa y energía de pilas o de un cargador USB. Nunca el enchufe de la pared.",
      ],
    },
    {
      title: "Armado paso a paso",
      body: [
        "1. Lleva el 5V y el GND del Arduino a los rieles largos de la protoboard.",
        "2. Sensor HC-SR04: VCC al 5V, GND al GND, TRIG al pin 9 y ECHO al pin 10. Es el mismo armado de «Luz y distancia».",
        "3. Pon los cinco LEDs en fila. La pata larga de cada uno va a un pin: el rojo al 3, el amarillo al 4 y los verdes al 5, 6 y 7.",
        "4. De la pata corta de cada LED sale una resistencia de 220 Ω hasta el GND.",
        "5. Zumbador: la pata + al pin 8 y la otra al GND.",
        "6. Revisa todo con el Arduino desconectado y recién entonces conecta el USB.",
      ],
    },
    {
      title: "El programa, línea por línea",
      body: [
        "Arriba van dos números que tú mides en tu reservorio. ALTURA es la distancia del sensor al fondo. LLENO es el nivel del agua cuando llega al borde. En el simulador son 200 y 180 cm.",
        "int d = promedio(5); mide cinco veces y saca el promedio. Cada medida se hace igual que en «Luz y distancia»: un pulso en TRIG y pulseIn(ECHO, HIGH) para esperar el eco. Entre una y otra hay que esperar 60 milisegundos, para que el eco anterior se apague.",
        "int nivel = ALTURA - d; es la idea del proyecto. Si el sensor está a 200 cm del fondo y el agua está a 150 cm del sensor, hay 50 cm de agua.",
        "int pct = nivel * 100 / LLENO; convierte el nivel en porcentaje. Con 90 cm de agua y LLENO en 180, sale 50 %.",
        "int leds = (pct + 19) / 20; decide cuántas luces encender. Cada luz vale 20 %. Sumar 19 antes de dividir hace que la luz roja siga encendida mientras quede un poco de agua.",
        "encenderBarra(leds); es una función tuya. Con un for recorre los pines 3 a 7 y enciende solo los primeros.",
        "if (pct < 20 || pct > 90) tone(8, 880); hace sonar el zumbador si queda poca agua o si está por rebalsar. Las dos rayitas || quieren decir «o». En cualquier otro caso, noTone(8) lo calla.",
        "Al final un delay(1000) hace que todo se repita una vez por segundo.",
      ],
    },
    {
      title: "Por qué promediar",
      body: [
        "El agua nunca está quieta. El viento hace olas y el chorro del turno la revuelve. Además el sonido rebota en las paredes del reservorio. Por eso una medida sale un poco alta y la siguiente un poco baja.",
        "Con una sola medida la barra salta y el zumbador da falsas alarmas. Con el promedio de cinco, los errores hacia arriba y hacia abajo casi se anulan entre sí.",
        "Si pulseIn no recibe eco, devuelve 0. El programa creería que el agua toca el sensor. Por eso conviene saltarse las medidas que valen 0 antes de promediar.",
      ],
    },
    {
      title: "Instalar y proteger el sensor",
      body: [
        "Ve al reservorio siempre con una persona adulta. El borde resbala y el agua es honda. Nadie debe estirarse sobre el agua para colocar el sensor.",
        "Sujeta el sensor a un palo que cruce el reservorio. Debe mirar recto hacia abajo, lejos de las paredes y lejos del chorro de entrada. Déjalo al menos 20 cm por encima del agua más alta: muy cerca no mide. Tampoco mide a más de 4 metros.",
        "Para saber ALTURA, mide con el reservorio vacío: lo que marque el sensor es la distancia al fondo. Si no puedes vaciarlo, mide con una soga y una piedra.",
        "La humedad es el enemigo del HC-SR04. Ponle un techito, por ejemplo media botella de plástico, y deja libres solo los dos «ojos». El Arduino va en una caja cerrada, con los cables saliendo por abajo para que no entre el agua.",
        "El sensor quiere cables cortos, de menos de 2 metros hasta el Arduino. Las luces y el zumbador sí pueden ir lejos, hasta la casa o la chacra, con un cable largo. Si hay tormenta con rayos, desconecta ese cable.",
        "Si el sensor se malogra con la humedad, existe uno sellado para agua, el JSN-SR04T. Se programa igual, pero no mide a menos de 25 cm.",
      ],
    },
    {
      title: "Probar y arreglar",
      body: [
        "Prueba primero con un balde. Mide la altura con una regla y compara con lo que dice el monitor serie. Echa agua de a pocos y mira cómo sube la barra.",
        "Si siempre marca 0 cm, revisa TRIG y ECHO: es fácil cruzarlos. Si los números saltan mucho, endereza el sensor y aléjalo de las paredes.",
        "Si un LED no enciende, puede estar al revés: la pata larga va hacia el pin. Si la barra se llena de golpe y suena, casi seguro llegó una medida de 0.",
        "Cuando funcione, calcula lo que más importa. Un día de riego, anota cuántos centímetros baja el agua en una hora. Después divide: nivel entre centímetros por hora. Eso da las horas de riego que quedan.",
        "También puedes saber los litros. En un reservorio de 4 m por 5 m, cada centímetro de agua son 200 litros.",
      ],
    },
  ],
  quiz: [
    {
      question:
        "El sensor está a 200 cm del fondo y mide 150 cm hasta el agua. ¿Cuánta agua hay?",
      options: ["350 cm", "150 cm", "50 cm"],
      answer: 2,
      explanation:
        "Nivel = altura del sensor − distancia. 200 − 150 = 50 cm de agua.",
    },
    {
      question: "¿Por qué el programa promedia cinco medidas?",
      options: [
        "Porque las olas y los rebotes cambian cada medida, y el promedio se acerca más al valor real",
        "Porque así el sensor gasta menos energía",
        "Porque el Arduino solo sabe contar hasta cinco",
      ],
      answer: 0,
      explanation:
        "Unas medidas salen altas y otras bajas. Al promediarlas, esos errores casi se anulan.",
    },
    {
      question:
        "El nivel es de 80 cm y al regar el agua baja 10 cm cada hora. ¿Para cuántas horas de riego alcanza?",
      options: ["8 horas", "10 horas", "80 horas"],
      answer: 0,
      explanation: "80 cm entre 10 cm por hora da 8 horas de riego.",
    },
    {
      question: "¿Qué daña más rápido a un HC-SR04 sobre el reservorio?",
      options: [
        "El sonido del zumbador",
        "La humedad que se junta en sus «ojos»",
        "La luz de los LEDs",
      ],
      answer: 1,
      explanation:
        "El HC-SR04 no está hecho para mojarse. Por eso lleva un techito y la electrónica va en una caja cerrada.",
    },
  ],
};

export default lesson;
