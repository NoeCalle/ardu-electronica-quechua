// Nivel avanzado · Sensores del mundo real: «Temperatura y humedad» y «Humedad del suelo»
// (lecciones y simuladores). Clave = texto en español tal como aparece en el código.
const dict: Record<string, string> = {
  // ── Lección: Temperatura y humedad ─────────────────────────────────────────
  "Temperatura y humedad": "Temperatura, humedad",
  "El sensor DHT11": "DHT11 sensor",
  "¿Hace frío o calor? ¿El aire está seco o húmedo? Las plantas y los animales lo sienten todo el día. Con un sensor DHT11, tu Arduino también puede saberlo y avisarte a tiempo.":
    "¿Chirichu icha rupaychu? ¿Wayraqa chakichu icha huquchu? Yurakunapas uywakunapas tukuy punchawmi chayta musyanku. DHT11 sensorwanqa Arduinoykipas chayta yachanmanmi, hinaspa tiempollanpi willasunkiman.",
  "Cambia el clima con las escenas o con los controles. El sensor tarda hasta 2 segundos en enterarse.":
    "Climata tikray escenakunawan utaq controlkunawan. Sensorqa yachananpaq 2 segundokamam unan.",
  "El DHT11 mide temperatura y humedad del aire con un solo cable de datos":
    "DHT11-qa wayrapa temperaturanta humedadnintapas huk willakuy cablellawanmi tupun",
  "Se le pregunta cada 2 segundos: es un sensor lento":
    "Sapa 2 segundopim tapuna: allillamanta llamkaq sensormi",
  "Comparar con límites convierte la medida en una decisión: ventilar o abrigar":
    "Tupusqata limitekunawan tinkuchispam ima ruwanatapas akllanchik: wayrachiy utaq qatay",
  "Lleva el ambiente a una madrugada fría: que el sensor lea menos de 5 °C.":
    "Wayrata chiri achikyayman hina churay: sensor 5 °C-manta aswan pisita tupuchun.",
  "Después de cambiar el clima, espera la siguiente lectura.":
    "Climata tikraspa, qatiq tupuyta suyay.",
  "Calienta el fitotoldo hasta que el programa pida ventilar.":
    "Fitotoldota quñichiy, programa wayrachiyta mañanankama.",
  "El programa ventila cuando la temperatura pasa de 28 °C.":
    "Temperatura 28 °C-ta pasaptinmi programaqa wayrachin.",
  "Ahora haz que ventile solo por la humedad, sin pasar de 28 °C.":
    "Kunanqa humedadllarayku wayrachinanta ruway, 28 °C-ta mana pasaspa.",
  "Con más de 80 % de humedad también hay que ventilar.":
    "Humedad 80 %-ta pasaptinpas wayrachinam.",
  "Baja el ambiente a menos de 0 °C. ¿Qué número marca el sensor?":
    "Wayrata 0 °C-manta aswan uraman uraykachiy. ¿Ima yupaytataq sensor rikuchin?",
  "El DHT11 no mide bajo cero.": "DHT11-qa manam 0 °C-manta urayta tupunchu.",
  "Sensor DHT11": "DHT11 sensor",
  "Una cajita azul con rejilla. Adentro tiene un medidor de humedad, un medidor de temperatura y un chip que convierte todo en números.":
    "Rejillayuq anqas cajacham. Ukunpim kan humedad tupuq, temperatura tupuq, hinaspa tukuyta yupaykunaman tikraq chip.",
  "Pata de datos": "Willakuy chaki",
  "Por un solo cable el sensor envía los dos números al Arduino. Va a un pin digital, por ejemplo el 2.":
    "Huk cablellantam sensorqa iskaynin yupayta Arduinoman kachan. Digital pinmanmi rin, qawarichiypaq 2 pinman.",
  "Librería DHT": "DHT libreria",
  "Un programa ya hecho por otras personas que sabe hablar con el sensor. Tú solo pides readTemperature() y readHumidity().":
    "Huk runakunapa ña ruwasqan programam, sensorwan rimayta yachaq. Qamqa readTemperature()-ta readHumidity()-tawan mañakullanki.",
  "Arduino Uno": "Arduino Uno",
  "Le da 5 V al sensor, recibe los números y decide qué hacer con ellos.":
    "Sensorman 5 V-ta qun, yupaykunata chaskin, hinaspa chaykunawan ima ruwanantapas akllan.",
  "Dos medidas en una cajita": "Iskay tupuy huk cajachallapi",
  "El DHT11 tiene tres patas: una para 5 V, una para GND y una de datos. Adentro lleva dos sensores pequeños: uno que cambia con la humedad del aire y otro que cambia con la temperatura.":
    "DHT11-qa kimsa chakiyuqmi: huk 5 V-paq, huk GND-paq, huktaq willakuypaq. Ukunpim iskay uchuy sensorta apan: hukmi wayrapa humedadninwan tikrakun, huktaqmi temperaturawan tikrakun.",
  "Lo mejor es que no tienes que convertir voltajes. Un chip dentro del sensor hace la cuenta y le manda al Arduino los números ya listos: 18 grados, 60 por ciento de humedad.":
    "Aswan allinqa: manam voltajekunata tikranaykichu. Sensorpa ukunpi chipmi yupan, hinaspa Arduinoman ña ruwasqa yupaykunata kachan: 18 grado, 60 por ciento humedad.",
  "Una lectura cada 2 segundos": "Sapa 2 segundopi huk tupuy",
  "El DHT11 es lento: necesita un momento para medir. Por eso el programa le pregunta cada 2 segundos, con un delay(2000). Si le preguntas más rápido, repite el dato anterior.":
    "DHT11-qa allillamantam llamkan: tupunanpaqmi huk ratuta munan. Chaymi programaqa sapa 2 segundopi tapun, delay(2000)-wan. Aswan utqaylla tapuptiykiqa, ñawpaq willakuytam kutipan.",
  "Para hablar con él se usa una librería: un programa que otra persona ya escribió y compartió. Con ella basta pedir sensor.readTemperature() y sensor.readHumidity().":
    "Paywan rimanapaqmi libreriata llamkachinchik: huk runapa ña qillqasqan, hukkunaman quykusqan programam. Chaywanqa sensor.readTemperature()-ta sensor.readHumidity()-tawan mañakuyllam.",
  "De la medida a la decisión": "Tupusqamanta ruwanaman",
  "Un número solo no cuida a nadie. Lo útil es compararlo con un límite: si en el fitotoldo pasa de 28 °C, hay que ventilar; si baja de 5 °C, hay que abrigar. Y con el aire muy húmedo, más de 80 %, aparecen hongos.":
    "Yupayllaqa manam pitapas cuidanchu. Allinqa huk limitewan tinkuchiymi: fitotoldopi 28 °C-ta pasaptinqa, wayrachinam; 5 °C-manta uraykuptinqa, qatanam. Wayra ancha huqu kaptintaq, 80 %-manta aswan, hongokuna rikurin.",
  "Ojo con los límites del propio sensor: mide de 0 a 50 °C, con un error de unos 2 grados, y de 20 a 90 % de humedad, con un error de unos 5 puntos. No mide bajo cero: para vigilar heladas fuertes se usa su hermano mayor, el DHT22.":
    "¡Paqtataq! Sensorpas limiteyuqmi: 0 °C-manta 50 °C-kamam tupun, yaqa 2 gradopi pantaspa; humedadtañataq 20 %-manta 90 %-kama, yaqa 5 puntopi pantaspa. Manam 0 °C-manta urayta tupunchu: sinchi qasata qawapanapaqqa kuraq wawqin DHT22-tam llamkachinku.",
  "¿Cuántos cables de datos usa el DHT11 para enviar temperatura y humedad?":
    "¿Hayka willakuy cabletataq DHT11 llamkachin temperaturata humedadtawan kachananpaq?",
  "Uno solo": "Hukllata",
  "Dos, uno para cada medida": "Iskayta, sapa tupuypaq hukta",
  "Seis, como los pines analógicos": "Suqtata, analogico pinkuna hinata",
  "Los dos números viajan por la misma pata de datos, uno detrás del otro.":
    "Iskaynin yupaymi kikin willakuy chakinta rin, huk hukpa qipanta.",
  "¿Por qué el programa espera 2 segundos entre lecturas?":
    "¿Imanasqataq programa 2 segundota suyan huk tupuymanta huk tupuykama?",
  "Para ahorrar pilas": "Pilakunata mana usuchinapaq",
  "Porque el sensor es lento y necesita ese tiempo para medir":
    "Sensor allillamanta llamkaspa tupunanpaq chay tiempota munasqanrayku",
  "Porque el Arduino se cansa": "Arduino pisipasqanrayku",
  "El DHT11 necesita tiempo para medir. Si le preguntas más rápido, repite el dato anterior o da error.":
    "DHT11-qa tupunanpaqmi tiempota munan. Aswan utqaylla tapuptiykiqa, ñawpaq willakuytam kutipan utaq pantan.",
  "Quieres una alarma para heladas de −5 °C. ¿Sirve el DHT11?":
    "−5 °C-niyuq qasapaqmi alarmata munanki. ¿DHT11 allinchu chaypaq?",
  "Sí, mide cualquier temperatura": "Arí, ima temperaturatapas tupunmi",
  "No: solo mide de 0 a 50 °C": "Manam: 0 °C-manta 50 °C-kamallam tupun",
  "Sí, pero solo de noche": "Arí, ichaqa tutallan",
  "Bajo cero el DHT11 se queda en 0. Para eso se usa un sensor que mida temperaturas negativas, como el DHT22.":
    "0 °C-manta urapiqa DHT11-qa 0-llapim qipan. Chaypaqqa 0-manta uray temperaturakunata tupuq sensortam llamkachinku, DHT22 hinata.",

  // ── Simulador: DHT11 ───────────────────────────────────────────────────────
  VENTILAR: "WAYRACHIY",
  ABRIGAR: "QATAY",
  "TODO BIEN": "ALLINMI",
  "El ambiente cambió, pero el sensor todavía muestra la lectura anterior. Espera un momento.":
    "Wayraqa tikrakurqañam, ichaqa sensorqa ñawpaq tupusqatam rikuchichkanraq. Huk ratuta suyay.",
  "Afuera hay {t} °C, pero el DHT11 marca 0: no mide bajo cero. Igual avisa que hay que abrigar.":
    "Hawapiqa {t} °C kachkan, ichaqa DHT11-qa 0-tam rikuchin: manam 0 °C-manta urayta tupunchu. Chaywanpas qatanapaqmi willan.",
  "El sensor marca {t} °C: puede caer helada. El programa avisa que hay que abrigar las plantas y los cuyes.":
    "Sensormi {t} °C-ta rikuchin: qasa chayanmanmi. Programam willan yurakunata quwikunatapas qatanapaq.",
  "El sensor marca {t} °C: hace demasiado calor en el fitotoldo. El programa manda ventilar.":
    "Sensormi {t} °C-ta rikuchin: fitotoldopi nisyutam rupachkan. Programam wayrachiyta kamachin.",
  "Humedad de {h} %: con el aire tan húmedo salen hongos. El programa manda ventilar.":
    "Humedad {h} %: wayra chayna huqu kaptinqa hongokunam lluqsin. Programam wayrachiyta kamachin.",
  "Todo en orden: {t} °C y {h} % de humedad. El programa sigue vigilando.":
    "Tukuymi allin: {t} °C, {h} % humedad. Programaqa qawapachkallanmi.",
  "Sensor de clima": "Clima sensor",
  "DHT11 en el pin 2": "DHT11 2 pinpi",
  "Ambiente a {t} grados y {h} por ciento de humedad. El sensor marca {st} grados y {sh} por ciento.":
    "Wayraqa {t} gradopi, {h} por ciento humedadwan. Sensormi {st} gradota {sh} por cientotawan rikuchin.",
  AMBIENTE: "WAYRA",
  Sensor: "Sensor",
  "próxima lectura en {s} s": "qatiq tupuy {s} s-manta",
  Escena: "Escena",
  Helada: "Qasa",
  Fitotoldo: "Fitotoldo",
  Lluvia: "Para",
  "Programa de Arduino": "Arduinopa programan",
  Temperatura: "Temperatura",
  Humedad: "Humedad",

  // ── Lección: Humedad del suelo ─────────────────────────────────────────────
  "Humedad del suelo": "Allpapa humedadnin",
  "¿Tiene sed la planta?": "¿Yuraqa yakunayanchu?",
  "Regar de menos seca la planta. Regar de más pudre la raíz y gasta agua. Un sensor clavado en la tierra le dice al Arduino cuánta agua queda, para regar solo cuando hace falta.":
    "Pisillata parquptiykiqa yura chakin. Nisyuta parquptiykiñataq sapin ismun, yakupas usun. Allpaman satisqa sensormi Arduinoman willan hayka yakuraq kasqanta, munakuptillan parqunaykipaq.",
  "Riega, deja pasar el sol y guarda las lecturas de tierra seca y de tierra mojada. Luego mira el porcentaje.":
    "Parquy, intita pasachiy, hinaspa chaki allpapa huqu allpapa tupusqankunata waqaychay. Chaymanta porcentajeta qaway.",
  "La tierra mojada conduce la electricidad mejor que la seca":
    "Huqu allpaqa chaki allpamanta aswan allintam electricidadta pasachin",
  "analogRead entrega un número de 0 a 1023, no un porcentaje":
    "analogRead-qa 0-manta 1023-kama yupaytam qun, manam porcentajetachu",
  "Calibrar es medir tu propia tierra seca y mojada":
    "Calibrayqa kikiykipa allpaykita chakita huqutapas tupuymi",
  "Deja la tierra bien seca y guarda esa lectura como SECO.":
    "Allpata allin chakita saqiy, hinaspa chay tupusqata SECO nispa waqaychay.",
  "Usa «Día de sol» hasta que la tierra se vea clara.":
    "«Inti punchaw» nisqata ñitiy, allpa yuraqyasqa rikukunankama.",
  "Riega hasta empapar la tierra y guarda esa lectura como MOJADO.":
    "Allpata allin huqu kanankama parquy, hinaspa chay tupusqata MOJADO nispa waqaychay.",
  "Guárdala apenas termines de regar: aquí la tierra se seca rápido.":
    "Parquyta tukuspa hinalla waqaychay: kaypiqa allpa utqayllam chakin.",
  "Ya calibrado, deja que la planta tenga sed: que la humedad baje del límite.":
    "Ña calibraspaqa, yura yakunayananta saqiy: humedad limitemanta uraykuchun.",
  "Riega sin pasarte: deja la humedad entre 50 % y 70 %.":
    "Mana nisyuta parquy: humedadta 50 %-manta 70 %-kama saqiy.",
  "Riega de a pocos y mira el porcentaje después de cada chorrito.":
    "Pisi pisillamanta parquy, sapa hichaykuspataq porcentajeta qaway.",
  "Sensor de humedad del suelo": "Allpapa humedadnin sensor",
  "Dos puntas de metal que se clavan en la tierra. Entre ellas pasa una corriente muy pequeña: con más agua, pasa más corriente.":
    "Allpaman satina iskay metal ñawchim. Iskayninpa chawpintam ancha pisi corriente pasan: aswan yakuwanqa, aswan corrientem pasan.",
  "Pin analógico A0": "A0 analogico pin",
  "Recibe el voltaje del sensor y lo convierte en un número de 0 a 1023.":
    "Sensorpa voltajenta chaskispam 0-manta 1023-kama yupayman tikran.",
  "SECO y MOJADO": "SECO, MOJADO",
  "Dos números que mides tú con tu propia tierra. Con ellos el programa sabe qué lectura es 0 % y cuál es 100 %.":
    "Kikiykipa allpaykiwan tupusqayki iskay yupaymi. Chaykunawanmi programaqa yachan mayqin tupusqam 0 % kasqanta, mayqintaq 100 % kasqanta.",
  "map()": "map()",
  "Una función que cambia de escala: convierte la lectura del sensor en un porcentaje fácil de entender.":
    "Escalata tikraq funcionmi: sensorpa tupusqantam mana sasa hamutana porcentajeman tikran.",
  "El agua deja pasar la corriente": "Yakuqa corrientetam pasachin",
  "La tierra seca casi no conduce la electricidad. La tierra mojada sí, porque el agua lleva sales disueltas. El sensor tiene dos puntas y mide qué tan fácil pasa la corriente entre ellas.":
    "Chaki allpaqa yaqa manam electricidadta pasachinchu. Huqu allpaqa arí, yakupi chullusqa kachikuna kasqanrayku. Sensorqa iskay ñawchiyuqmi, hinaspa iskayninpa chawpinta corriente imayna mana sasalla pasasqantam tupun.",
  "El Arduino recibe ese resultado como un voltaje en un pin analógico. En los sensores más comunes, la tierra seca da un número alto y la tierra mojada un número bajo.":
    "Arduinoqa chayta voltajeta hinam analogico pinpi chaskin. Aswan riqsisqa sensorkunapiqa, chaki allpam hatun yupayta qun, huqu allpañataq uchuy yupayta.",
  "Calibrar con tu propia tierra": "Kikiykipa allpaykiwan calibray",
  "Cada tierra es distinta: la de la chacra, la de una maceta y la arena no dan el mismo número. Por eso hay que calibrar: mides una vez con la tierra seca y otra vez con la tierra recién regada.":
    "Sapa allpam huk niraq: chakrapa allpan, macetapa allpan, aqupas manam kikin yupaytachu qunku. Chaymi calibrana: huk kutita chaki allpawan tupunki, huk kutitañataq chayraq parqusqa allpawan.",
  "Con esos dos números, la función map() convierte cualquier lectura en un porcentaje: la lectura de SECO vale 0 % y la de MOJADO vale 100 %.":
    "Chay iskay yupaywanmi map() funcionqa ima tupusqatapas porcentajeman tikran: SECO tupusqam 0 %, MOJADO tupusqañataq 100 %.",
  "Regar lo justo": "Munasqallanta parquy",
  "Con el porcentaje ya puedes decidir. Si baja de un límite, por ejemplo 30 %, la planta tiene sed y toca regar. Si pasa de 80 %, mejor esperar: con demasiada agua la raíz se pudre.":
    "Porcentajewanqa ñam akllayta atinki. Huk limitemanta uraykuptinqa, qawarichiypaq 30 %-manta, yuraqa yakunayanmi, parqunañam. 80 %-ta pasaptinqa, aswan allinmi suyay: nisyu yakuwanqa sapin ismunmi.",
  "En la sierra el agua vale mucho. Un sensor así es el corazón de un riego automático, que enciende la bomba solo cuando la tierra lo pide.":
    "Sallqapiqa yaku ancha chaniyuqmi. Kayna sensorqa kikillanmanta parquq ruwaypa sunqunmi: allpa mañakuptillanmi bombata hapichin.",
  "¿Por qué la tierra mojada da una lectura distinta que la seca?":
    "¿Imanasqataq huqu allpa chaki allpamanta huk niraq tupusqata qun?",
  "Porque pesa más": "Aswan llasaq kasqanrayku",
  "Porque el agua deja pasar mejor la corriente":
    "Yaku corrienteta aswan allinta pasachisqanrayku",
  "Porque está más fría": "Aswan chiri kasqanrayku",
  "El agua de la tierra lleva sales y conduce. Con más agua pasa más corriente entre las puntas.":
    "Allpapa yakunqa kachiyuqmi, chaymi corrienteta pasachin. Aswan yakuwanqa aswan corrientem ñawchikunapa chawpinta pasan.",
  "¿Para qué sirve calibrar el sensor?": "¿Imapaqtaq sensorta calibrana?",
  "Para que mida más rápido": "Aswan utqaylla tupunanpaq",
  "Para saber qué número da tu tierra seca y cuál tu tierra mojada":
    "Chaki allpayki ima yupayta qusqanta, huqu allpaykiñataq mayqinta qusqanta yachanapaq",
  "Para que gaste menos pila": "Pilata aswan pisita usuchinanpaq",
  "Cada tierra da números distintos. Sin calibrar, el porcentaje sale equivocado.":
    "Sapa allpam huk niraq yupaykunata qun. Mana calibraspaqa, porcentaje pantasqam lluqsin.",
  "El sensor marca 85 % y el límite de sed es 30 %. ¿Qué haces?":
    "Sensormi 85 %-ta rikuchin, yakunayay limiteñataq 30 %. ¿Imatataq ruwanki?",
  "Regar un poco más": "Pisillatawanraq parquy",
  "No regar: la tierra tiene agua de sobra":
    "Manam parqunachu: allpaqa achka yakuyuqñam",
  "Cambiar el sensor": "Sensorta huk musuqwan tikray",
  "Con 85 % hay agua de sobra. Regar más gasta agua y puede pudrir la raíz.":
    "85 %-wanqa yaku puchu puchum kachkan. Astawan parquyqa yakuta usuchin, sapintapas ismuchinmanmi.",

  // ── Simulador: humedad del suelo ───────────────────────────────────────────
  "Guardaste SECO con la tierra todavía húmeda. Déjala secar bien y guarda otra vez.":
    "Allpa huquraq kachkaptinmi SECO-ta waqaycharqanki. Allinta chakinanta saqiy, hinaspa huktawan waqaychay.",
  "Guardaste MOJADO sin empapar la tierra. Riega hasta que quede oscura y guarda enseguida.":
    "Allpata mana allinta huquchaspam MOJADO-ta waqaycharqanki. Yanayanankama parquy, hinaspa chaylla waqaychay.",
  "Sin calibrar, el porcentaje engaña. Guarda una lectura con la tierra bien seca y otra con la tierra empapada.":
    "Mana calibraspaqa porcentaje pantachinmi. Huk tupusqata allin chaki allpawan waqaychay, huktañataq allin huqu allpawan.",
  "Humedad de {p} %: bajó del límite de {l} %. La planta tiene sed: toca regar.":
    "Humedad {p} %: {l} % limitemanta uraykurqa. Yuraqa yakunayanmi: parqunañam.",
  "Humedad de {p} %: hay agua de sobra. Si riegas más, la raíz se puede pudrir.":
    "Humedad {p} %: yaku puchu puchum kachkan. Astawan parquptiykiqa sapin ismunmanmi.",
  "Humedad de {p} %: la planta está contenta. No hace falta regar.":
    "Humedad {p} %: yuraqa kusisqam kachkan. Manam parqunaraqchu.",
  "Sensor en la maceta": "Macetapi sensor",
  "Sensor de suelo en A0": "Allpa sensor A0-pi",
  "Maceta con un sensor de humedad. Lectura {raw}, humedad {p} por ciento.":
    "Humedad sensorniyuq maceta. Tupusqa {raw}, humedad {p} por ciento.",
  LECTURA: "TUPUSQA",
  HUMEDAD: "HUMEDAD",
  "Regar un poco": "Pisillata parquy",
  "Día de sol": "Inti punchaw",
  "Guardar SECO": "SECO-ta waqaychay",
  "Guardar MOJADO": "MOJADO-ta waqaychay",
  "Límite de sed": "Yakunayay limite",
};

export default dict;
