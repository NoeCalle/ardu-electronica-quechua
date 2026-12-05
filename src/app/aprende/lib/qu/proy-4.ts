// Proyectos intermedios: "Alarma de helada" y "Contador de alpacas", con sus simuladores.
const dict: Record<string, string> = {
  // —— Simulador: alarma de helada ——
  "{h} h {min} min": "{h} h {min} min",
  "Noche nublada sin helada: el aire no bajó de {min} °C y la alarma no sonó. Todos durmieron tranquilos.":
    "Puyusqa tuta, mana qasayuq: wayraqa manam {min} °C-manta uraykurqachu, alarmapas manam waqarqachu. Llapankum hawkalla puñurqaku.",
  "La alarma no sonó, pero con el límite en {lim} °C tampoco avisaría una helada de verdad.":
    "Alarmaqa manam waqarqachu, ichaqa {lim} °C limitewanqa chiqap qasatapas manam willanmanchu.",
  "Falsa alarma: no heló (mínimo {min} °C), pero la alarma se encendió {n} veces. Baja el límite.":
    "Yanqa willakuy: manam qasarqachu (minimo {min} °C), ichaqa alarmaqa {n} kutitam hapirqa. Limiteta uraykachiy.",
  "La helada llegó a las {hora} y la alarma no sonó. Este sensor no mide menos de 2 °C: nunca vio el límite de {lim} °C.":
    "Qasaqa {hora} horatam chayamurqa, alarmañataq manam waqarqachu. Kay sensorqa manam 2 °C-manta urayta tupunchu: {lim} °C limitetaqa manam haykapipas rikurqachu.",
  "La helada llegó a las {hora}. La alarma avisó muy tarde: no hubo tiempo de tapar las plantas.":
    "Qasaqa {hora} horatam chayamurqa. Alarmaqa ancha tardetañam willarqa: yurakunata qatanapaq manam tiempo karqachu.",
  "Noche completa. La alarma avisó {tiempo} antes de la helada y se encendió una sola vez.":
    "Tukuy tuta. Alarmaqa qasamanta {tiempo} ñawpaqtam willarqa, huk kutillatataqmi hapirqa.",
  "La alarma avisó {tiempo} antes, pero se encendió {n} veces. Con dos límites sonaría una sola vez.":
    "Alarmaqa {tiempo} ñawpaqtam willarqa, ichaqa {n} kutitam hapirqa. Iskay limitewanqa huk kutillatam waqanman.",
  "Empezó a helar a las {hora}. La alarma avisó {tiempo} antes: dio tiempo de tapar los almácigos.":
    "{hora} horatam qasayta qallarirqa. Alarmaqa {tiempo} ñawpaqtam willarqa: almacigokunata qatanapaq tiempo karqam.",
  "¡Alarma! El sensor marca {grados} °C, menos que el límite de {lim} °C. La familia se levanta a mirar la chacra.":
    "¡Alarma! Sensormi {grados} °C-ta rikuchin, {lim} °C limitemanta aswan pisita. Aylluqa chakrata qawaqmi hatarin.",
  "La alarma calló porque el sensor volvió a marcar {grados} °C. Lleva {n} encendidas esta noche.":
    "Alarmaqa upallarunmi, sensor huktawan {grados} °C-ta rikuchisqanrayku. Kay tutaqa {n} kutitañam hapirun.",
  "Todo tranquilo. El sensor marca {grados} °C y la alarma espera a que baje de {lim} °C.":
    "Hawkallam. Sensormi {grados} °C-ta rikuchin, alarmañataq {lim} °C-manta uraykunanta suyachkan.",
  AIRE: "WAYRA",
  SENSOR: "SENSOR",
  "Una noche en la chacra": "Chakrapi huk tuta",
  "LM35 en A0 · zumbador en el pin 8": "LM35 A0-pi · zumbador 8 pinpi",
  "Chacra de noche a las {hora}. Aire a {aire} grados, sensor en {grados} grados, alarma {estado}":
    "Tuta chakra, {hora} horata. Wayra {aire} gradopi, sensor {grados} gradopi, alarma {estado}",
  encendida: "hapisqa",
  apagada: "wañusqa",
  ALARMA: "ALARMA",
  HELADA: "QASA",
  Pausar: "Sayachiy",
  Seguir: "Qatipay",
  "Otra noche": "Huk tuta",
  Cielo: "Cielo",
  Despejado: "Chuya",
  Nublado: "Puyusqa",
  "Límites del programa": "Programapa limitenkuna",
  "Un límite": "Huk limite",
  "Dos límites": "Iskay limite",
  "Avisar bajo": "Urapi willay",
  "Programa de Arduino": "Arduinopa programan",

  // —— Simulador: contador de alpacas ——
  "El corral espera. Suelta una alpaca y compara la pantalla con las que entraron de verdad.":
    "Kanchaqa suyachkanmi. Huk alpacata kachariy, hinaspa pantallata chiqapta yaykuqkunawan tupachiy.",
  "Ahí vienen. Mira la luz roja de la puerta cuando pasen.":
    "Hamuchkankuñam. Pasaptinku punkupa puka kanchayninta qaway.",
  "Entraron {real} y la pantalla sigue en 0. Con una alpaca delante el sensor marca unos 150: el límite debe ser mayor que eso.":
    "{real} yaykurqa, pantallañataq 0-llapiraqmi. Alpaca ñawpaqninpi kaptinqa sensor yaqa 150-tam rikuchin: limiteqa chaymanta aswan hatunmi kanan.",
  "Entraron {real}, pero la pantalla dice {cuenta}. Este programa suma en cada vuelta mientras la luz está tapada.":
    "{real} yaykurqa, ichaqa pantallam {cuenta} nin. Kay programaqa kanchay pakasqa kanankamam sapa muyuypi yapan.",
  "Entraron {real}, pero la pantalla dice {cuenta}. Dos alpacas pegadas tapan la luz una sola vez: para la barrera son un solo animal.":
    "{real} yaykurqa, ichaqa pantallam {cuenta} nin. Kuskalla yaykuq iskay alpacaqa huk kutillatam kanchayta pakanku: kanchay harkaypaqqa huk uywallam.",
  "Entraron {real} y la pantalla dice {cuenta}. El programa suma solo cuando la luz pasa de claro a oscuro.":
    "{real} yaykurqa, pantallapas {cuenta} ninmi. Programaqa kanchaymanta tutayayman pasaptillanmi yapan.",
  "La puerta del corral": "Kanchapa punkun",
  "LDR en A0 · LED siempre encendido": "LDR A0-pi · LED sapa kuti hapisqa",
  "Puerta del corral con una barrera de luz. Entraron {real} alpacas y la pantalla cuenta {cuenta}":
    "Kanchapa punkun, kanchay harkayniyuq. {real} alpacam yaykurqa, pantallañataq {cuenta} yupan",
  "ENTRARON DE VERDAD": "CHIQAPTA YAYKUQKUNA",
  "Una alpaca": "Huk alpaca",
  "Dos pegadas": "Iskay kuskalla",
  "Rebaño de 5": "5 alpaca",
  "Volver a cero": "0-man kutichiy",
  "El programa suma…": "Programa yapan…",
  "Si está oscuro": "Tutayaq kaptin",
  "Solo en el cambio": "Tikrakuptillan",
  "Límite de oscuro": "Tutayaq limite",

  // —— Lección: alarma de helada ——
  "Proyecto: alarma de helada": "Proyecto: qasapaq alarma",
  "Que la helada no te encuentre dormido": "Qasa ama puñuchkaqta tarisunkichu",
  "La helada llega de madrugada, cuando todos duermen, y quema los cultivos. Los abuelos la ven venir en el cielo limpio y en el aire quieto de la tarde. En este proyecto armas un ayudante que no duerme: un sensor mide el frío junto a las plantas y un zumbador te despierta antes de que la temperatura llegue a 0 °C.":
    "Qasaqa achikyaqtam chayamun, llapa runa puñuchkaptin, hinaspa tarpusqakunata rupachin. Yuyaqkunaqa chuya cielopi, tardepa mana kuyuq wayranpim hamuqta qawanku. Kay proyectopim mana puñuq yanapaqta huñunki: huk sensormi yurakunapa hichpanpi chirita tupun, zumbadorñataqmi rikchachisunki, temperatura 0 °C-man manaraq chayachkaptin.",
  "Deja correr la noche y mira cuándo suena la alarma y cuándo llega la helada. Cambia el cielo, el límite de aviso y el programa: la noche empieza de nuevo con cada cambio.":
    "Tutata purichiy, hinaspa qaway haykap alarma waqasqanta, haykap qasa chayamusqanta. Cielota, willana limiteta, programatapas tikray: sapa tikrasqaykipim tuta musuqmanta qallarin.",
  "El sensor LM35 entrega 10 milivoltios por cada grado":
    "LM35 sensormi sapa gradopaq 10 milivoltiota qun",
  "La alarma avisa a 3 °C: antes de la helada, no cuando ya llegó":
    "Alarmaqa 3 °C-pim willan: qasa manaraq chayamuchkaptin, manam chayamuptinñachu",
  "Con dos límites la alarma no se enciende y se apaga a cada rato":
    "Iskay limitewanqa alarma manam sapa ratu hapinchu wañunchu",
  "Deja correr una noche despejada y logra que la alarma avise por lo menos una hora antes de la helada.":
    "Chuya tutata purichiy, hinaspa alarma qasamanta huk horallapas ñawpaqta willananta ruway.",
  "Con el cielo despejado, deja avanzar la noche hasta la madrugada. El mensaje de abajo dice con cuánto tiempo avisó.":
    "Chuya cielowan tutata achikyaqkama purichiy. Urapi willakuymi nin hayka tiempo ñawpaqta willasqanta.",
  "Busca el punto débil del sensor: consigue que la helada llegue sin que la alarma suene.":
    "Sensorpa mana atisqanta maskay: alarma mana waqachkaptin qasa chayamunanta ruway.",
  "El LM35 de este circuito no mide menos de 2 °C. Baja «Avisar bajo» a 1 °C en una noche despejada.":
    "Kay circuitopa LM35-ninqa manam 2 °C-manta urayta tupunchu. Chuya tutapi «Urapi willay» nisqata 1 °C-man uraykachiy.",
  "Que nadie se levante por gusto: termina una noche nublada sin ninguna falsa alarma, con un límite que sí sirva para las heladas.":
    "Ama pipas yanqapaq hatarichunchu: puyusqa tutata mana ima yanqa willakuyniyuqta tukuy, qasapaq chiqap allin limitewan.",
  "En la noche nublada el aire baja hasta unos 5 °C. Elige «Nublado» y un límite de 2 a 4 °C.":
    "Puyusqa tutapiqa wayra yaqa 5 °C-kamam uraykun. «Puyusqa» nisqata akllay, 2 °C-manta 4 °C-kama limitetawan.",
  "Termina una noche despejada con un aviso a tiempo y con la alarma encendida una sola vez.":
    "Chuya tutata tukuy, tiempollanpi willaspa, alarmapas huk kutillata hapispa.",
  "Con un solo límite la medida baila alrededor del número y la alarma se enciende varias veces. Elige «Dos límites».":
    "Huk limitellawanqa tupuqa yupaypa muyuriqninpim tusun, alarmapas achka kutitam hapin. «Iskay limite» nisqata akllay.",
  "Arduino Uno": "Arduino Uno",
  "El cerebro. Lee el sensor cada segundo, convierte la lectura en grados y decide si hace sonar la alarma.":
    "Ñutqu. Sapa segundom sensorta qawan, tupusqanta gradokunaman tikran, hinaspa alarmata waqachinanta icha manachus akllan.",
  "Sensor de temperatura LM35": "LM35 temperatura sensor",
  "Parece un transistor: negro, con una cara plana y tres patas. Entrega 10 milivoltios por cada grado. En este circuito mide desde unos 2 °C hacia arriba.":
    "Transistormanmi rikchakun: yana, huk pampa uyayuq, kimsa chakiyuq. Sapa gradopaqmi 10 milivoltiota qun. Kay circuitopiqa yaqa 2 °C-manta hawamanmi tupun.",
  "Zumbador pasivo": "Pasivo zumbador",
  "El que te despierta. Suena cuando el pin 8 lo hace vibrar con la orden tone. Si el tuyo es activo, pita con solo recibir 5 V.":
    "Rikchachisuqniyki. 8 pin tone kamachiywan katatatachiptinmi waqan. Zumbadorniyki activo kaptinqa, 5 V-ta chaskispallam pitin.",
  "LED rojo": "Puka LED",
  "Una luz que acompaña al sonido. Queda encendida mientras dura la alarma, para ver de lejos que no fue un sueño.":
    "Waqayta yanapaq kanchay. Alarma kanankamam hapisqa qipan, mana musquylla kasqanta karumanta qawanapaq.",
  "Resistencia de 220 Ω": "220 Ω resistencia",
  "Protege al LED. Sirve cualquiera entre 220 Ω y 1 kΩ: con más ohmios el LED brilla un poco menos.":
    "LED-tam waqaychan. 220 Ω-manta 1 kΩ-kama mayqinpas allinmi: aswan ohmiowanqa LED aslla pisitam kanchan.",
  "Protoboard y cables": "Protoboard, cablekuna",
  "Para armar sin soldar. Además necesitas un cable largo de tres hilos para sacar el sensor hasta las plantas.":
    "Mana soldaspa huñunapaq. Chaymantapas kimsa hiloyuq suni cabletam munanki, sensorta yurakunakama hurqunapaq.",
  "Caja y energía": "Caja, kallpa",
  "Un táper con tapa o una botella cortada protege al Arduino. La energía entra por el cable USB, desde un cargador de celular o una batería externa.":
    "Kirpanayuq taper utaq kuchusqa botellam Arduinota waqaychan. Kallpaqa USB cablentam yaykun, celularpa cargadorninmanta utaq bateria externamanta.",
  "Qué vas a construir": "Imatam ruwanki",
  "Una alarma que cuida la chacra de noche. Un sensor mide la temperatura junto a las plantas. Cuando baja de 3 °C, un zumbador suena dentro de la casa y un LED se enciende.":
    "Tuta chakrata qawapaq alarma. Huk sensormi yurakunapa hichpanpi temperaturata tupun. 3 °C-manta uraykuptinmi, wasi ukupi zumbador waqan, LED-pas kanchan.",
  "La alarma no detiene la helada. Te despierta a tiempo para que tú y tu familia hagan lo que ya saben hacer.":
    "Alarmaqa manam qasata harkanchu. Tiempollanpim rikchachisunki, qampas aylluykipas ña yachasqaykichikta ruwanaykichikpaq.",
  "Tampoco reemplaza a las señas. El cielo limpio lleno de estrellas, el aire quieto y el frío seco de la tarde siguen avisando. La alarma ayuda en la parte más difícil: seguir despierta toda la noche.":
    "Manataqmi señakunapa rantinchu. Quyllurkunawan hunta chuya cielo, mana kuyuq wayra, tardepa chaki chirin willachkallankuraqmi. Alarmaqa aswan sasa kaqpim yanapan: tukuy tuta rikchasqa kaypi.",
  "Por qué avisar antes de 0 °C": "Imanasqataq 0 °C-manta ñawpaqta willana",
  "La primera razón es el tiempo. Tapar los almácigos o regar toma un buen rato. Si la alarma sonara a 0 °C, la helada ya estaría quemando las hojas.":
    "Ñawpaq kaqmi tiempo. Almacigokunata qataypas parquypas unaytam munan. Alarma 0 °C-pi waqaptinqa, qasaqa rapikunata rupachichkanmanñam.",
  "La segunda razón está en las plantas. En las noches despejadas las hojas pierden su calor mirando al cielo y se enfrían más que el aire. El sensor puede marcar 2 °C cuando la hoja ya está en 0 °C.":
    "Iskay kaqmi yurakunapi kachkan. Chuya tutakunapiqa rapikuna cielota qawaspa quñiyninta chinkachin, wayramantapas aswantam chiriyan. Sensorqa 2 °C-tam rikuchinman, rapi 0 °C-piña kachkaptin.",
  "La tercera razón es el sensor. El LM35, conectado de esta forma sencilla, no mide por debajo de unos 2 °C. Un límite de 0 °C no sonaría nunca. Por eso avisamos a 3 °C.":
    "Kimsa kaqmi sensor. LM35-qa, kaynallata tinkisqa kaspaqa, manam yaqa 2 °C-manta urayta tupunchu. 0 °C limiteqa manam haykapipas waqanmanchu. Chayraykum 3 °C-pi willanchik.",
  "Qué hacer cuando suena": "Waqaptin imata ruwana",
  "En cada comunidad se sabe qué hacer. Tapar los almácigos y las plantas tiernas con mantas, plástico o paja. Regar la chacra, porque la tierra mojada guarda mejor el calor del día. Prender fogatas que den humo en los bordes.":
    "Sapa comunidadpim ima ruwanata yachanku. Almacigokunata, llullu yurakunatapas mantawan, plasticowan utaq ichuwan qatay. Chakrata parquy, huqu allpa punchawpa quñiyninta aswan allinta waqaychasqanrayku. Chakrapa kantunkunapi qusñiq ninakunata hapichiy.",
  "Ninguna de estas defensas es segura. En una helada fuerte, de varios grados bajo cero, algo se pierde igual. Lo que más protege es tapar, y solo alcanza para una parte pequeña.":
    "Kay amachaykunamanta manam mayqinpas segurochu. Sinchi qasapiqa, 0 °C-manta achka grado urapi, imallapas chinkanpunim. Aswan amachaqqa qataymi, uchuy partellapaqtaqmi aypan.",
  "Decidan en familia, antes de la noche, qué se va a cuidar primero. Y si hay que prender fuego, que lo haga una persona adulta.":
    "Ayllupi rimanakuychik, manaraq tutayachkaptin, imata ñawpaqta waqaychanaykichikpaq. Ninata hapichina kaptinqa, kuraq runa ruwachun.",
  "Qué necesitas": "Imakunatam munanki",
  "Un Arduino Uno con su cable USB, un sensor LM35, un zumbador pasivo, un LED rojo, una resistencia de 220 Ω, una protoboard y cables. Para llegar a las plantas hace falta un cable de tres hilos de 3 a 5 metros.":
    "Huk Arduino Uno USB cablenpiwan, huk LM35 sensor, huk pasivo zumbador, huk puka LED, 220 Ω resistencia, huk protoboard, cablekuna. Yurakunakama chayanapaqmi 3 metromanta 5 metrokama kimsa hiloyuq cable munakun.",
  "Si no consigues el LM35, sirve un TMP36. Ese sí mide bajo cero, pero la cuenta cambia: grados = lectura × 500 / 1023 − 50. El DHT11 de Temperatura y humedad no conviene aquí: solo marca grados enteros y se equivoca hasta en 2 °C.":
    "LM35-ta mana tarispaqa, TMP36-pas allinmi. Chayqa 0 °C-manta uraytapas tupunmi, ichaqa yupaymi tikrakun: grados = lectura × 500 / 1023 − 50. Temperatura, humedad yachanapi DHT11-qa manam kaypaq allinchu: entero gradokunallatam rikuchin, 2 °C-kamataqmi pantan.",
  "El cable largo puede ser cable de teléfono o de red que ya no se use. Pide ayuda a una persona adulta para cortarlo y pelarlo.":
    "Suni cableqa manaña llamkachisqa telefonopa utaq redpa cablenmi kanman. Kuchunapaq lluchunapaqpas kuraq runata yanapasunaykipaq mañakuy.",
  "Pasos de armado": "Huñunapaq ruwaykuna",
  "1. Con el Arduino desconectado, une el pin 5V con la línea roja de la protoboard y un pin GND con la línea azul.":
    "1. Arduino mana tinkisqa kachkaptin, 5V pinta protoboardpa puka siqinwan tinkiy, huk GND pintañataq anqas siqiwan.",
  "2. Pon el LM35 en las filas 1, 2 y 3, con la cara plana hacia ti. La pata izquierda (fila 1) va a la línea roja. La del medio (fila 2) va al pin A0. La derecha (fila 3) va a la línea azul.":
    "2. LM35-ta 1, 2, 3 sinrukunapi churay, pampa uyan qamman qawachkaptin. Lluqi chakinmi (1 sinru) puka siqiman rin. Chawpi kaqmi (2 sinru) A0 pinman rin. Alliq kaqmi (3 sinru) anqas siqiman rin.",
  "3. Pon el LED con la pata larga en la fila 10 y la pata corta en la fila 11. La resistencia de 220 Ω va de la fila 8 a la fila 10. Un cable une el pin 13 con la fila 8 y otro une la fila 11 con la línea azul.":
    "3. LED-ta churay: suni chakinta 10 sinrupi, uchuy chakintañataq 11 sinrupi. 220 Ω resistenciam 8 sinrumanta 10 sinruman rin. Huk cablem 13 pinta 8 sinruwan tinkin, huknintaq 11 sinruta anqas siqiwan.",
  "4. Pon el zumbador con la pata marcada con + en la fila 15 y la otra en la fila 18. Un cable une el pin 8 con la fila 15 y otro une la fila 18 con la línea azul.":
    "4. Zumbadorta churay: + nisqawan señalasqa chakinta 15 sinrupi, huknintañataq 18 sinrupi. Huk cablem 8 pinta 15 sinruwan tinkin, huknintaq 18 sinruta anqas siqiwan.",
  "5. Revisa cada cable con el dedo, uno por uno. Recién entonces conecta el USB.":
    "5. Sapa cableta rukanaykiwan huk-hukmanta qawapay. Chaymantaraq USB-ta tinkiy.",
  "6. Toca el LM35 a los pocos segundos. Si quema, está al revés: desconecta el USB en seguida y gíralo.":
    "6. Pisi segundokunamanta LM35-ta llamiy. Rupaptinqa, tikrasqam kachkan: chaylla USB-ta hurquy, hinaspa LM35-ta tikray.",
  "El programa, línea por línea": "Programa, siqi-siqimanta",
  "Arriba de todo va bool alarma = false; Es una cajita de memoria que recuerda si la alarma está encendida. Empieza apagada.":
    "Llapanpa hawanpim rin bool alarma = false; Memoria cajacham, alarma hapisqa kasqanta yuyaq. Wañusqam qallarin.",
  "Después va void setup() { pinMode(13, OUTPUT); } Se hace una sola vez: prepara el pin 13 como salida para el LED. Las líneas que siguen van dentro de void loop() { }, en este orden.":
    "Chaymantam rin void setup() { pinMode(13, OUTPUT); } Huk kutillatam ruwakun: 13 pinta LED-paq lluqsinata hina allichan. Qatiq siqikunaqa void loop() { } ukupim rin, kay ordenpi.",
  "int lectura = analogRead(A0); Lee el sensor, como viste en Lee un sensor. Entrega un número de 0 a 1023.":
    "int lectura = analogRead(A0); Sensorta qawan, Sensorta qaway yachanapi qawasqaykiman hina. 0-manta 1023-kama yupaytam qun.",
  "float grados = lectura * 500.0 / 1023; Convierte la lectura en grados. El pin mide hasta 5 V, que son 5000 milivoltios, y el sensor da 10 milivoltios por grado: por eso aparece el 500.":
    "float grados = lectura * 500.0 / 1023; Tupusqanta gradokunaman tikran. Pinqa 5 V-kamam tupun, chayqa 5000 milivoltiom, sensorñataq sapa gradopaq 10 milivoltiota qun: chayraykum 500 rikurin.",
  "if (grados < 3) alarma = true; Si hace menos de 3 °C, la alarma se enciende.":
    "if (grados < 3) alarma = true; 3 °C-manta aswan pisi kaptinqa, alarma hapin.",
  "if (grados > 4) alarma = false; Se apaga recién cuando pasa de 4 °C. Entre 3 y 4 °C se queda como estaba.":
    "if (grados > 4) alarma = false; 4 °C-ta pasaptinraqmi wañun. 3 °C-manta 4 °C-kamaqa imayna kasqanpim qipan.",
  "digitalWrite(13, alarma); El LED copia a la alarma: encendido o apagado.":
    "digitalWrite(13, alarma); LED-qa alarmata qatipan: hapisqa utaq wañusqa.",
  "if (alarma) tone(8, 2000, 300); Si hay alarma, el zumbador da un pitido agudo de 300 milisegundos. La orden tone la verás a fondo en Sonidos y pantallas.":
    "if (alarma) tone(8, 2000, 300); Alarma kaptinqa, zumbadormi 300 milisegundokama llañu pitidota qun. tone kamachiytaqa Uyarikuqkuna, pantallakuna yachanapim allinta qawanki.",
  "delay(1000); Espera un segundo y vuelve a medir. Así la alarma pita una vez por segundo.":
    "delay(1000); Huk segundota suyan, hinaspa huktawan tupun. Chaynapim alarma sapa segundo huk kutita pitin.",
  "Por qué dos límites": "Imanasqataq iskay limite",
  "Cada paso de analogRead vale casi medio grado. Además el aire se mueve y el sensor tiembla un poco. Cerca del límite la medida baila: 2,9, luego 3,4, luego 2,9 otra vez.":
    "analogRead-pa sapa pason yaqa kuskan gradom. Chaymantapas wayra kuyun, sensorpas asllata katatatan. Limitepa hichpanpiqa tupu tusunmi: 2,9, chaymanta 3,4, chaymanta huktawan 2,9.",
  "Con un solo límite la alarma sonaría, callaría y volvería a sonar. Nadie sabría si creerle.":
    "Huk limitellawanqa alarma waqanman, upallanman, huktawan waqanman. Manam pipas yachanmanchu iñinanta icha manachus.",
  "Con dos límites enciende bajo 3 °C y se apaga recién sobre 4 °C. Es la misma histéresis del fitotoldo inteligente. Pruébalo en el simulador con «Un límite» y «Dos límites».":
    "Iskay limitewanqa 3 °C-manta urapim hapin, 4 °C-manta hawapiraqmi wañun. Yachaysapa fitotoldopa kikin histeresisninmi. Simuladorpi pruebay «Huk limite» nisqawan, «Iskay limite» nisqawan.",
  "Cómo probarla": "Imaynatam pruebana",
  "No hace falta esperar una helada. Cambia por un rato el 3 por un 20 y el 4 por un 21, y carga el programa. Dentro de casa casi siempre hace menos de 20 °C, así que la alarma debe sonar. Si el día está caluroso y no suena, prueba al atardecer.":
    "Manam qasata suyanachu. Huk ratullapaq 3-ta 20-wan, 4-ta 21-wan tikray, hinaspa programata Arduinoman kachay. Wasi ukupiqa yaqa sapa kutim 20 °C-manta aswan pisi, chayraykum alarma waqanan. Punchaw rupay kaptin mana waqaptinqa, inti yaykuyta pruebay.",
  "Ahora aprieta el sensor entre dos dedos. Tu mano lo calienta por encima de 21 °C y la alarma debe callar. Si pasa eso, todo el circuito funciona.":
    "Kunanñataq sensorta iskay rukanaykiwan ñitiy. Makiykim 21 °C-manta hawaman quñichin, alarmañataq upallanan. Chayna kaptinqa, llapan circuitom llamkan.",
  "Para ver los grados, añade Serial.println(grados); como aprendiste en Guardar y enviar datos. Compara con un termómetro si hay uno en la posta o en el colegio.":
    "Gradokunata qawanapaqqa Serial.println(grados); nisqata yapay, Willakuykunata waqaychay, kachay yachanapi yachakusqaykiman hina. Postapi utaq colegiopi termometro kaptinqa, chaywan tupachiy.",
  "Al terminar, vuelve a poner 3 y 4 y carga el programa otra vez. Una alarma que se quedó en 20 °C sonaría todas las noches.":
    "Tukuspaqa huktawan 3-ta 4-tawan churay, hinaspa programata huktawan kachay. 20 °C-pi qipaq alarmaqa sapa tutam waqanman.",
  "Llévala a la chacra": "Chakraman apay",
  "El Arduino y el zumbador se quedan dentro de la casa, cerca de donde duermes, en un táper con tapa. Solo el sensor sale, al final del cable largo.":
    "Arduinowan zumbadorwanqa wasi ukupim qipanku, puñunaykipa hichpanpi, kirpanayuq taperpi. Sensorllam lluqsin, suni cablepa puntanpi.",
  "Pon el sensor a la altura de las plantas y en la parte más baja de la chacra. El aire frío pesa más y se junta en las hondonadas: ahí hiela primero.":
    "Sensorta yurakunapa sayayninpi churay, chakrapa aswan uray partenpi. Chiri wayraqa aswan llasam, pukrukunapitaqmi huñukun: chaypim ñawpaqta qasan.",
  "Cubre las tres patas del sensor con cinta aislante o silicona para que el rocío no las junte. Encima ponle un techito pequeño, como media botella de plástico, y amarra el cable a una estaca.":
    "Sensorpa kimsan chakinta cinta aislantewan utaq siliconawan qatay, sulla mana tinkinanpaq. Hawanpi uchuy qatachata churay, kuskan plastico botellata hina, cabletañataq huk estacaman watay.",
  "Con un cable de más de 5 metros la medida baila más. Si te pasa, acerca el Arduino a la ventana.":
    "5 metromanta aswan suni cablewanqa tupu aswantam tusun. Chayna kaptinqa, Arduinota ventanaman asuykachiy.",
  "Usa solo el USB. Algunas baterías externas se apagan solas cuando el circuito gasta poco: pruébala una noche entera antes de confiar en ella.":
    "USB-llata llamkachiy. Wakin bateria externakunaqa kikillankum wañunku, circuito pisillata gastaptin: manaraq hapipakuchkaspa huk tukuy tuta pruebay.",
  "Si no funciona": "Mana llamkaptinqa",
  "Suena todo el tiempo: el sensor está suelto o el cable largo se cortó. Un pin A0 al aire lee números al azar. También revisa que no hayas dejado los límites de prueba.":
    "Tukuy tiempo waqan: sensorqa kacharisqam kachkan, utaq suni cablem pitikurun. Mana imamanpas tinkisqa A0 pinqa yanqa yupaykunatam qawan. Qawapaytaq: ama prueba limitekuna qipachunchu.",
  "Nunca suena: revisa que el zumbador esté en el pin 8 y con la pata + hacia el pin. Recuerda que con un límite de 2 °C o menos el LM35 no llega a avisar.":
    "Mana haykapipas waqan: qawapay, zumbador 8 pinpi kachun, + chakinpas pin lawman kachun. Yuyariy: 2 °C utaq aswan pisi limitewanqa LM35 manam willayta atinchu.",
  "Marca más de 100 °C o el sensor quema: está al revés. Desconecta y gíralo.":
    "100 °C-manta aswanta rikuchin utaq sensor rupan: tikrasqam kachkan. Hurquy, hinaspa tikray.",
  "El zumbador apenas se oye: es pequeño. Ponlo cerca de la cama o dentro de un vaso, que hace de bocina.":
    "Zumbadorqa pisillatam uyarikun: uchuymi. Puñunapa hichpanpi churay, utaq huk vaso ukupi: vasom bocina hina yanapan.",
  "¿Por qué la alarma avisa a 3 °C y no a 0 °C?":
    "¿Imanasqataq alarma 3 °C-pi willan, manataq 0 °C-pichu?",
  "Porque a 3 °C el zumbador suena más fuerte":
    "3 °C-pi zumbador aswan sinchita waqasqanrayku",
  "Porque así queda tiempo para proteger las plantas, y porque este sensor no mide menos de 2 °C":
    "Chaynapi yurakunata amachanapaq tiempo kasqanrayku, kay sensorpas 2 °C-manta urayta mana tupusqanrayku",
  "Porque el Arduino no conoce el número 0":
    "Arduino 0 yupayta mana riqsisqanrayku",
  "Tapar o regar toma tiempo, las hojas se enfrían más que el aire y el LM35 de este circuito no baja de unos 2 °C. Un aviso a 0 °C llegaría tarde, o no llegaría.":
    "Qataypas parquypas tiempotam munan, rapikunapas wayramanta aswantam chiriyan, kay circuitopa LM35-ninpas manam yaqa 2 °C-manta uraykunchu. 0 °C-pi willakuyqa tardeñam chayanman, utaq manam chayanmanchu.",
  "analogRead(A0) entrega una lectura de 20. ¿Cuántos grados marca el sensor?":
    "analogRead(A0)-mi 20 tuputa qun. ¿Hayka gradotataq sensor rikuchin?",
  "Unos 10 °C": "Yaqa 10 °C",
  "20 °C": "20 °C",
  "Unos 2 °C": "Yaqa 2 °C",
  "20 × 500 / 1023 da casi 10. Cada paso de la lectura vale cerca de medio grado.":
    "20 × 500 / 1023 yaqa 10-mi. Tupupa sapa pason yaqa kuskan gradom.",
  "¿Para qué sirve el segundo límite, el de 4 °C?":
    "¿Imapaqtaq iskay kaq limite, 4 °C kaq, allin?",
  "Para que el sensor mida más rápido": "Sensor aswan utqaylla tupunanpaq",
  "Para que la alarma suene más fuerte": "Alarma aswan sinchita waqananpaq",
  "Para que la alarma no se encienda y se apague a cada rato cuando la medida baila":
    "Tupu tusuptin alarma mana sapa ratu hapinanpaq wañunanpaq",
  "La alarma enciende bajo 3 °C y se apaga recién sobre 4 °C. Entre los dos números se queda como estaba.":
    "Alarmaqa 3 °C-manta urapim hapin, 4 °C-manta hawapiraqmi wañun. Iskaynin yupaypa chawpinpiqa imayna kasqanpim qipan.",
  "¿En qué noches hay más peligro de helada?":
    "¿Mayqin tutakunapitaq qasa aswan manchakuypaq?",
  "En las noches nubladas y con lluvia": "Puyusqa, parayuq tutakunapi",
  "En las noches despejadas y sin viento": "Chuya, mana wayrayuq tutakunapi",
  "En las noches con mucho viento": "Sinchi wayrayuq tutakunapi",
  "Las nubes abrigan como una manta y el viento mezcla el aire. Con cielo limpio y aire quieto, el calor de la tierra se escapa hacia arriba.":
    "Puyukunaqa manta hinam qatanku, sinchi wayrañataq quñi wayrata chiri wayrawan chaqrun. Chuya cielowan, mana kuyuq wayrawanqa allpapa quñiyninmi hawaman ayqin.",

  // —— Lección: contador de alpacas ——
  "Proyecto: contador de alpacas": "Proyecto: alpaca yupaq",
  "¿Volvieron todas al corral?": "¿Llapankuchu kanchaman kutimurqaku?",
  "Al atardecer el rebaño vuelve de los pastos y entra al corral. ¿Volvieron todas? Quien pastorea las conoce una por una, pero contar cuarenta alpacas que caminan juntas no es fácil. En este proyecto la puerta ayuda: una barrera de luz siente cada animal que pasa y una pantalla muestra la cuenta.":
    "Inti yaykuytam uywakuna michinamanta kutimuspa kanchaman yaykunku. ¿Llapankuchu kutimurqaku? Michiqqa sapakamatam riqsin, ichaqa kuska puriq tawa chunka alpacata yupayqa sasam. Kay proyectopiqa punkum yanapan: kanchay harkaymi sapa pasaq uywata musyan, pantallañataqmi yupasqanta rikuchin.",
  "Suelta alpacas y compara la pantalla con las que entraron de verdad. Después cambia el programa y prueba otra vez con una sola, con dos pegadas y con un rebaño.":
    "Alpacakunata kachariy, hinaspa pantallata chiqapta yaykuqkunawan tupachiy. Chaymanta programata tikray, huktawan pruebay: huk alpacallawan, kuskalla iskaywan, achka alpacawan.",
  "Un LED alumbra a un LDR: cada animal que pasa corta la luz":
    "Huk LED-mi LDR-ta kanchan: sapa pasaq uywam kanchayta pitin",
  "El programa suma solo en el cambio de claro a oscuro":
    "Programaqa kanchaymanta tutayayman tikrakuptillanmi yapan",
  "Una pantalla LCD muestra la cuenta y un botón la vuelve a cero":
    "LCD pantallam yupasqanta rikuchin, botonñataq 0-man kutichin",
  "Con el programa «Si está oscuro», suelta una alpaca y descubre el error: la pantalla cuenta más de las que entraron.":
    "«Tutayaq kaptin» programawan huk alpacata kachariy, hinaspa pantayta tariy: pantallaqa yaykuqkunamanta aswantam yupan.",
  "Pulsa «Una alpaca» y compara el número de la pantalla con «Entraron de verdad».":
    "«Huk alpaca» nisqata ñitiy, hinaspa pantallapa yupayninta «Chiqapta yaykuqkuna» nisqawan tupachiy.",
  "Arregla el programa: haz entrar 5 alpacas o más y que la pantalla diga el número exacto.":
    "Programata allichay: 5 alpacata utaq aswanta yaykuchiy, pantallapas chiqap yupayta nichun.",
  "Elige «Solo en el cambio» y pulsa «Rebaño de 5». Espera a que entre la última.":
    "«Tikrakuptillan» nisqata akllay, hinaspa «5 alpaca» nisqata ñitiy. Qipa kaq yaykunankama suyay.",
  "Engaña a la barrera: con el programa bueno, logra que la pantalla cuente menos alpacas de las que entraron.":
    "Kanchay harkayta pantachiy: allin programawan, pantalla yaykuqkunamanta aswan pisi alpacata yupananta ruway.",
  "Con «Solo en el cambio», pulsa «Dos pegadas». Entre las dos la luz no vuelve a pasar.":
    "«Tikrakuptillan» nisqawan «Iskay kuskalla» nisqata ñitiy. Iskayninpa chawpinpiqa kanchay manam huktawan pasanchu.",
  "Deja ciego al contador: que pasen 3 alpacas o más y la pantalla siga en 0.":
    "Yupaqta ñawsayachiy: 3 alpaca utaq aswan pasachun, pantallañataq 0-llapi qipachun.",
  "Baja el «Límite de oscuro» hasta 100. Con una alpaca delante el sensor marca unos 150, y eso no es menos que 100.":
    "«Tutayaq limite» nisqata 100-kama uraykachiy. Alpaca ñawpaqninpi kaptinqa sensor yaqa 150-tam rikuchin, chayqa manam 100-manta aswan pisichu.",
  "El cerebro. Mira el sensor de luz muchas veces por segundo y suma uno cada vez que la luz se corta.":
    "Ñutqu. Sapa segundopim kanchay sensorta achka kutita qawan, kanchay sapa pitikuptintaq hukta yapan.",
  "Sensor de luz (LDR)": "Kanchay sensor (LDR)",
  "El ojo de la barrera. Va en un poste de la puerta, dentro de un tubito negro que apunta a la luz del otro poste.":
    "Kanchay harkaypa ñawin. Punkupa huk postenpim rin, yana tubocha ukupi; chay tubochaqa huknin postepa kanchaynintam qawan.",
  "LED de la barrera": "Kanchay harkaypa LED-nin",
  "La luz que mira el sensor. Siempre está encendida. En la mesa basta un LED común. Para una puerta ancha hace falta un LED de alto brillo o una linterna.":
    "Sensorpa qawasqan kanchay. Sapa kutim hapisqa kachkan. Mesapiqa comun LED-lla aypan. Hatun punkupaqqa sinchi kanchaq LED utaq linterna munakun.",
  "Resistencias: dos de 10 kΩ y una de 220 Ω":
    "Resistenciakuna: 10 kΩ iskay, 220 Ω huk",
  "Una de 10 kΩ forma el divisor con el LDR y la otra acompaña al botón. La de 220 Ω protege al LED.":
    "10 kΩ huk kaqmi LDR-wan voltaje rakiqta ruwan, hukninñataq botonta yanapan. 220 Ω kaqmi LED-ta waqaychan.",
  "Pantalla LCD 16×2 con adaptador I2C":
    "LCD 16×2 pantalla, I2C adaptadorniyuq",
  "Muestra la cuenta. Con el adaptador I2C soldado atrás solo necesita cuatro cables. Sin adaptador pide doce cables y un potenciómetro.":
    "Yupasqanta rikuchin. Qipanpi soldasqa I2C adaptadorwanqa tawa cablellatam munan. Mana adaptadorniyuqñataq chunka iskayniyuq cableta huk potenciometrotawan mañan.",
  Botón: "Boton",
  "Vuelve la cuenta a cero antes de que llegue el rebaño. Se conecta igual que en Pulsa un botón.":
    "Yupayta 0-man kutichin, uywakuna manaraq chayamuchkaptin. Botonta ñitiy yachanapi hinallam tinkikun.",
  "Para armar sin soldar. Además hacen falta dos cables largos de dos hilos, uno para cada poste de la puerta.":
    "Mana soldaspa huñunapaq. Chaymantapas iskay hiloyuq iskay suni cablem munakun, punkupa sapa postenpaq huk.",
  "Un contador para la puerta del corral. En un poste va una luz y en el otro un sensor que la mira. Cada animal que entra corta la luz por un momento, y el Arduino suma uno.":
    "Kanchapa punkunpaq yupaq. Huk postepim kanchay rin, hukninpiñataq chayta qawaq sensor. Sapa yaykuq uywam huk ratulla kanchayta pitin, Arduinoñataq hukta yapan.",
  "Una pantalla muestra la cuenta. Un botón la vuelve a cero antes de que llegue el rebaño.":
    "Pantallam yupasqanta rikuchin. Botonmi 0-man kutichin, uywakuna manaraq chayamuchkaptin.",
  "El contador no conoce a las alpacas: no sabe cuál es la Chaska ni cuál acaba de parir. Eso lo sabe quien las cuida. Lo que da es un número rápido. Si dice 38 y son 40, ya sabes que hay que salir a buscar antes de que oscurezca.":
    "Yupaqqa manam alpacakunata riqsinchu: manam yachanchu mayqin Chaska kasqanta, mayqin chayraq wachasqantapas. Chaytaqa uywaqninmi yachan. Yupaqqa utqaylla yupaytam qun. 38 niptin, 40 kaptinkuñataq, yachankiñam: manaraq tutayachkaptin maskaq lluqsina.",
  "Cómo funciona la barrera de luz": "Imaynam kanchay harkay llamkan",
  "El sensor es un LDR, la resistencia que cambia con la luz. Junto con una resistencia de 10 kΩ forma un divisor, como viste en El divisor de voltaje y en Luz y distancia.":
    "Sensorqa LDR-mi, kanchaywan tikrakuq resistencia. 10 kΩ resistenciawan kuskam voltaje rakiqta ruwan, Voltaje rakiq yachanapi, Kanchay, karu kay yachanapipas qawasqaykiman hina.",
  "Aquí el LDR va hacia los 5 V y la resistencia fija hacia GND. Conectado así, más luz da un número más alto en A0.":
    "Kaypiqa LDR-mi 5 V lawman rin, mana tikrakuq resistenciañataq GND lawman. Chayna tinkisqaqa, aswan kanchaymi A0-pi aswan hatun yupayta qun.",
  "Con la luz del LED llegando al sensor, analogRead entrega un número alto, por ejemplo 800. Cuando un animal se pone en medio, baja a unos 150. El programa llama oscuro a todo lo que esté por debajo de un límite, por ejemplo 400.":
    "LED-pa kanchaynin sensorman chayaptinqa, analogRead hatun yupaytam qun, qawarichiypaq 800. Uywa chawpipi sayaptinñataq yaqa 150-man uraykun. Programaqa huk limitemanta urapi llapa kaqtam oscuro nin, qawarichiypaq 400-manta urapi.",
  "Contar una sola vez": "Huk kutillata yupay",
  "Parece fácil: si está oscuro, suma uno. Pero el loop se repite miles de veces por segundo y una alpaca tarda uno o dos segundos en pasar. El Arduino sumaría muchísimas veces por cada animal.":
    "Facilmanmi rikchakun: tutayaq kaptinqa hukta yapay. Ichaqa loop()-qa sapa segundopim waranqa-waranqa kutita kutipakun, alpacañataq huk utaq iskay segundopim pasan. Arduinoqa sapa uywapaq nisyu achka kutitam yapanman.",
  "La solución es sumar solo en el cambio: cuando ahora está oscuro y en la vuelta anterior estaba claro. Para eso el programa guarda en la variable antes lo que vio la última vez.":
    "Allichanapaqqa tikrakuptillanmi yapana: kunan tutayaq kaptin, ñawpaq muyuypiñataq kanchay kaptin. Chaypaqmi programaqa qipa kuti rikusqanta antes variablepi waqaychan.",
  "Es la misma idea del programa Interruptor de Pulsa un botón: lo que importa es el instante en que algo cambia. En el simulador puedes ver los dos programas, el que cuenta mal y el que cuenta bien.":
    "Botonta ñitiy yachanapi Interruptor programapa kikin yuyayninmi: imapas tikrakusqan ratum aswan chaniyuq. Simuladorpim iskaynin programata qawayta atinki: mana allinta yupaqta, allinta yupaqtapas.",
  "Un Arduino Uno con su cable USB, un LDR, un LED, dos resistencias de 10 kΩ, una de 220 Ω, una pantalla LCD de 16×2 con adaptador I2C, un botón, una protoboard y cables.":
    "Huk Arduino Uno USB cablenpiwan, huk LDR, huk LED, 10 kΩ iskay resistencia, 220 Ω huk resistencia, I2C adaptadorniyuq LCD 16×2 pantalla, huk boton, huk protoboard, cablekuna.",
  "Si no tienes pantalla, puedes empezar sin ella. Usa Serial.println(cuenta) y mira el número en la computadora, como en Guardar y enviar datos.":
    "Pantalla mana kapusuptiykiqa, mana chaywanpas qallariyta atinki. Serial.println(cuenta) nisqata llamkachiy, hinaspa yupayta computadorapi qaway, Willakuykunata waqaychay, kachay yachanapi hina.",
  "Para la puerta de verdad necesitas dos cables largos de dos hilos y un tubito negro de unos 5 cm para el LDR. Sirve un pedazo de manguera negra o una cartulina negra enrollada.":
    "Chiqap punkupaqqa iskay hiloyuq iskay suni cabletam munanki, LDR-paqñataq yaqa 5 cm yana tubochata. Yana manguerapa pedazon utaq maytusqa yana cartulinapas allinmi.",
  "2. Pon el LDR con una pata en la fila 5 y la otra en la fila 8. Un cable une la fila 5 con la línea roja. Una resistencia de 10 kΩ va de la fila 8 a la línea azul. Otro cable une la fila 8 con el pin A0.":
    "2. LDR-ta churay: huk chakinta 5 sinrupi, huknintañataq 8 sinrupi. Huk cablem 5 sinruta puka siqiwan tinkin. 10 kΩ resistenciam 8 sinrumanta anqas siqiman rin. Huk cablepas 8 sinrutam A0 pinwan tinkin.",
  "3. Pon el LED con la pata larga en la fila 14 y la corta en la fila 15. La resistencia de 220 Ω va de la línea roja a la fila 14. Un cable une la fila 15 con la línea azul. Este LED no usa ningún pin: queda siempre encendido.":
    "3. LED-ta churay: suni chakinta 14 sinrupi, uchuy chakintañataq 15 sinrupi. 220 Ω resistenciam puka siqimanta 14 sinruman rin. Huk cablem 15 sinruta anqas siqiwan tinkin. Kay LED-qa manam mayqin pintapas llamkachinchu: sapa kutim hapisqa qipan.",
  "4. Pon el botón sobre el canal del centro, en las filas 20 y 22. Un cable une la fila 20 con la línea roja y otro une la fila 22 con el pin 2. La otra resistencia de 10 kΩ va de la fila 22 a la línea azul.":
    "4. Botonta chawpi canalpa hawanpi churay, 20 hinaspa 22 sinrukunapi. Huk cablem 20 sinruta puka siqiwan tinkin, huknintaq 22 sinruta 2 pinwan. Huknin 10 kΩ resistenciam 22 sinrumanta anqas siqiman rin.",
  "5. Conecta la pantalla con cuatro cables: GND a GND, VCC a 5V, SDA al pin A4 y SCL al pin A5.":
    "5. Pantallata tawa cablewan tinkiy: GND-ta GND-man, VCC-ta 5V-man, SDA-ta A4 pinman, SCL-ta A5 pinman.",
  "6. Dobla las patas del LED y del LDR para que se miren de frente, a unos 5 cm. Revisa todo y conecta el USB.":
    "6. LED-pa LDR-pa chakinkunata qiwiy, yaqa 5 cm-pi chimpapura qawanakunankupaq. Llapanta qawapay, hinaspa USB-ta tinkiy.",
  "Antes de empezar instala la biblioteca LiquidCrystal I2C desde el menú Programa, Incluir biblioteca, Administrar bibliotecas. La pantalla LCD la verás con calma en Sonidos y pantallas. Aquí solo usas tres órdenes.":
    "Manaraq qallarichkaspa LiquidCrystal I2C bibliotecata churay, kay menumanta: Programa, Incluir biblioteca, Administrar bibliotecas. LCD pantallataqa Uyarikuqkuna, pantallakuna yachanapim allillamanta qawanki. Kaypiqa kimsa kamachiyllatam llamkachinki.",
  "#include <LiquidCrystal_I2C.h> y LiquidCrystal_I2C lcd(0x27, 16, 2); Las dos primeras líneas presentan la pantalla: su dirección y su tamaño, 16 letras en 2 filas.":
    "#include <LiquidCrystal_I2C.h> hinaspa LiquidCrystal_I2C lcd(0x27, 16, 2); Ñawpaq iskay siqikunam pantallata riqsichin: direccionninta, sayaynintapas, 16 letrayuq 2 sinruta.",
  "int cuenta = 0; y bool antes = false; Dos cajitas de memoria. Una guarda cuántos animales van. La otra recuerda si en la vuelta anterior estaba oscuro.":
    "int cuenta = 0; hinaspa bool antes = false; Iskay memoria cajacha. Hukninmi hayka uywa pasasqanta waqaychan. Hukninñataqmi yuyan ñawpaq muyuypi tutayaq kasqanta.",
  "void setup() { lcd.init(); lcd.backlight(); } Se hace una sola vez: despierta la pantalla y enciende su luz. Las líneas que siguen van dentro de void loop() { }, en este orden.":
    "void setup() { lcd.init(); lcd.backlight(); } Huk kutillatam ruwakun: pantallata rikchachin, kanchaynintapas hapichin. Qatiq siqikunaqa void loop() { } ukupim rin, kay ordenpi.",
  "int luz = analogRead(A0); Lee el sensor de luz.":
    "int luz = analogRead(A0); Kanchay sensorta qawan.",
  "bool oscuro = luz < 400; Vale verdadero si algo tapa la luz.":
    "bool oscuro = luz < 400; Imapas kanchayta pakaptinqa chiqapmi.",
  "if (oscuro && !antes) cuenta++; Suma uno solo si ahora está oscuro y antes no lo estaba. El signo ! quiere decir «no».":
    "if (oscuro && !antes) cuenta++; Hukta yapan kunan tutayaq kaptillan, ñawpaqtañataq mana tutayaq kaptin. ! signoqa «mana» ninanmi.",
  "antes = oscuro; Guarda lo que vio, para la próxima vuelta.":
    "antes = oscuro; Rikusqanta waqaychan, qatiq muyuypaq.",
  "if (digitalRead(2) == HIGH) cuenta = 0; Si alguien pulsa el botón, la cuenta vuelve a cero.":
    "if (digitalRead(2) == HIGH) cuenta = 0; Pipas botonta ñitiptinqa, yupayqa 0-manmi kutin.",
  'lcd.setCursor(0, 0); y lcd.print("Alpacas: " + String(cuenta) + "  "); Van al comienzo de la primera fila y escriben la cuenta. Los espacios del final borran números viejos.':
    'lcd.setCursor(0, 0); hinaspa lcd.print("Alpacas: " + String(cuenta) + "  "); Ñawpaq sinrupa qallariyninmanmi rinku, hinaspa yupayta qillqanku. Tukuyninpi espaciokunam mawka yupaykunata pichan.',
  "delay(20); Un descanso muy corto. Así un parpadeo de la luz no se cuenta dos veces.":
    "delay(20); Ancha pisi samay. Chaynapim kanchaypa huk chipipiynin mana iskay kutita yupakunchu.",
  "Cómo probarlo": "Imaynatam pruebana",
  "Primero elige tu límite. Añade por un rato estas dos líneas al final del loop: lcd.setCursor(0, 1); y lcd.print(luz); Así la segunda fila muestra lo que lee el sensor.":
    "Ñawpaqta limiteykita akllay. Huk ratullapaq kay iskay siqita loop()-pa tukuyninpi yapay: lcd.setCursor(0, 1); hinaspa lcd.print(luz); Chaynapim iskay kaq sinru sensorpa qawasqanta rikuchin.",
  "Anota el número con la luz llegando y el número con tu mano en medio. El límite debe quedar en la mitad de los dos. Si lees 800 y 150, un límite de 400 o 500 está bien.":
    "Kanchay chayachkaptin yupayta qillqay, makiyki chawpipi kachkaptin yupaytapas. Limiteqa iskayninpa kuskanpim kanan. 800-ta 150-tawan qawaptiykiqa, 400 utaq 500 limitem allin.",
  "Ahora pasa la mano despacio: la cuenta debe subir de uno en uno. Deja la mano quieta en medio: no debe seguir subiendo. Pulsa el botón: vuelve a cero.":
    "Kunanñataq makiykita allillamanta pasachiy: yupayqa huk-hukmantam wichanan. Makiykita chawpipi mana kuyuchispa saqiy: manañam wichananchu. Botonta ñitiy: 0-manmi kutin.",
  "Por último pasa dos dedos juntos y luego separados. Vas a ver con tus propios ojos cuándo la barrera cuenta uno y cuándo cuenta dos.":
    "Tukunapaq iskay rukanaykita kuskallata pasachiy, chaymanta rakisqata. Kikin ñawiykiwanmi qawanki haykap kanchay harkay hukta yupasqanta, haykap iskayta yupasqanta.",
  "Llévalo al corral": "Kanchaman apay",
  "La luz de un LED común solo alcanza unos centímetros. Para una puerta de un metro usa una linterna LED o un LED de alto brillo, bien apuntado al tubito del sensor. No uses punteros láser: dañan los ojos de las personas y de los animales.":
    "Comun LED-pa kanchayninqa pisi centimetrokunallamanmi aypan. Huk metro punkupaqqa LED linternata utaq sinchi kanchaq LED-ta llamkachiy, sensorpa tubochanman allinta qawachispa. Ama laser punterota llamkachiychu: runakunapa uywakunapa ñawintam dañan.",
  "Estrecha la entrada con palos para que las alpacas pasen de una en una. Así también es más fácil mirarlas.":
    "Yaykunata kaspikunawan kichkiyachiy, alpacakuna huk-hukmanta pasanankupaq. Chaynapiqa qawaypas aswan facilmi.",
  "Pon la luz y el sensor a la altura del pecho de las alpacas, a unos 60 cm del suelo. Amarra los cables por detrás de los postes, o mételos en una manguera: a los animales les gusta rascarse y morder.":
    "Kanchayta sensortapas alpacakunapa qasqunpa sayayninpi churay, pampamanta yaqa 60 cm hawapi. Cablekunata postekunapa qipanpi watay, utaq huk manguera ukuman churay: uywakunaqa qaqukuyta kaniytapas munankum.",
  "El Arduino y la pantalla van en un táper con tapa transparente, colgado alto y bajo un techito. Dales energía por el USB con una batería externa. Pide ayuda a una persona adulta para cortar y pelar los cables largos.":
    "Arduinowan pantallawanqa transparente kirpanayuq taperpim rinku, hawapi warkusqa, uchuy qatachapa uranpi. USB-ninta bateria externawan kallpata quy. Suni cablekunata kuchunapaq lluchunapaqpas kuraq runata yanapasunaykipaq mañakuy.",
  "De día el sol alumbra tanto al sensor que la sombra de un animal casi no se nota. Por eso el tubito negro ayuda, y por eso funciona mejor al atardecer: justo cuando vuelve el rebaño.":
    "Punchawqa intim sensorta nisyuta kanchan, chaymi uywapa llantuynin yaqa mana riqsikunchu. Chayraykum yana tubocha yanapan, chayraykutaqmi inti yaykuyta aswan allinta llamkan: uywakuna kutimusqan horallapi.",
  "Lo que el contador no sabe": "Yupaqpa mana yachasqan",
  "Dos alpacas que entran pegadas tapan la luz una sola vez. Para la barrera son un solo animal.":
    "Kuskalla yaykuq iskay alpacaqa huk kutillatam kanchayta pakanku. Kanchay harkaypaqqa huk uywallam.",
  "Una cría pequeña puede pasar por debajo de la luz. Un perro, o tú mismo, cuentan como una alpaca más. Y si una alpaca entra y vuelve a salir, cuenta dos veces.":
    "Uchuy uñaqa kanchaypa urantam pasanman. Allqupas, qam kikiykipas, huk alpaca hinam yupakunkichik. Huk alpaca yaykuspa huktawan lluqsiptinqa, iskay kutitam yupakun.",
  "Por eso el número de la pantalla es una ayuda, no la verdad. Si no coincide con el rebaño, mira y cuenta otra vez. Los ojos de quien pastorea siguen mandando.":
    "Chayraykum pantallapa yupayninqa yanapakuylla, manam chiqap kaqchu. Uywakunawan mana tupaptinqa, qaway, huktawan yupay. Michiqpa ñawinmi kamachichkallanraq.",
  "La pantalla está encendida pero no se ve nada: gira con un desarmador el tornillito azul de atrás hasta que aparezcan las letras. Si sigue vacía, cambia 0x27 por 0x3F en el programa.":
    "Pantallaqa hapisqam kachkan, ichaqa manam imapas rikukunchu: qipanpi anqas tornillochata desarmadorwan muyuchiy, letrakuna rikurinankama. Chusaqllaraq kaptinqa, programapi 0x27-ta 0x3F-wan tikray.",
  "El programa da error en lcd.init(): con algunas bibliotecas esa orden se llama lcd.begin().":
    "Programam lcd.init()-pi errorta qun: wakin bibliotecakunawanqa chay kamachiy lcd.begin() sutiyuqmi.",
  "No cuenta nada: la luz no le llega al sensor o el límite es muy bajo. Mira la lectura en la segunda fila y vuelve a elegir el límite.":
    "Manam imatapas yupanchu: kanchay manam sensorman chayanchu, utaq limite ancha uraymi. Iskay kaq sinrupi tupusqanta qaway, hinaspa limiteta huktawan akllay.",
  "Cuenta de más: el límite quedó muy cerca de una de las dos lecturas, o la luz del sol entra al tubito. Ponlo en la mitad y apunta mejor el sensor.":
    "Nisyuta yupan: limiteqa iskay tupusqanmanta hukninpa ancha hichpanpim qiparun, utaq intipa kanchayninmi tubochaman yaykun. Limiteta kuskanpi churay, sensortapas aswan allinta qawachiy.",
  "La cuenta vuelve a cero sola: falta la resistencia de 10 kΩ del botón. Sin ella el pin 2 queda al aire y lee al azar.":
    "Yupayqa kikillanmi 0-man kutin: botonpa 10 kΩ resistencianmi pisin. Mana chaywanqa 2 pin mana imamanpas tinkisqam qipan, yanqamantataq qawan.",
  "¿Qué le pasa a la lectura de A0 cuando una alpaca cruza la puerta?":
    "¿Imataq A0-pa tupusqanwan pasan, huk alpaca punkunta pasaptin?",
  "Sube, porque la alpaca da calor": "Wichan, alpaca quñita qusqanrayku",
  "Baja, porque su cuerpo tapa la luz que llegaba al LDR":
    "Uraykun, cuerpon LDR-man chayaq kanchayta pakasqanrayku",
  "No cambia": "Manam tikrakunchu",
  "En este circuito más luz da un número más alto. Cuando el animal tapa la luz, la lectura cae por debajo del límite.":
    "Kay circuitopiqa aswan kanchaymi aswan hatun yupayta qun. Uywa kanchayta pakaptinmi, tupusqan limitemanta urayman urman.",
  "Un programa dice if (oscuro) cuenta++; ¿Qué sale mal?":
    "Huk programam nin if (oscuro) cuenta++; ¿Imataq mana allinchu lluqsin?",
  "Suma muchas veces por cada animal, porque el loop se repite mientras la luz sigue tapada":
    "Sapa uywapaq achka kutitam yapan, kanchay pakasqa kanankama loop() kutipakusqanrayku",
  "No suma nunca": "Manam haykapipas yapanchu",
  "Borra la pantalla": "Pantallata pichan",
  "El loop da muchas vueltas mientras el animal pasa, y en cada una vuelve a sumar. Hay que sumar solo en el cambio de claro a oscuro.":
    "Uywa pasanankamam loop() achka kutita muyun, sapa muyuypitaq huktawan yapan. Kanchaymanta tutayayman tikrakuptillanmi yapana.",
  "¿Para qué sirve la variable antes?": "¿Imapaqtaq antes variable allin?",
  "Para guardar el nombre de cada alpaca":
    "Sapa alpacapa sutinta waqaychanapaq",
  "Para que la pantalla brille más": "Pantalla aswanta kanchananpaq",
  "Para recordar si en la vuelta anterior estaba oscuro, y así sumar solo en el cambio":
    "Ñawpaq muyuypi tutayaq kasqanta yuyananpaq, chaynapi tikrakuptillan yapananpaq",
  "Comparando lo de ahora con lo de antes, el programa descubre el instante en que la luz se corta. Solo ahí suma uno.":
    "Kunan kaqta ñawpaq kaqwan tupachispam, programaqa kanchay pitikusqan ratuta tarin. Chayllapim hukta yapan.",
  "Dos alpacas entran pegadas una a la otra. ¿Qué cuenta la barrera?":
    "Iskay alpacam kuskalla, qipan-qipanlla, yaykunku. ¿Haykatataq kanchay harkay yupan?",
  "Dos, siempre": "Iskayta, sapa kuti",
  "Una sola, porque la luz no volvió a pasar entre las dos":
    "Hukllata, iskayninpa chawpinta kanchay mana huktawan pasasqanrayku",
  Ninguna: "Manam mayqintapas",
  "La barrera solo ve luz o sombra. Sin un momento de luz entre los dos animales no puede saber que eran dos.":
    "Kanchay harkayqa kanchayllata utaq llantuyllatam rikun. Iskay uywapa chawpinpi huk ratulla kanchay mana kaptinqa, manam iskay kasqankuta yachayta atinchu.",
};

export default dict;
