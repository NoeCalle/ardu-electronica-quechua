import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "proyecto-bebedero-automatico",
  image: "/aprende/models/rele.webp",
  thumb: "sensor",
  title: "Proyecto: bebedero para cuyes y gallinas",
  subtitle: "Agua limpia todo el día",
  ready: true,
  intro:
    "Los animales necesitan agua limpia todo el día, también cuando no estás. Este bebedero se llena solo: un sensor mira el nivel del agua y una bomba pequeña trae más desde un bidón. Y si el bidón se acaba, el programa apaga la bomba y te avisa.",
  assembly: "bebedero",
  widget: "trough",
  widgetHint:
    "Deja correr un día entero y mira los clics del relé. Luego cambia el sensor, el clima o el seguro: cada cambio empieza un día nuevo.",
  highlights: [
    {
      icon: "chip",
      text: "Un sensor de nivel hecho por ti: boya o sonda de alambres",
    },
    {
      icon: "book",
      text: "Dos niveles, mínimo y lleno, para que la bomba no tiemble",
    },
    {
      icon: "bolt",
      text: "Un seguro de tiempo apaga la bomba si el bidón está vacío",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "chatter",
      prompt:
        "Deja pasar un día entero con «Una boya» y cuenta los clics del relé.",
      hint: "No cambies nada: el simulador empieza con una boya. Espera el resumen de las 24 horas. Con la velocidad 4× va más rápido.",
    },
    {
      kind: "flag",
      flag: "two-levels",
      prompt:
        "Cambia a «Dos niveles» en un día fresco: que nunca falte agua y el relé haga pocos clics.",
      hint: "Elige «Dos niveles» y «Fresco», y deja correr el día completo. Compara los clics con los de la boya.",
    },
    {
      kind: "flag",
      flag: "dry-burn",
      prompt:
        "Mira qué pasa sin seguro: día de calor, seguro apagado y nadie llena el bidón.",
      hint: "Elige «Calor» y apaga «Seguro de tiempo». Después de las 14:00 el bidón se acaba. No lo llenes: mira la bomba.",
    },
    {
      kind: "flag",
      flag: "protected",
      prompt:
        "Día de calor con el seguro puesto: cuando suene el aviso, llena el bidón a tiempo. Los animales no deben pasar más de 1 hora sin agua.",
      hint: "Enciende «Seguro de tiempo» y elige «Calor». Cerca de las 14:00 baja la velocidad a 1×. Cuando se encienda AVISO, aprieta «Llenar el bidón».",
    },
  ],
  circuitParts: [
    {
      model: "arduino-uno",
      name: "Arduino Uno",
      summary:
        "El cerebro. Mira el nivel cinco veces por segundo, maneja la bomba y cuenta cuánto tiempo lleva encendida.",
    },
    {
      name: "Sensor de nivel de agua",
      summary:
        "Una boya con interruptor, o una sonda de tres alambres de acero. Le dice al Arduino si el agua llegó al mínimo o al lleno.",
    },
    {
      model: "motor",
      name: "Bomba de 5 V",
      summary:
        "Hundida en el bidón, sube el agua por la manguera hasta el bebedero. No debe girar en seco.",
    },
    {
      model: "rele",
      name: "Relé",
      summary:
        "El interruptor que maneja el pin 7. Deja pasar la energía de las pilas hacia la bomba.",
    },
    {
      model: "led",
      name: "LED rojo de aviso",
      summary:
        "En el pin 8, con su resistencia de 220 Ω. Se enciende cuando el seguro apagó la bomba: toca llenar el bidón.",
    },
  ],
  sections: [
    {
      title: "Qué vas a construir",
      body: [
        "Un bebedero que se llena solo. Cuando el agua baja hasta el nivel mínimo, el Arduino enciende una bomba que trae agua de un bidón. Cuando llega al nivel lleno, la apaga.",
        "Sirve para cuyes, gallinas o conejos. Los días de calor beben el doble, y un cuy sin agua se enferma rápido. Tú sigues mirando a tus animales cada día; el bebedero solo cuida que el agua no falte entre una visita y otra.",
        "Vas a usar la histéresis de «Relés y bombas»: dos niveles en vez de uno. Y vas a sumar algo nuevo: un seguro de tiempo.",
      ],
    },
    {
      title: "Qué necesitas",
      body: [
        "Un Arduino Uno, un módulo relé de 5 V, una bomba sumergible de 5 V, manguera delgada y un bidón de 5 litros o más. De bebedero sirve un táper hondo o una batea pequeña. Para avisar, un LED rojo con su resistencia de 220 Ω, o un zumbador.",
        "La bomba necesita su propia energía: un portapilas de 4 pilas AA.",
        "El sensor de nivel lo puedes hacer tú. Hay dos caminos, y los dos son buenos.",
      ],
    },
    {
      title: "Dos sensores de nivel",
      body: [
        "Camino 1, la boya: un interruptor con flotador. Cuando el agua baja, la boya cae y cierra el contacto. Es limpia y dura años. Su punto débil: marca un solo nivel. Si la bomba obedece solo a la boya, arranca y para a cada sorbo.",
        "Camino 2, la sonda: tres alambres de acero inoxidable. Sirven rayos de bicicleta o clavos galvanizados. Uno llega hasta el fondo y va a GND. Otro llega hasta el nivel mínimo y el tercero hasta el nivel lleno. Cuando el agua toca un alambre, lo une con el del fondo.",
        "La sonda marca dos niveles y casi no cuesta. Su punto débil: los alambres se ensucian y se gastan. No uses cobre pelado: suelta un óxido verde que hace daño a los animales.",
        "Si prefieres la boya, conéctala entre el pin 2 y GND. Para que la bomba no tiemble, no la apagues apenas la boya suba: déjala bombear 15 segundos más. Ese tiempo extra hace el trabajo del segundo nivel.",
      ],
    },
    {
      title: "Pasos de armado",
      body: [
        "1. Relé, lado de control: VCC al pin 5V, GND a GND e IN al pin 7.",
        "2. Relé, lado de la bomba: el positivo de las pilas va al borne COM. Del borne NO sale un cable al cable rojo de la bomba. El cable negro de la bomba vuelve al negativo de las pilas. La bomba nunca va directo a un pin del Arduino.",
        "3. Sonda: el alambre largo, el que llega al fondo, va a GND. El alambre del nivel mínimo va al pin A1. El del nivel lleno, al pin A2. Sujétalos en una tablita, separados dos dedos, sin que se toquen.",
        "4. Aviso: del pin 8 sale la resistencia de 220 Ω, y de ella la pata larga del LED rojo. La pata corta va a GND.",
        "5. Pon el bidón en el suelo, junto al bebedero. La bomba va al fondo del bidón. La manguera sale por la boca del bidón, sube y entra al bebedero por arriba, amarrada al borde.",
        "6. La punta de la manguera debe quedar más alta que el agua del bidón. Si queda más baja, el agua sigue pasando sola aunque la bomba se apague, y el bebedero rebalsa. Si no puedes subirla, haz un huequito con un alfiler en la manguera, dentro del bidón y arriba del agua: por ahí entra aire y corta el paso.",
      ],
    },
    {
      title: "Mínimo, lleno y un seguro",
      body: [
        "Con dos niveles, la bomba enciende cuando el agua baja del mínimo y no para hasta el lleno. Luego descansa mientras los animales beben todo lo que hay entre los dos. Pocos arranques, relé y bomba que duran.",
        "El agua que queda bajo el mínimo es tu reserva. Si el bidón se acaba, los animales todavía tienen esa agua mientras llegas.",
        "El seguro de tiempo es una pregunta más: ¿la bomba lleva demasiado rato encendida? Llenar el bebedero toma menos de un minuto. Si pasa más, algo anda mal: el bidón está vacío o la manguera se salió. El programa apaga la bomba y enciende el LED rojo.",
        "El seguro también te salva si el alambre del nivel lleno se suelta. Sin él, la bomba vaciaría el bidón entero en el piso del corral.",
      ],
    },
    {
      title: "El programa, línea por línea",
      body: [
        "const int RELE = 7, AVISO = 8; El relé está en el pin 7 y el LED rojo en el pin 8.",
        "const long MAXIMO = 60000; El seguro: 60 000 milisegundos son 60 segundos. Mide cuánto tarda tu bomba en llenar el bebedero y pon el doble.",
        "long inicio = 0; bool bomba = false, fallo = false; La memoria del programa: cuándo arrancó la bomba, si está encendida y si el seguro ya saltó.",
        "En void setup() van cuatro órdenes: pinMode(RELE, OUTPUT); pinMode(AVISO, OUTPUT); pinMode(A1, INPUT_PULLUP); pinMode(A2, INPUT_PULLUP); INPUT_PULLUP enciende una resistencia que el Arduino trae adentro: mantiene la lectura alta, cerca de 1023, mientras nada toque el alambre. Lo que sigue va dentro de void loop() { }.",
        "bool tocaMinimo = analogRead(A1) < 900; bool tocaLleno = analogRead(A2) < 900; Cuando el agua une un alambre con GND, su lectura baja. Menos de 900 quiere decir: el agua llega hasta aquí.",
        "if (!tocaMinimo && !bomba && !fallo) { bomba = true; inicio = millis(); } Si el agua ya no llega al mínimo, enciende la bomba y anota la hora. El signo ! quiere decir «no». millis() cuenta los milisegundos desde que el Arduino se encendió.",
        "if (tocaLleno) bomba = false; Si el agua llegó al nivel lleno, apaga.",
        "if (bomba && millis() - inicio > MAXIMO) { bomba = false; fallo = true; } El seguro: si la bomba lleva más de 60 segundos, la apaga y recuerda el fallo.",
        "digitalWrite(RELE, bomba); digitalWrite(AVISO, fallo); Pasa las dos decisiones a los pines: el relé y el LED rojo.",
        "delay(200); Espera un momento y vuelve a mirar.",
      ],
    },
    {
      title: "Cómo probarlo sin agua",
      body: [
        "Primero, sin bomba y sin agua. Conecta el Arduino, el relé, el LED y los tres alambres al aire. Al encender, el relé hace clic: el programa cree que el bebedero está vacío.",
        "Une con un cable el alambre de GND con los otros dos, como si el agua los cubriera: el relé debe soltar. Separa solo el del nivel lleno: el relé sigue quieto. Separa también el del mínimo: el relé hace clic. Eso es la histéresis trabajando.",
        "Ahora prueba el seguro: deja los alambres al aire y espera. Al minuto, el relé suelta solo y el LED rojo se enciende. Aprieta RESET para empezar de nuevo.",
        "Si el relé hace todo al revés, tu módulo se activa con LOW. Escribe digitalWrite(RELE, !bomba);",
        "Recién entonces pon el agua y la bomba. Haz la primera prueba con un adulto y con el Arduino lejos del agua.",
      ],
    },
    {
      title: "Llévalo al corral",
      body: [
        "Los cuyes roen y las gallinas picotean todo. Guarda el Arduino, el relé y las pilas en un táper cerrado, colgado en alto y fuera del corral. Pasa los cables por dentro de una manguera vieja.",
        "El agua y la electrónica van separadas: el táper siempre más alto que el bidón y el bebedero. Haz que los cables bajen y vuelvan a subir antes de entrar al táper, para que las gotas no entren.",
        "Agua limpia: lava el bebedero y los alambres cada dos o tres días con una escobilla, y el bidón una vez por semana. El agua vieja cría verdín y enferma a los animales. Tapa el bidón para que no entre polvo ni guano.",
        "El bebedero automático no reemplaza tu visita. El LED rojo solo sirve si alguien lo ve: mira a tus animales todos los días. Cuando llenes el bidón, aprieta RESET.",
        "Usa solo pilas, USB o un panel solar pequeño. Nunca el enchufe de la pared: con agua cerca es muy peligroso.",
      ],
    },
    {
      title: "Si no funciona",
      body: [
        "La bomba no para y el agua rebalsa: el alambre del nivel lleno está suelto, muy alto o sucio. O el agua pasa sola por la manguera: sube su punta.",
        "La bomba nunca arranca: mira el LED rojo. Si está encendido, el seguro ya saltó: llena el bidón y aprieta RESET. Si está apagado, una gota o suciedad une los alambres por arriba: sécalos y sepáralos más.",
        "El LED rojo se enciende aunque hay agua en el bidón: la bomba es lenta o la manguera está doblada. Mide cuánto tarda en llenar y sube MAXIMO.",
        "El relé tiembla: los alambres del mínimo y del lleno terminan casi a la misma altura. Sepáralos al menos tres dedos.",
        "Con agua de lluvia o de puquio muy pura, la sonda puede no notar el agua. Mira la lectura en el Monitor Serie y cambia el 900 por 1000, o usa una boya.",
      ],
    },
  ],
  quiz: [
    {
      question:
        "¿Qué pasa si la bomba obedece a un solo nivel, sin ninguna espera?",
      options: [
        "El agua se enfría",
        "La bomba arranca y para a cada sorbo, y el relé se gasta",
        "El bebedero nunca se llena",
      ],
      answer: 1,
      explanation:
        "Con un solo nivel, cada sorbo baja el agua del límite y la bomba vuelve a arrancar. Con dos niveles descansa entre el lleno y el mínimo.",
    },
    {
      question: "¿Para qué sirve el seguro de tiempo?",
      options: [
        "Para apagar la bomba y avisar si lleva demasiado rato sin lograr llenar",
        "Para que los animales beban más despacio",
        "Para que la bomba llene más rápido",
      ],
      answer: 0,
      explanation:
        "Si la bomba no logra llenar en un minuto, el bidón está vacío o algo se soltó. Apagarla la protege, y el LED rojo te avisa.",
    },
    {
      question: "¿Por qué la sonda no debe ser de cobre pelado?",
      options: [
        "Porque el cobre no deja pasar la electricidad",
        "Porque el cobre flota",
        "Porque suelta un óxido verde que hace daño a los animales",
      ],
      answer: 2,
      explanation:
        "El cobre se oxida dentro del agua. El acero inoxidable aguanta mucho más y no ensucia el agua que beben.",
    },
    {
      question: "El bebedero ya es automático. ¿Qué te toca hacer a ti?",
      options: [
        "Nada: ya no hace falta ir al corral",
        "Solo cambiar las pilas una vez al año",
        "Mirar a los animales cada día, lavar el bebedero y llenar el bidón",
      ],
      answer: 2,
      explanation:
        "El agua vieja enferma y el bidón se acaba. El bebedero ayuda entre una visita y otra, pero no reemplaza tu cuidado.",
    },
  ],
};

export default lesson;
