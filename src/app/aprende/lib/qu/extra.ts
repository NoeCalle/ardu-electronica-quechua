// Piezas 3D de taller, sensores y actuadores en quechua chanka.
const dict: Record<string, string> = {
  "Taller y sensores": "Taller, sensorkuna",
  "Manos a la obra": "Makiwan ruraspa",
  "Proyectos de la sierra": "Sallqapa proyectonkuna",
  "Primeros proyectos": "Ñawpaq proyectokuna",
  "Proyectos con Arduino": "Arduinowan proyectokuna",
  "Más proyectos": "Aswan proyectokuna",
  Protoboard: "Protoboard",
  "Tablero para armar circuitos sin soldar. Por dentro, sus agujeros están unidos en grupos.":
    "Mana soldaspa circuitokunata huñunapaq tabla. Ukunpim uchkunkuna huñu-huñulla tinkisqa kachkan.",
  "Filas de cinco": "Pichqamanta sinrukuna",
  "Los cinco agujeros de cada fila corta están unidos por dentro con una lámina de metal.":
    "Sapa uchuy sinrupa pichqa uchkunmi ukunpi huk metal laminawan tinkisqa.",
  "Canal del centro": "Chawpi canal",
  "Separa las dos mitades: a un lado y al otro, las filas no se tocan.":
    "Iskay kuskanta rakin: huk lawpi huk lawpipas sinrukunaqa manam tupanakunchu.",
  "Rieles largos": "Suni rielkuna",
  "Las líneas roja y azul recorren todo el borde. Ahí se reparten el positivo y el negativo.":
    "Puka siqiwan anqas siqiwanmi lliw patanta rin. Chaypim positivota negativotapas rakinku.",
  Multímetro: "Multimetro",
  "El medidor del taller: mide voltaje, resistencia y si un cable está entero.":
    "Tallerpa tupunan: voltajeta, resistenciata tupun, cable allin kasqantapas qawan.",
  Perilla: "Muyuchina",
  "Elige qué vas a medir. Gírala antes de tocar el circuito con las puntas.":
    "Imata tupunaykita akllan. Puntakunawan circuitota manaraq llamichkaspa muyuchiy.",
  Pantalla: "Pantalla",
  "Muestra la medida. Fíjate siempre en la unidad: V, Ω o mA.":
    "Tuputam qawachin. Sapa kuti unidadta qaway: V, Ω utaq mA.",
  Bornes: "Bornekuna",
  "Aquí entran las puntas: la negra en COM y la roja en el borne de voltios y ohmios.":
    "Kaymanmi puntakuna yaykun: yana kaq COM-man, puka kaqñataq voltiopa ohmiopa bornenman.",
  "Sensor de luz (LDR)": "Kanchay sensor (LDR)",
  "Una resistencia que cambia con la luz: mucha luz, poca resistencia.":
    "Kanchaywan tikrakuq resistencia: achka kanchay, pisi resistencia.",
  "Pista en zigzag": "Qinqu pista",
  "Es el material sensible. Cuanta más luz le llega, mejor deja pasar la corriente.":
    "Kaymi kanchayta musyaq. Aswan kanchay chayaptinmi, corrienteta aswan allinta pasachin.",
  "Sin polaridad": "Mana polaridadniyuq",
  "Se conecta en cualquier sentido, como una resistencia común.":
    "Mayqin lawmanpas tinkikun, sapa punchaw resistencia hina.",
  "En pareja": "Masantin",
  "Se usa con otra resistencia formando un divisor de voltaje.":
    "Huk resistenciawan kuska llamkan, voltaje rakiqta ruwaspa.",
  "Sensor DHT11": "DHT11 sensor",
  "Mide la temperatura y la humedad del aire y las entrega ya como números.":
    "Wayrapa temperaturanta humedadnintapas tupun, yupaykunataña qun.",
  Rejilla: "Rejilla",
  "Por estos agujeros entra el aire hasta el sensor que está dentro.":
    "Kay uchkukunantam wayra yaykun ukupi kaq sensorkama.",
  "Tres patas": "Kimsa chaki",
  "5 V, datos y GND. Un solo cable de datos lleva las dos medidas.":
    "5 V, willakuy, GND. Huk willakuy cablellam iskaynin tuputa apan.",
  "Con calma": "Allillamanta",
  "Necesita unos 2 segundos entre una lectura y la siguiente.":
    "Huk qawaymanta qatiq qawaykama yaqa 2 segundota munan.",
  "Sensor de humedad del suelo": "Allpapa humedadnin sensor",
  "Dos puntas que se clavan en la tierra para saber si está seca o mojada.":
    "Allpaman takyachina iskay punta, chaki utaq nuyu kasqanta yachanapaq.",
  "Dos puntas": "Iskay punta",
  "La tierra mojada conduce mejor la electricidad entre una punta y la otra.":
    "Nuyu allpam huk puntamanta huk puntaman electricidadta aswan allinta pasachin.",
  Conector: "Conector",
  "Sale un voltaje que el Arduino lee con analogRead.":
    "Huk voltaje lluqsin, Arduinoñataq analogRead-wan qawan.",
  "Se gasta": "Tukukun",
  "Con el tiempo las puntas se oxidan. Dura más si solo lo enciendes para medir.":
    "Tiempowan puntakuna quyllurun. Tupunallaykipaq hapichiptiykiqa aswan unaytam kawsan.",
  "Sensor de ultrasonido": "Ultrasonido sensor",
  "Mide distancias con sonido, como un murciélago. Modelo HC-SR04.":
    "Uyarikuqwan karu kayta tupun, masu hina. HC-SR04 modelo.",
  "Dos cilindros": "Iskay cilindro",
  "Uno lanza un sonido que no escuchamos y el otro oye el eco.":
    "Hukninmi mana uyarisqanchik uyarikuqta kachan, hukninñataq kutimuqta uyarin.",
  "Cuatro patas": "Tawa chaki",
  "5 V, Trig para disparar, Echo para escuchar y GND.":
    "5 V, Trig kachanapaq, Echo uyarinapaq, GND.",
  Alcance: "Maykama chayasqan",
  "Mide bien entre 2 cm y unos 4 metros, con cosas que estén de frente.":
    "2 cm-manta yaqa 4 metrokama allinta tupun, chimpanpi kaqkunata.",
  "Módulo relé": "Rele modulo",
  "Un interruptor que el Arduino maneja para prender cosas que piden más corriente.":
    "Arduinopa kamachisqan interruptor, aswan corriente munaqkunata hapichinapaq.",
  "Caja azul": "Anqas caja",
  "Dentro hay un electroimán que mueve un contacto. Por eso hace clic.":
    "Ukunpim electroiman kan, huk contactota kuyuchiq. Chayraykum clic nin.",
  "Bornera verde": "Qumir bornera",
  "Aquí se conecta lo que quieres prender, con su propia fuente.":
    "Kaypim hapichiy munasqaykita tinkinki, kikinpa fuentenwan.",
  "5 V, GND y la señal que viene del pin del Arduino.":
    "5 V, GND, Arduinopa pinninmanta hamuq señalpas.",
  Servomotor: "Servomotor",
  "Un motor que gira hasta el ángulo exacto que le pides, entre 0° y 180°.":
    "Mañasqayki angulokama muyuq motor, 0°-manta 180°-kama.",
  "Brazo blanco": "Yuraq marqa",
  "Es lo que se mueve. Se le puede atar una puerta, una palanca o una bandeja.":
    "Kaymi kuyun. Punkuta, palancata utaq bandejata watawaq.",
  "Tres cables": "Kimsa cable",
  "Marrón a GND, rojo a 5 V y naranja a la señal.":
    "Chumpi GND-man, puka 5 V-man, naranja señalman.",
  Engranajes: "Engranajekuna",
  "Dentro lleva engranajes pequeños que le dan fuerza. No lo fuerces con la mano.":
    "Ukunpim uchuy engranajekuna kan, kallpata quq. Ama makiykiwan kallpachaychu.",
  Zumbador: "Zumbador",
  "Un parlante diminuto: suena cuando el pin vibra muchas veces por segundo.":
    "Ancha uchuy parlante: pin sapa segundopi achka kutita katatataptin waqan.",
  Agujero: "Uchku",
  "Por aquí sale el sonido.": "Kaynintam uyarikuq lluqsin.",
  "Marca +": "+ sanancha",
  "La pata larga, del lado del signo más, va al pin. La otra va a GND.":
    "Suni chaki, + sananchapa lawninpi kaq, pinman rin. Huk kaqñataq GND-man.",
  Notas: "Notakuna",
  "Cada nota es una rapidez de vibración distinta, medida en hercios.":
    "Sapa notam huk rikchaq katatatay utqay, herciopi tupusqa.",
  "Panel solar": "Inti panel",
  "Convierte la luz del sol en electricidad. Este es pequeño: 6 V.":
    "Intipa kanchayninta electricidadman tikran. Kayqa uchuymi: 6 V.",
  Celdas: "Celdakuna",
  "Cada cuadro azul da un poquito de voltaje. Unidas en serie suman.":
    "Sapa anqas cuadrom pisi voltajeta qun. Seriepi tinkisqa yapakun.",
  "De cara al sol": "Intiman qawaspa",
  "Rinde más cuando el sol le cae de frente y nada le hace sombra.":
    "Inti chiqanta chayaptin, mana imapas llantuptin aswanta qun.",
  "Con batería": "Bateriawan",
  "El panel solo da energía de día: para la noche hay que guardarla.":
    "Panelqa punchawllam kallpata qun: tutapaqqa waqaychanam.",
  Fitotoldo: "Fitotoldo",
  "Un invernadero pequeño de la sierra: el plástico guarda el calor del sol.":
    "Sallqapa uchuy invernaderon: plasticom intipa quñinta waqaychan.",
  Cubierta: "Qatana",
  "Deja pasar la luz y no deja escapar el calor. Dentro hace más calor que afuera.":
    "Kanchayta pasachin, quñitañataq mana lluqsichinchu. Ukupiqa hawamanta aswan quñim.",
  Arcos: "Arcokuna",
  "Sostienen el plástico. Pueden ser de palos, tubos o fierro.":
    "Plasticota hapin. Kaspimanta, tubomanta utaq fierromanta kanman.",
  "Camas de cultivo": "Tarpuna camakuna",
  "Aquí crecen lechugas, acelgas o tomates aunque afuera hiele.":
    "Kaypim lechuga, acelga utaq tomate wiñan, hawapi qasaptinpas.",
  "Sensor DHT22": "DHT22 sensor",
  "El hermano mayor del DHT11: blanco, más grande y mucho más preciso.":
    "DHT11-pa kuraq wawqin: yuraq, aswan hatun, aswan allintataq tupun.",
  "Medio grado": "Kuskan grado",
  "Se equivoca medio grado como máximo. Por eso sirve para una incubadora.":
    "Kuskan gradollatam pantan. Chayraykum incubadorapaq allin.",
  "Bajo cero": "0 °C-manta uray",
  "Mide de −40 a 80 °C: sirve para vigilar las heladas.":
    "−40 °C-manta 80 °C-kamam tupun: qasakunata qawapanapaq allin.",
  "Se conecta igual": "Kikillantam tinkikun",
  "5 V, datos y GND, como el DHT11. En el programa solo cambia DHT11 por DHT22.":
    "5 V, willakuy, GND, DHT11 hina. Programapiqa DHT11-llatam DHT22-man tikranki.",
  "Foco de filamento": "Filamentoyuq foco",
  "Un foquito de linterna: un alambre finito brilla de tanto calentarse.":
    "Linternapa uchuy foconmi: ñañu alambrem achka quñikuspa kanchan.",
  Filamento: "Filamento",
  "El alambre en espiral. Cuando pasa la corriente se pone al rojo y alumbra.":
    "Muyu-muyu alambre. Corriente pasaptinmi pukayaspa kanchan.",
  "Rosca y punta": "Rosca, puntapas",
  "Son sus dos contactos: la corriente entra por uno y sale por el otro.":
    "Iskay contactonmi: corrienteqa hukninta yaykun, hukninta lluqsin.",
  "Da calor": "Quñita qun",
  "Casi toda la energía se le va en calor. Un LED alumbra igual y gasta mucho menos.":
    "Yaqa lliw kallpanmi quñipi tukukun. LED-qa kikillantam kanchan, aswan pisitataq gastan.",
  "Semáforo de maqueta": "Maquetapa semaforon",
  "Tres luces, roja, amarilla y verde, para armar un cruce de juguete con LED.":
    "Kimsa kanchay, puka, qillu, qumirpas, LED-kunawan pukllana ñan tupanakuyta ruranapaq.",
  "Tres luces": "Kimsa kanchay",
  "Rojo arriba, amarillo al medio y verde abajo, como en la calle.":
    "Puka hanaqpi, qillu chawpipi, qumirñataq urapi, callepi hina.",
  Viseras: "Viserakuna",
  "Le dan sombra a cada luz para que se vea bien aunque haya sol.":
    "Sapa kanchaytam llantuchin, inti kaptinpas allinta rikukunanpaq.",
  "Por dentro": "Ukunpi",
  "Cada luz es un LED con su resistencia. El Arduino los prende por turnos.":
    "Sapa kanchaymi resistencianwan LED. Arduinom turnollapi hapichin.",
};

export default dict;
