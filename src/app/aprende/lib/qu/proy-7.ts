// Proyectos «Estación del clima de la chacra» y «Vigía del reservorio»: lecciones y simuladores, en quechua chanka.
// Traducción hecha por una IA: debe revisarla una persona hablante de quechua ayacuchano.
const dict: Record<string, string> = {
  // ── Lección: estación del clima de la chacra ──
  "Proyecto: estación del clima de la chacra":
    "Proyecto: chakrapa pacha qawanan",
  "El tiempo de tu chacra, día por día": "Chakraykipa pachan, sapa punchaw",
  "¿Lloverá? ¿Helará esta noche? Los mayores lo saben mirando el cielo, el viento y las señas. Tú vas a sumar algo más: los números de tu propia chacra. Con tres sensores y una pantalla armarás una estación que mide la temperatura, la humedad, la luz y la lluvia, y guarda lo que pasó cada día.":
    "¿Paranqachu? ¿Kunan tuta qasanqachu? Kuraq runakunam chayta yachanku cielota, wayrata, señakunatapas qawaspa. Qamñataq huk kaqtawan yapanki: kikin chakraykipa yupayninkunata. Kimsa sensorwan huk pantallawan estacionta huñunki: temperaturata, humedadta, kanchayta, paratapas tupunqa, sapa punchaw ima pasasqantapas waqaychanqa.",
  "Mira pasar una semana en la chacra. Cambia el lugar de la estación y compara lo que marca el sensor con el aire de verdad. Luego toca los días del cuaderno.":
    "Chakrapi huk semana pasasqanta qaway. Estacionpa kasqanta tikray, hinaspa sensorpa rikuchisqanta chiqap wayrawan tinkuchiy. Chaymanta cuadernopa punchawninkunata llamiy.",
  "Tres sensores a la vez: DHT11, LDR y sensor de lluvia":
    "Kimsa sensor kuska: DHT11, LDR, para sensor",
  "Bien ubicada: a la sombra, con aire y lejos de las paredes":
    "Allin churasqa: llantupi, wayrayuq, pirqakunamanta karupi",
  "Un cuaderno de campo con la mínima, la máxima, la lluvia y el sol":
    "Chakra cuaderno: minima, maxima, para, intipas",
  "Deja la estación al sol y encuentra una hora en que el sensor marque 6 °C o más por encima del aire de verdad.":
    "Estacionta intipi saqiy, hinaspa huk horata tariy, sensor chiqap wayramanta 6 °C-ta utaq aswanta rikuchisqanpi.",
  "Compara SENSOR y AIRE cerca del mediodía de un día despejado.":
    "SENSOR-ta WAYRA-tawan tinkuchiy, mana puyuyuq punchawpa chawpi punchawnin hichpapi.",
  "Lleva la estación a la garita y completa una semana entera de medidas.":
    "Estacionta garitaman apay, hinaspa huk semanantinta tupuy.",
  "Elige «Garita»: la semana empieza de nuevo. Espera hasta que termine el domingo.":
    "«Garita» nisqata akllay: semana musuqmanta qallarin. Domingo tukunankama suyay.",
  "Encuentra en el cuaderno un día con helada y tócalo para ver qué pasó.":
    "Cuadernopi qasayuq punchawta tariy, hinaspa llamiy, ima pasasqanta qawanaykipaq.",
  "Busca una mínima de 0°. Con la estación pegada a la pared la helada no aparece.":
    "0° minimata maskay. Estacion pirqaman kaskasqa kaptinqa, qasa manam rikurinchu.",
  "Con la semana completa, toca el día en que llovió más horas.":
    "Semana tukusqaña kaptin, aswan achka hora parasqan punchawta llamiy.",
  "Espera a que termine el domingo y mira la columna «Lluvia».":
    "Domingo tukunanta suyay, hinaspa «Para» columnata qaway.",
  "Arduino Uno": "Arduino Uno",
  "El cerebro. Cada hora lee los tres sensores, compara con lo guardado y actualiza la pantalla.":
    "Ñutqu. Sapa horam kimsa sensorta qawan, waqaychasqawan tinkuchin, pantallatapas musuqyachin.",
  "Sensor DHT11": "DHT11 sensor",
  "Mide la temperatura y la humedad del aire. Va al pin 2. Mide de 0 a 50 °C: no baja de cero.":
    "Wayrapa temperaturanta humedadnintapas tupun. Pin 2-manmi rin. 0-manta 50 °C-kamam tupun: manam 0-manta uraykunchu.",
  "Sensor de lluvia": "Para sensor",
  "Una placa con pistas y un módulo pequeño. Las gotas unen las pistas y el número del pin A1 baja. Dice si llueve, no cuánta agua cae.":
    "Pistayuq placa, uchuy modulonwan. Para sutukunam pistakunata hukllawan, A1 pinpa yupayninpas uraykun. Parasqantam willan, manam hayka yaku urmasqantachu.",
  "Sensor de luz (LDR)": "Kanchay sensor (LDR)",
  "Con una resistencia de 10 kΩ forma un divisor de voltaje en el pin A0. Sirve para contar las horas de sol fuerte.":
    "10 kΩ resistenciawanmi A0 pinpi voltaje rakiqta ruwan. Sinchi inti horakunata yupanapaqmi allin.",
  "Pantalla LCD 16×2": "16×2 LCD pantalla",
  "Muestra las medidas por turnos. Con módulo I2C solo usa cuatro cables: 5V, GND, A4 y A5.":
    "Tupukunata huk-hukmanta rikuchin. I2C modulowanqa tawa cablellatam llamkachin: 5V, GND, A4, A5.",
  "Resistencia de 10 kΩ": "10 kΩ resistencia",
  "La pareja del LDR en el divisor de voltaje.":
    "Voltaje rakiqpi LDR-pa masin.",
  "Protoboard y cables": "Protoboard, cablekuna",
  "Para armar sin soldar. Los cables de los sensores deben alcanzar desde la caja hasta la garita.":
    "Mana soldaspa huñunapaq. Sensorkunapa cablenkunam cajamanta garitakama aypanan.",
  "Garita y caja": "Garita, caja",
  "La garita es una casita blanca con rendijas para el DHT11. La caja cerrada protege al Arduino y a la pantalla.":
    "Garitaqa DHT11-paq yuraq wasicham, wayra pasananpaq rendijayuq. Wichqasqa cajam Arduinota pantallatapas waqaychan.",
  "Qué vas a construir": "Imatam ruwanki",
  "Una estación del clima pequeña. Mide cuatro cosas: temperatura, humedad del aire, luz y lluvia. Una pantalla LCD las muestra por turnos, una después de otra.":
    "Uchuy pacha qawana estacion. Tawa imatam tupun: temperaturata, wayrapa humedadninta, kanchayta, paratapas. LCD pantallam huk-hukmanta rikuchin, huknin qipanta huknin.",
  "Además guarda lo más importante de cada día: la temperatura mínima, la máxima, cuántas horas llovió y cuántas hubo sol fuerte. Eso lo anotarás en un cuaderno de campo.":
    "Chaymantapas sapa punchawpa aswan chaniyuq kaqnintam waqaychan: minima temperaturata, maximata, hayka hora parasqanta, hayka hora sinchi inti kasqantapas. Chaytam chakra cuadernopi qillqanki.",
  "¿Para qué sirve? Para decidir mejor. Con varias semanas de datos verás cuándo empiezan las lluvias, qué noches hiela y en qué rincón de la chacra hace más frío. No reemplaza lo que saben los mayores: lo acompaña.":
    "¿Imapaqtaq allin? Aswan allinta akllanapaq. Achka semanapa willakuyninkunawanmi qawanki haykapi parakuna qallarisqanta, mayqin tutakuna qasasqanta, chakrapa mayqin kuchunpi aswan chiri kasqantapas. Manam kuraq runakunapa yachayninta rantinchu: yanapanmi.",
  Materiales: "Imakunatam munanki",
  "Un Arduino Uno, un sensor DHT11, un sensor de lluvia con su módulo, un LDR, una resistencia de 10 kΩ, una pantalla LCD 16×2 con módulo I2C, protoboard y cables.":
    "Huk Arduino Uno, huk DHT11 sensor, huk para sensor modulonwan, huk LDR, huk 10 kΩ resistencia, I2C moduloyuq 16×2 LCD pantalla, protoboard, cablekuna.",
  "Si no tienes pantalla, igual funciona: verás los datos en la computadora, como en «Guardar y enviar datos». Si no consigues el sensor de lluvia, puedes dibujar pistas con papel de aluminio pegado en un plástico, sin que se toquen.":
    "Mana pantallayuq kaspapas llamkanmi: willakuykunata computadorapi qawanki, «Willakuykunata waqaychay, kachay» yachanapi hina. Para sensorta mana tarispaqa, plasticoman laqasqa aluminio papelwan pistakunata siqiwaq, mana tupanakunankupaq.",
  "Para vivir afuera necesita energía. Un Arduino con pantalla gasta unos 70 mA: seis pilas AA duran poco más de un día. Para muchos días usa un cargador USB portátil o un panel pequeño con batería, como en «Energía solar y baterías». Nunca el enchufe de la pared.":
    "Hawapi kawsananpaqmi kallpata munan. Pantallayuq Arduinoqa yaqa 70 mA-tam gastan: suqta AA pilaqa huk punchawta as aswantawanllam aypan. Achka punchawpaqqa apaykachana USB cargadorta utaq bateriayuq uchuy panelta llamkachiy, «Intipa kallpan, bateriakuna» yachanapi hina. Amapuni pirqapi enchufeta.",
  "Armado paso a paso": "Huk-hukmanta huñuy",
  "1. Lleva el 5V y el GND del Arduino a los dos rieles largos de la protoboard. De ahí tomarán energía todas las piezas.":
    "1. Arduinopa 5V-ninta GND-nintapas protoboardpa iskay suni rielninkunaman apay. Chaymantam llapa piezakuna kallpata hapinqaku.",
  "2. DHT11: la pata + al riel de 5V, la pata − al riel de GND y la pata de datos al pin 2. Es el mismo armado de «Temperatura y humedad».":
    "2. DHT11: + chakinta 5V rielman, − chakinta GND rielman, willakuy chakintañataq pin 2-man. «Temperatura, humedad» yachanapi huñusqayki kikinmi.",
  "3. LDR: una pata al 5V y la otra al pin A0. De ese mismo pin A0 sale la resistencia de 10 kΩ hasta el GND. Así, más luz da un número más alto, como en «Luz y distancia».":
    "3. LDR: huk chakinta 5V-man, huknintañataq A0 pinman. Chay kikin A0 pinmantam 10 kΩ resistencia GND-kama lluqsin. Chaynapim aswan kanchay aswan hatun yupayta qun, «Kanchay, karu kay» yachanapi hina.",
  "4. Sensor de lluvia: la placa de pistas se une con dos cables a su módulo. Del módulo salen VCC al 5V, GND al GND y AO al pin A1.":
    "4. Para sensor: pistayuq placam iskay cablewan modulonman tinkikun. Modulomantam lluqsin VCC 5V-man, GND GND-man, AO-ñataq A1 pinman.",
  "5. Pantalla LCD con módulo I2C: VCC al 5V, GND al GND, SDA al pin A4 y SCL al pin A5.":
    "5. I2C moduloyuq LCD pantalla: VCC 5V-man, GND GND-man, SDA A4 pinman, SCL-ñataq A5 pinman.",
  "6. Revisa todo con el Arduino desconectado. Recién después conecta el cable USB.":
    "6. Arduino mana tinkisqa kachkaptin llapanta qawapay. Chaymantaraq USB cableta tinkiy.",
  "El programa, línea por línea": "Programa, siqi-siqimanta",
  "Arriba del programa van las librerías DHT y LiquidCrystal_I2C, y las variables. Empiezan así: minima = 99 y maxima = -99. Con esos valores, la primera medida siempre los reemplaza.":
    "Programapa hawanpim DHT, LiquidCrystal_I2C libreriakuna, variablekunapas rin. Kaynatam qallarinku: minima = 99, maxima = -99. Chay valorkunawanqa ñawpaq kaq tupum sapa kuti rantin.",
  "t = dht.readTemperature(); pide la temperatura al DHT11. Con dht.readHumidity() se pide la humedad.":
    "t = dht.readTemperature(); DHT11-manta temperaturata mañakun. dht.readHumidity()-wanñataq humedadta mañakunchik.",
  "if (t < minima) minima = t; guarda la temperatura solo si es la más baja del día. La línea siguiente hace lo mismo con la más alta.":
    "if (t < minima) minima = t; temperaturata waqaychan, punchawpa aswan uray kaqnin kaptillan. Qatiq siqim kikinta ruwan aswan hatun kaqwan.",
  "if (analogRead(A1) < 500) horasLluvia++; revisa el sensor de lluvia. Seco da un número alto, cerca de 1023. Mojado da un número bajo. Si está mojado, suma una hora de lluvia.":
    "if (analogRead(A1) < 500) horasLluvia++; para sensorta qawan. Chaki kaspaqa hatun yupaytam qun, 1023 hichpata. Nuyu kaspaqa uchuy yupaytam qun. Nuyu kaptinqa, huk hora parata yapan.",
  "if (analogRead(A0) > 500) horasSol++; hace lo mismo con el LDR: si hay mucha luz, suma una hora de sol.":
    "if (analogRead(A0) > 500) horasSol++; LDR-wan kikinta ruwan: achka kanchay kaptinqa, huk hora intita yapan.",
  "mostrarEnLCD(); es una función que escribes tú. Adentro usa lcd.setCursor y lcd.print, como en «Sonidos y pantallas».":
    "mostrarEnLCD(); qampa qillqasqayki funcionmi. Ukunpim lcd.setCursor-ta lcd.print-tawan llamkachin, «Uyarikuqkuna, pantallakuna» yachanapi hina.",
  "if (++horas == 24) anotarDia(); cuenta las horas. Cuando llegan a 24, anotarDia() envía una línea con Serial.println: mínima, máxima, horas de lluvia y horas de sol. Después deja todo listo para el día siguiente: horas = 0, minima = 99 y maxima = -99.":
    "if (++horas == 24) anotarDia(); horakunata yupan. 24-man chayaptinmi, anotarDia() Serial.println-wan huk siqita kachan: minima, maxima, para horakuna, inti horakuna. Chaymantam qatiq punchawpaq llapanta listota saqin: horas = 0, minima = 99, maxima = -99.",
  "delay(3600000); espera una hora, que son 3 600 000 milisegundos. Con esa espera la pantalla cambia solo una vez por hora. En el simulador rota cada dos segundos para que la veas trabajar. Para lograrlo de verdad se usa millis(), que cuenta el tiempo sin detener el programa. Es un buen reto para después.":
    "delay(3600000); huk horata suyan, chayqa 3 600 000 milisegundom. Chay suyaywanqa pantalla sapa horapi huk kutillatam tikrakun. Simuladorpiqa sapa iskay segundom muyun, llamkasqanta qawanaykipaq. Chiqappi chayta ruwanapaqqa millis()-tam llamkachinku: programata mana sayachispam tiempota yupan. Qipaman allin ruwanam.",
  "Ojo: el Arduino no sabe qué hora es. Cuenta 24 horas desde que lo enciendes. Enciéndelo al atardecer, por ejemplo a las 6 de la tarde. Así cada cuenta incluye la madrugada fría y la tarde siguiente.":
    "¡Paqtataq!: Arduinoqa manam ima hora kasqanta yachanchu. Kanchachisqaykimantapacham 24 horata yupan. Inti yaykuyta kanchachiy, qawarichiypaq chisi 6 horata. Chaynapim sapa yupay chiri achikyayta qatiq chisitapas hapin.",
  "Dónde ponerla: la garita": "Maypim churana: garita",
  "Un termómetro al sol no mide el aire: se mide a sí mismo, calentado por el sol. Pegado a una pared de adobe tampoco sirve, porque la pared guarda el calor del día y lo suelta de noche. Con ese calor prestado, la helada no aparece en tus datos.":
    "Intipi termometroqa manam wayratachu tupun: intipa quñichisqan kikintam tupukun. Adobe pirqaman kaskasqapas manam allinchu, pirqam punchawpa rupayninta waqaychan, tutañataq kacharin. Chay mañasqa rupaywanqa, qasa manam willakuyniykikunapi rikurinchu.",
  "Por eso las estaciones usan una garita: una casita blanca, con rendijas, que da sombra y deja pasar el aire. Ponla a un metro y medio del suelo, sobre pasto o tierra, lejos de paredes y de techos de calamina.":
    "Chayraykum estacionkuna garitata llamkachinku: rendijayuq yuraq wasichata, llantuta quq, wayratapas pasachiq. Pampamanta huk metro kuskanpi churay, qura utaq allpa hawanpi, pirqakunamanta calamina wasi qatakunamantapas karupi.",
  "Puedes hacerla con una caja de madera pintada de blanco con rendijas, o con platos blancos de plástico apilados y separados un dedo entre sí. Adentro va solo el DHT11.":
    "Yuraqwan llimpisqa rendijayuq kullu cajawanmi ruwawaq, utaq yuraq plastico platokunata huknin hawanman huknin churaspa, huk rukana sayayta rakisqata. Ukunpiqa DHT11-llam rin.",
  "El LDR va afuera, mirando al cielo, bajo un pedazo de botella transparente. La placa de lluvia va afuera e inclinada, para que las gotas resbalen y se seque rápido. El Arduino y la pantalla van en una caja cerrada, con los cables saliendo por abajo.":
    "LDR-qa hawapim rin, cielota qawaspa, chuya botella pedazopa ukunpi. Para placaqa hawapim rin, kinrayasqa, para sutukuna lluchkananpaq, utqaylla chakinanpaqpas. Arduinowan pantallawanqa wichqasqa cajapim rinku, cablekuna uranta lluqsispa.",
  "Probar y arreglar": "Pruebay, allichay",
  "Prueba cada sensor antes de salir. Sopla sobre el DHT11: la humedad debe subir. Tapa el LDR con la mano: el número de luz debe bajar. Moja la placa con un dedo: debe decir que llueve.":
    "Manaraq lluqsichkaspa sapa sensorta pruebay. DHT11-man pukuy: humedad wichananmi. LDR-ta makiykiwan tapay: kanchay yupay uraykunanmi. Placata rukanaykiwan nuyuchiy: parasqantam ninan.",
  "Para probar no esperes una hora. Cambia un momento el delay a 2000 y verás una medida cada dos segundos.":
    "Pruebanapaqqa ama huk horata suyaychu. Huk ratulla delay-ta 2000-man tikray, hinaspa sapa iskay segundo huk tuputa qawanki.",
  "Si la pantalla está encendida pero no se ven letras, gira con cuidado el tornillito azul de atrás: ajusta el contraste. Si sigue en blanco, prueba la dirección 0x3F en lugar de 0x27 en el programa.":
    "Pantalla kanchachkaptin letrakuna mana rikukuptinqa, qipanpi anqas tornillochata allillamanta muyuchiy: contrastetam allichan. Yuraqllaraq kaptinqa, programapi 0x27-pa rantinta 0x3F direccionta pruebay.",
  "Si la temperatura sale como nan, el DHT11 no responde. Revisa su cable de datos y espera dos segundos entre una medida y otra.":
    "Temperatura nan nispa lluqsiptinqa, DHT11 manam kutichinchu. Willakuy cablenta qawapay, huk tupumanta huk tupukama iskay segundota suyay.",
  "El DHT11 no mide bajo cero y se puede equivocar en 2 °C. Cuando marca 0, anota «helada»: pudo hacer más frío. El DHT22 mide hasta −40 °C y se conecta igual, pero cuesta más.":
    "DHT11-qa manam 0-manta urayta tupunchu, 2 °C-pipas pantanmanmi. 0-ta rikuchiptinqa, «qasa» nispa qillqay: aswan chiripas kanmanmi karqa. DHT22-qa −40 °C-kamam tupun, kikillantam tinkikun, ichaqa aswan chaniyuqmi.",
  "Las pistas del sensor de lluvia se gastan si tienen corriente todo el tiempo. Un truco: conecta el VCC del módulo al pin 7 y enciéndelo solo un momento antes de medir.":
    "Para sensorpa pistankunaqa tukuy tiempo corrienteyuq kaspaqa tukukunmi. Huk yachay: modulopa VCC-ninta pin 7-man tinkiy, hinaspa manaraq tupuchkaspa huk ratullata kanchachiy.",
  "El cuaderno de campo": "Chakra cuaderno",
  "Los datos sirven cuando se juntan. Haz una tabla en un cuaderno: fecha, mínima, máxima, horas de lluvia, horas de sol. Agrega una columna más para lo que tú ves: el cielo, el viento, las señas que conocen tus abuelos.":
    "Willakuykunaqa huñusqa kaspam allin. Cuadernopi huk tablata ruway: fecha, minima, maxima, para horakuna, inti horakuna. Qampa qawasqaykipaq huk columnatawan yapay: cielo, wayra, awiluykikunapa riqsisqan señakuna.",
  "Si hay una computadora conectada, anotarDia() le envía los números por el monitor serie. Si no, copia cada tarde lo que dice la pantalla, un poco antes de que la cuenta vuelva a empezar.":
    "Computadora tinkisqa kaptinqa, anotarDia() monitor serienta yupaykunata kachan. Mana kaptinqa, sapa chisi pantallapa nisqanta copiay, yupay manaraq musuqmanta qallarichkaptin.",
  "Después de unas semanas, compara. ¿Las heladas llegaron con cielo limpio y aire seco? ¿Cuántos días seguidos llovió antes de que la tierra quedara lista para sembrar? Lleva tu cuaderno a la familia y decidan juntos.":
    "Iskay kimsa semanamanta tinkuchiy. ¿Qasakuna mana puyuyuq cielowan chaki wayrawanchu chayamurqa? ¿Hayka punchawtaq qatinasta pararqa, allpa tarpunapaq listo kanankama? Cuadernoykita aylluykiman apay, hinaspa kuska akllaychik.",
  "¿Por qué el DHT11 va dentro de una garita blanca con rendijas?":
    "¿Imanasqataq DHT11 rendijayuq yuraq garita ukupi rin?",
  "Para que mida el aire, y no el calor del sol o de una pared":
    "Wayrata tupunanpaq, manam intipa utaq pirqapa rupaynintachu",
  "Para que la pantalla se vea mejor": "Pantalla aswan allin rikukunanpaq",
  "Para que gaste menos pilas": "Aswan pisi pilata gastananpaq",
  "La garita da sombra y deja pasar el aire. Así el sensor marca la temperatura del aire y no la suya.":
    "Garitam llantuta qun, wayratapas pasachin. Chaynapim sensorqa wayrapa temperaturanta rikuchin, manam kikinpatachu.",
  "En la madrugada el DHT11 marcó 0 °C. ¿Qué anotas en el cuaderno?":
    "Achikyaypi DHT11 0 °C-ta rikuchirqa. ¿Imatataq cuadernopi qillqanki?",
  "Que el sensor se malogró": "Sensor waqllisqanta",
  "Que hubo helada: el DHT11 no baja de 0, pudo hacer más frío":
    "Qasa kasqanta: DHT11 manam 0-manta uraykunchu, aswan chiripas kanmanmi karqa",
  "Que hizo exactamente 0 °C": "Chiqap 0 °C kasqanta",
  "El DHT11 solo mide de 0 a 50 °C. Si marca 0, la temperatura real pudo ser de varios grados bajo cero.":
    "DHT11-qa 0-manta 50 °C-kamallam tupun. 0-ta rikuchiptinqa, chiqap temperaturaqa 0-manta achka grado uraypipas kanmanmi karqa.",
  "¿Qué te dice el sensor de lluvia de pistas?":
    "¿Imatataq pistayuq para sensor willasunki?",
  "Cuántos litros de agua cayeron": "Hayka litro yaku urmasqanta",
  "Si lloverá mañana": "Paqarin paranqachus icha manachus",
  "Si está mojado o seco: por eso contamos horas de lluvia":
    "Nuyuchus chakichus kasqanta: chayraykum para horakunata yupanchik",
  "Las gotas unen las pistas y el número baja. Sabe si llueve, pero no cuánta agua cae. Para eso se usa un pluviómetro.":
    "Para sutukunam pistakunata hukllawan, yupaypas uraykun. Parasqantam yachan, manam hayka yaku urmasqantachu. Chaypaqqa pluviometrotam llamkachinku.",
  "Tu cuaderno muestra cielo limpio, aire seco y mínimas que bajan. Los mayores también ven señas de helada. ¿Qué haces?":
    "Cuadernoykim rikuchin mana puyuyuq cielota, chaki wayrata, uraykuq minimakunatapas. Kuraq runakunapas qasapa señankunatam qawanku. ¿Imatataq ruwanki?",
  "Nada, porque los sensores pueden fallar":
    "Manam imatapas, sensorkuna pantanmanmi",
  "Juntar las dos cosas y proteger los cultivos esta noche":
    "Iskayninta huñuy, hinaspa kunan tuta tarpusqakunata waqaychay",
  "Apagar la estación para que no se dañe":
    "Estacionta wañuchiy, mana waqllinanpaq",
  "Los datos y el saber de los mayores dicen lo mismo. Juntos dan más seguridad para decidir.":
    "Willakuykunapas kuraq runakunapa yachayninpas kikintam ninku. Kuskam aswan seguro akllanapaq yanapanku.",
  // ── Lección: vigía del reservorio ──
  "Proyecto: vigía del reservorio": "Proyecto: reservorio qawaq",
  "Cuánta agua queda, sin subir a mirar":
    "Hayka yakuraq kasqanta, mana wichaspalla",
  "En la sierra el agua llega por turnos y se guarda en el reservorio. ¿Cuánta queda para regar? ¿Ya está por rebalsar? Con un sensor de ultrasonido que mira el agua desde arriba, cinco luces y un zumbador, vas a armar un vigía que lo dice sin que nadie tenga que subir a mirar.":
    "Sallqapiqa yaku mitapim chayamun, reservoriopitaq waqaychakun. ¿Haykaraqtaq parqunapaq kachkan? ¿Ñachu llimparinanpaqña? Hawamanta yakuta qawaq ultrasonido sensorwan, pichqa kanchaywan, huk zumbadorwan, qawaqta huñunki: paymi willanqa, mana pipas qawaq wichananpaq.",
  "Abre el turno de agua para llenar y riega para vaciar. Mira cómo las olas mueven la medida y prueba el promedio. La cuenta de abajo dice para cuántas horas de riego alcanza.":
    "Yaku mitata kichay huntachinapaq, parquytaq chusaqyachinapaq. Olakuna tuputa imayna kuyuchisqanta qaway, promediotapas pruebay. Uraypi yupaymi hayka hora parqunapaq aypasqanta nin.",
  "Nivel del agua = altura del sensor − distancia que mide el eco":
    "Yakupa sayaynin = sensorpa sayaynin − ecopa tupusqan karu kay",
  "Cinco LEDs forman una barra: cada luz vale 20 % del reservorio":
    "Pichqa LED-mi huk barrata ruwanku: sapa kanchaymi reservoriopa 20 %-nin",
  "El promedio de varias medidas calma las olas y los rebotes":
    "Achka tupupa promedionmi olakunapa rebotekunapa pantachisqanta pisiyachin",
  "Riega hasta que suene el aviso de poca agua y cierra el riego antes de bajar de 10 %.":
    "Parquy, pisi yaku willakuq waqanankama, hinaspa manaraq 10 %-manta uraykuchkaptin parquyta wichqay.",
  "Pulsa «Regar». Cuando quede solo la luz roja y suene el zumbador, pulsa otra vez para cerrar.":
    "«Parquy» nisqata ñitiy. Puka kanchaylla qipaptin zumbadorpas waqaptin, huktawan ñitiy wichqanapaq.",
  "Mira cómo salta la medida con una sola lectura. Luego cambia al promedio y déjalo trabajar cinco segundos.":
    "Huk tupullawan tupu imayna pawasqanta qaway. Chaymanta promedioman tikray, hinaspa pichqa segundota llamkachun.",
  "Elige «Promedio de 5» y espera sin cambiarlo. Compara los centímetros de la primera línea del programa.":
    "«5-pa promedion» nisqata akllay, hinaspa mana tikraspa suyay. Programapa ñawpaq kaq siqinpi centimetrokunata tinkuchiy.",
  "Llena el reservorio y cierra el turno cuando suene el aviso de lleno, sin que rebalse ni una gota.":
    "Reservoriota huntachiy, hinaspa hunta willakuq waqaptin mitata wichqay, mana huk sututapas llimpachispa.",
  "El aviso suena al pasar de 90 %. Si se rebalsó, riega hasta bajar de 85 % y vuelve a intentarlo.":
    "Willakuqqa 90 %-ta pasaspam waqan. Llimparuptinqa, 85 %-manta uraykunankama parquy, hinaspa huktawan pruebay.",
  "Deja agua justo para 6 horas de riego: entre 60 y 70 cm, con el turno y el riego cerrados.":
    "Chiqap 6 hora parqunapaq yakuta saqiy: 60 cm-manta 70 cm-kama, mitapas parquypas wichqasqa kachkaptin.",
  "Cada hora de riego baja 10 cm. Mira la cuenta bajo el dibujo y cierra cuando diga 6 horas y un poco más.":
    "Sapa hora parquymi 10 cm-ta uraykachin. Dibujopa uranpi yupayta qaway, hinaspa 6 horata as aswantawan niptin wichqay.",
  "Lanza el pulso, mide el eco, hace las cuentas y decide cuántas luces encender.":
    "Pulsota kachan, ecota tupun, yupaykunata ruwan, hayka kanchay kanchachinantapas akllan.",
  "Sensor de ultrasonido HC-SR04": "HC-SR04 ultrasonido sensor",
  "Mira el agua desde arriba. TRIG va al pin 9 y ECHO al pin 10. Mide de 2 cm a 4 metros.":
    "Hawamanta yakuta qawan. TRIG pin 9-man, ECHO-ñataq pin 10-man rin. 2 cm-manta 4 metrokamam tupun.",
  "5 LEDs": "5 LED",
  "La barra de nivel, en los pines 3 a 7: uno rojo abajo, uno amarillo y tres verdes.":
    "Yakupa sayaynin barra, 3-manta 7-kama pinkunapi: uraypi huk puka, huk qillu, kimsa qumir.",
  "5 resistencias de 220 Ω": "220 Ω-niyuq 5 resistencia",
  "Una para cada LED, para que no se quemen.":
    "Sapa LED-paq huk, mana rupanankupaq.",
  "Zumbador pasivo": "Pasivo zumbador",
  "En el pin 8. Suena cuando queda poca agua y cuando el reservorio está por rebalsar.":
    "Pin 8-pi. Pisi yakulla kaptin, reservorio llimparinanpaqña kaptinpas waqan.",
  "Para armar sin soldar. Las luces pueden ir lejos del sensor con un cable largo.":
    "Mana soldaspa huñunapaq. Kanchaykunaqa suni cablewan sensormanta karupipas rinmanmi.",
  "Caja y techito": "Caja, qatacha",
  "Protegen de la lluvia y de la humedad. El sensor mira hacia abajo desde un travesaño de madera.":
    "Paramanta humedadmantapas waqaychanku. Sensorqa chakata kullumanta urayman qawan.",
  "Un medidor de nivel para el reservorio. Un sensor de ultrasonido mira el agua desde arriba y mide a qué distancia está. El Arduino convierte esa distancia en nivel de agua y lo muestra con una barra de cinco luces.":
    "Reservoriopaq yaku sayay tupuq. Ultrasonido sensormi hawamanta yakuta qawan, hayka karupi kasqantapas tupun. Arduinom chay karu kayta yakupa sayayninman tikran, pichqa kanchayniyuq barrawantaq rikuchin.",
  "También avisa con un zumbador en dos momentos: cuando queda poca agua y cuando el reservorio está por rebalsar. Así no se pierde ni una gota del turno.":
    "Zumbadorwanpas iskay kutipim willan: pisi yakulla kaptin, reservorio llimparinanpaqña kaptinpas. Chaynapim mitapa mana huk sutunpas chinkanchu.",
  "El turno de agua lo reparte la comunidad, y eso no cambia. El vigía te ayuda a aprovecharlo: a cerrar la compuerta a tiempo y a saber para cuántas horas de riego alcanza.":
    "Yaku mitataqa comunidadmi rakin, chayqa manam tikrakunchu. Qawaqmi allinta aprovechanaykipaq yanapasunki: punkuta tiempollanpi wichqanaykipaq, hayka hora parqunapaq aypasqanta yachanaykipaqpas.",
  "Un Arduino Uno, un sensor de ultrasonido HC-SR04, cinco LEDs (uno rojo, uno amarillo y tres verdes), cinco resistencias de 220 Ω, un zumbador pasivo, protoboard y cables.":
    "Huk Arduino Uno, huk HC-SR04 ultrasonido sensor, pichqa LED (huk puka, huk qillu, kimsa qumir), 220 Ω-niyuq pichqa resistencia, huk pasivo zumbador, protoboard, cablekuna.",
  "Si no tienes LEDs de colores, usa cinco iguales: lo que importa es cuántos están encendidos. Si solo consigues un zumbador activo, también sirve: cambia tone(8, 880) por digitalWrite(8, HIGH).":
    "Mana coloryuq LED-kunayuq kaspaqa, pichqa kikinta llamkachiy: hayka kanchasqanmi chaniyuq. Activo zumbadorllata tarispaqa, chaypas allinmi: tone(8, 880)-ta digitalWrite(8, HIGH)-wan rantiy.",
  "Para probar en casa basta un balde o una tina con agua. Para el reservorio necesitas además un palo o listón que cruce de borde a borde, una caja con tapa y energía de pilas o de un cargador USB. Nunca el enchufe de la pared.":
    "Wasipi pruebanapaqqa yakuyuq balde utaq tina aypanmi. Reservoriopaqñataq munankitaqmi kantumanta kantukama chimpaq kaspita utaq listonta, kirpanayuq cajata, pilakunapa utaq USB cargadorpa kallpantapas. Amapuni pirqapi enchufeta.",
  "1. Lleva el 5V y el GND del Arduino a los rieles largos de la protoboard.":
    "1. Arduinopa 5V-ninta GND-nintapas protoboardpa suni rielninkunaman apay.",
  "2. Sensor HC-SR04: VCC al 5V, GND al GND, TRIG al pin 9 y ECHO al pin 10. Es el mismo armado de «Luz y distancia».":
    "2. HC-SR04 sensor: VCC 5V-man, GND GND-man, TRIG pin 9-man, ECHO-ñataq pin 10-man. «Kanchay, karu kay» yachanapi huñusqayki kikinmi.",
  "3. Pon los cinco LEDs en fila. La pata larga de cada uno va a un pin: el rojo al 3, el amarillo al 4 y los verdes al 5, 6 y 7.":
    "3. Pichqa LED-ta sinrupi churay. Sapakamapa suni chakinmi huk pinman rin: puka 3-man, qillu 4-man, qumirkunañataq 5, 6, 7-man.",
  "4. De la pata corta de cada LED sale una resistencia de 220 Ω hasta el GND.":
    "4. Sapa LED-pa uchuy chakinmantam 220 Ω resistencia GND-kama lluqsin.",
  "5. Zumbador: la pata + al pin 8 y la otra al GND.":
    "5. Zumbador: + chakinta pin 8-man, huknintañataq GND-man.",
  "6. Revisa todo con el Arduino desconectado y recién entonces conecta el USB.":
    "6. Arduino mana tinkisqa kachkaptin llapanta qawapay, chaymantaraq USB-ta tinkiy.",
  "Arriba van dos números que tú mides en tu reservorio. ALTURA es la distancia del sensor al fondo. LLENO es el nivel del agua cuando llega al borde. En el simulador son 200 y 180 cm.":
    "Hawanpim iskay yupay rin, reservorioykipi qampa tupusqayki. ALTURA-qa sensormanta pampankama karu kaymi. LLENO-qa kantuman chayaptin yakupa sayayninmi. Simuladorpiqa 200 cm, 180 cm.",
  "int d = promedio(5); mide cinco veces y saca el promedio. Cada medida se hace igual que en «Luz y distancia»: un pulso en TRIG y pulseIn(ECHO, HIGH) para esperar el eco. Entre una y otra hay que esperar 60 milisegundos, para que el eco anterior se apague.":
    "int d = promedio(5); pichqa kutita tupun, promediotataq hurqun. Sapa tupum «Kanchay, karu kay» yachanapi hina ruwakun: TRIG-pi huk pulso, pulseIn(ECHO, HIGH)-ñataq ecota suyanapaq. Huk tupumanta huk tupukama 60 milisegundota suyanam, ñawpaq eco chinkananpaq.",
  "int nivel = ALTURA - d; es la idea del proyecto. Si el sensor está a 200 cm del fondo y el agua está a 150 cm del sensor, hay 50 cm de agua.":
    "int nivel = ALTURA - d; proyectopa yuyayninmi. Sensor pampamanta 200 cm-pi kaptin, yakuñataq sensormanta 150 cm-pi kaptinqa, 50 cm yakum kachkan.",
  "int pct = nivel * 100 / LLENO; convierte el nivel en porcentaje. Con 90 cm de agua y LLENO en 180, sale 50 %.":
    "int pct = nivel * 100 / LLENO; yakupa sayayninta porcentajeman tikran. 90 cm yakuwan, LLENO 180 kaptinqa, 50 % lluqsin.",
  "int leds = (pct + 19) / 20; decide cuántas luces encender. Cada luz vale 20 %. Sumar 19 antes de dividir hace que la luz roja siga encendida mientras quede un poco de agua.":
    "int leds = (pct + 19) / 20; hayka kanchay kanchachinanta akllan. Sapa kanchaymi 20 %. Manaraq rakichkaspa 19-ta yapaymi puka kanchayta kanchachkaqta saqin, as yakullapas kanankama.",
  "encenderBarra(leds); es una función tuya. Con un for recorre los pines 3 a 7 y enciende solo los primeros.":
    "encenderBarra(leds); qampa funcionniykim. Huk for-wanmi 3-manta 7-kama pinkunata purin, ñawpaq kaqkunallatataq kanchachin.",
  "if (pct < 20 || pct > 90) tone(8, 880); hace sonar el zumbador si queda poca agua o si está por rebalsar. Las dos rayitas || quieren decir «o». En cualquier otro caso, noTone(8) lo calla.":
    "if (pct < 20 || pct > 90) tone(8, 880); zumbadorta waqachin, pisi yakulla kaptin utaq llimparinanpaqña kaptin. Iskay sayaq siqicha || «utaq» ninanmi. Mana chayna kaptinqa, noTone(8) upallachin.",
  "Al final un delay(1000) hace que todo se repita una vez por segundo.":
    "Tukunapaq huk delay(1000) sapa segundo huk kuti llapanta kutipachin.",
  "Por qué promediar": "Imanasqam promediana",
  "El agua nunca está quieta. El viento hace olas y el chorro del turno la revuelve. Además el sonido rebota en las paredes del reservorio. Por eso una medida sale un poco alta y la siguiente un poco baja.":
    "Yakuqa manam haykapipas hawkachu. Wayram olakunata ruwan, mitapa yaku pawayninpas kuyuchin. Chaymantapas uyarikuqmi reservoriopa pirqankunapi tupaspa kutimun. Chayraykum huk tupu as hatunta lluqsin, qatiqñataq as uchuyta.",
  "Con una sola medida la barra salta y el zumbador da falsas alarmas. Con el promedio de cinco, los errores hacia arriba y hacia abajo casi se anulan entre sí.":
    "Huk tupullawanqa barra pawan, zumbadorpas yanqa willakuykunata qun. Pichqapa promedionwanqa, wichayman urayman pantaykuna yaqa chinkachinakunku.",
  "Si pulseIn no recibe eco, devuelve 0. El programa creería que el agua toca el sensor. Por eso conviene saltarse las medidas que valen 0 antes de promediar.":
    "pulseIn ecota mana chaskispaqa, 0-tam kutichin. Programaqa yaku sensorta llamichkasqantam yuyanman. Chayraykum manaraq promediachkaspa 0 valorniyuq tupukunata saqina.",
  "Instalar y proteger el sensor": "Sensorta churay, waqaychay",
  "Ve al reservorio siempre con una persona adulta. El borde resbala y el agua es honda. Nadie debe estirarse sobre el agua para colocar el sensor.":
    "Reservoriomanqa sapa kuti kuraq runawan riy. Kantunqa lluchkam, yakupas ukum. Manam pipas sensorta churananpaq yaku hawanman chutakunanchu.",
  "Sujeta el sensor a un palo que cruce el reservorio. Debe mirar recto hacia abajo, lejos de las paredes y lejos del chorro de entrada. Déjalo al menos 20 cm por encima del agua más alta: muy cerca no mide. Tampoco mide a más de 4 metros.":
    "Sensorta reservoriota chimpaq kaspiman watay. Chiqanta urayman qawanan, pirqakunamanta yaykuq yaku pawaymantapas karupi. Aswan hatun yakumanta 20 cm-llatapas hawanpi saqiy: ancha hichpapiqa manam tupunchu. 4 metromanta aswan karupipas manam tupunchu.",
  "Para saber ALTURA, mide con el reservorio vacío: lo que marque el sensor es la distancia al fondo. Si no puedes vaciarlo, mide con una soga y una piedra.":
    "ALTURA-ta yachanapaqqa, reservorio chusaq kachkaptin tupuy: sensorpa rikuchisqanmi pampankama karu kay. Mana chusaqyachiyta atispaqa, waskawan rumiwan tupuy.",
  "La humedad es el enemigo del HC-SR04. Ponle un techito, por ejemplo media botella de plástico, y deja libres solo los dos «ojos». El Arduino va en una caja cerrada, con los cables saliendo por abajo para que no entre el agua.":
    "Humedadmi HC-SR04-pa awqan. Qatachata churay, qawarichiypaq kuskan plastico botellata, iskay «ñawillanta» kichasqata saqiy. Arduinoqa wichqasqa cajapim rin, cablekuna uranta lluqsispa, yaku mana yaykunanpaq.",
  "El sensor quiere cables cortos, de menos de 2 metros hasta el Arduino. Las luces y el zumbador sí pueden ir lejos, hasta la casa o la chacra, con un cable largo. Si hay tormenta con rayos, desconecta ese cable.":
    "Sensorqa uchuy cablekunatam munan, Arduinokama 2 metromanta aswan pisita. Kanchaykunawan zumbadorwanqa karutam rinmanku, wasikama utaq chakrakama, suni cablewan. Illapayuq para kaptinqa, chay cableta hurquy.",
  "Si el sensor se malogra con la humedad, existe uno sellado para agua, el JSN-SR04T. Se programa igual, pero no mide a menos de 25 cm.":
    "Sensor humedadwan waqlliptinqa, yakupaq wichqasqa huk kanmi, JSN-SR04T. Kikillantam programakun, ichaqa manam 25 cm-manta aswan hichpata tupunchu.",
  "Prueba primero con un balde. Mide la altura con una regla y compara con lo que dice el monitor serie. Echa agua de a pocos y mira cómo sube la barra.":
    "Ñawpaqta baldewan pruebay. Reglawan sayayninta tupuy, hinaspa monitor seriepa nisqanwan tinkuchiy. Pisi pisillamanta yakuta hichay, barra imayna wichasqanta qaway.",
  "Si siempre marca 0 cm, revisa TRIG y ECHO: es fácil cruzarlos. Si los números saltan mucho, endereza el sensor y aléjalo de las paredes.":
    "Sapa kuti 0 cm-ta rikuchiptinqa, TRIG-ta ECHO-tawan qawapay: pantaspa tikrasqata tinkiyqa manam sasachu. Yupaykuna anchata pawaptinqa, sensorta chiqanchay, pirqakunamantapas karunchay.",
  "Si un LED no enciende, puede estar al revés: la pata larga va hacia el pin. Si la barra se llena de golpe y suena, casi seguro llegó una medida de 0.":
    "Huk LED mana kanchaptinqa, ichapas tikrasqa kachkan: suni chakinmi pinman rin. Barra qunqaymanta huntaptin waqaptinpas, ichapas 0 tupu chayamurqa.",
  "Cuando funcione, calcula lo que más importa. Un día de riego, anota cuántos centímetros baja el agua en una hora. Después divide: nivel entre centímetros por hora. Eso da las horas de riego que quedan.":
    "Llamkaptinñam aswan chaniyuq kaqta yupay. Huk parquy punchaw, huk horapi yaku hayka centimetro uraykusqanta qillqay. Chaymanta rakiy: yakupa sayayninta sapa horapi centimetrokunawan. Chaymi puchuq parquy horakunata qun.",
  "También puedes saber los litros. En un reservorio de 4 m por 5 m, cada centímetro de agua son 200 litros.":
    "Litrokunatapas yachawaqmi. 4 m-wan 5 m-niyuq reservoriopiqa, sapa centimetro yakum 200 litro.",
  "El sensor está a 200 cm del fondo y mide 150 cm hasta el agua. ¿Cuánta agua hay?":
    "Sensor pampamanta 200 cm-pim kachkan, yakukamataq 150 cm-ta tupun. ¿Hayka yakutaq kachkan?",
  "350 cm": "350 cm",
  "150 cm": "150 cm",
  "50 cm": "50 cm",
  "Nivel = altura del sensor − distancia. 200 − 150 = 50 cm de agua.":
    "Yakupa sayaynin = sensorpa sayaynin − karu kay. 200 − 150 = 50 cm yaku.",
  "¿Por qué el programa promedia cinco medidas?":
    "¿Imanasqataq programa pichqa tuputa promedian?",
  "Porque las olas y los rebotes cambian cada medida, y el promedio se acerca más al valor real":
    "Olakunapas rebotekunapas sapa tuputa tikrasqanrayku, promedioñataq chiqap valorman aswan asuykun",
  "Porque así el sensor gasta menos energía":
    "Chaynapi sensor aswan pisi kallpata gastasqanrayku",
  "Porque el Arduino solo sabe contar hasta cinco":
    "Arduino pichqakamalla yupayta yachasqanrayku",
  "Unas medidas salen altas y otras bajas. Al promediarlas, esos errores casi se anulan.":
    "Wakin tupukuna hatunta lluqsin, wakinñataq uchuyta. Promediaptinchikmi, chay pantaykuna yaqa chinkanku.",
  "El nivel es de 80 cm y al regar el agua baja 10 cm cada hora. ¿Para cuántas horas de riego alcanza?":
    "Yakupa sayayninmi 80 cm, parquptiykitaq yaku sapa hora 10 cm-ta uraykun. ¿Hayka hora parqunapaqtaq aypan?",
  "8 horas": "8 hora",
  "10 horas": "10 hora",
  "80 horas": "80 hora",
  "80 cm entre 10 cm por hora da 8 horas de riego.":
    "80 cm-ta sapa horapi 10 cm-wan rakispaqa, 8 hora parquymi lluqsin.",
  "¿Qué daña más rápido a un HC-SR04 sobre el reservorio?":
    "¿Imataq reservorio hawanpi HC-SR04-ta aswan utqaylla waqllichin?",
  "El sonido del zumbador": "Zumbadorpa uyarikuqnin",
  "La humedad que se junta en sus «ojos»": "«Ñawinkunapi» huñukuq humedad",
  "La luz de los LEDs": "LED-kunapa kanchaynin",
  "El HC-SR04 no está hecho para mojarse. Por eso lleva un techito y la electrónica va en una caja cerrada.":
    "HC-SR04-qa manam nuyunanpaqchu ruwasqa. Chayraykum qatachayuq, electronicañataq wichqasqa cajapi rin.",
  // ── Simulador de la estación del clima ──
  "{dia}: la mínima fue {min} °C. ¡Helada! El cielo estuvo limpio y el aire seco, como avisan los mayores.":
    "{dia}: minimaqa {min} °C karqa. ¡Qasa! Cielo mana puyuyuqmi karqa, wayrapas chakim, kuraq runakunapa willasqanman hina.",
  "{dia}: el cuaderno dice mínima {min} °C, pero esa noche heló. La pared guardó calor y engañó al sensor.":
    "{dia}: cuadernom minima {min} °C nin, ichaqa chay tuta qasarqam. Pirqam rupayta waqaycharqa, sensortapas pantachirqa.",
  "{dia}: el cuaderno dice máxima {max} °C, pero el aire llegó solo a {real} °C. El sol calentó el sensor.":
    "{dia}: cuadernom maxima {max} °C nin, ichaqa wayraqa {real} °C-kamallam chayarqa. Intim sensorta quñichirqa.",
  "{dia}: llovió {lluvia} horas, el día más lluvioso. La tierra quedó húmeda: buen momento para sembrar.":
    "{dia}: {lluvia} horam pararqa, aswan paraq punchaw. Allpa huqum qiparqa: tarpunapaq allin pacha.",
  "{dia}: mínima {min} °C, máxima {max} °C, {lluvia} h de lluvia y {sol} h de sol fuerte.":
    "{dia}: minima {min} °C, maxima {max} °C, {lluvia} h para, {sol} h sinchi inti.",
  "Semana completa y bien medida. Toca un día del cuaderno para ver sus datos.":
    "Semana tukusqa, allin tupusqa. Cuadernopi huk punchawta llamiy, willakuyninkunata qawanaykipaq.",
  "Semana completa, pero los datos engañan. Lleva la estación a la garita y mide otra vez.":
    "Semana tukusqa, ichaqa willakuykuna pantachin. Estacionta garitaman apay, hinaspa huktawan tupuy.",
  "Al sol el sensor marca {s} °C, pero el aire está a {a} °C. El cuaderno anota un calor que no existe.":
    "Intipiqa sensor {s} °C-tam rikuchin, ichaqa wayraqa {a} °C-pim kachkan. Cuadernom mana kaq rupayta qillqan.",
  "La pared de adobe guarda calor: el sensor marca {s} °C y el aire está a {a} °C.":
    "Adobe pirqam rupayta waqaychan: sensor {s} °C-ta rikuchin, wayrañataq {a} °C-pi kachkan.",
  "Helada: el aire bajó a {a} °C. El DHT11 no baja de 0 °C: cuando marca 0, el cuaderno anota helada.":
    "Qasa: wayra {a} °C-kamam uraykurqa. DHT11 manam 0 °C-manta uraykunchu: 0-ta rikuchiptinmi, cuaderno qasata qillqan.",
  "Llueve: las gotas unen las pistas del sensor de lluvia y el programa cuenta una hora más.":
    "Parachkanmi: para sutukunam para sensorpa pistankunata hukllawan, programañataq huk horatawan yupan.",
  "La estación mide cada hora y guarda la mínima, la máxima, la lluvia y el sol de cada día.":
    "Estacionmi sapa hora tupun, sapa punchawpa minimanta, maximanta, paranta, intintapas waqaychan.",
  "Estación del clima": "Pacha qawana estacion",
  "DHT11 · lluvia · LDR · LCD": "DHT11 · para · LDR · LCD",
  "Estación del clima. {dia}, {hora}. El sensor marca {s} grados y {h} por ciento de humedad.":
    "Pacha qawana estacion. {dia}, {hora}. Sensormi {s} gradota, {h} por ciento humedadtawan rikuchin.",
  SENSOR: "SENSOR",
  AIRE: "WAYRA",
  HUMEDAD: "HUMEDAD",
  "Dónde está la estación": "Maypim estacion kachkan",
  "Al sol": "Intipi",
  Garita: "Garita",
  Pared: "Pirqa",
  Pausar: "Sayachiy",
  Seguir: "Qatipay",
  "Otra semana": "Huk semana",
  "Qué ver": "Ima qawana",
  Cuaderno: "Cuaderno",
  Programa: "Programa",
  "Toca un día.": "Huk punchawta llamiy.",
  "Se repite cada hora.": "Sapa hora kutipakun.",
  "Cuaderno de campo de la semana": "Semanapa chakra cuadernon",
  Día: "Punchaw",
  Mín: "Min",
  Máx: "Max",
  Lluvia: "Para",
  Sol: "Inti",
  "{dia}: mínima {min}, máxima {max}, {lluvia} horas de lluvia, {sol} horas de sol":
    "{dia}: minima {min}, maxima {max}, {lluvia} hora para, {sol} hora inti",
  "{dia}: todavía sin datos": "{dia}: manaraq willakuyniyuq",
  "Programa de Arduino": "Arduinopa programan",
  Lunes: "Lunes",
  Lun: "Lun",
  Martes: "Martes",
  Mar: "Mar",
  Miércoles: "Miercoles",
  Mié: "Mie",
  Jueves: "Jueves",
  Jue: "Jue",
  Viernes: "Viernes",
  Vie: "Vie",
  Sábado: "Sabado",
  Sáb: "Sab",
  Domingo: "Domingo",
  Dom: "Dom",
  // ── Simulador del vigía del reservorio ──
  "¡Se rebalsa! El agua del turno se pierde por el borde. Cierra la compuerta o empieza a regar.":
    "¡Yaku llimparichkanmi! Mitapa yakunmi kantunta chinkan. Punkuta wichqay utaq parquyta qallariy.",
  "El reservorio quedó vacío. Ya no sale agua para regar hasta el próximo turno.":
    "Reservorio chusaqmi qiparqa. Qatiq mitakama manañam parqunapaq yaku lluqsinchu.",
  "Casi lleno: {pct} %. El zumbador avisa para cerrar la compuerta antes de que rebalse.":
    "Yaqa hunta: {pct} %. Zumbadormi willan, manaraq llimparichkaptin punkuta wichqanapaq.",
  "Queda poca agua: {pct} %. Solo queda la luz roja y suena el zumbador.":
    "Pisi yakullañam: {pct} %. Puka kanchayllam qipan, zumbadorpas waqan.",
  "Falsa alarma: el agua está en {real} %, pero una ola hizo medir {pct} %. Prueba con el promedio.":
    "Yanqa willakuy: yakuqa {real} %-pim kachkan, ichaqa huk olam {pct} %-ta tupuchirqa. Promediowan pruebay.",
  "Las olas mueven la medida: ahora {d} cm. La barra salta aunque el agua casi no cambia.":
    "Olakunam tuputa kuyuchin: kunan {d} cm. Barra pawan, yaku yaqa mana tikrakuchkaptinpas.",
  "Con el promedio de 5 medidas las olas casi no se notan. Nivel = {alt} − {d} = {nivel} cm.":
    "5 tupupa promedionwanqa olakuna yaqa manam musyakunchu. Yakupa sayaynin = {alt} − {d} = {nivel} cm.",
  "El sensor mide {d} cm hasta el agua. Nivel = {alt} − {d} = {nivel} cm.":
    "Sensormi yakukama {d} cm-ta tupun. Yakupa sayaynin = {alt} − {d} = {nivel} cm.",
  "Vigía del reservorio": "Reservorio qawaq",
  "HC-SR04 · 5 LEDs · zumbador": "HC-SR04 · 5 LED · zumbador",
  "Reservorio con sensor de ultrasonido. Nivel medido: {nivel} centímetros, {pct} por ciento. {leds} de 5 luces encendidas. Zumbador {estado}.":
    "Ultrasonido sensorniyuq reservorio. Tupusqa yaku sayay: {nivel} centimetro, {pct} por ciento. 5 kanchaymanta {leds} kanchachkan. Zumbador {estado}.",
  sonando: "waqachkan",
  "en silencio": "upallalla",
  TURNO: "MITA",
  RIEGO: "PARQUY",
  "de riego": "parqunapaq",
  "Turno de agua": "Yaku mita",
  Regar: "Parquy",
  "Cómo mide el programa": "Imaynatam programa tupun",
  "1 medida": "1 tupu",
  "Promedio de 5": "5-pa promedion",
};

export default dict;
