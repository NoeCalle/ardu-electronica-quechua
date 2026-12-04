// Módulos "Arduino" y "Nivel intermedio" en quechua chanka.
const dict: Record<string, string> = {
  // ── Módulo: Arduino ─────────────────────────────────────────────
  Arduino: "Arduino",

  // Conoce el Arduino
  "Conoce el Arduino": "Arduinota riqsiy",
  "Arduino Uno": "Arduino Uno",
  "El Arduino Uno es una placa pequeña con un microcontrolador y todo lo necesario para usarlo: energía, USB y pines listos para conectar piezas. Recórrela como hiciste con la placa madre.":
    "Arduino Unoqa uchuy placam. Microcontroladorniyuqmi, llamkananpaq tukuy imayuqtaqmi: kallpayuq, USB-niyuq, piezakunata tinkinapaq pinkunayuq. Placa madreta hina qawapay.",
  "Toca los puntos turquesa de la placa para ver qué es cada zona.":
    "Placapi turquesa puntokunata llamiy, sapa kiti ima kasqanta qawanaykipaq.",
  "Un microcontrolador ATmega328P a 16 MHz":
    "ATmega328P microcontrolador, 16 MHz-wan",
  "14 pines digitales y 6 entradas analógicas":
    "14 digital pinkuna, 6 analogica yaykunakuna",
  "Funciona con 5 V, por USB o con fuente externa":
    "5 V-wanmi llamkan: USB-wan utaq hawa fuentewan",
  "¿Por dónde se le envían los programas desde la computadora?":
    "¿Maynintataq computadoramanta programakunata kachanchik?",
  "Toca la zona en la placa.": "Placapi kitita llamiy.",
  "Toca el chip que guarda y ejecuta tu programa.":
    "Programaykita waqaychaq hinaspa ruwaq chipta llamiy.",
  "¿Dónde conectarías un sensor que entrega voltajes intermedios?":
    "¿Maypitaq chawpi voltajekunata quq sensorta tinkiwaq?",
  "Encuentra el LED que ya viene conectado al pin 13.":
    "Pin 13-man ñam tinkisqa kaq LED-ta tariy.",
  Microcontrolador: "Microcontrolador",
  "ATmega328P: el chip largo de 28 patas. Guarda tu programa aunque desconectes la placa.":
    "ATmega328P: 28 chakiyuq suni chipmi. Placata kallpamanta hurquptiykipas programaykita waqaychanmi.",
  "Pines digitales": "Digital pinkuna",
  "Del 0 al 13. Leen o escriben 0 V o 5 V. Los marcados con ~ pueden hacer PWM.":
    "0-manta 13-kama. 0 V-ta utaq 5 V-ta qawanku utaq kachanku. ~ señalniyuqkunaqa PWM-ta ruwayta atinku.",
  "Entradas analógicas": "Analogica yaykunakuna",
  "De A0 a A5. Miden voltajes entre 0 y 5 V.":
    "A0-manta A5-kama. 0 V-manta 5 V-kama voltajekunata tupunku.",
  Energía: "Kallpa",
  "USB o conector de 7 a 12 V. Los pines 5 V y GND alimentan tu circuito.":
    "USB utaq 7 V-manta 12 V-kama conector. 5 V hinaspa GND pinkunam circuitoykiman kallpata qunku.",
  "Qué es Arduino": "Imataq Arduino",
  "Arduino es una familia de placas con un microcontrolador ya montado, más un programa gratuito para escribirle instrucciones desde la computadora.":
    "Arduinoqa placakunapa ayllunmi. Sapa placam microcontroladorniyuqña hamun. Computadoramanta kamachiykunata qillqanapaqpas mana qullqillapaq programa kan.",
  "Nació en 2005 en Italia para que estudiantes sin experiencia pudieran hacer proyectos de electrónica. El modelo Uno es el más usado para aprender.":
    "2005 watapim Italiapi paqarirqa, manaraq yachaq yachakuqkuna electronica proyectokunata ruwanankupaq. Uno modelotam yachakunapaq aswan llamkachinku.",
  "Lo que ya conoces": "Ña riqsisqayki",
  "Mira la placa con lo que sabes: tiene un conector de energía y un regulador que baja el voltaje, como el ATX y los VRM. Tiene un chip central, como el procesador. Y tiene un cristal que marca el ritmo.":
    "Yachasqaykiwan placata qaway: kallpa conectorniyuqmi, voltajeta uraykachiq reguladorniyuqtaqmi, ATX hina, VRM-kuna hina. Chawpipi chipniyuqmi, procesador hina. Hinaspapas llamkay utqayta kamachiq cristalniyuqmi.",
  "La diferencia es que aquí los pines están a la vista, listos para que conectes tus propias piezas.":
    "Huk hinam ichaqa: kaypiqa pinkuna qawasqallam kachkan, piezaykikunata tinkinaykipaq.",
  "Reglas para no dañarlo": "Mana waqllichinapaq kamachiykuna",
  "Cada pin entrega como mucho unos 20 mA: suficiente para un LED con su resistencia, no para un motor. Para eso está el transistor.":
    "Sapa pinmi 20 mA-llata qun. Chayqa resistenciayuq huk LED-paqmi aypan, motorpaqmi ichaqa mana. Chaypaqmi transistor kan.",
  "Nunca metas más de 5 V en un pin, y conecta siempre el GND de tu circuito con el GND del Arduino. Sin ese camino de vuelta, nada funciona.":
    "Ama haykapipas huk pinman 5 V-manta aswanta churaychu. Circuitoykipa GND-nintapas Arduinopa GND-ninwan sapa kuti tinkiy. Mana chay kutimuna ñanwanqa manam imapas llamkanchu.",
  "¿Cuál es el cerebro del Arduino Uno?": "¿Mayqintaq Arduino Unopa ñutqun?",
  "El puerto USB": "USB puerto",
  "El microcontrolador ATmega328P": "ATmega328P microcontrolador",
  "El cristal de 16 MHz": "16 MHz cristal",
  "El microcontrolador guarda y ejecuta el programa. El cristal solo le marca el ritmo.":
    "Microcontroladormi programata waqaychan hinaspa ruwan. Cristalqa llamkay utqayllantam kamachin.",
  "¿Para qué sirven los pines A0 a A5?": "¿Imapaqtaq A0-manta A5-kama pinkuna?",
  "Para medir voltajes entre 0 y 5 V":
    "0 V-manta 5 V-kama voltajekunata tupunapaq",
  "Para alimentar motores": "Motorkunaman kallpata qunapaq",
  "Para conectar el USB": "USB-ta tinkinapaq",
  "Son entradas analógicas: convierten un voltaje en un número de 0 a 1023.":
    "Analogica yaykunakunam: voltajeta 0-manta 1023-kama yupayman tikranku.",
  "¿Qué es GND?": "¿Imataq GND?",
  "Un pin de 5 V": "5 V-niyuq pin",
  "El punto de 0 V al que vuelve la corriente":
    "0 V punto, chaymanmi corriente kutin",
  "El botón de reinicio": "Musuqmanta qallarichiq boton",
  "GND (tierra) es la referencia de 0 V. Todo circuito necesita volver a él para cerrarse.":
    "GND-qa (allpa) 0 V kasqanta qawachiq puntom. Llapa circuitom wichqakunanpaq chayman kutinan.",

  // Parpadea un LED
  "Parpadea un LED": "LED-ta chipipichiy",
  "Tu primer programa": "Ñawpaq kaq programayki",
  "El primer programa de casi todo el mundo en Arduino hace parpadear un LED. Son diez líneas, pero tienen todo: preparar un pin, escribir en él y esperar.":
    "Yaqa llapa runapa Arduinopi ñawpaq kaq programanqa LED-tam chipipichin. Chunka siqillam, ichaqa tukuy imayuqmi: pinta allichay, chayman kachay, suyay.",
  "Cambia los tiempos y mira cómo cambian el código, el LED y la señal.":
    "Tiempokunata tikray, hinaspa codigo, LED, señal imayna tikrakusqanta qaway.",
  "setup() se ejecuta una vez; loop() se repite siempre":
    "setup()-qa huk kutillatam ruwakun; loop()-qa sapa kutim kutipakun",
  "digitalWrite pone un pin en HIGH (5 V) o LOW (0 V)":
    "digitalWrite-qa pinta HIGH-pi (5 V) utaq LOW-pi (0 V) churan",
  "delay(1000) espera un segundo": "delay(1000)-qa huk segundota suyan",
  "Haz que parpadee rápido: 200 ms o menos, tanto encendido como apagado.":
    "Utqaylla chipipichiy: 200 ms utaq aswan pisi, kanchachkaptinpas wañusqa kaptinpas.",
  "Imita un faro: un destello corto (200 ms o menos) y una pausa larga (1000 ms o más).":
    "Faro hina ruway: pisilla kanchay (200 ms utaq aswan pisi), chaymanta unay samay (1000 ms utaq aswan).",
  "Consigue un parpadeo por segundo, con el mismo tiempo encendido que apagado.":
    "Sapa segundopi huk kutita chipipichiy, kanchasqan tiempo wañusqan tiempowan kikin kananpaq.",
  "pinMode(13, OUTPUT)": "pinMode(13, OUTPUT)",
  "Le dice al chip que el pin 13 se usará como salida. Se hace una sola vez, en setup().":
    "Chipmanmi nin: pin 13-qa lluqsina hinam llamkanqa. Huk kutillatam ruwakun, setup()-pi.",
  "digitalWrite(13, HIGH)": "digitalWrite(13, HIGH)",
  "Pone el pin 13 en 5 V. Con LOW lo pone en 0 V.":
    "Pin 13-ta 5 V-pi churan. LOW-wanqa 0 V-pim churan.",
  "delay(ms)": "delay(ms)",
  "Detiene el programa la cantidad de milisegundos indicada. 1000 ms son un segundo.":
    "Programata sayachin, nisqa milisegundokunakama. 1000 ms-qa huk segundom.",
  "Dos bloques": "Iskay bloquekuna",
  "Todo programa de Arduino tiene dos partes. setup() se ejecuta una sola vez al encender: ahí se prepara todo. loop() se repite una y otra vez mientras haya energía.":
    "Arduinopa llapa programanmi iskay rakiyuq. setup()-qa hapichiptinchik huk kutillatam ruwakun: chaypim tukuy ima allichakun. loop()-qa kallpa kanankamam kutin-kutin ruwakun.",
  "Es el bucle leer, decidir, actuar de la lección anterior, escrito en el lenguaje de Arduino.":
    "Ñawpaq yachanapi qawasqanchik muyuymi: qaway, akllay, ruway. Kunanqa Arduinopa siminpi qillqasqam.",
  "Línea por línea": "Siqin-siqin",
  "pinMode(13, OUTPUT) configura el pin 13 como salida. digitalWrite(13, HIGH) lo pone en 5 V y el LED se enciende. delay(1000) espera un segundo. digitalWrite(13, LOW) lo apaga, y otro delay espera antes de volver a empezar.":
    "pinMode(13, OUTPUT)-qa pin 13-ta lluqsinapaq churan. digitalWrite(13, HIGH)-qa 5 V-pi churan, hinaptinmi LED kanchan. delay(1000)-qa huk segundota suyan. digitalWrite(13, LOW)-qa wañuchin, chaymanta huk delay suyan manaraq musuqmanta qallarichkaspa.",
  "Cada instrucción termina en punto y coma, y las llaves { } marcan dónde empieza y termina cada bloque.":
    "Sapa kamachiymi punto y comawan (;) tukun. { } llavekunañataqmi sapa bloque maypi qallarisqanta, maypi tukusqanta qawachin.",
  "En un Arduino real": "Chiqap Arduinopi",
  "Escribes el programa en la computadora, conectas la placa por USB y pulsas Subir. En unos segundos el programa queda guardado en el chip y empieza a correr.":
    "Computadorapim programata qillqanki, placata USB-wan tinkinki, hinaspa Subir nisqata ñitinki. Pisi segundokunallapim programa chippi waqaychasqa qipan, hinaspa llamkayta qallarin.",
  "No necesitas ninguna pieza extra: el LED marcado con la L ya está conectado al pin 13.":
    "Manam huk piezata munankichu: L señalniyuq LED-qa ñam pin 13-man tinkisqa kachkan.",
  "¿Cuántas veces se ejecuta setup()?": "¿Hayka kutitataq setup() ruwakun?",
  "Una sola vez, al encender": "Huk kutillata, hapichiptinchik",
  "Sin parar": "Mana sayaspa",
  "Cada segundo": "Sapa segundo",
  "setup() corre una vez al arrancar. Lo que se repite es loop().":
    "setup()-qa qallariptin huk kutillatam ruwakun. Kutipakuqqa loop()-mi.",
  "¿Cuánto espera delay(500)?": "¿Haykatataq delay(500) suyan?",
  "500 segundos": "500 segundota",
  "Medio segundo": "Kuskan segundota",
  "5 segundos": "5 segundota",
  "delay cuenta en milisegundos: 500 ms son medio segundo.":
    "delay-qa milisegundokunapim yupan: 500 ms-qa kuskan segundom.",
  "¿Qué hace digitalWrite(13, LOW)?": "¿Imatataq digitalWrite(13, LOW) ruwan?",
  "Pone el pin 13 en 0 V": "Pin 13-ta 0 V-pi churan",
  "Pone el pin 13 en 5 V": "Pin 13-ta 5 V-pi churan",
  "Lee el pin 13": "Pin 13-ta qawan",
  "LOW es 0 V: el LED conectado al pin se apaga.":
    "LOW-qa 0 V-mi: pinman tinkisqa LED wañun.",

  // Pulsa un botón
  "Pulsa un botón": "Botonta ñitiy",
  "Entradas digitales": "Digital yaykunakuna",
  "Hasta ahora el Arduino solo hablaba. Con un botón aprende a escuchar: lee si un pin está en 0 o en 1 y decide qué hacer.":
    "Kunankamaqa Arduino rimallarqam. Botonwanmi uyariyta yachan: pin 0-pichus 1-pichus kasqanta qawan, hinaspa ima ruwananta akllan.",
  "Mantén pulsado el botón y mira el LED. Luego cambia de programa sin tocar el circuito.":
    "Botonta ñitisqata hapiy, hinaspa LED-ta qaway. Chaymanta programata tikray, circuitota mana llamispa.",
  "digitalRead lee si un pin está en HIGH o LOW":
    "digitalRead-qa pin HIGH-pichus LOW-pichus kasqanta qawan",
  "Una resistencia a GND evita lecturas al azar":
    "GND-man tinkisqa resistenciam yanqa qawaykunata harkan",
  "if … else: el programa elige entre dos caminos":
    "if … else: programam iskay ñanmanta hukta akllan",
  "En modo Directo, enciende el LED manteniendo el botón pulsado.":
    "Directo nisqapi, botonta ñitisqata hapispa LED-ta kanchachiy.",
  "Usa el botón del simulador.": "Simuladorpa botonninta llamkachiy.",
  "Cambia al programa Invertido y apaga el LED con el botón.":
    "Invertido programaman tikray, hinaspa botonwan LED-ta wañuchiy.",
  "Con el programa Interruptor, deja el LED encendido sin tener el dedo en el botón.":
    "Interruptor programawan LED-ta kanchachkaqta saqiy, rukanaykita botonmanta hurquspa.",
  Botón: "Boton",
  "Al pulsarlo une sus dos contactos y deja pasar los 5 V hacia el pin 2.":
    "Ñitiptiykim iskay contactonkunata tinkin, hinaspa 5 V-ta pin 2-man pasachin.",
  "Resistencia de 10 kΩ a GND": "10 kΩ resistencia, GND-man tinkisqa",
  "Mantiene el pin en 0 V mientras el botón está suelto. Se le llama resistencia pull-down.":
    "Boton kacharisqa kanankama pinta 0 V-pi hapin. Pull-down resistencia sutiyuqmi.",
  "digitalRead(2)": "digitalRead(2)",
  "Devuelve HIGH si el pin 2 está en 5 V y LOW si está en 0 V.":
    "Pin 2 5 V-pi kaptinqa HIGH-ta kutichin; 0 V-pi kaptinqa LOW-ta.",
  "Leer un pin": "Pinta qaway",
  "digitalRead(2) mira el voltaje del pin 2 y responde HIGH o LOW. Es la versión en código de la señal digital que ya conoces.":
    "digitalRead(2)-qa pin 2-pa voltajenta qawan, hinaspa HIGH-ta utaq LOW-ta kutichin. Ña riqsisqayki digital señalmi, codigopi qillqasqa.",
  "Con if … else, el programa toma un camino si el botón está pulsado y otro si no.":
    "if … else-wanmi programa huk ñanta rin boton ñitisqa kaptin; mana ñitisqa kaptinñataq huk ñanta.",
  "Por qué hace falta la resistencia": "Imanasqataq resistencia munakun",
  "Con el botón suelto, el pin quedaría conectado a nada. Un pin al aire capta interferencias y lee 0 o 1 al azar.":
    "Boton kacharisqa kaptinqa pin mana imamanpas tinkisqam qipanman. Chayna pinqa interferenciakunata hapin, hinaspa 0-ta utaq 1-ta yanqamanta qawan.",
  "La resistencia de 10 kΩ lo une suavemente a GND: mientras nadie pulse, lee 0. Al pulsar, los 5 V ganan y lee 1.":
    "10 kΩ resistenciam pinta GND-man llampullata tinkin: mana pipas ñitiptinqa 0-tam qawan. Ñitiptinchikñataqmi 5 V atipan, hinaspa 1-ta qawan.",
  "Mismo circuito, otro comportamiento": "Kikin circuito, huk hina ruway",
  "Los tres programas del simulador usan exactamente el mismo cableado. Lo único que cambia es el código.":
    "Simuladorpa kimsan programankunam kikin cablekunallawan llamkan. Codigollam tikrakun.",
  "El modo Interruptor necesita memoria: guarda en una variable si el LED está encendido y la cambia solo en el instante en que el botón pasa de suelto a pulsado.":
    "Interruptor nisqaqa memoriatam munan: LED kanchachkasqanta utaq wañusqa kasqanta huk variablepi waqaychan. Chaytaqa boton kacharisqamanta ñitisqaman pasasqan ratollapim tikran.",
  "¿Qué instrucción lee el estado de un botón?":
    "¿Mayqin kamachiytaq boton imayna kasqanta qawan?",
  digitalWrite: "digitalWrite",
  digitalRead: "digitalRead",
  delay: "delay",
  "digitalRead(pin) devuelve HIGH o LOW según el voltaje del pin.":
    "digitalRead(pin)-qa pinpa voltajenman hinam HIGH-ta utaq LOW-ta kutichin.",
  "¿Para qué sirve la resistencia de 10 kΩ a GND?":
    "¿Imapaqtaq GND-man tinkisqa 10 kΩ resistencia?",
  "Para que el pin lea 0 mientras el botón está suelto":
    "Boton kacharisqa kanankama pin 0-ta qawananpaq",
  "Para que el LED brille más": "LED aswanta kanchananpaq",
  "Para proteger el USB": "USB-ta waqaychanapaq",
  "Sin ella, el pin quedaría al aire y leería valores al azar.":
    "Mana chaywanqa pin mana imamanpas tinkisqam qipanman, hinaspa yanqa yupaykunata qawanman.",
  "Para cambiar del modo Directo al Invertido, hay que cambiar…":
    "Directo nisqamanta Invertido nisqaman pasanapaqqa kaytam tikrana…",
  "El botón": "Botonta",
  "Los cables": "Cablekunata",
  "Solo el programa": "Programallata",
  "El circuito es el mismo. El comportamiento lo decide el código.":
    "Circuitoqa kikillanmi. Imayna ruwanantaqa codigom kamachin.",

  // Lee un sensor
  "Lee un sensor": "Sensorta qaway",
  "El mundo real no es solo 0 o 1: la luz, la temperatura o el giro de una perilla cambian poco a poco. Las entradas analógicas le permiten al Arduino medir esos valores intermedios.":
    "Kay pachaqa manam 0-llachu nitaq 1-llachu: kanchay, temperatura, muyuchinapa muyuyninpas pisi-pisimantam tikrakun. Analogica yaykunakunawanmi Arduino chay chawpi valorkunata tupuyta atin.",
  "Gira la perilla y mira cómo el voltaje se convierte en un número. Luego cambia de programa.":
    "Muyuchinata muyuchiy, hinaspa voltaje imayna yupayman tikrakusqanta qaway. Chaymanta programata tikray.",
  "analogRead convierte de 0 a 5 V en un número de 0 a 1023":
    "analogRead-qa 0 V-manta 5 V-kamata 0-manta 1023-kama yupayman tikran",
  "Una perilla es una resistencia que cambia al girar":
    "Muyuchinaqa muyuchiptinchik tikrakuq resistenciam",
  "Comparar con un umbral convierte una medida en una decisión":
    "Tupusqata umbralwan tupachispam programa imatapas akllan",
  "Deja la lectura cerca de la mitad: entre 480 y 540.":
    "Qawasqata kuskan hichpapi saqiy: 480-manta 540-kama.",
  "Llega a la lectura máxima: 1023.": "Aswan hatun qawasqaman chayay: 1023.",
  "Cambia al programa Alarma y haz que se dispare.":
    "Alarma programaman tikray, hinaspa alarmata waqachiy.",
  Potenciómetro: "Potenciometro",
  "Una perilla con tres patas: 5 V, GND y una del medio que entrega un voltaje entre ambos según el giro.":
    "Kimsa chakiyuq muyuchinam: 5 V, GND, chawpi chaki. Chawpi chakim muyuchisqaman hina iskayninpa chawpinpi voltajeta qun.",
  "analogRead(A0)": "analogRead(A0)",
  "Mide el voltaje del pin A0 y devuelve un número de 0 (0 V) a 1023 (5 V).":
    "A0 pinpa voltajenta tupun, hinaspa 0-manta (0 V) 1023-kama (5 V) yupayta kutichin.",
  Umbral: "Umbral",
  "Un número con el que el programa compara la lectura para decidir: por encima hace una cosa, por debajo otra.":
    "Huk yupaymi. Programam qawasqanta chaywan tupachin akllananpaq: aswan hatun kaptin huk ruwayta ruwan, aswan uchuy kaptinñataq hukta.",
  "De voltaje a número": "Voltajemanta yupayman",
  "El Arduino tiene un conversor que divide el rango de 0 a 5 V en 1024 escalones. Cada escalón mide unos 0,005 V. analogRead(A0) te dice en qué escalón está el voltaje.":
    "Arduinoqa conversorniyuqmi. Chaymi 0 V-manta 5 V-kamata 1024 patakunapi rakin. Sapa patam yaqa 0,005 V. analogRead(A0)-mi voltaje mayqin patapi kasqanta willasunki.",
  "Así, 2,5 V se leen como 512 y 5 V como 1023.":
    "Chaynapim 2,5 V-qa 512 hina qawakun, 5 V-ñataq 1023 hina.",
  "Sensores de verdad": "Chiqap sensorkuna",
  "Un potenciómetro es un divisor de voltaje: dos resistencias en serie cuyo reparto cambia al girar. Es la lección de serie y paralelo puesta a trabajar.":
    "Potenciometroqa voltaje rakiqmi: seriepi iskay resistenciakuna, muyuchiptinchikmi voltaje rakisqanku tikrakun. Serie hinaspa paralelo yachanam, kunanqa llamkachkan.",
  "Muchos sensores funcionan igual: una fotorresistencia cambia con la luz, un termistor con la temperatura. Para el Arduino, todos son un voltaje en un pin analógico.":
    "Achka sensorkunam kaynallataq llamkan: fotorresistenciaqa kanchaywan tikrakun, termistorñataq temperaturawan. Arduinopaqqa llapanmi analogico pinpi huk voltajella.",
  "Qué hacer con la lectura": "Qawasqawan ima ruway",
  "Puedes usarla directamente, por ejemplo para regular un brillo, o compararla con un umbral para tomar una decisión: si está oscuro, enciende la luz.":
    "Chaynallata llamkachiyta atinki, kanchayta yapanapaq utaq pisiyachinapaq hina. Utaq umbralwan tupachiyta atinki imatapas akllanapaq: tutayaptinqa kanchayta hapichiy.",
  "Ese segundo caso es el termostato de la lección del microcontrolador, ahora con el código real.":
    "Chay iskay kaqmi microcontrolador yachanapi qawasqanchik termostato, kunanqa chiqap codigowan.",
  "¿Qué rango de números devuelve analogRead?":
    "¿Maymanta maykama yupaykunatataq analogRead kutichin?",
  "De 0 a 1": "0-manta 1-kama",
  "De 0 a 255": "0-manta 255-kama",
  "De 0 a 1023": "0-manta 1023-kama",
  "El conversor tiene 1024 escalones: del 0 al 1023.":
    "Conversorqa 1024 patayuqmi: 0-manta 1023-kama.",
  "Si el pin A0 recibe 2,5 V, la lectura será de unos…":
    "A0 pinman 2,5 V chayaptinqa, qawasqan yaqa kayna kanqa…",
  "2,5 V es la mitad de 5 V, así que la lectura es la mitad de 1023.":
    "2,5 V-qa 5 V-pa kuskanmi, chaymi qawasqapas 1023-pa kuskan.",
  "¿Qué pin usarías para leer un sensor de luz?":
    "¿Mayqin pintataq kanchay sensorta qawanapaq llamkachiwaq?",
  "Uno analógico, como A0": "Huk analogico pinta, A0 hinata",
  "El pin 13": "Pin 13-ta",
  "El pin GND": "GND pinta",
  "El sensor entrega un voltaje intermedio, y eso solo lo miden las entradas analógicas.":
    "Sensorqa chawpi voltajetam qun, chaytaqa analogica yaykunakunallam tupun.",

  // ── Módulo: Nivel intermedio ────────────────────────────────────
  "Nivel intermedio": "Chawpi nivel",

  // Regula con PWM
  "Regula con PWM": "PWM-wan kamachiy",
  "Brillo y velocidad": "Kanchay, utqay",
  "Un pin digital solo sabe dar 0 V o 5 V. Entonces, ¿cómo se baja el brillo de un LED o la velocidad de un motor? Encendiendo y apagando muy rápido. Eso es PWM.":
    "Digital pinqa 0 V-llata utaq 5 V-llatam quyta yachan. Chaynaqa, ¿imaynatataq LED-pa kanchayninta utaq motorpa utqayninta pisiyachinchik? Ancha utqaylla kanchachispa wañuchispa. Chaymi PWM.",
  "Mueve el porcentaje y mira la señal. Luego cambia el LED por un motor.":
    "Porcentajeta kuyuchiy, hinaspa señalta qaway. Chaymanta LED-pa rantinpi motorta churay.",
  "PWM: encender y apagar cientos de veces por segundo":
    "PWM: sapa segundopi pachak-pachak kutita kanchachiy, wañuchiy",
  "El porcentaje de tiempo encendido decide el brillo":
    "Hayka porcentaje tiempo kanchasqanmi kanchayta kamachin",
  "analogWrite acepta valores de 0 a 255":
    "analogWrite-qa 0-manta 255-kama valorkunatam chaskin",
  "Deja la señal encendida exactamente la mitad del tiempo.":
    "Señalta tiempopa chiqap kuskanninpi kanchachkaqta saqiy.",
  "Consigue un brillo tenue: entre 5 % y 20 %.":
    "Pisi kanchayta tariy: 5 %-manta 20 %-kama.",
  "Cambia al motor y ponlo a toda velocidad.":
    "Motorman tikray, hinaspa tukuy utqayninwan purichiy.",
  "Ciclo de trabajo": "Llamkay ciclo",
  "El porcentaje del tiempo que la señal está en 5 V. 25 % significa encendida un cuarto del tiempo.":
    "Señal 5 V-pi hayka porcentaje tiempo kasqanmi. 25 %-qa niyta munan: tiempopa tawa kaq rakillanpim kanchachkan.",
  "analogWrite(pin, valor)": "analogWrite(pin, valor)",
  "Genera la señal PWM. El valor va de 0 (siempre apagado) a 255 (siempre encendido).":
    "PWM señalta ruwan. Valorqa 0-manta (sapa kuti wañusqa) 255-kamam (sapa kuti kanchachkan).",
  "Pines con ~": "~ señalniyuq pinkuna",
  "En el Uno, solo los pines 3, 5, 6, 9, 10 y 11 pueden hacer PWM.":
    "Unopiqa 3, 5, 6, 9, 10, 11 pinkunallam PWM-ta ruwayta atin.",
  "Un truco de velocidad": "Utqaywan ruwasqa yachay",
  "PWM significa modulación por ancho de pulso. El pin cambia entre 0 V y 5 V unas 490 veces por segundo, y lo que se ajusta es cuánto dura cada pulso.":
    "PWM-qa niyta munan: pulsopa unayninta tikray (modulación por ancho de pulso). Pinqa sapa segundopi yaqa 490 kutitam 0 V-manta 5 V-man tikrakun. Sapa pulso hayka unay kasqantam allichanchik.",
  "Como el cambio es tan rápido, el ojo solo percibe el promedio: con pulsos cortos, un brillo tenue; con pulsos largos, un brillo fuerte.":
    "Ancha utqaylla tikrakuptinmi ñawinchikqa promediollata qawan: pisilla pulsokunawan, pisi kanchay; unay pulsokunawan, sinchi kanchay.",
  "En el código": "Codigopi",
  "analogWrite(9, 127) deja el pin 9 encendido la mitad del tiempo. A pesar del nombre, no produce un voltaje intermedio: sigue siendo una señal digital.":
    "analogWrite(9, 127)-qa pin 9-ta tiempopa kuskanninpi kanchachkaqta saqin. Sutin chayna kaptinpas manam chawpi voltajetachu ruwan: digital señalllaraqmi.",
  "En la lección del sensor dividiste la lectura entre 4. Ahora se entiende: es para pasar del rango 0 a 1023 de la entrada al rango 0 a 255 de la salida.":
    "Sensor yachanapim qawasqata 4-pi rakirqanki. Kunanmi hamutakun: yaykunapa 0-manta 1023-kama yupayninkunata lluqsinapa 0-manta 255-kama yupayninkunaman pasachinapaqmi.",
  "Más allá del LED": "LED-manta aswan karuman",
  "Con un transistor de por medio, la misma señal regula la velocidad de un motor o la potencia de una tira de LEDs.":
    "Chawpipi transistorta churaspaqa, kikin señalmi motorpa utqayninta utaq LED-kunapa tiranpa potencianta kamachin.",
  "Y de vuelta a la placa madre: los ventiladores de una computadora se controlan con PWM, y los VRM usan la misma idea para bajar 12 V a 1,2 V sin desperdiciar tanta energía en calor.":
    "Placa madremanpas kutisun: computadorapa ventiladorninkunatam PWM-wan kamachinku. VRM-kunapas kikin yuyaytam llamkachinku 12 V-ta 1,2 V-man uraykachinankupaq, kallpata rupaypi mana anchata usuchispa.",
  "¿Qué hace realmente una señal PWM?": "¿Chiqaptaqa imatataq PWM señal ruwan?",
  "Entrega un voltaje intermedio fijo": "Mana tikrakuq chawpi voltajeta qun",
  "Se enciende y apaga muy rápido": "Ancha utqaylla kanchan, wañun",
  "Cambia la resistencia del LED": "LED-pa resistencianta tikran",
  "El pin solo da 0 V o 5 V. Lo que cambia es cuánto tiempo pasa en cada uno.":
    "Pinqa 0 V-llata utaq 5 V-llatam qun. Sapakamapi hayka tiempo kasqanmi tikrakun.",
  "¿Qué valor de analogWrite da aproximadamente la mitad del brillo?":
    "¿analogWrite-pa mayqin valornintaq yaqa kuskan kanchayta qun?",
  "El rango va de 0 a 255, así que la mitad es alrededor de 127.":
    "Yupaykunaqa 0-manta 255-kamam, chaymi kuskanqa yaqa 127.",
  "¿Qué pines del Arduino Uno pueden hacer PWM?":
    "¿Arduino Unopa mayqin pinninkunataq PWM-ta ruwayta atin?",
  Todos: "Llapan",
  "Los marcados con ~": "~ señalniyuqkuna",
  "Solo los analógicos": "Analogicokunalla",
  "Son los pines 3, 5, 6, 9, 10 y 11, señalados con el símbolo ~ en la placa.":
    "3, 5, 6, 9, 10, 11 pinkunam, placapi ~ señalwan qawachisqa.",

  // Proyecto: semáforo
  "Proyecto: semáforo": "Proyecto: semaforo",
  "Todo junto": "Llapan huñusqa",
  "Para cerrar el curso, un proyecto completo: un semáforo con botón para peatones. Tiene salidas, una entrada, tiempos y un programa que debe estar atento mientras espera.":
    "Yachayta tukunapaq, huk hunta proyecto: chakipi puriqkunapaq botonniyuq semaforo. Lluqsinakunayuqmi, huk yaykunayuq, tiempokunayuq. Programanñataqmi suyachkaspapas rikchasqa kanan.",
  "Mira un ciclo completo, cambia los tiempos y pulsa el botón del peatón mientras está en verde.":
    "Hunta ciclota qaway, tiempokunata tikray, hinaspa qumirpi kachkaptin chakipi puriqpa botonninta ñitiy.",
  "Tres LEDs como salidas y un botón como entrada":
    "Kimsa LED lluqsinapaq, huk boton yaykunapaq",
  "Una secuencia de estados: verde, amarillo, rojo":
    "Qatinakuq estadokuna: qumir, qillu, puka",
  "millis() permite esperar sin dejar de escuchar":
    "millis()-wanmi suyachkaspapas uyariyta atinchik",
  "Observa un ciclo completo hasta que vuelva a ponerse en verde.":
    "Hunta ciclota qaway, musuqmanta qumirman kutinankama.",
  "Espera y observa el semáforo.": "Suyay, hinaspa semaforota qaway.",
  "Pide paso: pulsa el botón del peatón mientras está en verde.":
    "Chimpanaykipaq mañakuy: qumirpi kachkaptin chakipi puriqpa botonninta ñitiy.",
  "Usa el botón del peatón.": "Chakipi puriqpa botonninta llamkachiy.",
  "Dale prioridad a los peatones: haz que el rojo dure más que el verde.":
    "Chakipi puriqkunata ñawpaqman churay: puka qumirmanta aswan unayta kananpaq ruway.",
  "Tres LEDs": "Kimsa LED",
  "Rojo, amarillo y verde, cada uno en un pin digital con su resistencia de 220 Ω.":
    "Puka, qillu, qumir. Sapakamam huk digital pinpi, 220 Ω resistenciantin.",
  "Botón del peatón": "Chakipi puriqpa botonnin",
  "En un pin de entrada con su resistencia a GND, igual que en la lección del botón.":
    "Yaykuna pinpim, GND-man tinkisqa resistenciantin, boton yachanapi hina.",
  Estado: "Estado",
  "Una variable que recuerda en qué luz está el semáforo. El programa pasa de un estado al siguiente.":
    "Huk variablem. Semaforo mayqin kanchaypi kasqanta yuyan. Programam huk estadomanta qatiqninman pasan.",
  "Una máquina de estados": "Estadokunapa maquinan",
  "El semáforo siempre está en uno de tres estados y pasa de uno a otro en orden. A esto se le llama máquina de estados, y es la forma más común de organizar programas que controlan cosas.":
    "Semaforoqa sapa kutim kimsa estadomanta hukninpi kachkan, hinaspa hukmanta hukman qatinasqanman hina pasan. Kaytam estadokunapa maquinan ninku. Imakunatapas kamachiq programakunata chaynatam aswanta ruwanku.",
  "Cada estado dice qué salidas encender y cuánto durar antes de pasar al siguiente.":
    "Sapa estadom nin: mayqin lluqsinakunata kanchachina, hayka unaytaq kanan manaraq qatiqninman pasachkaspa.",
  "El problema de delay()": "delay()-pa sasachakuynin",
  "Si el programa hiciera delay(5000) durante el verde, estaría cinco segundos sin mirar el botón. El peatón pulsaría y nadie lo notaría.":
    "Qumirpi kachkaspa programa delay(5000)-ta ruwanman chayqa, pichqa segundotam botonta mana qawaspa kanman. Chakipi puriq ñitinman, manataq pipas musyanmanchu.",
  "La solución es millis(), que devuelve cuántos milisegundos lleva encendido el Arduino. En vez de quedarse detenido, el programa anota la hora de inicio y en cada vuelta de loop() pregunta: ¿ya pasó el tiempo?, ¿pulsaron el botón?":
    "millis()-wanmi allichakun. Chayqa Arduino hapichisqamantapacha hayka milisegundo pasasqanta kutichin. Programaqa manam sayarunchu: qallarisqan horata qillqan, hinaspa loop()-pa sapa muyuyninpi tapukun: ¿ñachu tiempo pasarun?, ¿botontachu ñitirunku?",
  "Lo que ya sabes hacer": "Ña ruway yachasqayki",
  "Repasa lo que hay en este proyecto: resistencias que protegen LEDs, señales digitales, entradas con resistencia a GND, un microcontrolador que lee, decide y actúa.":
    "Kay proyectopi ima kasqanta yuyariy: LED-kunata waqaychaq resistenciakuna, digital señalkuna, GND-man tinkisqa resistenciayuq yaykunakuna, qawaq, akllaq, ruwaq microcontrolador.",
  "Con estas piezas puedes armar una alarma, un riego automático o una lámpara que se enciende sola. El siguiente paso es hacerlo con un Arduino de verdad.":
    "Kay piezakunawanmi alarmata huñuyta atinki, kikillanmanta parquqta, utaq kikillanmanta kanchaq lamparata. Qatiq ruwanaqa chiqap Arduinowan ruwaymi.",
  "¿Por qué no conviene usar delay() en este proyecto?":
    "¿Imanasqataq kay proyectopi delay()-ta mana llamkachinachu?",
  "Porque gasta más energía": "Aswan kallpata usuchisqanrayku",
  "Porque mientras espera, el programa no puede leer el botón":
    "Suyachkaspa programa botonta mana qawayta atisqanrayku",
  "Porque solo funciona con LEDs rojos": "Puka LED-kunallawan llamkasqanrayku",
  "delay() detiene todo. Con millis() el programa puede esperar y seguir atento a las entradas.":
    "delay()-qa tukuy imatam sayachin. millis()-wanqa programa suyayta atin, yaykunakunatapas qawachkallanmi.",
  "¿Qué devuelve millis()?": "¿Imatataq millis() kutichin?",
  "Los milisegundos desde que se encendió el Arduino":
    "Arduino hapichisqamantapacha pasasqan milisegundokunata",
  "El voltaje de un pin": "Huk pinpa voltajenta",
  "La hora del reloj de la computadora": "Computadorapa relojninpa horanta",
  "Es un cronómetro que arranca al encender la placa.":
    "Placata hapichiptinchik qallariq cronometrom.",
  "¿Qué es una máquina de estados?": "¿Imataq estadokunapa maquinan?",
  "Un tipo de motor": "Huk laya motor",
  "Un programa que pasa por situaciones definidas, una a la vez":
    "Riqsisqa estadokunata huk-hukllamanta pasaq programa",
  "Un sensor de temperatura": "Temperatura sensor",
  "El programa siempre está en un estado y tiene reglas claras para pasar al siguiente.":
    "Programaqa sapa kutim huk estadopi kachkan, qatiqninman pasananpaqpas sutilla kamachiykunayuqmi.",
};

export default dict;
