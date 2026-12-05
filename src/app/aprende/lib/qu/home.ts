// Portada del curso, niveles, lecciones previstas y proyectos en quechua chanka.
const dict: Record<string, string> = {
  "lecciones listas": "yachanakuna",
  "piezas en 3D": "3D piezakuna",
  proyectos: "proyectokuna",
  idiomas: "simikuna",
  "Para niñas, niños y adolescentes": "Warmakunapaq, wayna sipaskunapaq",
  "Electrónica para armar, jugar y ayudar":
    "Electronica: huñunapaq, pukllanapaq, yanapanapaq",
  "Empieza sin saber nada y termina construyendo inventos que sirven: una maceta que avisa cuando tiene sed, una alarma de helada o un semáforo de verdad.":
    "Mana imatapas yachaspa qallariy, hinaspa yanapakuq ruwaykunata ruwaspa tukuy: yakunayaptin willakuq macetata, qasapaq alarmata utaq chiqap semaforota.",
  "Continuar: {titulo}": "Qatipay: {titulo}",
  "Empezar la primera lección": "Ñawpaq kaq yachanata qallariy",
  "Ver los proyectos": "Proyectokunata qaway",
  "Tu camino": "Ñanniyki",
  "Tres niveles, paso a paso. Cada lección tiene un simulador para probar sin miedo a quemar nada.":
    "Kimsa nivel, allillamanta. Sapa yachanapim simulador kan, mana imatapas rupachiyta manchakuspa pruebanaykipaq.",
  "Nivel {nombre}": "{nombre} nivel",
  "En preparación": "Ruwakuchkanraq",
  Proyectos: "Proyectokuna",
  "Aquí se junta todo lo aprendido. Hay proyectos para jugar y proyectos pensados para la vida en la sierra: la chacra, los animales y el agua.":
    "Kaypim llapa yachasqayki huñunakun. Pukllanapaq proyectokuna kan, sallqapi kawsaypaq proyectokunapas: chakrapaq, uywakunapaq, yakupaq.",
  "Filtrar proyectos": "Proyectokunata akllay",
  "Qué necesitas y qué usarás": "Imakunatam munanki, imakunatam llamkachinki",
  "Lo que usarás del curso": "Yachaymanta llamkachinayki",
  "Hacer el proyecto": "Proyectota ruway",
  "Seguridad primero.": "Ñawpaqtaqa cuidakuy.",
  "Todos los proyectos funcionan con pilas o con el cable USB. Nunca conectes tus circuitos al enchufe de la pared, y pide ayuda a una persona adulta para cortar, pelar cables o usar agua.":
    "Llapa proyectokunam pilawan utaq USB cablewan llamkan. Amapuni circuitoykikunata pirqapi enchufeman tinkichiychu; kuchunapaq, cable lluchunapaq utaq yakuwan llamkanapaq kuraq runata yanapasunaykipaq mañakuy.",
  Básico: "Qallariq",
  Intermedio: "Chawpi",
  Avanzado: "Ñawpariq",
  "Descubre cómo funciona": "Imayna llamkasqanta tariy",
  "Sin programar todavía: conoce las piezas, entiende la electricidad y arma tus primeros circuitos.":
    "Manaraq programaspa: piezakunata riqsiy, electricidadta hamutay, ñawpaq circuitoykikunata huñuy.",
  "Dale órdenes a un chip": "Chipta kamachiy",
  "Del mundo digital a tu primer programa: enciende luces, lee botones y sensores con un Arduino.":
    "Digital nisqamanta ñawpaq programaykikama: Arduinowan kanchaykunata kanchachiy, botonkunata sensorkunatapas qaway.",
  "Construye cosas que ayudan": "Yanapakuqkunata ruway",
  "Sensores, motores y energía para proyectos de verdad: cuidar plantas, animales y tu casa.":
    "Sensorkuna, motorkuna, kallpapas chiqap proyectokunapaq: yurakunata, uywakunata, wasiykitapas cuidanapaq.",
  "Control y proyectos": "Kamachiy, proyectokunapas",
  "Sensores del mundo real": "Chiqap pachapa sensorninkuna",
  "Mover y avisar": "Kuyuchiy, willakuy",
  "Energía y datos": "Kallpa, willakuykuna",
  "Temperatura y humedad": "Temperatura, humedad",
  "El sensor DHT11": "DHT11 sensor",
  "Humedad del suelo": "Allpapa humedadnin",
  "¿Tiene sed la planta?": "¿Yuraqa yakunayanchu?",
  "Luz y distancia": "Kanchay, karu kay",
  "Ver sin ojos": "Mana ñawiyuq qaway",
  "Relés y bombas": "Relekuna, bombakuna",
  "Mandar sobre cosas grandes": "Hatun kaqkunata kamachiy",
  "Motores y servos": "Motorkuna, servokuna",
  "Girar y abrir": "Muyuchiy, kichay",
  "Sonidos y pantallas": "Uyarikuqkuna, pantallakuna",
  "Zumbador y pantalla LCD": "Zumbador, LCD pantalla",
  "Energía solar y baterías": "Intipa kallpan, bateriakuna",
  "Electrónica lejos del enchufe": "Enchufemanta karupi electronica",
  "Guardar y enviar datos": "Willakuykunata waqaychay, kachay",
  "Que el Arduino lleve la cuenta": "Arduino yupachun",
  "Vida en la sierra": "Sallqapi kawsay",
  "Para jugar": "Pukllanapaq",
  "Casa y escuela": "Wasi, yachay wasi",
  "Pila de papas": "Papa pila",
  "¿Puede una papa encender una luz? Con varias en fila, sí.":
    "¿Huk papa kanchayta kanchachinmanchu? Achka papa sinrupi kaptinqa, arí.",
  "Una batería hecha con papas, clavos y cobre que enciende un LED.":
    "Papamanta, clavomanta, antamanta ruwasqa bateria, LED-ta kanchachiq.",
  "La maceta que avisa": "Willakuq maceta",
  "Las plantas no hablan, pero su tierra puede pedir agua por ellas.":
    "Yurakunaqa manam rimanchu, ichaqa allpanmi paykunapaq yakuta mañakunman.",
  "Dos clavos en la tierra y un transistor encienden un LED cuando la maceta está seca.":
    "Allpapi iskay clavo huk transistorpiwan LED-ta kanchachin, maceta chaki kaptin.",
  "Luz de noche automática": "Kikillanmanta kanchaq tuta kanchay",
  "Una luz que se enciende sola cuando oscurece.":
    "Tutayaptin kikillanmanta kanchaq kanchay.",
  "Un sensor de luz y un transistor prenden un LED al anochecer.":
    "Kanchay sensor huk transistorpiwan tutayaptin LED-ta kanchachin.",
  "Semáforo con botón": "Botonniyuq semaforo",
  "¿Cómo sabe un semáforo cuándo dejar pasar a la gente?":
    "¿Imaynatam semaforo yachan runakunata haykapi pasachiyta?",
  "Un semáforo de tres luces que atiende el botón del peatón.":
    "Kimsa kanchayniyuq semaforo, chakipi puriqpa botonninta kasuq.",
  "Dado electrónico": "Electronico dado",
  "Un dado que nunca se pierde debajo de la mesa.":
    "Mesa ukupi mana haykapipas chinkaq dado.",
  "Siete LEDs muestran un número al azar cada vez que presionas el botón.":
    "Qanchis LED-mi yanqamanta huk yupayta qawachin, sapa kuti botonta ñitiptiyki.",
  "¿Quién es más rápido?": "¿Pitaq aswan utqaylla?",
  "Dos jugadores, una luz sorpresa y un solo ganador.":
    "Iskay pukllaq, qunqaymanta kanchaq kanchay, huklla llalliq.",
  "Un juego de reflejos: gana quien presiona primero cuando se enciende la luz.":
    "Utqaylla kay pukllay: kanchay kanchariptin ñawpaqta ñitiqmi llallin.",
  "Piano de papas": "Papa piano",
  "Toca un huayno… tocando papas.": "Huaynota tukay… papakunata llamispa.",
  "Cada papa es una tecla: al tocarla, el zumbador suena una nota distinta.":
    "Sapa papam huk tecla: llamiptiyki zumbador huk rikchaq notata waqan.",
  "Alarma de helada": "Qasapaq alarma",
  "La helada llega de madrugada, cuando todos duermen, y quema los cultivos.":
    "Qasaqa achikyaqtam chayamun, llapa runa puñuchkaptin, hinaspa tarpusqakunata rupachin.",
  "Un sensor mide el frío y una alarma suena antes de que la temperatura llegue a 0 °C.":
    "Huk sensor chirita tupun, alarmañataq waqan temperatura 0 °C-man manaraq chayachkaptin.",
  "Contador de alpacas": "Alpaca yupaq",
  "¿Volvieron todas al corral? Que las cuente la puerta.":
    "¿Llapankuchu kanchaman kutimurqaku? Punku yupachun.",
  "Una barrera de luz en la entrada del corral cuenta cada animal que pasa.":
    "Kanchapa punkunpi kanchay harkaymi sapa pasaq uywata yupan.",
  "Fitotoldo inteligente": "Yachaysapa fitotoldo",
  "Dentro del fitotoldo las hortalizas crecen aunque afuera haga frío, si alguien cuida el calor y la humedad.":
    "Fitotoldo ukupiqa verdurakuna wiñan hawapi chiri kaptinpas, pipas quñita humedadtapas cuidaptinqa.",
  "Un control que mide temperatura y humedad y enciende un ventilador o una luz para cuidar las plantas.":
    "Temperaturata humedadtapas tupuq control, yurakunata cuidananpaq ventiladorta utaq kanchayta hapichiq.",
  "Riego que no desperdicia": "Mana yakuta usuchiq parquy",
  "En la sierra el agua vale oro: hay que regar solo cuando hace falta.":
    "Sallqapiqa yakum quri hina chaniyuq: munakuptillanmi parquna.",
  "Un sensor en la tierra enciende una pequeña bomba solo cuando el suelo está seco.":
    "Allpapi sensor uchuy bombata hapichin, allpa chaki kaptillan.",
  "Bebedero para cuyes y gallinas": "Quwikunapaq wallpakunapaq yaku upyana",
  "Los animales necesitan agua limpia todo el día, también cuando no estás.":
    "Uywakunaqa tukuy punchawmi chuya yakuta munanku, mana kaptiykipas.",
  "Un bebedero que se llena solo cuando el nivel de agua baja.":
    "Yaku pisiyaptin kikillanmanta huntakuq upyana.",
  "Puerta del gallinero": "Wallpa wasipa punkun",
  "Las gallinas madrugan más que tú, y de noche hay que protegerlas del zorro.":
    "Wallpakunaqa qammanta aswan tutapaytam hatarinku, tutañataq atuqmanta waqaychana.",
  "Una puerta que se abre al amanecer y se cierra al anochecer.":
    "Achikyaptin kichakuq, tutayaptin wichqakuq punku.",
  "Incubadora de huevos": "Runtu uqllana",
  "Un huevo necesita 21 días de calor parejo para convertirse en pollito.":
    "Huk runtum 21 punchaw kikin quñita munan chiwchiman tikrakunanpaq.",
  "Una caja que mantiene 37,5 °C y voltea los huevos sola.":
    "37,5 °C-pi waqaychaq caja, runtukunatapas kikillanmanta tikraq.",
  "Estación del clima de la chacra": "Chakrapa pacha qawanan",
  "¿Lloverá? ¿Helará? Los datos de tu propia chacra ayudan a decidir cuándo sembrar.":
    "¿Paranqachu? ¿Qasanqachu? Kikin chakraykipa willakuyninkunam yanapasunki haykapi tarpunaykipaq.",
  "Una estación que mide temperatura, humedad, luz y lluvia, y guarda los datos de cada día.":
    "Temperaturata, humedadta, kanchayta, paratapas tupuq estacion, sapa punchawpa willakuyninkunata waqaychaq.",
  "Vigía del reservorio": "Reservorio qawaq",
  "¿Cuánta agua queda para regar? Mejor saberlo sin subir hasta el reservorio.":
    "¿Hayka yakuraq parqunapaq kachkan? Reservoriokama mana wichaspa yachaymi aswan allin.",
  "Un medidor que calcula el nivel del agua con ultrasonido y lo muestra con luces.":
    "Ultrasonidowan yakupa sayayninta tupuq, kanchaykunawan qawachiq.",
  "Carrito que esquiva": "Ayqiq carrito",
  "Un carrito que anda solo y no se choca con nada.":
    "Sapallan puriq carrito, mana imawanpas takakuq.",
  "Un robot con dos motores que ve los obstáculos y gira antes de chocar.":
    "Iskay motorniyuq robot, harkaqkunata qawaspa manaraq takakuchkaspa muyuq.",
  "Lámpara solar para estudiar": "Yachakunapaq inti lampara",
  "El sol de la sierra es fuerte: guarda su energía de día para leer de noche.":
    "Sallqapa intinqa sinchim: punchaw kallpanta waqaychay, tuta ñawinchanaykipaq.",
  "Una lámpara que carga su batería con un panel solar y se enciende cuando oscurece.":
    "Inti panelwan baterianta huntachiq lampara, tutayaptin kanchariq.",
  "4 papas": "4 papa",
  "Clavos galvanizados": "Galvanizado clavokuna",
  "Alambre de cobre": "Anta alambre",
  "LED rojo": "Puka LED",
  "2 clavos": "2 clavo",
  "Pila de 9 V": "9 V-niyuq pila",
  "Sensor de luz (LDR)": "Kanchay sensor (LDR)",
  "3 LEDs": "3 LED",
  "7 LEDs": "7 LED",
  "2 pulsadores": "2 pulsador",
  Zumbador: "Zumbador",
  "5 papas": "5 papa",
  "Sensor de temperatura": "Temperatura sensor",
  "Pantalla LCD": "LCD pantalla",
  "Sensor DHT11": "DHT11 sensor",
  "Ventilador de 5 V": "5 V-niyuq ventilador",
  Relé: "Rele",
  "Sensor de humedad del suelo": "Allpapa humedadnin sensor",
  "Bomba de 5 V": "5 V-niyuq bomba",
  Manguera: "Manguera",
  "Sensor de nivel de agua": "Yakupa sayaynin sensor",
  Servomotor: "Servomotor",
  "Foco de 12 V": "12 V-niyuq foco",
  "Sensor de lluvia": "Para sensor",
  "Sensor de ultrasonido": "Ultrasonido sensor",
  "5 LEDs": "5 LED",
  "2 motores con ruedas": "2 motor, ruedayuq",
  "Controlador de motores": "Motor kamachiq",
  Pilas: "Pilakuna",
  "Panel solar pequeño": "Uchuy inti panel",
  "Batería recargable": "Musuqmanta huntachina bateria",
  "LEDs blancos": "Yuraq LED-kuna",
  "Circuitos en serie": "Serie circuitokuna",
  "Divisor de voltaje": "Voltaje rakiq",
  "Salidas digitales": "Digital lluqsinakuna",
  Botones: "Botonkuna",
  "Programas por pasos": "Pasokunapi programakuna",
  "Números al azar": "Yanqamanta yupaykuna",
  "Medir el tiempo": "Tiempota tupuy",
  Sonidos: "Uyarikuqkuna",
  "Comparar con un límite": "Limitewan tupachiy",
  "Sensores de luz": "Kanchay sensorkuna",
  "Contar con un programa": "Programawan yupay",
  Relés: "Relekuna",
  "Decisiones con límites": "Limitekunawan akllay",
  "Sensores de nivel": "Sayay sensorkuna",
  "Varios sensores a la vez": "Achka sensor kuska",
  "Guardar datos": "Willakuykunata waqaychay",
  "Medir distancias": "Karu kayta tupuy",
  "Avisos con luces y sonido": "Kanchaywan uyarikuqwan willakuy",
  Motores: "Motorkuna",
  PWM: "PWM",
};

export default dict;
