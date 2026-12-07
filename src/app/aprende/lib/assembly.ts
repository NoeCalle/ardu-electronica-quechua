// Escenas del modo "Armar": una imagen de fondo y una capa por pieza, renderizadas con Blender
// (tools/blender/render_board.py … layers y render_scenes.py). La posición de cada capa sale de
// assembly-layout.json, que genera tools/blender/layer_manifest.py.
import { parts } from "./board";
import layout from "./assembly-layout.json";

export type AssemblyPiece = { id: string; name: string; hint: string; image: string; box: number[] };

export type AssemblyScene = {
  id: string;
  title: string;
  base: string;
  baseAlt: string;
  aspect: number;
  doneText: string;
  // Imagen opcional que reemplaza al conjunto cuando todo está en su sitio.
  finished?: string;
  // Foto del circuito ya armado (render_scenes.py la genera como <escena>-final.webp).
  final?: string;
  pieces: AssemblyPiece[];
};

type Layout = Record<string, { aspect: number; layers: Record<string, number[]> }>;

function scene(id: string, info: Omit<AssemblyScene, "id" | "base" | "aspect" | "pieces" | "final">, pieces: [string, string, string][]): AssemblyScene {
  const data = (layout as Layout)[id];
  return {
    id,
    ...info,
    // La placa madre se arma con otro script y no tiene foto final.
    final: id === "placa" ? undefined : `/aprende/armar/${id}-final.webp`,
    base: `/aprende/armar/${id}-base.webp`,
    aspect: data?.aspect ?? 1.5,
    // El orden de la lista es el de dibujo: primero lo que queda al fondo.
    pieces: pieces
      .filter(([piece]) => data?.layers[piece])
      .map(([piece, name, hint]) => ({ id: piece, name, hint, image: `/aprende/armar/${id}-${piece}.webp`, box: data.layers[piece] })),
  };
}

const CABLE = "Un cable solo une dos puntos: lleva la electricidad de un lado al otro.";

// Escenas de las demás lecciones con circuito (tools/blender/armar_escenas.py).
const BB = "Arduino Uno junto a una protoboard vacía";
const ONLY_BB = "Protoboard vacía";
const POWER: [string, string, string][] = [
  ["cable-5v", "Cable rojo", "Lleva los 5 V del Arduino al riel + de la protoboard."],
  ["cable-gnd", "Cable negro", "Une GND del Arduino con el riel − de la protoboard."],
];
const ENERGY: [string, string, string] = ["cables-energia", "Cables de energía", "Un cable rojo de 5 V y uno negro de GND llevan la energía a los rieles de la protoboard."];
const RELAY_PIECES: [string, string, string][] = [
  ["rele", "Módulo relé", "Sus tres pines miran al Arduino; la bornera verde, hacia la bomba y las pilas."],
  ["cables-rele", "Cables del relé", "VCC a 5 V, GND a GND e IN al pin 7."],
  ["portapilas", "Portapilas de 6 V", "Cuatro pilas AA solo para la bomba. Su cable rojo va al borne COM del relé."],
  ["bomba", "Bomba en su vaso de agua", "Su cable rojo va al borne NO del relé; el negro, al negativo de las pilas."],
];
const SOIL_PIECES: [string, string, string][] = [
  ["modulo", "Módulo del sensor", "Compara y entrega la lectura. Sus pines VCC, GND y AO miran al Arduino."],
  ["horquilla", "Horquilla del sensor", "Sus dos patas van clavadas en la tierra de la maceta."],
  ["cables-sonda", "Cables de la horquilla", "Unen la horquilla con los dos pines del otro lado del módulo."],
];

function moreScenes(): Record<string, AssemblyScene> {
  return {
    pwm: scene("pwm", { title: "Un LED en el pin 9", baseAlt: BB, doneText: "El pin 9 prende y apaga muy rápido; el LED se ve más o menos brillante según cuánto tiempo pasa encendido." }, [
      ["cable-gnd", "Cable negro", "Une GND con la pata corta del LED."],
      ["cable-9", "Cable verde", "Sale del pin 9, que sabe hacer PWM."],
      ["resistencia", "Resistencia de 220 Ω", "Va entre el cable verde y la pata larga del LED."],
      ["led", "LED", "La pata larga del lado de la resistencia; la corta, del lado del cable negro."],
    ]),
    semaforo: scene("semaforo", { title: "Semáforo con botón para peatones", baseAlt: BB, doneText: "Cada luz tiene su pin y su resistencia. El botón avisa al pin 2 que alguien quiere cruzar." }, [
      ["cable-gnd", "Cable negro", "Une GND del Arduino con el riel − de la protoboard."],
      ["resistencias", "Tres resistencias de 220 Ω", "Cada una une la pata corta de un LED con el riel −."],
      ["leds", "LEDs rojo, amarillo y verde", "La pata larga de cada uno queda en la columna de su cable."],
      ["cables-leds", "Cables de las luces", "Pin 12 al rojo, pin 11 al amarillo y pin 10 al verde."],
      ["pulsador", "Pulsador", "Va sobre el canal del centro de la protoboard."],
      ["resistencia-10k", "Resistencia de 10 kΩ", "Une una pata del botón con el riel −: así el pin 2 lee 0 V cuando nadie pulsa."],
      ["cable-2", "Cable azul", "Lleva la señal del botón al pin 2."],
      ["cable-5v", "Cable rojo", "Lleva 5 V a la otra pata del botón."],
    ]),
    dht: scene("dht", { title: "Un DHT11 en el pin 2", baseAlt: BB, doneText: "El DHT11 recibe 5 V y GND, y manda la temperatura y la humedad por un solo cable al pin 2." }, [
      ["dht11", "Sensor DHT11", "Sus tres patas entran en tres columnas: +, OUT y −."],
      ["cable-5v", "Cable rojo", "Lleva 5 V a la pata + del sensor."],
      ["cable-2", "Cable amarillo", "Lleva los datos de la pata OUT al pin 2."],
      ["cable-gnd", "Cable negro", "Une la pata − del sensor con GND."],
    ]),
    distancia: scene("distancia", { title: "Sensor de distancia y sensor de luz", baseAlt: BB, doneText: "El HC-SR04 usa los pines 9 (TRIG) y 10 (ECHO). El LDR y su resistencia forman un divisor que llega a A0." }, [
      ...POWER,
      ["ultrasonido", "Sensor HC-SR04", "Sus cuatro patas: Vcc, Trig, Echo y Gnd, de izquierda a derecha."],
      ["cables-sensor", "Cables del sensor", "Vcc al riel +, Trig al pin 9, Echo al pin 10 y Gnd al riel −."],
      ["ldr", "Sensor de luz (LDR)", "Sus dos patas van en dos columnas vecinas."],
      ["resistencia", "Resistencia de 10 kΩ", "Une una pata del LDR con el riel −."],
      ["cable-ldr", "Cable rojo corto", "Lleva 5 V del riel + a la otra pata del LDR."],
      ["cable-a0", "Cable naranja", "Une el punto del medio, entre el LDR y la resistencia, con A0."],
    ]),
    servo: scene("servo", { title: "Un servo en el pin 9", baseAlt: "Arduino Uno sobre la mesa", doneText: "El servo recibe 5 V y GND, y el pin 9 le dice a qué ángulo girar." }, [
      ["servo", "Servo", "Su conector de tres hilos mira hacia el Arduino."],
      ["cable-gnd", "Cable negro", "Va al hilo marrón del servo."],
      ["cable-5v", "Cable rojo", "Va al hilo rojo del servo, el del medio."],
      ["cable-9", "Cable naranja", "Lleva la señal del pin 9 al hilo naranja."],
    ]),
    zumbador: scene("zumbador", { title: "Un zumbador en el pin 8", baseAlt: BB, doneText: "El pin 8 hace vibrar el zumbador: cada nota es una forma distinta de prender y apagar." }, [
      ["zumbador", "Zumbador", "La pata marcada con + va del lado del cable naranja."],
      ["cable-8", "Cable naranja", "Sale del pin 8 hasta la pata +."],
      ["cable-gnd", "Cable negro", "Une la otra pata con GND."],
    ]),
    dado: scene("dado", { title: "Dado de 7 LEDs y un botón", baseAlt: BB, doneText: "Los pines 3 a 6 prenden los LEDs en grupos, y el botón del pin 2 lanza el dado." }, [
      ...POWER,
      ["leds", "Siete LEDs", "Su pata corta se dobla hasta el riel −."],
      ["resistencias", "Siete resistencias de 330 Ω", "Cruzan el canal del centro: llevan cada LED a la columna de su cable."],
      ["cables-leds", "Cables de los LEDs", "Pines 3, 4, 5 y 6: cada uno prende un grupo de LEDs."],
      ["pulsador", "Pulsador", "Va sobre el canal del centro."],
      ["cable-boton", "Cable rojo corto", "Une una pata del botón con el riel +."],
      ["resistencia-10k", "Resistencia de 10 kΩ", "Une la otra pata del botón con el riel −."],
      ["cable-2", "Cable morado", "Lleva la señal del botón al pin 2."],
    ]),
    reflejos: scene("reflejos", { title: "Juego de reflejos para dos", baseAlt: BB, doneText: "Dos botones en los pines 2 y 3, tres LEDs en 5, 6 y 7, y el zumbador en el 8." }, [
      ...POWER,
      ["pulsadores", "Dos pulsadores", "Uno para cada jugador, sobre el canal del centro."],
      ["cables-pulsadores", "Cables rojos cortos", "Unen una pata de cada botón con el riel +."],
      ["resistencias-10k", "Dos resistencias de 10 kΩ", "Unen la otra pata de cada botón con el riel −."],
      ["cables-2-3", "Cables de los botones", "El botón A va al pin 2 y el B al pin 3."],
      ["resistencias", "Tres resistencias de 220 Ω", "Cada una une la pata corta de un LED con el riel −."],
      ["leds", "LEDs amarillo, verde y rojo", "La pata larga queda en la columna de su cable."],
      ["cables-leds", "Cables de los LEDs", "Pin 5 al amarillo, pin 6 al verde y pin 7 al rojo."],
      ["zumbador", "Zumbador", "La pata + del lado del cable naranja."],
      ["cables-zumbador", "Cables del zumbador", "El pin 8 a la pata +; la otra pata al riel −."],
    ]),
    vigia: scene("vigia", { title: "Vigía del reservorio", baseAlt: BB, doneText: "El HC-SR04 mide cuánto falta para el agua; cinco LEDs muestran el nivel y el zumbador avisa." }, [
      ["cable-gnd", "Cable negro", "Une GND del Arduino con el riel − de la protoboard."],
      ["ultrasonido", "Sensor HC-SR04", "Sus cuatro patas: Vcc, Trig, Echo y Gnd."],
      ["cables-sensor", "Cables del sensor", "Vcc a 5 V, Trig al pin 9, Echo al pin 10 y Gnd a GND."],
      ["resistencias", "Cinco resistencias de 220 Ω", "Cada una une la pata corta de un LED con el riel −."],
      ["leds", "Cinco LEDs", "Rojo, amarillo y tres verdes, cada uno en sus columnas."],
      ["cables-leds", "Cables de los LEDs", "Los pines 3, 4, 5, 6 y 7, uno por LED."],
      ["zumbador", "Zumbador", "La pata + del lado del cable naranja."],
      ["cables-zumbador", "Cables del zumbador", "El pin 8 a la pata +; la otra pata al riel −."],
    ]),
    gallinero: scene("gallinero", { title: "Puerta del gallinero", baseAlt: BB, doneText: "El LDR mide la luz en A0, el botón del pin 2 abre a mano y el servo del pin 9 mueve la puerta con sus propias pilas." }, [
      ...POWER,
      ["ldr", "Sensor de luz (LDR)", "Sus dos patas van en dos columnas vecinas."],
      ["resistencia-ldr", "Resistencia de 10 kΩ", "Une una pata del LDR con el riel −."],
      ["cables-ldr", "Cables del LDR", "Uno lleva 5 V a la otra pata; el naranja va del punto del medio a A0."],
      ["pulsador", "Pulsador", "Va sobre el canal del centro."],
      ["resistencia-boton", "Resistencia de 10 kΩ", "Une una pata del botón con el riel −."],
      ["cables-boton", "Cables del botón", "Uno lleva 5 V a una pata; el azul va de la otra pata al pin 2."],
      ["servo", "Servo", "Su conector mira hacia la protoboard."],
      ["cable-9", "Cable naranja", "Lleva la señal del pin 9 al servo."],
      ["portapilas", "Portapilas de 6 V", "Da energía al servo. Su negativo también se une con GND del Arduino."],
    ]),
    helada: scene("helada", { title: "Alarma de helada", baseAlt: BB, doneText: "El LM35 da un voltaje según la temperatura en A0. Si hace mucho frío, el LED del pin 13 y el zumbador del pin 8 avisan." }, [
      ["cable-gnd", "Cable negro", "Une GND del Arduino con el riel − de la protoboard."],
      ["cable-5v", "Cable rojo", "Lleva los 5 V del Arduino al riel + de la protoboard."],
      ["lm35", "Sensor de temperatura LM35", "La cara plana mira hacia ti: sus patas son +, salida y −."],
      ["cables-lm35", "Cables del LM35", "Pata izquierda al riel +, la del medio a A0 y la derecha al riel −."],
      ["resistencia", "Resistencia de 220 Ω", "Va entre el cable del pin 13 y la pata larga del LED."],
      ["led", "LED rojo", "Su pata corta va al riel −."],
      ["cables-led", "Cables del LED", "El pin 13 a la resistencia; un cable corto de la pata corta al riel −."],
      ["zumbador", "Zumbador", "La pata + del lado del cable amarillo."],
      ["cables-zumbador", "Cables del zumbador", "El pin 8 a la pata +; la otra pata al riel −."],
    ]),
    noche: scene("noche", { title: "Luz de noche sin Arduino", baseAlt: ONLY_BB, doneText: "Cuando oscurece, el LDR deja subir el voltaje de la base y el transistor prende el LED." }, [
      ["transistor", "Transistor NPN", "La cara plana mira hacia ti: emisor, base y colector."],
      ["cable-emisor", "Cable negro corto", "Une el emisor con el riel −."],
      ["led", "LED blanco", "Su pata corta se dobla hasta el colector."],
      ["resistencia-led", "Resistencia de 470 Ω", "Une la pata larga del LED con el riel +."],
      ["ldr", "Sensor de luz (LDR)", "Una pata en la columna de la base y la otra en el riel −."],
      ["potenciometro", "Potenciómetro", "Con él ajustas a qué oscuridad se prende la luz."],
      ["resistencia-pot", "Resistencia de 10 kΩ", "Une una pata del potenciómetro con el riel +."],
      ["cable-cursor", "Cable amarillo", "Une la pata del medio del potenciómetro con la base."],
      ["pila", "Pila de 9 V", "Va al final: rojo al riel +, negro al riel −."],
    ]),
    maceta: scene("maceta", { title: "Maceta que avisa", baseAlt: ONLY_BB, doneText: "Con la tierra mojada pasa corriente entre los clavos y el LED queda apagado. Si se seca, el transistor lo prende." }, [
      ["transistor", "Transistor NPN", "La cara plana mira hacia ti: emisor, base y colector."],
      ["cable-emisor", "Cable negro corto", "Une el emisor con el riel −."],
      ["led", "LED rojo", "Su pata corta va en la columna del colector."],
      ["resistencia-led", "Resistencia de 470 Ω", "Une la pata larga del LED con el riel +."],
      ["resistencia-base", "Resistencia de 470 kΩ", "Une la base con el riel +."],
      ["clavos", "Dos clavos en la maceta", "Uno se une con la base y el otro con el riel −."],
      ["pila", "Pila de 9 V", "Va al final: rojo al riel +, negro al riel −."],
    ]),
    suelo: scene("suelo", { title: "Sensor de humedad del suelo en A0", baseAlt: "Arduino Uno y una maceta con tierra", doneText: "La horquilla mide qué tan mojada está la tierra y el módulo manda ese voltaje a A0." }, [
      ...SOIL_PIECES,
      ["cable-5v", "Cable rojo", "Lleva 5 V al pin VCC del módulo."],
      ["cable-gnd", "Cable negro", "Une GND con el pin GND del módulo."],
      ["cable-a0", "Cable naranja", "Lleva la salida AO del módulo a A0."],
    ]),
    riego: scene("riego", { title: "Riego automático", baseAlt: "Arduino Uno, una protoboard y una maceta con tierra", doneText: "Si el sensor de A0 dice que la tierra está seca, el pin 7 cierra el relé y la bomba riega con sus propias pilas." }, [
      ENERGY,
      ...SOIL_PIECES,
      ["cables-modulo", "Cables del módulo", "VCC al riel +, GND al riel − y AO a A0."],
      ...RELAY_PIECES,
    ]),
    bebedero: scene("bebedero", { title: "Bebedero automático", baseAlt: "Arduino Uno, una protoboard y el bebedero", doneText: "La sonda de alambres en A1 y A2 mide el agua. El pin 7 prende la bomba con el relé y el LED del pin 8 avisa si algo falla." }, [
      ["resistencia", "Resistencia de 220 Ω", "Va entre el cable del pin 8 y la pata larga del LED."],
      ["led", "LED rojo de aviso", "Su pata corta va a GND."],
      ["cables-led", "Cables del LED", "El pin 8 a la resistencia y GND a la pata corta."],
      ...RELAY_PIECES,
      ["sonda", "Sonda de alambres", "El alambre largo va a GND, el del nivel mínimo a A1 y el del lleno a A2."],
    ]),
    incubadora: scene("incubadora", { title: "Incubadora", baseAlt: BB, doneText: "El DHT22 mide la temperatura en el pin 2, el relé del pin 7 prende el foco de 12 V y el servo del pin 9 voltea los huevos." }, [
      ENERGY,
      ["dht22", "Sensor DHT22", "Sus tres patas entran en tres columnas: +, OUT y −."],
      ["cables-dht", "Cables del DHT22", "+ al riel +, OUT al pin 2 y − al riel −."],
      ["rele", "Módulo relé", "Sus tres pines miran al Arduino."],
      ["cables-rele", "Cables del relé", "VCC a 5 V, GND a GND e IN al pin 7."],
      ["foco", "Foco con su fuente de 12 V", "El + de la fuente va a COM; de NO sale un cable al foco; el foco vuelve al −."],
      ["servo", "Servo", "Su conector mira hacia la protoboard."],
      ["cable-9", "Cable naranja", "Lleva la señal del pin 9 al servo."],
      ["portapilas", "Portapilas de 6 V", "Da energía al servo. Su negativo también se une con GND del Arduino."],
    ]),
    fitotoldo: scene("fitotoldo", { title: "Fitotoldo con tres relés", baseAlt: "Arduino Uno, una protoboard y una maceta con tierra", doneText: "El DHT11 y el sensor de suelo miden; los pines 7, 6 y 5 manejan tres relés que prenden el ventilador, el foco y la bomba con la fuente de 12 V." }, [
      ENERGY,
      ["dht11", "Sensor DHT11", "Sus tres patas entran en tres columnas: +, OUT y −."],
      ["cables-dht", "Cables del DHT11", "+ al riel +, OUT al pin 2 y − al riel −."],
      ...SOIL_PIECES,
      ["cables-modulo", "Cables del módulo", "VCC al riel +, GND al riel − y AO a A0."],
      ["reles", "Tres módulos relé", "Uno para cada cosa grande: ventilador, foco y bomba."],
      ["cables-reles", "Cables de los relés", "Cada relé: VCC a 5 V, GND a GND e IN a su pin (7, 6 o 5)."],
      ["cargas", "Fuente, ventilador y foco", "El + de la fuente va al COM de cada relé; de cada NO sale un cable a su aparato."],
      ["bomba", "Bomba en su vaso de agua", "Su cable rojo va al NO del tercer relé; el negro, al − de la fuente."],
    ]),
    contador: scene("contador", { title: "Contador de alpacas", baseAlt: BB, doneText: "Cuando una alpaca tapa la luz del LED, el LDR en A0 lo nota y la pantalla suma una. El botón del pin 2 pone el contador en cero." }, [
      ["cables-energia", "Cables de energía", "Un cable rojo de 5 V y uno negro de GND llevan la energía a los rieles de la protoboard."],
      ["ldr", "Sensor de luz (LDR)", "Una pata en la columna 5 y la otra en la 8."],
      ["resistencia-ldr", "Resistencia de 10 kΩ", "Une la columna 8 con el riel −."],
      ["cables-ldr", "Cables del LDR", "Uno lleva 5 V a la columna 5; el naranja va de la columna 8 a A0."],
      ["resistencia-led", "Resistencia de 220 Ω", "Une el riel + con la pata larga del LED."],
      ["led", "LED de la barrera", "Siempre encendido, mirando al LDR."],
      ["cable-led", "Cable negro corto", "Une la pata corta del LED con el riel −."],
      ["pulsador", "Pulsador", "Va sobre el canal del centro."],
      ["resistencia-boton", "Resistencia de 10 kΩ", "Une una pata del botón con el riel −."],
      ["cables-boton", "Cables del botón", "Uno lleva 5 V a una pata; el azul va de la otra al pin 2."],
      ["pantalla", "Pantalla LCD con I2C", "GND y VCC a los rieles, SDA a A4 y SCL a A5."],
    ]),
    estacion: scene("estacion", { title: "Estación del clima", baseAlt: BB, doneText: "El DHT11 en el pin 2, el LDR en A0 y el sensor de lluvia en A1 miden; la pantalla lo muestra todo." }, [
      ENERGY,
      ["dht11", "Sensor DHT11", "Sus tres patas entran en tres columnas: +, OUT y −."],
      ["cables-dht", "Cables del DHT11", "+ al riel +, OUT al pin 2 y − al riel −."],
      ["ldr", "Sensor de luz (LDR)", "Sus dos patas van en dos columnas vecinas."],
      ["resistencia", "Resistencia de 10 kΩ", "Une una pata del LDR con el riel −."],
      ["cables-ldr", "Cables del LDR", "Uno lleva 5 V a la otra pata; el naranja va del punto del medio a A0."],
      ["sensor-lluvia", "Sensor de lluvia", "La placa con pistas se une con dos cables a su módulo."],
      ["cables-lluvia", "Cables del sensor de lluvia", "VCC al riel +, GND al riel − y AO a A1."],
      ["pantalla", "Pantalla LCD con I2C", "GND y VCC a los rieles, SDA a A4 y SCL a A5."],
    ]),
    piano: scene("piano", { title: "Piano de papas", baseAlt: "Arduino Uno, una protoboard y cinco papas", doneText: "Cada papa está en un pin, de A0 a A4. Al tocarla con la mano, el voltaje baja y el zumbador del pin 8 suena." }, [
      ENERGY,
      ["resistencias", "Cinco resistencias de 1 MΩ", "Cada una une el riel + con la columna de una papa."],
      ["cables-a", "Cables a las entradas", "De cada columna sale un cable a su pin: A0, A1, A2, A3 y A4."],
      ["cables-papas", "Cables a las papas", "Desde cada columna, un cable largo hasta su papa."],
      ["zumbador", "Zumbador", "La pata + del lado del cable del pin 8."],
      ["cables-zumbador", "Cables del zumbador", "El pin 8 a la pata +; la otra pata al riel −."],
      ["cable-tierra", "Cable de tierra", "Sale del riel −: lo sostienes con la mano que no toca las papas."],
    ]),
    papas: scene("papas", { title: "Pila de papas", baseAlt: "Cuatro papas en fila", doneText: "Cada papa con su clavo y su cobre da un poquito de voltaje. Unidas en fila, juntan lo suficiente para prender el LED." }, [
      ["clavos", "Cuatro clavos", "Uno en cada papa."],
      ["cobres", "Cuatro trozos de cobre", "Uno en cada papa, separado del clavo."],
      ["cables", "Tres cables", "Cada uno une el cobre de una papa con el clavo de la siguiente."],
      ["led", "LED rojo", "La pata larga al cobre libre y la corta al clavo libre."],
    ]),
    divisor: scene("divisor", { title: "Divisor de voltaje con LDR", baseAlt: ONLY_BB, doneText: "La resistencia fija y el LDR se reparten el voltaje de la pila. El punto del medio va a la base del transistor y decide si el LED prende." }, [
      ["transistor", "Transistor NPN", "La cara plana mira hacia ti: emisor, base y colector."],
      ["cable-emisor", "Cable negro corto", "Une el emisor con el riel −."],
      ["led", "LED rojo", "Su pata corta se dobla hasta el colector."],
      ["resistencia-led", "Resistencia de 470 Ω", "Une la pata larga del LED con el riel +."],
      ["resistencia-fija", "Resistencia fija de 10 kΩ", "Une la base con el riel +."],
      ["ldr", "Sensor de luz (LDR)", "Une la base con el riel −."],
      ["pila", "Pila de 9 V", "Va al final: rojo al riel +, negro al riel −."],
    ]),
    lampara: scene("lampara", { title: "Lámpara solar", baseAlt: ONLY_BB, doneText: "De día, el panel carga la batería. De noche, el LDR deja que el transistor prenda los LEDs con esa energía." }, [
      ["bateria-y-cargador", "Batería, cargador e interruptor", "La batería va a B+ y B−; de OUT+ sale el interruptor y llega al riel +; OUT− va al riel −."],
      ["panel", "Panel solar", "Su cable rojo va a IN+ del cargador y el negro a IN−."],
      ["resistencias", "Tres resistencias de 56 Ω", "Cada una une el riel + con la pata larga de un LED."],
      ["leds", "Tres LEDs blancos", "Sus patas cortas se juntan en el colector del transistor."],
      ["transistor", "Transistor NPN", "La cara plana mira hacia ti: emisor, base y colector."],
      ["cable-emisor", "Cable negro corto", "Une el emisor con el riel −."],
      ["resistencia-base", "Resistencia de 4,7 kΩ", "Une el riel + con la base."],
      ["ldr", "Sensor de luz (LDR)", "Une la base con el riel −: con luz, apaga los LEDs."],
    ]),
  };
}

export const assemblyScenes: Record<string, AssemblyScene> = {
  placa: scene(
    "placa",
    {
      title: "La placa madre, pieza por pieza",
      baseAlt: "Placa madre vacía",
      doneText: "Así queda una placa completa. Ahora recórrela para ver qué hace cada pieza.",
    },
    [...parts]
      .sort((a, b) => a.hotspot.x + a.hotspot.y - (b.hotspot.x + b.hotspot.y))
      .map((part) => [part.id, part.name, part.summary]),
  ),
  parpadeo: scene(
    "parpadeo",
    {
      title: "Un LED en el pin 13",
      baseAlt: "Arduino Uno junto a una protoboard vacía",
      doneText: "El pin 13 alimenta al LED a través de la resistencia, y la corriente vuelve por GND.",
    },
    [
      ["cable-gnd", "Cable negro", "Une el pin GND del Arduino con la pata corta del LED. Es el camino de vuelta."],
      ["cable-13", "Cable rojo", "Sale del pin 13 y lleva los 5 V hasta la resistencia."],
      ["resistencia", "Resistencia de 220 Ω", "Va entre el cable rojo y el LED, para limitar la corriente."],
      ["led", "LED", "La pata larga queda del lado de la resistencia; la corta, del lado del cable negro."],
    ],
  ),
  boton: scene(
    "boton",
    {
      title: "Un botón en el pin 2",
      baseAlt: "Arduino Uno junto a una protoboard vacía",
      doneText: "Al pulsar, los 5 V llegan al pin 2. Con el botón suelto, la resistencia lo mantiene en 0 V.",
    },
    [
      ["cable-2", "Cable amarillo", "Lleva la señal del botón hasta el pin 2, que es el que la lee."],
      ["pulsador", "Pulsador", "Va montado sobre el canal central de la protoboard, con dos patas a cada lado."],
      ["resistencia", "Resistencia de 10 kΩ", "Une la salida del botón con GND: es la resistencia pull-down."],
      ["cable-5v", "Cable rojo", "Trae los 5 V del Arduino hasta una pata del botón."],
      ["cable-gnd", "Cable negro", "Conecta el otro extremo de la resistencia con GND."],
    ],
  ),
  sensor: scene(
    "sensor",
    {
      title: "Una perilla en A0 y un LED en el pin 9",
      baseAlt: "Arduino Uno junto a una protoboard vacía",
      doneText: "La perilla entrega un voltaje a A0 y el programa lo usa para regular el LED del pin 9.",
    },
    [
      ["cable-9", "Cable verde", "Sale del pin 9, que puede hacer PWM, y va hacia la resistencia del LED."],
      ["cable-gnd-led", "Cable negro del LED", "Une GND con la pata corta del LED."],
      ["resistencia", "Resistencia de 220 Ω", "Protege al LED: va entre el cable verde y el LED."],
      ["led", "LED", "Su brillo lo decide el programa según la lectura de la perilla."],
      ["potenciometro", "Potenciómetro", "Sus tres patas entran en tres columnas distintas de la protoboard."],
      ["cable-5v", "Cable rojo", "Lleva 5 V a una pata del extremo del potenciómetro."],
      ["cable-a0", "Cable amarillo", "Une la pata del centro con la entrada analógica A0."],
      ["cable-gnd", "Cable negro de la perilla", `Conecta la otra pata del extremo con GND. ${CABLE}`],
    ],
  ),
  rele: scene(
    "rele",
    {
      title: "Un relé en el pin 7 que prende una bomba",
      baseAlt: "Arduino Uno sobre la mesa",
      doneText: "El Arduino solo manda la orden por el pin 7. La fuerza para la bomba sale de las pilas, y el relé une o separa ese camino.",
    },
    [
      ["cable-gnd", "Cable negro", "Une un pin GND del Arduino con el pin GND del relé."],
      ["cable-7", "Cable amarillo", "Lleva la orden del pin 7 hasta el pin IN del relé."],
      ["cable-5v", "Cable rojo", "Lleva 5 V del Arduino al pin VCC del relé, para su electroimán."],
      ["rele", "Módulo relé", "Sus tres pines miran al Arduino; la bornera verde, hacia la bomba y las pilas."],
      ["portapilas", "Portapilas de 6 V", "Cuatro pilas AA solo para la bomba. Su cable rojo va al borne COM del relé."],
      ["bomba", "Bomba en su vaso de agua", "Su cable rojo va al borne NO del relé; el negro, al negativo de las pilas."],
    ],
  ),

  ...moreScenes(),
};
