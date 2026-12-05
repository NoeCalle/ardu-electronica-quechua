// Catálogo de la biblioteca de piezas 3D. Los archivos se generan con tools/blender/build_library.py
// y viven en public/aprende/models/<id>.glb (modelo) y <id>.webp (miniatura).

export type ModelGroup = "componentes" | "sensores" | "arduino" | "placa";

export type Model3D = {
  id: string;
  name: string;
  group: ModelGroup;
  summary: string;
  // Desde dónde se mira al abrir: de frente o desde arriba (piezas planas).
  view?: "front" | "top";
  notes: { title: string; text: string }[];
};

export const MODEL_GROUPS: { id: ModelGroup; title: string }[] = [
  { id: "componentes", title: "Componentes" },
  { id: "sensores", title: "Taller y sensores" },
  { id: "arduino", title: "Arduino" },
  { id: "placa", title: "Placa madre" },
];

export const models: Model3D[] = [
  {
    id: "resistencia",
    name: "Resistencia",
    group: "componentes",
    summary: "220 Ω, de 1/4 de vatio. Mide apenas 6 mm de largo.",
    notes: [
      {
        title: "Bandas de colores",
        text: "Rojo, rojo, marrón: 2, 2 y un cero. Son 220 Ω.",
      },
      {
        title: "Banda dorada",
        text: "Va separada de las demás y marca la tolerancia: ±5 %.",
      },
      {
        title: "Sin polaridad",
        text: "Da igual en qué sentido la conectes: funciona igual hacia los dos lados.",
      },
    ],
  },
  {
    id: "condensador",
    name: "Condensador electrolítico",
    group: "componentes",
    summary: "470 µF. Guarda energía y la devuelve cuando hace falta.",
    notes: [
      {
        title: "Franja clara",
        text: "Marca la pata negativa. Conectarlo al revés puede dañarlo.",
      },
      {
        title: "Pata larga",
        text: "Es la positiva. La corta, del lado de la franja, es la negativa.",
      },
      {
        title: "Tapa con ranuras",
        text: "Si falla, la tapa se abre por ahí en lugar de reventar.",
      },
      {
        title: "Valores impresos",
        text: "Capacidad (470 µF) y voltaje máximo que soporta (16 V).",
      },
    ],
  },
  {
    id: "diodo",
    name: "Diodo",
    group: "componentes",
    summary: "Deja pasar la corriente en un solo sentido.",
    notes: [
      {
        title: "Banda plateada",
        text: "Marca el cátodo: el lado por donde sale la corriente.",
      },
      {
        title: "Sentido",
        text: "La corriente solo pasa hacia el lado de la banda. Al revés, bloquea.",
      },
      {
        title: "Cuerpo negro",
        text: "Dentro hay un cristal de silicio diminuto. Se queda con unos 0,7 V al conducir.",
      },
    ],
  },
  {
    id: "led",
    name: "LED de 5 mm",
    group: "componentes",
    summary: "Un diodo que emite luz. El más común para aprender.",
    notes: [
      {
        title: "Pata larga",
        text: "Es el ánodo, el positivo. Por ahí entra la corriente.",
      },
      {
        title: "Lado plano",
        text: "Gira el LED: el borde de la base tiene un lado plano que marca el cátodo.",
      },
      {
        title: "Por dentro",
        text: "Se ven dos piezas de metal. La grande sostiene el chip que emite la luz.",
      },
      {
        title: "Siempre con resistencia",
        text: "Sin una resistencia en serie, la corriente lo quema en un instante.",
      },
    ],
  },
  {
    id: "transistor",
    name: "Transistor",
    group: "componentes",
    summary:
      "2N2222, tipo NPN. Un interruptor que se acciona con electricidad.",
    notes: [
      {
        title: "Cara plana",
        text: "Lleva impreso el modelo y sirve para saber cuál pata es cuál.",
      },
      {
        title: "Tres patas",
        text: "Mirando la cara plana: emisor, base y colector, de izquierda a derecha en este modelo.",
      },
      {
        title: "Tamaño",
        text: "Mide menos de 5 mm. Un procesador tiene miles de millones, mucho más pequeños.",
      },
    ],
  },
  {
    id: "pulsador",
    name: "Pulsador",
    group: "componentes",
    summary: "Botón de 6 mm. Solo conduce mientras lo mantienes pulsado.",
    notes: [
      {
        title: "Cuatro patas",
        text: "Están unidas de dos en dos por dentro. Al pulsar, se unen los dos pares.",
      },
      {
        title: "Tapa metálica",
        text: "Sujeta el mecanismo: una lámina curva que hace el clic.",
      },
      {
        title: "Para protoboard",
        text: "Las patas dobladas encajan justo a cada lado del canal central.",
      },
    ],
  },
  {
    id: "potenciometro",
    name: "Potenciómetro",
    group: "componentes",
    summary: "Una resistencia que cambia al girar el eje.",
    notes: [
      {
        title: "Tres patas",
        text: "Las de los extremos van a 5 V y GND. La del centro entrega el voltaje intermedio.",
      },
      {
        title: "Eje",
        text: "Al girarlo, un contacto recorre una pista de carbón por dentro.",
      },
      {
        title: "Rosca y tuerca",
        text: "Sirven para fijarlo al panel de un aparato, como la perilla de volumen.",
      },
    ],
  },
  {
    id: "chip-logico",
    name: "Chip de compuertas",
    group: "componentes",
    view: "top",
    summary: "74HC08: cuatro compuertas Y dentro de un chip de 14 patas.",
    notes: [
      {
        title: "Muesca y punto",
        text: "Marcan la pata 1. Las demás se cuentan en sentido contrario al reloj.",
      },
      {
        title: "Cuatro compuertas",
        text: "Cada una usa tres patas: dos entradas y una salida.",
      },
      {
        title: "Alimentación",
        text: "Las dos patas que sobran son para energía: una a 5 V y otra a GND.",
      },
    ],
  },
  {
    id: "motor",
    name: "Motor de corriente continua",
    group: "componentes",
    summary: "Gira al recibir voltaje. Pide más corriente de la que da un pin.",
    notes: [
      {
        title: "Dos terminales",
        text: "Si inviertes la conexión, gira en sentido contrario.",
      },
      {
        title: "Eje y piñón",
        text: "Transmiten el giro a ruedas o engranajes.",
      },
      {
        title: "Con transistor",
        text: "Se controla a través de un transistor, y su velocidad se regula con PWM.",
      },
    ],
  },
  {
    id: "bateria-9v",
    name: "Batería de 9 V",
    group: "componentes",
    summary: "La fuente de energía de los primeros circuitos del curso.",
    notes: [
      {
        title: "Dos bornes distintos",
        text: "El pequeño y redondo es el positivo; el grande, el negativo.",
      },
      {
        title: "No se conecta al revés",
        text: "La forma de los bornes hace que el broche solo entre en una posición.",
      },
      {
        title: "Por dentro",
        text: "Son seis pilas pequeñas de 1,5 V en serie: 6 × 1,5 = 9 V.",
      },
    ],
  },
  {
    id: "arduino-uno",
    name: "Arduino Uno",
    group: "arduino",
    view: "top",
    summary: "La placa completa, a escala real: 68,6 × 53,4 mm.",
    notes: [
      {
        title: "Tiras negras",
        text: "Son los pines. Arriba los digitales; abajo, los de energía y los analógicos.",
      },
      {
        title: "Chip largo",
        text: "El microcontrolador ATmega328P, montado en un zócalo para poder cambiarlo.",
      },
      {
        title: "Caja metálica",
        text: "El puerto USB: energía y programas desde la computadora.",
      },
      {
        title: "Conector negro",
        text: "Entrada para una fuente o un portapilas de 7 a 12 V.",
      },
      { title: "Botón rojo", text: "Reinicia el programa desde el principio." },
    ],
  },
  {
    id: "microcontrolador",
    name: "Microcontrolador ATmega328P",
    group: "arduino",
    view: "top",
    summary: "El cerebro del Arduino Uno: una computadora en 28 patas.",
    notes: [
      {
        title: "28 patas",
        text: "Veinte son los pines que usas en la placa. El resto son energía, reloj y reinicio.",
      },
      {
        title: "Muesca",
        text: "Indica dónde está la pata 1, para no colocarlo girado.",
      },
      {
        title: "Por dentro",
        text: "El chip real es un cuadrado de silicio de unos 3 mm. El resto es plástico y conexiones.",
      },
    ],
  },
  {
    id: "procesador",
    name: "Procesador (CPU)",
    group: "placa",
    view: "top",
    summary: "Ejecuta las instrucciones de todos los programas.",
    notes: [
      {
        title: "Tapa metálica",
        text: "Protege el chip y pasa el calor al disipador que va encima.",
      },
      {
        title: "Contactos",
        text: "Dale la vuelta: cientos de contactos dorados tocan los pines del zócalo.",
      },
      {
        title: "Muescas",
        text: "Las de los bordes y la marca dorada de la esquina impiden colocarlo girado.",
      },
    ],
  },
  {
    id: "ram",
    name: "Memoria RAM",
    group: "placa",
    summary: "Módulo DDR4. Memoria rápida que se borra al apagar.",
    notes: [
      {
        title: "Contactos dorados",
        text: "288 contactos bañados en oro, 144 por cara. Por ahí entran la energía y los datos.",
      },
      {
        title: "Muesca",
        text: "No está en el centro: así el módulo solo entra en la ranura en una posición.",
      },
      {
        title: "Chips de memoria",
        text: "Los ocho rectángulos negros. Guardan los datos mientras la computadora está encendida.",
      },
      {
        title: "Etiqueta",
        text: "Dale la vuelta al módulo: indica su capacidad y su velocidad.",
      },
    ],
  },
  {
    id: "fase-vrm",
    name: "Fase del VRM",
    group: "placa",
    view: "top",
    summary: "Una de las etapas que bajan 12 V a lo que pide el procesador.",
    notes: [
      {
        title: "Bobina",
        text: "El cubo gris. Almacena energía un instante y suaviza la corriente.",
      },
      {
        title: "Transistores",
        text: "Los dos chips planos. Se abren y cierran miles de veces por segundo.",
      },
      {
        title: "Condensadores",
        text: "Los cilindros metálicos. Mantienen estable el voltaje de salida.",
      },
    ],
  },
  {
    id: "conector-atx",
    name: "Conector ATX de 24 pines",
    group: "placa",
    view: "top",
    summary: "Por aquí entra la energía de la fuente a toda la placa.",
    notes: [
      {
        title: "24 pines",
        text: "Llevan 12 V, 5 V, 3,3 V y varios cables de tierra.",
      },
      {
        title: "Pestaña",
        text: "Ahí engancha el seguro del cable para que no se suelte.",
      },
      {
        title: "Formas distintas",
        text: "En el conector real, cada hueco tiene una forma que evita enchufarlo al revés.",
      },
    ],
  },
  {
    id: "conector-eps",
    name: "Conector EPS de 8 pines",
    group: "placa",
    view: "top",
    summary: "Energía de 12 V exclusiva para el procesador.",
    notes: [
      { title: "8 pines", text: "Cuatro llevan 12 V y cuatro son tierra." },
      {
        title: "Cerca del procesador",
        text: "Va junto a los VRM para que la energía recorra poca distancia.",
      },
    ],
  },
  {
    id: "chipset",
    name: "Chipset con disipador",
    group: "placa",
    view: "top",
    summary: "Reparte el tráfico de datos entre los puertos y el procesador.",
    notes: [
      {
        title: "Aletas",
        text: "Aumentan la superficie en contacto con el aire para soltar mejor el calor.",
      },
      {
        title: "Chip debajo",
        text: "El chipset queda oculto bajo el disipador; se ve su borde verde.",
      },
      {
        title: "Pines de sujeción",
        text: "Dos pines con resorte lo mantienen presionado contra el chip.",
      },
    ],
  },
  {
    id: "ranura-pcie",
    name: "Ranura PCIe x16",
    group: "placa",
    view: "top",
    summary: "Aquí se conecta la tarjeta de video.",
    notes: [
      {
        title: "Tabique",
        text: "Divide la ranura: el tramo corto da energía; el largo lleva los datos.",
      },
      {
        title: "Contactos",
        text: "82 por lado. Tocan los contactos dorados del borde de la tarjeta.",
      },
      {
        title: "Seguro",
        text: "La pieza blanca del extremo sujeta la tarjeta para que no se salga.",
      },
    ],
  },
  {
    id: "ssd-m2",
    name: "SSD M.2",
    group: "placa",
    view: "top",
    summary: "Almacenamiento rápido del tamaño de un chicle: 22 × 80 mm.",
    notes: [
      {
        title: "Chips NAND",
        text: "Los dos más grandes. Ahí se guardan los archivos, incluso sin energía.",
      },
      {
        title: "Controlador",
        text: "Decide dónde se escribe cada dato y corrige errores.",
      },
      {
        title: "Muesca del conector",
        text: "Indica el tipo de unidad y evita ponerla en una ranura incompatible.",
      },
      {
        title: "Media luna",
        text: "En el otro extremo: por ahí pasa el tornillo que la sujeta a la placa.",
      },
    ],
  },
  {
    id: "puerto-sata",
    name: "Puerto SATA",
    group: "placa",
    view: "top",
    summary: "Conexión para discos duros y unidades SSD de 2,5 pulgadas.",
    notes: [
      {
        title: "Forma de L",
        text: "La lengüeta interior solo deja entrar el cable en una posición.",
      },
      {
        title: "Siete contactos",
        text: "Dos pares llevan datos, uno en cada sentido; los otros tres son tierra.",
      },
    ],
  },
  {
    id: "pila-cmos",
    name: "Pila CMOS",
    group: "placa",
    view: "top",
    summary: "CR2032 de 3 V. Mantiene la hora con la computadora apagada.",
    notes: [
      {
        title: "Cara con el +",
        text: "Es el positivo, y va hacia arriba en la placa.",
      },
      {
        title: "La otra cara",
        text: "Dale la vuelta: el círculo más pequeño es el negativo.",
      },
      {
        title: "Duración",
        text: "Suele durar varios años. Si la hora se reinicia sola, toca cambiarla.",
      },
    ],
  },
  {
    id: "chip-bios",
    name: "Chip de la BIOS",
    group: "placa",
    view: "top",
    summary: "Guarda el programa que arranca la computadora.",
    notes: [
      {
        title: "Ocho patas",
        text: "Con tan pocas le basta: los datos entran y salen de uno en uno.",
      },
      { title: "Punto", text: "Marca la pata 1." },
      {
        title: "Memoria flash",
        text: "Conserva su contenido sin energía y se puede actualizar.",
      },
    ],
  },
  {
    id: "panel-io",
    name: "Panel trasero",
    group: "placa",
    summary: "Los puertos que asoman por detrás de la computadora.",
    notes: [
      {
        title: "USB",
        text: "Los dos azules. Datos y hasta 5 V de energía para tus dispositivos.",
      },
      {
        title: "HDMI",
        text: "El conector plano: lleva imagen y sonido al monitor.",
      },
      {
        title: "Red",
        text: "El más alto, con dos luces que parpadean cuando pasan datos.",
      },
      {
        title: "Audio",
        text: "Verde para parlantes o audífonos, rosado para micrófono y azul para entrada de línea.",
      },
    ],
  },
  {
    id: "protoboard",
    name: "Protoboard",
    group: "sensores",
    summary:
      "Tablero para armar circuitos sin soldar. Por dentro, sus agujeros están unidos en grupos.",
    view: "top",
    notes: [
      {
        title: "Filas de cinco",
        text: "Los cinco agujeros de cada fila corta están unidos por dentro con una lámina de metal.",
      },
      {
        title: "Canal del centro",
        text: "Separa las dos mitades: a un lado y al otro, las filas no se tocan.",
      },
      {
        title: "Rieles largos",
        text: "Las líneas roja y azul recorren todo el borde. Ahí se reparten el positivo y el negativo.",
      },
    ],
  },
  {
    id: "multimetro",
    name: "Multímetro",
    group: "sensores",
    view: "top",
    summary:
      "El medidor del taller: mide voltaje, resistencia y si un cable está entero.",
    notes: [
      {
        title: "Perilla",
        text: "Elige qué vas a medir. Gírala antes de tocar el circuito con las puntas.",
      },
      {
        title: "Pantalla",
        text: "Muestra la medida. Fíjate siempre en la unidad: V, Ω o mA.",
      },
      {
        title: "Bornes",
        text: "Aquí entran las puntas: la negra en COM y la roja en el borne de voltios y ohmios.",
      },
    ],
  },
  {
    id: "ldr",
    name: "Sensor de luz (LDR)",
    group: "sensores",
    view: "top",
    summary:
      "Una resistencia que cambia con la luz: mucha luz, poca resistencia.",
    notes: [
      {
        title: "Pista en zigzag",
        text: "Es el material sensible. Cuanta más luz le llega, mejor deja pasar la corriente.",
      },
      {
        title: "Sin polaridad",
        text: "Se conecta en cualquier sentido, como una resistencia común.",
      },
      {
        title: "En pareja",
        text: "Se usa con otra resistencia formando un divisor de voltaje.",
      },
    ],
  },
  {
    id: "dht11",
    name: "Sensor DHT11",
    group: "sensores",
    summary:
      "Mide la temperatura y la humedad del aire y las entrega ya como números.",
    notes: [
      {
        title: "Rejilla",
        text: "Por estos agujeros entra el aire hasta el sensor que está dentro.",
      },
      {
        title: "Tres patas",
        text: "5 V, datos y GND. Un solo cable de datos lleva las dos medidas.",
      },
      {
        title: "Con calma",
        text: "Necesita unos 2 segundos entre una lectura y la siguiente.",
      },
    ],
  },
  {
    id: "dht22",
    name: "Sensor DHT22",
    group: "sensores",
    summary:
      "El hermano mayor del DHT11: blanco, más grande y mucho más preciso.",
    notes: [
      {
        title: "Medio grado",
        text: "Se equivoca medio grado como máximo. Por eso sirve para una incubadora.",
      },
      {
        title: "Bajo cero",
        text: "Mide de −40 a 80 °C: sirve para vigilar las heladas.",
      },
      {
        title: "Se conecta igual",
        text: "5 V, datos y GND, como el DHT11. En el programa solo cambia DHT11 por DHT22.",
      },
    ],
  },
  {
    id: "sensor-suelo",
    name: "Sensor de humedad del suelo",
    group: "sensores",
    summary:
      "Dos puntas que se clavan en la tierra para saber si está seca o mojada.",
    notes: [
      {
        title: "Dos puntas",
        text: "La tierra mojada conduce mejor la electricidad entre una punta y la otra.",
      },
      {
        title: "Conector",
        text: "Sale un voltaje que el Arduino lee con analogRead.",
      },
      {
        title: "Se gasta",
        text: "Con el tiempo las puntas se oxidan. Dura más si solo lo enciendes para medir.",
      },
    ],
  },
  {
    id: "ultrasonido",
    name: "Sensor de ultrasonido",
    group: "sensores",
    summary: "Mide distancias con sonido, como un murciélago. Modelo HC-SR04.",
    notes: [
      {
        title: "Dos cilindros",
        text: "Uno lanza un sonido que no escuchamos y el otro oye el eco.",
      },
      {
        title: "Cuatro patas",
        text: "5 V, Trig para disparar, Echo para escuchar y GND.",
      },
      {
        title: "Alcance",
        text: "Mide bien entre 2 cm y unos 4 metros, con cosas que estén de frente.",
      },
    ],
  },
  {
    id: "rele",
    name: "Módulo relé",
    group: "sensores",
    summary:
      "Un interruptor que el Arduino maneja para prender cosas que piden más corriente.",
    view: "top",
    notes: [
      {
        title: "Caja azul",
        text: "Dentro hay un electroimán que mueve un contacto. Por eso hace clic.",
      },
      {
        title: "Bornera verde",
        text: "Aquí se conecta lo que quieres prender, con su propia fuente.",
      },
      {
        title: "Tres patas",
        text: "5 V, GND y la señal que viene del pin del Arduino.",
      },
    ],
  },
  {
    id: "servo",
    name: "Servomotor",
    group: "sensores",
    summary:
      "Un motor que gira hasta el ángulo exacto que le pides, entre 0° y 180°.",
    notes: [
      {
        title: "Brazo blanco",
        text: "Es lo que se mueve. Se le puede atar una puerta, una palanca o una bandeja.",
      },
      {
        title: "Tres cables",
        text: "Marrón a GND, rojo a 5 V y naranja a la señal.",
      },
      {
        title: "Engranajes",
        text: "Dentro lleva engranajes pequeños que le dan fuerza. No lo fuerces con la mano.",
      },
    ],
  },
  {
    id: "zumbador",
    name: "Zumbador",
    group: "sensores",
    summary:
      "Un parlante diminuto: suena cuando el pin vibra muchas veces por segundo.",
    notes: [
      { title: "Agujero", text: "Por aquí sale el sonido." },
      {
        title: "Marca +",
        text: "La pata larga, del lado del signo más, va al pin. La otra va a GND.",
      },
      {
        title: "Notas",
        text: "Cada nota es una rapidez de vibración distinta, medida en hercios.",
      },
    ],
  },
  {
    id: "panel-solar",
    name: "Panel solar",
    group: "sensores",
    summary: "Convierte la luz del sol en electricidad. Este es pequeño: 6 V.",
    view: "top",
    notes: [
      {
        title: "Celdas",
        text: "Cada cuadro azul da un poquito de voltaje. Unidas en serie suman.",
      },
      {
        title: "De cara al sol",
        text: "Rinde más cuando el sol le cae de frente y nada le hace sombra.",
      },
      {
        title: "Con batería",
        text: "El panel solo da energía de día: para la noche hay que guardarla.",
      },
    ],
  },
  {
    id: "fitotoldo",
    name: "Fitotoldo",
    group: "sensores",
    summary:
      "Un invernadero pequeño de la sierra: el plástico guarda el calor del sol.",
    notes: [
      {
        title: "Cubierta",
        text: "Deja pasar la luz y no deja escapar el calor. Dentro hace más calor que afuera.",
      },
      {
        title: "Arcos",
        text: "Sostienen el plástico. Pueden ser de palos, tubos o fierro.",
      },
      {
        title: "Camas de cultivo",
        text: "Aquí crecen lechugas, acelgas o tomates aunque afuera hiele.",
      },
    ],
  },
  {
    id: "foco",
    name: "Foco de filamento",
    group: "componentes",
    summary:
      "Un foquito de linterna: un alambre finito brilla de tanto calentarse.",
    notes: [
      {
        title: "Filamento",
        text: "El alambre en espiral. Cuando pasa la corriente se pone al rojo y alumbra.",
      },
      {
        title: "Rosca y punta",
        text: "Son sus dos contactos: la corriente entra por uno y sale por el otro.",
      },
      {
        title: "Da calor",
        text: "Casi toda la energía se le va en calor. Un LED alumbra igual y gasta mucho menos.",
      },
    ],
  },
  {
    id: "semaforo",
    name: "Semáforo de maqueta",
    group: "sensores",
    summary:
      "Tres luces, roja, amarilla y verde, para armar un cruce de juguete con LED.",
    notes: [
      {
        title: "Tres luces",
        text: "Rojo arriba, amarillo al medio y verde abajo, como en la calle.",
      },
      {
        title: "Viseras",
        text: "Le dan sombra a cada luz para que se vea bien aunque haya sol.",
      },
      {
        title: "Por dentro",
        text: "Cada luz es un LED con su resistencia. El Arduino los prende por turnos.",
      },
    ],
  },
];

export const getModel = (id: string | null | undefined) =>
  models.find((model) => model.id === id);
export const modelSrc = (id: string) => `/aprende/models/${id}.glb`;
export const modelThumb = (id: string) => `/aprende/models/${id}.webp`;
