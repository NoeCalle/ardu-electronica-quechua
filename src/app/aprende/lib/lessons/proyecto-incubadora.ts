import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "proyecto-incubadora",
  image: "/aprende/models/foco.webp",
  thumb: "sensor",
  title: "Proyecto: incubadora de huevos",
  subtitle: "21 días de calor parejo",
  ready: true,
  intro:
    "Un huevo necesita 21 días de calor parejo para convertirse en pollito. La gallina clueca lo consigue sin estudiar. En este proyecto vas a construir una caja que intenta imitarla: mantiene 37,5 °C y voltea los huevos sola. Y vas a descubrir por qué es tan difícil hacerlo bien.",
  assembly: "incubadora",
  widget: "incubator",
  widgetHint:
    "Deja correr los 21 días y mira cuántos pollitos nacen. Cambia la caja, la banda, el volteo y el ajuste del sensor, y prueba de nuevo.",
  highlights: [
    {
      icon: "flame",
      text: "Un foco de 12 V da el calor y un relé lo enciende y lo apaga",
    },
    {
      icon: "chip",
      text: "El DHT22 se calibra con un termómetro clínico antes de poner huevos",
    },
    {
      icon: "book",
      text: "Un servo inclina la bandeja para voltear los huevos",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "cold-box",
      prompt:
        "Mira el fallo: deja la caja de cartón y espera la primera noche. ¿Qué hace el foco y qué pasa con la temperatura?",
      hint: "No cambies nada. Cuando el cuarto se enfría, el foco se queda encendido y aun así el termómetro baja.",
    },
    {
      kind: "flag",
      flag: "calibrated",
      prompt:
        "Calibra el sensor: mueve el ajuste hasta que el número que usa el programa sea igual al del termómetro bueno, y deja pasar un día.",
      hint: "Mira los números debajo del dibujo: el DHT22 marca 0,5 °C de más. El ajuste tiene que restar eso mismo.",
    },
    {
      kind: "flag",
      flag: "cold-night",
      prompt:
        "Llega al final del día 8, con su noche fría, sin que la caja salga nunca de 36,5 a 38,5 °C.",
      hint: "Hacen falta la caja de tecnopor y la banda de 0,5 °C. Con el sensor calibrado, el calor queda justo en 37,5 °C.",
    },
    {
      kind: "flag",
      flag: "hatch",
      prompt: "Logra que nazcan 10 o más de los 12 pollitos.",
      hint: "Además del calor parejo, voltea los huevos solo hasta el día 18.",
    },
  ],
  circuitParts: [
    {
      model: "arduino-uno",
      name: "Arduino Uno",
      summary:
        "El cerebro. Lee la temperatura cada 2 segundos, decide si enciende el foco y lleva la cuenta de los días.",
    },
    {
      model: "dht22",
      name: "Sensor DHT22",
      summary:
        "Mide la temperatura y la humedad dentro de la caja. Se equivoca medio grado como máximo, y aun así se calibra con un termómetro clínico.",
    },
    {
      model: "foco",
      name: "Foco de 12 V",
      summary:
        "El calentador. Un foco de auto o de moto, de los que se calientan. Tiene su propia fuente de 12 V.",
    },
    {
      model: "rele",
      name: "Relé",
      summary:
        "El interruptor que maneja el Arduino. Enciende y apaga el foco sin que los 12 V toquen la placa.",
    },
    {
      model: "servo",
      name: "Servomotor",
      summary:
        "Inclina la bandeja de los huevos a un lado y al otro, varias veces al día.",
    },
  ],
  sections: [
    {
      title: "Qué vas a construir",
      body: [
        "Una caja abrigada con un foco pequeño que da calor, un sensor que mide la temperatura y un Arduino que enciende y apaga el foco para mantener 37,5 °C. Una bandeja movida por un servo inclina los huevos varias veces al día.",
        "Eso mismo hace la gallina clueca: da calor con su cuerpo, mueve los huevos con el pico y las patas, y casi no se levanta en 21 días. Lo hace mejor que cualquier caja. Una incubadora sirve cuando no hay clueca, o cuando hay más huevos de los que ella puede cubrir.",
        "Te lo decimos desde el comienzo: con estas piezas, es probable que la primera vez nazcan pocos pollitos, o ninguno. No es un fracaso. Vas a aprender a medir, a dudar del sensor y a mejorar la caja. Empieza con pocos huevos.",
      ],
    },
    {
      title: "Lo que necesita un huevo",
      body: [
        "Calor parejo: 37,5 °C durante 21 días. Medio grado de más o de menos todavía sirve. Dos grados de menos atrasan al embrión y lo debilitan. Por encima de 39 °C, muere en pocas horas.",
        "Humedad: entre 50 y 60 %. Se consigue con un plato de agua dentro de la caja. Los últimos 3 días se sube a 65 % o más, con un plato más ancho o una esponja mojada, para que el pollito pueda romper la cáscara.",
        "Volteo: al menos 3 veces al día. Si el huevo se queda quieto, el embrión se pega a la cáscara. Pero desde el día 18 ya no se voltea: el pollito se acomoda para nacer.",
        "Aire: el embrión respira a través de la cáscara. La caja necesita unos huequitos arriba y abajo, del ancho de un lápiz.",
      ],
    },
    {
      title: "Qué necesitas",
      body: [
        "Un Arduino Uno, un sensor DHT22, un módulo relé, un servomotor, un foco de 12 V de auto o de moto con su portafoco, una protoboard y cables. Para la energía: el USB para el Arduino, 4 pilas AA para el servo y una fuente de 12 V para el foco.",
        "El foco tiene que ser de los antiguos, de filamento, que se calientan. Uno de 10 a 21 watts alcanza para una caja chica. Un foco LED casi no calienta y no sirve.",
        "La fuente de 12 V puede ser una batería de moto o un adaptador de 12 V y 2 amperios. El adaptador lo enchufa una persona adulta. Tú solo trabajas del lado de 12 V. Nunca uses un foco de casa de 220 V: ese voltaje mata.",
        "La caja: una de tecnopor, como las que se usan para llevar pescado o helados. Si no hay, una caja de cartón forrada por dentro con tecnopor, paja o lana de oveja, y envuelta en una frazada vieja. También un plato para el agua, una malla o lata para rodear el foco y un termómetro bueno.",
        "El termómetro bueno puede ser uno clínico, de los que se usan para la fiebre: mide justo entre 35 y 42 °C y se equivoca muy poco.",
      ],
    },
    {
      title: "Pasos de armado",
      body: [
        "1. Sin conectar ninguna energía, lleva el DHT22 a la protoboard: la pata de energía a 5 V, la de tierra a GND y la de datos al pin 2. Es el mismo armado del DHT11 de Temperatura y humedad. Si tu DHT22 viene suelto, con 4 patas, una queda libre y hace falta una resistencia de 10 kΩ entre la pata de datos y 5 V. Si viene en módulo, con 3 patas, ya la trae.",
        "2. Conecta el módulo relé: VCC a 5 V, GND a GND e IN al pin 7, como en Relés y bombas.",
        "3. Arma el lado del foco, que es un circuito aparte. El módulo relé tiene tres bornes con tornillo. El positivo de la fuente de 12 V va al borne del medio, marcado COM. Del borne NO sale un cable al foco. El otro contacto del foco vuelve al negativo de la fuente. Los 12 V nunca tocan el Arduino.",
        "4. Conecta el servo: la señal al pin 9, el cable rojo al positivo de las 4 pilas AA y el marrón al negativo. Une ese negativo con GND del Arduino.",
        "5. Fija el portafoco sobre una lata o una tabla, a un lado de la caja, a más de 10 cm de las paredes. Rodéalo con malla. El foco quema: el cartón puede arder y el tecnopor se derrite.",
        "6. Haz la bandeja con cartón grueso o malla, apoyada en un eje al centro: un palito o un alambre que cruza la caja. Otro alambre une el brazo del servo con un borde de la bandeja. Cuando el servo gira, la bandeja se inclina.",
        "7. Pon el DHT22 a la altura de los huevos, lejos del foco, y el termómetro bueno a su lado. Coloca el plato de agua abajo y haz los huequitos de aire.",
        "8. Pide a una persona adulta que revise las conexiones del foco y de la fuente antes de encender.",
      ],
    },
    {
      title: "Por qué el DHT22 y no el DHT11",
      body: [
        "En Temperatura y humedad viste que el DHT11 puede errar unos 2 grados. Para saber si hace frío en la chacra, eso no importa. Para un huevo es demasiado: si el sensor marca 37,5 °C, adentro puede haber 35,5 o 39,5 °C.",
        "Además, muchos DHT11 solo cuentan de grado en grado: 37, 38, y nada en medio. Así no se puede cuidar medio grado.",
        "Por eso aquí se usa el DHT22. Es el hermano mayor del DHT11: se equivoca medio grado como máximo, nota cambios de una décima de grado y mide mejor la humedad. Cuesta un poco más y se conecta casi igual.",
        "En el programa solo cambia una palabra: donde decía DHT11 ahora dice DHT22. Así: DHT dht(2, DHT22);",
        "Medio grado todavía importa para un huevo. Por eso, antes de poner huevos, se calibra: se compara el sensor con un termómetro clínico y se corrige la diferencia. Es la sección que sigue.",
        "Y aun con un buen sensor, mira el termómetro bueno todos los días. Quienes crían con incubadoras de fábrica también lo hacen.",
      ],
    },
    {
      title: "Calibra el sensor con un termómetro clínico",
      body: [
        "Calibrar es comparar tu sensor con un instrumento en el que confías y corregir la diferencia. El termómetro clínico sirve muy bien: está hecho para medir justo alrededor de 37 °C.",
        "1. Arma la caja sin huevos, enciéndela y espera a que el sensor marque cerca de 37,5 °C.",
        "2. Pon el termómetro clínico a la altura de los huevos, pegado al DHT22 pero sin tocarlo. Cierra la caja y espera 30 minutos.",
        "3. Abre, lee rápido el termómetro clínico y anota los dos números: el del termómetro y el que muestra el Arduino en ese momento.",
        "4. Repite la medida 3 veces, en distintos momentos del día, y saca el promedio de las diferencias.",
        "5. Escribe la corrección en el programa. Si el DHT22 marca 38,0 y el termómetro 37,5, tu sensor marca 0,5 de más: AJUSTE = -0.5. Si marcara de menos, el ajuste sería positivo.",
        "6. Sube el programa y compara otra vez. Los dos números deben quedar a menos de 0,2 °C uno del otro.",
        "Ojo con el termómetro: el de vidrio guarda la temperatura más alta que sintió, así que sacúdelo para bajarlo antes de cada medida. El digital está hecho para tocar el cuerpo: en el aire tarda más y puede dar un número algo distinto. Si puedes, usa uno de vidrio o compara con dos termómetros.",
        "Repite la calibración antes de cada nueva tanda de huevos: los sensores cambian un poco con el tiempo.",
        "Pruébalo en el simulador: el DHT22 de la caja marca 0,5 °C de más. Mueve el ajuste hasta que el programa use el mismo número que el termómetro.",
      ],
    },
    {
      title: "Banda estrecha y caja abrigada",
      body: [
        "El programa usa dos límites, igual que el fitotoldo: enciende el foco si la temperatura baja de 37,25 °C y lo apaga si pasa de 37,75 °C. Ese espacio de medio grado es la banda.",
        "Con una banda ancha, de 4 grados, el relé descansa, pero los huevos pasan de 35,5 a 39,5 °C una y otra vez. Con una banda estrecha el calor es parejo. El costo: el relé hace clic muchas más veces. Es normal, pero un relé no dura para siempre. Ten uno de repuesto.",
        "La caja importa tanto como el programa. En una caja de cartón delgado el calor se escapa: en una noche fría el foco queda encendido todo el tiempo y aun así la temperatura cae. Ningún programa arregla eso. El tecnopor grueso, sí.",
        "Pruébalo en el simulador: la misma noche fría, con cartón y con tecnopor.",
      ],
    },
    {
      title: "El programa, línea por línea",
      body: [
        "Arriba van los ajustes: const float META = 37.5, BANDA = 0.5, AJUSTE = -0.5; La temperatura que quieres, el ancho de la banda y la corrección de tu sensor. En los programas, los decimales se escriben con punto.",
        "En void setup() se preparan las piezas: dht.begin(); bandeja.attach(9); pinMode(7, OUTPUT); El sensor, el servo en el pin 9 y el relé en el pin 7. Lo que sigue va dentro de void loop() { }.",
        "float t = dht.readTemperature() + AJUSTE; Lee el sensor y le suma la corrección.",
        "if (t < META - BANDA / 2) digitalWrite(7, HIGH); Si la temperatura bajó de 37,25 °C, enciende el foco.",
        "if (t > META + BANDA / 2) digitalWrite(7, LOW); Si pasó de 37,75 °C, lo apaga. Entre los dos números no cambia nada.",
        "if (isnan(t)) digitalWrite(7, LOW); Si el sensor no responde, la lectura no es un número. Entonces el foco se apaga: es mejor un rato de frío que cocinar los huevos.",
        "int dia = millis() / 86400000 + 1; La orden millis cuenta los milisegundos desde que se encendió el Arduino. Un día tiene 86 400 000. Así el programa sabe en qué día va.",
        "if (dia <= 18 && tocaVoltear()) inclinar(); Hasta el día 18, cada 8 horas inclina la bandeja hacia el otro lado, despacio, grado por grado. Desde el día 19 la deja quieta.",
        "delay(2000); El DHT22 necesita 2 segundos entre una lectura y la siguiente.",
      ],
    },
    {
      title: "Cómo probarla",
      body: [
        "Primero, sin huevos. Enciende todo y deja la caja cerrada un día y una noche enteros. Anota lo que marca el termómetro bueno cada hora que puedas, sobre todo de madrugada.",
        "Si la temperatura se queda entre 37 y 38 °C también en la hora más fría, la caja sirve. Si cae, abriga más: más tecnopor, una frazada encima, un lugar sin corrientes de aire. Si sube demasiado, usa un foco más chico.",
        "Mira la humedad que da el DHT22: si marca menos de 50 %, usa un plato más ancho. Y cuenta los volteos: la bandeja debe cambiar de lado 3 veces al día.",
        "Recién entonces pon los huevos. Deben ser frescos, de menos de una semana, de gallinas que viven con gallo. Al día 7, míralos al trasluz con una linterna en un cuarto oscuro: en los que llevan pollito se ven venitas rojas.",
      ],
    },
    {
      title: "Cuidados",
      body: [
        "El foco quema. No lo toques encendido y no dejes que roce cartón, paja, lana ni tecnopor. La caja debe estar donde una persona adulta la vea todos los días.",
        "Solo bajo voltaje: USB, pilas y la fuente de 12 V. Nada de este proyecto va al enchufe de la pared, salvo el adaptador que conecta una persona adulta.",
        "Abre la caja lo menos posible: cada vez se escapan el calor y la humedad. Y lávate las manos antes de tocar los huevos.",
        "Si se va la energía, la cuenta de días del Arduino empieza de nuevo. Anota en un papel el día en que pusiste los huevos, y abriga la caja con frazadas hasta que vuelva la energía.",
      ],
    },
    {
      title: "Si no funciona",
      body: [
        "El foco nunca enciende: revisa el lado de 12 V, cable por cable. Algunos módulos relé funcionan al revés y encienden con LOW, como viste en Relés y bombas.",
        "El foco enciende, pero no llega a 37,5 °C: la caja pierde calor. Abrígala o usa un foco de más watts.",
        "La temperatura salta mucho: el sensor está muy cerca o muy lejos del foco. Ponlo a la altura de los huevos.",
        "El servo no puede con la bandeja: está mal equilibrada. El eje debe pasar justo por el centro.",
        "No nació ninguno: pasa hasta en las mejores incubadoras. Revisa tus apuntes del termómetro: ahí verás qué noche faltó calor. Mejora la caja y vuelve a intentar con pocos huevos.",
      ],
    },
  ],
  quiz: [
    {
      question:
        "El DHT22 sin calibrar marca 37,5 °C. ¿Cuánto calor hay de verdad dentro de la caja?",
      options: [
        "Exactamente 37,5 °C",
        "Puede haber entre 37 y 38 °C: hay que calibrarlo con un termómetro clínico",
        "Siempre menos de 30 °C",
      ],
      answer: 1,
      explanation:
        "El DHT22 puede errar medio grado. Para un huevo eso cuenta, y por eso se compara con el termómetro clínico y se corrige.",
    },
    {
      question:
        "¿Por qué el foco de 12 V tiene su propia fuente y pasa por un relé?",
      options: [
        "Porque un pin del Arduino no puede darle tanta corriente, y así los 12 V no tocan la placa",
        "Porque el relé mide la temperatura",
        "Porque así el foco alumbra más",
      ],
      answer: 0,
      explanation:
        "El pin solo manda la señal. El relé es el interruptor que deja pasar la energía de la otra fuente.",
    },
    {
      question: "¿Qué pasa con el volteo desde el día 18?",
      options: [
        "Se voltea el doble de veces",
        "Sigue igual hasta el final",
        "Se detiene: el pollito se acomoda para nacer",
      ],
      answer: 2,
      explanation:
        "Los últimos 3 días la bandeja se queda quieta y se sube un poco la humedad.",
    },
    {
      question:
        "En una noche fría el foco está siempre encendido y la temperatura igual baja. ¿Qué hay que mejorar?",
      options: [
        "La caja: necesita más abrigo",
        "El programa: una banda más ancha",
        "El servo: que voltee más rápido",
      ],
      answer: 0,
      explanation:
        "Si el foco ya da todo lo que puede, el programa no tiene más que hacer. Hay que impedir que el calor se escape.",
    },
  ],
};

export default lesson;
