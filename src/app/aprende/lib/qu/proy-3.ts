// Proyectos «¿Quién es más rápido?» y «Piano de papas»: lecciones y simuladores.
// Traducción hecha por una IA: debe revisarla una persona hablante de quechua ayacuchano.
const dict: Record<string, string> = {
  // ── Juego de reflejos: lección ──
  "Proyecto: ¿quién es más rápido?": "Proyecto: ¿pitaq aswan utqaylla?",
  "Un juego de reflejos para dos": "Iskay pukllaqpaq utqay kutichiy pukllay",
  "Dos jugadores, una luz sorpresa y un solo ganador. Nadie sabe cuándo se encenderá la luz amarilla. Cuando por fin se enciende, gana quien presiona primero su botón. El Arduino hace de juez: mide el tiempo en milésimas de segundo y descubre a quien se adelanta.":
    "Iskay pukllaq, qunqaymanta kanchaq kanchay, huk atipaqlla. Manam pipas yachanchu qillu kanchay haykap kanchananta. Kanchariptinñataq, botonninta ñawpaqta ñitiqmi atipan. Arduinom juez: tiempota milisegundokunapi tupun, ñawpariqtapas tarin.",
  "Pulsa «Empezar ronda» y espera la luz amarilla. Juega con los botones grandes o con las teclas A y L.":
    "«Rondata qallariy» nisqata ñitiy, qillu kanchaytañataq suyay. Hatun botonkunawan utaq A, L teclakunawan pukllay.",
  "Dos pulsadores son las entradas; tres LEDs y un zumbador, las salidas":
    "Iskay pulsadormi yaykunakuna; kimsa LED-wan huk zumbadorñataq lluqsinakuna",
  "random() elige una espera distinta en cada ronda":
    "random()-mi sapa rondapi huk niraq suyayta akllan",
  "Restar dos lecturas de millis() mide el tiempo de reacción":
    "millis()-pa iskay tupusqanta qichuspam kutichiy tiempota tupunchik",
  "Juega una ronda limpia: espera la luz amarilla y presiona.":
    "Huk chuya rondata pukllay: qillu kanchayta suyay, chaymanta ñitiy.",
  "Pulsa «Empezar ronda» y no toques nada hasta que la luz amarilla se encienda.":
    "«Rondata qallariy» nisqata ñitiy, qillu kanchay kancharinankama ama imatapas llamiychu.",
  "Haz una salida en falso a propósito: presiona antes de la luz. ¿Quién gana?":
    "Yachachkaspa pantasqa lluqsiyta ruway: manaraq kanchachkaptin ñitiy. ¿Pitaq atipan?",
  "Empieza una ronda y presiona de inmediato, cuando la luz amarilla todavía está apagada.":
    "Huk rondata qallariy, chaylla ñitiy, qillu kanchay wañusqaraq kachkaptin.",
  "Reacciona en menos de 400 ms.": "400 ms-manta aswan pisipi kutichiy.",
  "Mira solo la luz amarilla y ten el dedo listo sobre el botón. Si te adelantas, la ronda no vale.":
    "Qillu kanchayllata qaway, rukanaykitapas botonpa hawanpi listota hapiy. Ñawpariptiykiqa, rondaqa manam valenchu.",
  "Juega tres rondas limpias seguidas y mira tu promedio.":
    "Kimsa chuya rondata qatinasqata pukllay, promedioykitañataq qaway.",
  "Una salida en falso pone la cuenta en cero. Más vale esperar que adivinar.":
    "Huk pantasqa lluqsiymi yupayta ceroman kutichin. Watunamantaqa suyaymi aswan allin.",
  "El juez. Elige la espera al azar, vigila los dos botones y mide el tiempo.":
    "Juez. Suyayta suerteman hina akllan, iskaynin botonta qawan, tiempotapas tupun.",
  "Dos pulsadores": "Iskay pulsador",
  "Uno por jugador, en los pines 2 y 3. Cada uno lleva su resistencia de 10 kΩ a GND, como en «Pulsa un botón».":
    "Sapa pukllaqpaq huk, pin 2-pi pin 3-pi. Sapakamam 10 kΩ resistenciayuq GND-man, «Botonta ñitiy» yachanapi hina.",
  "El amarillo del pin 5 da la salida. El verde del pin 6 y el rojo del pin 7 muestran quién ganó. Cada uno lleva su resistencia de 220 Ω.":
    "Pin 5-pi qillum lluqsiyta qun. Pin 6-pi qumirwan pin 7-pi pukawanmi pi atipasqanta qawachinku. Sapakamam 220 Ω resistenciayuq.",
  "Pita cuando alguien gana. Su pata + va al pin 8 y la otra a GND.":
    "Pipas atipaptinmi waqan. + chakinmi pin 8-man rin, huknintaq GND-man.",
  "millis()": "millis()",
  "Dice cuántos milisegundos lleva encendido el Arduino. Restando dos lecturas sale el tiempo de reacción.":
    "Arduino hayka milisegundoña kanchasqa kasqanta nin. Iskay tupusqata qichuptinchikmi kutichiy tiempo lluqsin.",
  "random(1500, 4000)": "random(1500, 4000)",
  "Elige un número al azar entre 1500 y 3999. Es la espera sorpresa, en milisegundos.":
    "1500-manta 3999-kama huk yupayta suerteman hina akllan. Qunqaymanta suyaymi, milisegundokunapi.",
  "Un juego para dos. Cada jugador tiene un botón y un LED de su color. En el centro hay un LED amarillo: es la señal de salida.":
    "Iskaypaq pukllay. Sapa pukllaqmi huk botonniyuq, colornin LED-niyuq. Chawpipim qillu LED kan: lluqsinapaq señalmi.",
  "Al empezar la ronda, todo está apagado. El Arduino espera un tiempo al azar, entre un segundo y medio y cuatro segundos. Luego enciende el LED amarillo. Gana quien presiona primero, y su LED se enciende.":
    "Ronda qallariptin, llapanmi wañusqa. Arduinom suerteman hina huk tiempota suyan, huk segundo kuskanmanta tawa segundokama. Chaymantam qillu LED-ta kanchachin. Ñawpaqta ñitiqmi atipan, LED-ninñataq kancharin.",
  "Hay una regla más: quien presiona antes de la luz hace una salida en falso y pierde la ronda. Así nadie gana adivinando.":
    "Huk reglapas kanmi: manaraq kanchachkaptin ñitiqqa pantasqa lluqsiytam ruwan, rondatapas atipachikun. Chaynapim mana pipas watuspalla atipanchu.",
  "Un Arduino Uno con su cable USB, una protoboard, 2 pulsadores, 3 LEDs (amarillo, verde y rojo), 3 resistencias de 220 Ω, 2 resistencias de 10 kΩ, un zumbador y unos 12 cables puente.":
    "Huk Arduino Uno USB cablenpiwan, huk protoboard, 2 pulsador, 3 LED (qillu, qumir, puka), 220 Ω-niyuq 3 resistencia, 10 kΩ-niyuq 2 resistencia, huk zumbador, yaqa 12 puente cablepas.",
  "Si no tienes LEDs de esos colores, usa los que tengas. Si falta el zumbador, el juego funciona igual, solo que en silencio. Y si faltan pulsadores, sirven dos cables sueltos: tocar una punta con la otra hace lo mismo que presionar.":
    "Chay colorniyuq LED-kuna mana kaptinqa, kapusuqniykiwan ruway. Zumbador mana kaptinpas, pukllayqa kikillantam llamkan, upallallapi. Pulsadorkuna mana kaptinñataq, iskay kacharisqa cablem allin: huk puntanta hukninwan llamichiyqa ñitiy hinam.",
  "La energía viene del cable USB o de un portapilas. Nunca del enchufe de la pared. Si hay que cortar o pelar cables, pide ayuda a una persona adulta.":
    "Kallpaqa USB cablemanta utaq portapilasmantam hamun. Amapuni pirqapi enchufemantaqa. Cablekunata kuchuna utaq lluchuna kaptinqa, kuraq runata yanapasunaykipaq mañakuy.",
  "Arma todo con el Arduino desconectado. Conéctalo recién al final.":
    "Arduino mana tinkisqa kachkaptin llapanta huñuy. Tukuyllapiraq tinkiy.",
  "1. Une el pin 5V del Arduino con el riel + de la protoboard, y el pin GND con el riel −.":
    "1. Arduinopa 5V pinninta protoboardpa + rielninwan tinkiy, GND pintañataq − rielwan.",
  "2. Pon el pulsador del jugador A sobre el canal del centro. Usa dos patas en diagonal: así funciona siempre. Una pata va al riel +. La otra va al pin 2 y, desde esa misma tira, una resistencia de 10 kΩ va al riel −. Es el circuito de «Pulsa un botón».":
    "2. A pukllaqpa pulsadorninta chawpi canalpa hawanpi churay. Diagonalpi kaq iskay chakinta llamkachiy: chaynam sapa kuti llamkan. Huk chakim + rielman rin. Hukninmi pin 2-man rin, chay kikin tiramantataq 10 kΩ resistencia − rielman rin. «Botonta ñitiy» yachanapa circuitonmi.",
  "3. Haz lo mismo con el pulsador del jugador B, pero esta vez hacia el pin 3.":
    "3. B pukllaqpa pulsadorninwanpas kikinta ruway, kunanqa pin 3-manñataq.",
  "4. Pon los tres LEDs, cada uno en sus propias tiras. La pata larga del amarillo va al pin 5, la del verde al pin 6 y la del rojo al pin 7. Cada pata corta va al riel − pasando por una resistencia de 220 Ω.":
    "4. Kimsan LED-ta churay, sapakamata kikinpa tirankunapi. Qillupa suni chakinmi pin 5-man rin, qumirpañataq pin 6-man, pukapañataq pin 7-man. Sapa uchuy chakim − rielman rin, 220 Ω resistenciata pasaspa.",
  "5. Conecta el zumbador: la pata marcada con + va al pin 8 y la otra al riel −.":
    "5. Zumbadorta tinkiy: + nisqa chakinmi pin 8-man rin, huknintaq − rielman.",
  "6. Revisa cada cable con calma y recién entonces conecta el USB.":
    "6. Sapa cableta allillamanta qawapay, chaymantaraq USB-ta tinkiy.",
  "El programa: antes de loop()": "Programa: manaraq loop()-man chayachkaspa",
  "El simulador muestra el corazón del juego: lo que va dentro de loop(). Antes van dos partes más. En setup() se preparan los pines: pinMode(2, INPUT) y pinMode(3, INPUT) para los botones, y pinMode con OUTPUT para los pines 5, 6 y 7 de los LEDs. También va Serial.begin(9600), para escribir en la computadora.":
    "Simuladorqa pukllaypa sunqunta qawachin: loop()-pa ukunpi riqta. Ñawpaqtaqa iskay partekunaraqmi rin. setup()-pim pinkunata allichanku: pinMode(2, INPUT), pinMode(3, INPUT) botonkunapaq, OUTPUT-wan pinMode-ñataq LED-kunapa 5, 6, 7 pinninkunapaq. Serial.begin(9600)-pas rinmi, computadorapi qillqanapaq.",
  "La otra parte es una función propia: void gana(int led). Apaga el LED amarillo, enciende el LED que le indicas y hace sonar el zumbador con tone(8, 880, 300). Después espera dos segundos con delay(2000), apaga el LED y espera a que los dos jugadores suelten su botón.":
    "Huknin parteqa kikinchikpa ruwasqanchik funcionmi: void gana(int led). Qillu LED-ta wañuchin, nisqayki LED-ta kanchachin, zumbadortapas tone(8, 880, 300)-wan waqachin. Chaymantam delay(2000)-wan iskay segundota suyan, LED-ta wañuchin, iskaynin pukllaq botonninta kacharinankamapas suyan.",
  "tone(pin, frecuencia) hace vibrar un pin muchas veces por segundo, y el zumbador convierte esa vibración en sonido. Con 880 sale un pitido agudo; lo aprenderás a fondo en «Sonidos y pantallas».":
    "tone(pin, frecuencia)-qa huk pinta sapa segundopi achka kutita katatatachin, zumbadorñataq chay katatatayta waqayman tikran. 880-wanqa llañu pitidom lluqsin; «Uyarikuqkuna, pantallakuna» yachanapim allinta yachakunki.",
  "Líneas 1 y 2: random(1500, 4000) elige la espera al azar, en milisegundos. Sumada a millis(), da la hora exacta de la salida, que se guarda en la variable ya.":
    "Siqi 1, siqi 2: random(1500, 4000)-mi suyayta suerteman hina akllan, milisegundokunapi. millis()-man yapasqaqa lluqsinapaq chiqap horatam qun, chaytaq ya variablepi waqaychakun.",
  "Líneas 3 a 6: mientras no llegue esa hora, el programa vigila los botones. Si el jugador A presiona el pin 2, es salida en falso: gana(7) enciende el LED de B, y return termina esa vuelta de loop(). Con el pin 3 pasa lo contrario.":
    "Siqi 3-manta 6-kama: chay hora manaraq chayamuchkaptinmi, programaqa botonkunata qawachkan. A pukllaq pin 2-ta ñitiptinqa, pantasqa lluqsiymi: gana(7)-mi B-pa LED-ninta kanchachin, return-ñataq loop()-pa chay muyuyninta tukuchin. Pin 3-wanqa kutirinpanmi.",
  "Con delay() esto sería imposible, porque delay() no deja mirar los botones. Ya lo viste en el proyecto del semáforo: millis() permite esperar sin dejar de escuchar.":
    "delay()-wanqa kayqa manam atikunmanchu, delay() botonkunata mana qawachiptin. Semaforo proyectopim chayta rikurqankiña: millis()-wanqa uyarichkaspallam suyanki.",
  "Línea 7: llegó la hora. Se enciende el LED amarillo.":
    "Siqi 7: horam chayamun. Qillu LED-mi kancharin.",
  "Líneas 8 a 12: el programa lee los dos botones una y otra vez, miles de veces por segundo, hasta que alguno marque HIGH.":
    "Siqi 8-manta 12-kama: programaqa iskaynin botonta kutin kutin qawan, sapa segundopi waranqa-waranqa kutita, mayqinpas HIGH ninankama.",
  "Línea 13: millis() menos ya es el tiempo de reacción. Serial.println lo escribe en el monitor serie, en milisegundos.":
    "Siqi 13: millis()-manta ya-ta qichusqam kutichiy tiempo. Serial.println-mi monitor seriepi qillqan, milisegundokunapi.",
  "Línea 14: si a vale 1, ganó el jugador A y se enciende el pin 6. Si no, ganó B y se enciende el pin 7.":
    "Siqi 14: a 1 kaptinqa, A pukllaqmi atiparun, pin 6-ñataq kancharin. Mana chayna kaptinqa, B-m atiparun, pin 7-ñataq kancharin.",
  "Sube el programa y abre el monitor serie, a 9600 baudios. Juega una ronda: debe aparecer un número. Es el tiempo de reacción del ganador, en milisegundos.":
    "Programata Arduinoman apachiy, monitor serietañataq 9600 baudiospi kichay. Huk rondata pukllay: huk yupaymi rikurinan. Atipaqpa kutichiy tiemponmi, milisegundokunapi.",
  "Un tiempo normal está entre 200 y 400 ms. Menos de 150 ms casi siempre es adivinar, no reaccionar.":
    "Normal tiempoqa 200-manta 400 ms-kamam. 150 ms-manta pisiqa yaqa sapa kutim watuylla, manam kutichiychu.",
  "Ahora prueba la trampa: presiona antes de la luz amarilla. Debe encenderse el LED del otro jugador.":
    "Kunanñataq trampata pruebay: manaraq qillu kanchay kanchachkaptin ñitiy. Huknin pukllaqpa LED-ninmi kancharinan.",
  "Para mejorarlo, cuenta los puntos de cada jugador en dos variables y juega a quien llegue primero a cinco. Y si notas que las esperas se repiten cada vez que enciendes el Arduino, agrega randomSeed(analogRead(A5)) en setup(): el ruido de una entrada sin conectar sirve para barajar el azar.":
    "Aswan allinta ruwanapaq, sapa pukllaqpa puntonkunata iskay variablepi yupay, pichqaman ñawpaqta chayaqkamañataq pukllaychik. Arduinota sapa kanchachiptiyki suyaykuna kikillan kutipakuptinqa, setup()-pi randomSeed(analogRead(A5))-ta yapay: mana tinkisqa yaykunapa ruidonmi suerteta chaqrunapaq allin.",
  "Un LED no enciende: casi siempre está al revés. La pata larga va hacia el pin del Arduino. Revisa también que su resistencia llegue al riel −.":
    "Huk LED mana kanchanchu: yaqa sapa kutim tikrasqa kachkan. Suni chakinmi Arduinopa pinninman rin. Resistencian − rielman chayasqantapas qawapay.",
  "Un jugador gana solo, sin presionar: falta su resistencia de 10 kΩ a GND, o está en otra tira. Sin ella, el pin queda al aire y lee cualquier cosa.":
    "Huk pukllaq mana ñitichkaspalla atipan: GND-man 10 kΩ resistencianmi mana kanchu, utaq huk tirapim kachkan. Mana chaywanqa, pinqa wayrapi hinam qipan, imatapas qawan.",
  "Siempre sale salida en falso: alguien dejó su botón presionado, o un pulsador está mal girado. Sácalo, gíralo un cuarto de vuelta y vuelve a ponerlo.":
    "Sapa kutim pantasqa lluqsiy lluqsin: pipas botonninta ñitisqata saqirun, utaq huk pulsadormi mana allinta muyuchisqa kachkan. Hurquy, tawa kaq muyuyllata muyuchiy, yapamanta churay.",
  "El zumbador no suena: revisa que su pata + esté en el pin 8 y la otra en el riel −.":
    "Zumbador mana waqanchu: + chakin pin 8-pi kasqanta, huknin − rielpi kasqantapas qawapay.",
  "¿Para qué sirve random(1500, 4000) en este juego?":
    "¿Imapaqtaq random(1500, 4000) kay pukllaypi allin?",
  "Para que nadie pueda adivinar cuándo se encenderá la luz":
    "Kanchay haykap kanchananta mana pipas watunanpaq",
  "Para medir el tiempo de reacción": "Kutichiy tiempota tupunapaq",
  "La espera cambia en cada ronda. Si fuera siempre igual, bastaría contar en la cabeza para ganar.":
    "Suyayqa sapa rondapim tikrakun. Sapa kuti kikillan kaptinqa, umallapi yupaspam atipawaq.",
  "El jugador A presiona antes de que se encienda la luz amarilla. ¿Qué hace el programa?":
    "A pukllaqmi manaraq qillu kanchay kanchachkaptin ñitin. ¿Imatataq programa ruwan?",
  "Le da el punto al jugador A": "A pukllaqman puntota qun",
  "Espera a que la luz se encienda": "Kanchay kancharinanta suyan",
  "Termina la ronda y enciende el LED del jugador B":
    "Rondata tukuchin, B pukllaqpa LED-nintañataq kanchachin",
  "Es una salida en falso. El programa la descubre porque vigila los botones también durante la espera.":
    "Pantasqa lluqsiymi. Programaqa tarinmi, suyachkaspapas botonkunata qawasqanrayku.",
  "La luz se encendió cuando millis() valía 5200. El jugador presionó cuando valía 5480. ¿Cuál fue su tiempo de reacción?":
    "Kanchayqa millis() 5200 kachkaptinmi kancharirqa. Pukllaqñataq 5480 kachkaptin ñitirqa. ¿Haykataq kutichiy tiempon karqa?",
  "Se restan las dos lecturas: 5480 − 5200 = 280 milisegundos.":
    "Iskaynin tupusqatam qichunchik: 5480 − 5200 = 280 milisegundo.",
  "¿Por qué la espera no se hace con delay()?":
    "¿Imanasqataq suyayta mana delay()-wan ruwanchikchu?",
  "Porque delay() gasta más energía": "delay() aswan kallpata tukusqanrayku",
  "Porque delay() solo funciona con LEDs":
    "delay() LED-kunallawan llamkasqanrayku",
  "Porque durante delay() el programa no puede mirar los botones":
    "delay() kachkaptin programa botonkunata mana qawayta atisqanrayku",
  "delay() detiene todo. Con millis() el programa espera y, al mismo tiempo, descubre a quien se adelanta.":
    "delay()-qa llapantam sayachin. millis()-wanqa programa suyan, chay kikin ratopitaq ñawpariqta tarin.",

  // ── Juego de reflejos: simulador ──
  "Pulsa «Empezar ronda» y espera la luz amarilla. Gana quien presiona primero.":
    "«Rondata qallariy» nisqata ñitiy, qillu kanchayta suyay. Ñawpaqta ñitiqmi atipan.",
  "Todavía no… La luz amarilla saldrá por sorpresa. Quien presiona antes, pierde.":
    "Manaraq… Qillu kanchayqa qunqaymantam lluqsinqa. Ñawpaqta ñitiqqa atipachikunmi.",
  "¡YA! ¡Presiona!": "¡KUNAN! ¡Ñitiy!",
  "¡Ganó {jugador}! Reaccionó en {ms} ms.":
    "¡{jugador}-m atiparun! {ms} ms-pim kutichirqa.",
  "Reaccionaste en {ms} ms. Eso son {ms} milésimas de segundo.":
    "{ms} ms-pim kutichirqanki. Chayqa huk segundopa {ms} waranqa kaq partenmi.",
  "¡Salida en falso! {jugador} presionó antes de la luz: gana {otro}.":
    "¡Pantasqa lluqsiy! {jugador}-m manaraq kanchachkaptin ñitirun: {otro}-m atipan.",
  "¡Salida en falso! Presionaste antes de la luz, y el programa lo notó.":
    "¡Pantasqa lluqsiy! Manaraq kanchachkaptinmi ñitirunki, programañataq musyarun.",
  "Botón del jugador A. También sirve la tecla A.":
    "A pukllaqpa botonnin. A teclapas allinmi.",
  "Botón del jugador B. También sirve la tecla L.":
    "B pukllaqpa botonnin. L teclapas allinmi.",
  Jugar: "Pukllay",
  "Botones en los pines 2 y 3 · LEDs en 5, 6 y 7":
    "Botonkuna pin 2-pi, 3-pi · LED-kuna 5-pi, 6-pi, 7-pi",
  "Tres LEDs y un zumbador. Puntos: A tiene {a} y B tiene {b}.":
    "Kimsa LED, huk zumbador. Puntokuna: A-pa {a}, B-pa {b}.",
  "Puntos: {n}": "Puntokuna: {n}",
  "SALIDA · PIN 5": "LLUQSIY · PIN 5",
  "TIEMPO DE REACCIÓN": "KUTICHIY TIEMPO",
  "PROMEDIO DE 3": "3-PA PROMEDION",
  "Otra ronda": "Huk rondatawan",
  "Empezar ronda": "Rondata qallariy",
  "Cuántos juegan": "Hayka pukllaq",
  "2 jugadores": "2 pukllaq",
  "1 jugador": "1 pukllaq",
  "Programa de Arduino: dentro de loop()":
    "Arduinopa programan: loop()-pa ukunpi",

  // ── Piano de papas: lección ──
  "Proyecto: piano de papas": "Proyecto: papa piano",
  "Música con cinco papas": "Pichqa papawan musica",
  "Toca un huayno… tocando papas. Cada papa es una tecla: al tocarla, el zumbador suena una nota distinta. El secreto está en tu cuerpo, que deja pasar una corriente pequeñísima, y en el Arduino, que sabe medirla.":
    "Huk huaynota waqachiy… papakunata llamispa. Sapa papam huk tecla: llamiptiykim zumbador huk niraq notata waqan. Secretoqa kurkuykipim, ancha uchuychalla corrienteta pasachiq, Arduinopipas, chayta tupuyta yachaq.",
  "Toca las papas con el dedo o con las teclas 1 a 5. Cambia la piel y mueve el umbral para ver cuándo suena.":
    "Papakunata rukanaykiwan utaq 1-manta 5-kama teclakunawan llamiy. Qarata tikray, umbraltapas kuyuchiy, haykap waqasqanta qawanaykipaq.",
  "Cada papa va a una entrada analógica, de A0 a A4":
    "Sapa papam huk analogica yaykunaman rin, A0-manta A4-kama",
  "Una resistencia de 1 MΩ mantiene cada entrada cerca de 1023":
    "1 MΩ resistenciam sapa yaykunata 1023-pa qayllanpi hapin",
  "Un umbral decide si la lectura bajó lo suficiente para sonar":
    "Umbralmi nin tupusqa waqananpaq hina uraykusqanta",
  "Toca la escala completa: las papas 1, 2, 3, 4 y 5, en orden.":
    "Llapan escalata waqachiy: papa 1, 2, 3, 4, 5, qatinasqata.",
  "De izquierda a derecha, sin saltarte ninguna y soltando cada papa antes de tocar la siguiente. Si te equivocas, empieza otra vez desde la papa 1.":
    "Lluqimanta alliqman, mana mayqintapas saqispa, sapa papata kacharispa manaraq qatiqta llamichkaspa. Pantaspaqa, papa 1-manta yapamanta qallariy.",
  "Repite la tonada: papas 4, 5, 4, 3, 2 y 1.":
    "Tonadata kutipay: papa 4, 5, 4, 3, 2, 1.",
  "Pulsa «Escuchar tonada» para oírla primero. Los círculos de abajo se pintan con cada nota correcta.":
    "«Tonadata uyariy» nisqata ñitiy, ñawpaqta uyarinaykipaq. Uraypi muyuchakunam sapa allin notawan llimpikun.",
  "Con piel «Seca» el piano se queda mudo. Ajusta el umbral para que vuelva a sonar.":
    "«Chaki» qarawanqa pianom upallarun. Umbralta allichay, yapamanta waqananpaq.",
  "Toca una papa y mira su lectura. El umbral tiene que quedar un poco por encima de ese número, pero no hasta el tope.":
    "Huk papata llamiy, tupusqantañataq qaway. Umbralqa chay yupaymanta aslla hawapim kanan, ichaqa ama tukuykamachu.",
  "Sube el umbral hasta que el piano suene solo, sin que nadie lo toque.":
    "Umbralta wichachiy, piano mana pipas llamichkaptin sapallan waqanankama.",
  "Una entrada suelta no marca 1023 exacto: baila un poco. Si el umbral queda por encima de ese baile, el programa cree que hay un dedo.":
    "Kacharisqa yaykunaqa manam 1023-llatachu nin: asllatam kuyun. Umbral chay kuyuypa hawanpi kaptinqa, programaqa huk rukana kasqantam iñin.",
  "Lee las cinco entradas analógicas, de A0 a A4, y decide qué nota suena.":
    "Pichqan analogica yaykunata qawan, A0-manta A4-kama, mayqin nota waqanantapas nin.",
  "Cinco papas": "Pichqa papa",
  "Las teclas. Una papa es húmeda y un poco salada por dentro: por eso deja pasar algo de corriente.":
    "Teclakuna. Papaqa ukunpi huqum, aslla kachiyuqmi: chayraykum aslla corrienteta pasachin.",
  "Cinco resistencias de 1 MΩ": "1 MΩ-niyuq pichqa resistencia",
  "Una por papa, entre la entrada y 5 V. Mantienen la lectura arriba mientras nadie toca. Sus colores: marrón, negro y verde.":
    "Sapa papapaq huk, yaykunamanta 5 V-kama. Mana pipas llamichkaptinmi tupusqata hawapi hapinku. Colorninkuna: chumpi, yana, qumir.",
  "Convierte en sonido la vibración del pin 8.":
    "Pin 8-pa katatatayninta waqayman tikran.",
  "Cable de tierra": "Tierra cable",
  "Un cable largo que sale de GND. Lo sujetas con la otra mano: sin él, el circuito no se cierra.":
    "GND-manta lluqsiq suni cable. Huknin makiykiwanmi hapinki: mana chaywanqa circuito manam wichqakunchu.",
  "El número que separa «tocada» de «suelta». Hay que ajustarlo para cada persona.":
    "«Llamisqata» «kacharisqamanta» rakiq yupay. Sapa runapaqmi allichana.",
  "Un piano de cinco teclas, y cada tecla es una papa. Con una mano sujetas un cable. Con la otra tocas las papas, y el zumbador suena una nota distinta por cada una.":
    "Pichqa teclayuq piano, sapa teclañataq huk papa. Huk makiykiwanmi huk cableta hapinki. Hukninwanñataq papakunata llaminki, zumbadorñataq sapa papapaq huk niraq notata waqan.",
  "Las cinco notas son La, Do, Re, Mi y Sol. Juntas forman una escala pentatónica, que quiere decir «de cinco notas». Muchos huaynos y otras melodías de los Andes se tocan con escalas así. Por eso, toques lo que toques, sonará un poco a música de la sierra.":
    "Pichqa notakunaqa La, Do, Re, Mi, Sol. Kuskankum pentatonica escalata ruwanku, chayqa «pichqa notayuq» ninanmi. Achka huaynokuna, Andespa huk melodiankunapas chayna escalakunawanmi waqan. Chayraykum, imata waqachiptiykipas, aslla sallqa musica hinam uyarikunqa.",
  "Cada papa está unida a una entrada analógica. Esa misma entrada está unida a 5 V por una resistencia muy grande, de 1 MΩ. Mientras nadie toca, la entrada queda en casi 5 V y analogRead() devuelve un número cerca de 1023.":
    "Sapa papam huk analogica yaykunaman tinkisqa. Chay kikin yaykunam 5 V-man tinkisqa, ancha hatun 1 MΩ resistenciawan. Mana pipas llamichkaptinqa, yaykunaqa yaqa 5 V-pim qipan, analogRead()-ñataq 1023-pa qayllanpi yupayta kutichin.",
  "Con la otra mano sujetas un cable que viene de GND. Cuando tocas una papa, el circuito se cierra a través de ti: de la entrada a la papa, de la papa a tu cuerpo y de tu cuerpo a GND. La lectura baja.":
    "Huknin makiykiwanmi GND-manta hamuq cableta hapinki. Huk papata llamiptiykim, circuitoqa qamninta wichqakun: yaykunamanta papaman, papamanta kurkuykiman, kurkuykimantañataq GND-man. Tupusqam uraykun.",
  "Tu cuerpo y la resistencia de 1 MΩ forman un divisor de voltaje, como el de la lección «Divisor de voltaje». Cuanta menos resistencia pone tu piel, más baja la lectura.":
    "Kurkuykiwan 1 MΩ resistenciawanmi voltaje rakiqta ruwanku, «Voltaje rakiq» yachanapi hina. Qarayki aswan pisi resistenciata churaptinmi, tupusqa aswan uraykun.",
  "¿Es peligroso? No. La resistencia de 1 MΩ deja pasar, como máximo, 5 millonésimas de amperio: no se siente nada. Eso sí, el Arduino se alimenta solo por USB o con pilas. Nunca del enchufe de la pared.":
    "¿Manchakuypaqchu? Manam. 1 MΩ resistenciaqa, aswan achkataqa, huk amperiopa 5 millon kaq partellantam pasachin: manam imapas musyakunchu. Ichaqa Arduinoqa USB-llawan utaq pilakunallawanmi kallpata hapin. Amapuni pirqapi enchufemantaqa.",
  "Un Arduino Uno con su cable USB, una protoboard, 5 papas, 5 resistencias de 1 MΩ, un zumbador, 6 cables largos y unos cables puente.":
    "Huk Arduino Uno USB cablenpiwan, huk protoboard, 5 papa, 1 MΩ-niyuq 5 resistencia, huk zumbador, 6 suni cable, wakin puente cablekunapas.",
  "Si no tienes resistencias de 1 MΩ, sirven otras grandes, de 470 kΩ para arriba. Las cinco deben ser iguales. En lugar de papas puedes usar ocas, ollucos o limones: cualquier cosa húmeda.":
    "1 MΩ resistenciakuna mana kaptinqa, huk hatunkunapas allinmi, 470 kΩ-manta hawaman. Pichqanmi kikillan kanan. Papapa rantinpiqa uqata, ullukuta utaq limonta churawaq: ima huqu kaqtapas.",
  "Para el cable de tierra, amarra la punta pelada a una cuchara de metal: se sujeta mejor. Pide ayuda a una persona adulta para cortar y pelar los cables.":
    "Tierra cablepaqqa, lluchusqa puntanta metal cucharaman watay: aswan allintam hapikun. Cablekunata kuchunapaq lluchunapaqpas kuraq runata yanapasunaykipaq mañakuy.",
  "Las papas que uses ya no se comen. Cuando termines, échalas al compost o entiérralas.":
    "Llamkachisqayki papakunaqa manañam mikunachu. Tukuspaqa, compostman wischuy utaq allpapi pampay.",
  "2. Pon una resistencia de 1 MΩ entre el riel + y una tira libre. Desde esa tira, lleva un cable puente al pin A0.":
    "2. Huk 1 MΩ resistenciata + rielmanta huk libre tirakama churay. Chay tiramanta huk puente cableta pin A0-man apay.",
  "3. Desde la misma tira, lleva un cable largo hasta la primera papa y clava en ella la punta pelada.":
    "3. Chay kikin tiramanta huk suni cableta ñawpaq kaq papakama apay, lluchusqa puntantañataq papaman takay.",
  "4. Repite los pasos 2 y 3 con las otras cuatro papas, en los pines A1, A2, A3 y A4. Cada papa necesita su propia tira y su propia resistencia.":
    "4. Paso 2-ta paso 3-ta huk tawa papakunawan kutipay, A1, A2, A3, A4 pinkunapi. Sapa papam kikinpa tiranta, kikinpa resistenciantapas munan.",
  "6. Conecta un cable largo al riel −. Es el cable de tierra: lo sujetarás con la mano que no toca las papas.":
    "6. Huk suni cableta − rielman tinkiy. Tierra cablem: papakunata mana llamiq makiykiwanmi hapinki.",
  "7. Separa las papas para que no se toquen entre sí y conecta el USB.":
    "7. Papakunata rakiy, ama kikinkupura llaminakunankupaq, chaymanta USB-ta tinkiy.",
  "Línea 1: la lista nota guarda las cinco frecuencias, en hercios: La, Do, Re, Mi y Sol.":
    "Siqi 1: nota listam pichqan frecuenciata waqaychan, herciokunapi: La, Do, Re, Mi, Sol.",
  "Línea 2: UMBRAL es el límite. Una lectura por debajo de él significa «alguien está tocando».":
    "Siqi 2: UMBRAL-mi limite. Chaypa uranpi tupusqaqa «pipas llamichkanmi» ninanmi.",
  "Líneas 4 a 7: el programa empieza suponiendo que nadie toca, y por eso papa vale -1. Luego revisa las cinco entradas, de la última a la primera. analogRead(A0 + i) lee la entrada número i. Si la lectura está por debajo del umbral, anota esa papa.":
    "Siqi 4-manta 7-kama: programaqa mana pipas llamisqanta yuyaspam qallarin, chayraykum papa -1 kan. Chaymantam pichqan yaykunata qawapan, qipa kaqmanta ñawpaq kaqkama. analogRead(A0 + i)-mi i yupayniyuq yaykunata qawan. Tupusqa umbralpa uranpi kaptinqa, chay papata qillqan.",
  "Líneas 8 y 9: si hay una papa tocada, tone(8, nota[papa]) hace sonar su nota. Si no hay ninguna, noTone(8) calla el zumbador.":
    "Siqi 8, siqi 9: llamisqa papa kaptinqa, tone(8, nota[papa])-mi notanta waqachin. Mana mayqinpas kaptinqa, noTone(8)-mi zumbadorta upallachin.",
  "tone(pin, frecuencia) hace vibrar un pin esa cantidad de veces por segundo, y el zumbador convierte la vibración en sonido. Lo aprenderás a fondo en «Sonidos y pantallas».":
    "tone(pin, frecuencia)-qa huk pinta sapa segundopi chayna kutita katatatachin, zumbadorñataq katatatayta waqayman tikran. «Uyarikuqkuna, pantallakuna» yachanapim allinta yachakunki.",
  "Este piano toca una sola nota a la vez. Si tocas dos papas, gana la de número más bajo, porque es la última que el programa revisa.":
    "Kay pianoqa huk notallatam huk kutipi waqachin. Iskay papata llamiptiykiqa, aswan uchuy yupayniyuqmi atipan, programa chayta qipata qawapasqanrayku.",
  "El programa completo lleva además un setup() vacío: void setup() {}. No hay nada que preparar, porque las entradas analógicas ya vienen listas y tone() prepara sola el pin 8.":
    "Hunta programaqa chusaq setup()-niyuqmi kanan: void setup() {}. Manam imapas allichana kanchu, analogica yaykunakuna listoña hamusqanrayku, tone()-ñataq pin 8-ta sapallan allichasqanrayku.",
  "Cómo probarlo y ajustarlo": "Imaynatam pruebana, allichana",
  "Lo primero es conocer tus números. Agrega Serial.begin(9600) en setup() y Serial.println(analogRead(A0)) en loop(). Sube el programa y abre el monitor serie.":
    "Ñawpaqtaqa yupaynikikunatam riqsinayki. setup()-pi Serial.begin(9600)-ta yapay, loop()-piñataq Serial.println(analogRead(A0))-ta. Programata Arduinoman apachiy, monitor serietañataq kichay.",
  "Mira la lectura sin tocar la papa: estará cerca de 1023. Ahora sujeta el cable de tierra y tócala: bajará. Cuánto baja depende de tu piel y de la papa. Con dedos húmedos puede llegar a 300. Con dedos secos puede quedarse en 900.":
    "Papata mana llamichkaspa tupusqata qaway: 1023-pa qayllanpim kanqa. Kunanñataq tierra cableta hapiy, papatapas llamiy: uraykunqam. Hayka uraykusqanqa qaraykimanta papamantawanmi. Huqu rukanakunawanqa 300-kamam chayanman. Chaki rukanakunawanqa 900-pim qipanman.",
  "Elige un umbral a medio camino entre los dos números. Si sin tocar lees 1015 y tocando lees 700, un buen umbral es 850. Cada persona puede necesitar un umbral distinto. Es normal: así se ajustan los sensores de verdad.":
    "Iskaynin yupaypa chawpinpi umbralta akllay. Mana llamichkaspa 1015-ta, llamispañataq 700-ta qawaptiykiqa, allin umbralqa 850-mi. Sapa runam huk niraq umbralta munanman. Normalmi: chaynatam chiqap sensorkunata allichanku.",
  "No suena nunca: ¿estás sujetando el cable de tierra? Si lo sujetas y sigue mudo, tu lectura no baja lo suficiente. Sube el umbral, moja un poco tus dedos o aprieta más la cuchara.":
    "Manam haykappas waqanchu: ¿tierra cabletachu hapichkanki? Hapichkaptiyki upallallaraq kaptinqa, tupusqayki manam chaykamachu uraykun. Umbralta wichachiy, rukanaykikunata asllata nuyuchiy utaq cucharata aswan kallpawan hapiy.",
  "Suena solo: el umbral está demasiado alto, o alguna papa quedó sin su resistencia de 1 MΩ. Una entrada al aire lee cualquier cosa.":
    "Sapallanmi waqan: umbralqa nisyu hawapim kachkan, utaq mayqin papapas mana 1 MΩ resistenciayuqmi qiparun. Wayrapi hina kaq yaykunaqa imatapas qawan.",
  "Suena la papa vecina: con resistencias tan grandes, a veces una lectura se contagia de la anterior. Un truco de ingeniería: lee cada entrada dos veces seguidas y usa solo la segunda.":
    "Qayllanpi papam waqan: chayna hatun resistenciakunawanqa, mayninpim huk tupusqa ñawpaq kaqmanta ratakun. Ingenieriapa trucon: sapa yaykunata iskay kutita qatinasqata qaway, iskay kaqllatataq llamkachiy.",
  "Suena muy bajito: es normal en los zumbadores pequeños. Ponlo sobre una caja o una lata vacía para que se oiga más.":
    "Ancha pisillatam waqan: uchuy zumbadorkunapiqa normalmi. Huk cajapa utaq chusaq latapa hawanpi churay, aswan uyarikunanpaq.",
  "¿Por qué baja la lectura cuando tocas una papa?":
    "¿Imanasqataq tupusqa uraykun huk papata llamiptiyki?",
  "Porque la papa se calienta": "Papa quñisqanrayku",
  "Porque tu cuerpo cierra el circuito hacia GND":
    "Kurkuyki circuitota GND-man wichqasqanrayku",
  "Porque la papa da electricidad, como una pila":
    "Papa electricidadta qusqanrayku, pila hina",
  "Tu cuerpo une la papa con el cable de tierra. La entrada, que estaba cerca de 5 V, baja.":
    "Kurkuykim papata tierra cablewan tinkin. 5 V-pa qayllanpi kaq yaykunam uraykun.",
  "Con dedos secos tu lectura al tocar es 880, y el umbral es 800. ¿Qué pasa?":
    "Chaki rukanakunawan llamiptiyki tupusqayki 880, umbralñataq 800. ¿Imataq pasan?",
  "No suena: 880 no está por debajo de 800":
    "Manam waqanchu: 880 manam 800-pa uranpichu",
  "Suena más agudo": "Aswan llañuta waqan",
  "Suena más fuerte": "Aswan kallpawan waqan",
  "El programa solo toca la nota si la lectura es menor que el umbral. Hay que subir el umbral, por ejemplo a 950.":
    "Programaqa tupusqa umbralmanta pisi kaptillanmi notata waqachin. Umbraltam wichachina, 950-man hina.",
  "Pones el umbral en 1020. ¿Qué puede pasar?":
    "Umbralta 1020-pi churanki. ¿Imataq pasanman?",
  "El piano no suena nunca": "Pianoqa manam haykappas waqanchu",
  "Las notas suenan más graves": "Notakuna aswan raktata waqan",
  "El piano suena solo, aunque nadie lo toque":
    "Pianoqa sapallanmi waqan, mana pipas llamichkaptinpas",
  "Una entrada suelta baila entre 1000 y 1023. Con un umbral tan alto, ese baile parece un dedo.":
    "Kacharisqa yaykunaqa 1000-manta 1023-kamam kuyun. Chayna hawa umbralwanqa, chay kuyuyqa huk rukana hinam rikchakun.",
  "¿Qué es una escala pentatónica?": "¿Imataq pentatonica escala?",
  "Una escala de cinco notas": "Pichqa notayuq escala",
  "Una escala que solo tiene notas graves": "Rakta notallayuq escala",
  "Una escala que solo se puede tocar con zumbador":
    "Zumbadorllawan waqachina escala",
  "«Penta» quiere decir cinco. Muchas melodías andinas usan escalas de cinco notas.":
    "«Penta» pichqa ninanmi. Andespa achka melodiankunam pichqa notayuq escalakunata llamkachin.",

  // ── Piano de papas: simulador ──
  "Toca una papa. Mientras nadie toca, las lecturas quedan cerca de 1023.":
    "Huk papata llamiy. Mana pipas llamichkaptinqa, tupusqakuna 1023-pa qayllanpim.",
  "Así suena la tonada: papas 4, 5, 4, 3, 2 y 1. Luego repítela tú.":
    "Chaynam tonada waqan: papa 4, 5, 4, 3, 2, 1. Chaymanta qam kutipay.",
  "¡Suena solo! El umbral ({umbral}) es más alto que una lectura suelta. Bájalo.":
    "¡Sapallanmi waqan! Umbral ({umbral}) kacharisqa tupusqamanta aswan hawapim. Uraykachiy.",
  "Papa {n}: la lectura baja a {lectura}, menos que el umbral. Suena {nota}, {hz} Hz.":
    "Papa {n}: tupusqam {lectura}-man uraykun, umbralmanta pisi. {nota} waqan, {hz} Hz.",
  "Papa {n}: la lectura ({lectura}) no baja del umbral ({umbral}). Por eso no suena.":
    "Papa {n}: tupusqa ({lectura}) manam umbralmanta ({umbral}) uraykunchu. Chaymi mana waqanchu.",
  Tocar: "Waqachiy",
  "Papas en A0–A4 · 1 MΩ a 5 V · Zumbador en el pin 8":
    "Papakuna A0–A4-pi · 1 MΩ 5 V-man · Zumbador pin 8-pi",
  "Piano de cinco papas conectado a un Arduino":
    "Arduinoman tinkisqa pichqa papayuq piano",
  "GND: EN TU OTRA MANO": "GND: HUKNIN MAKIYKIPI",
  "Papa {n}, nota {nota}": "Papa {n}, {nota} nota",
  TONADA: "TONADA",
  "Escuchar tonada": "Tonadata uyariy",
  "Piel:": "Qara:",
  "Piel de tus dedos": "Rukanaykikunapa qaran",
  Húmeda: "Huqu",
  Normal: "Normal",
  Seca: "Chaki",
};

export default dict;
