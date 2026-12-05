// Traducción hecha por IA: debe revisarla una persona hablante de quechua ayacuchano.
// Proyectos «Riego que no desperdicia» y «Bebedero para cuyes y gallinas».
const dict: Record<string, string> = {
  "Arduino Uno": "Arduino Uno",
  "Sensor de humedad del suelo": "Allpapa humedadnin sensor",
  Relé: "Rele",
  "Bomba de 5 V": "5 V-niyuq bomba",
  Manguera: "Manguera",
  "Qué vas a construir": "Imatam ruwanki",
  "Qué necesitas": "Imakunatam munanki",
  "Pasos de armado": "Huñunapaq ruwaykuna",
  "El programa, línea por línea": "Programa, siqi-siqimanta",
  "Si no funciona": "Mana llamkaptinqa",
  "Sensor de nivel de agua": "Yakupa sayaynin sensor",
  "Llévalo al corral": "Kanchaman apay",
  BOMBA: "BOMBA",
  "Programa de Arduino": "Arduinopa programan",
  Riego: "Parquy",
  "Regar bajo": "Parquy, aswan pisi kaptin",
  Espera: "Suyay",
  Velocidad: "Utqay kaynin",
  Reiniciar: "Reiniciay",
  AVISO: "WILLAKUY",
  Sensor: "Sensor",
  Día: "Punchaw",
  "Reiniciar el día": "Musuqmanta qallariy",
  "Proyecto: riego que no desperdicia": "Proyecto: mana yakuta usuchiq parquy",
  "Agua justa, también cuando no estás": "Chaninllan yaku, mana kaptiykipas",
  "En la sierra el agua vale oro: hay que regar solo cuando hace falta. En este proyecto armas un riego pequeño para tu almácigo o un surco. Un sensor mide la tierra y una bomba de 5 V riega con pulsos cortos, sin charcos y sin vaciar el balde.":
    "Sallqapiqa yakum quri hina chaniyuq: munakuptillanmi parquna. Kay proyectopim almacigoykipaq utaq huk surcopaq uchuy parquyta huñunki. Huk sensormi allpata tupun, 5 V-niyuq bombañataq pisi pulsokunawan parqun, mana quchachata ruwaspa, baldetapas mana chusaqyachispa.",
  "Prueba las tres formas de regar el mismo almácigo durante tres días. Al final de cada una, compara los litros gastados, los litros perdidos y las horas de sed.":
    "Kikin almacigota kimsa punchaw parqunapaq kimsa ruwayta pruebay. Sapakama tukuptin, gastasqa litrokunata, usuchisqa litrokunata, yakunayasqa horakunatapas tupanachiy.",
  "Un sensor de suelo calibrado decide cuándo regar":
    "Calibrasqa allpa sensormi haykapi parqunata akllan",
  "El relé maneja una bomba de 5 V que tiene sus propias pilas":
    "Relem 5 V-niyuq bombata kamachin; bombaqa kikinpa pilanniyuqmi",
  "Pulsos cortos y espera: ni charcos ni balde vacío":
    "Pisi pulsokuna, suyay: manam quchacha, manam chusaq balde",
  "Riega a mano los tres días, pero falta el día 2. Mira cuántas horas de sed pasa el almácigo.":
    "Kimsa punchawta makiwan parquy, ichaqa 2 punchawta ama hamuychu. Almacigo hayka hora yakunayasqanta qaway.",
  "Deja el riego «A mano» con «Faltar el día 2» marcado y espera el resumen del tercer día. Con la velocidad 4× va más rápido.":
    "Parquyta «Makiwan» nisqapi saqiy, «2 punchaw mana hamuy» akllasqata, hinaspa kimsa kaq punchawpa pisillapi willakuyninta suyay. 4× utqay kayninwanqa aswan utqaytam rin.",
  "Pasa a «Si está seco» y deja correr los días hasta que se pierdan 3 litros de agua.":
    "«Chaki kaptin» nisqaman tikray, hinaspa punchawkunata purichiy 3 litro yaku usunankama.",
  "Con «Si está seco» la bomba no para hasta que el sensor nota el agua. Mira «Perdido»: sube con cada charco.":
    "«Chaki kaptin» nisqawanqa bombaqa manam sayanchu sensor yakuta musyanankama. «Usuchisqa» nisqata qaway: sapa quchachawanmi wichan.",
  "Riega con «Pulsos» los tres días: ninguna hora de sed y que sobre agua en el balde.":
    "Kimsa punchawta «Pulso» nisqawan parquy: ama huk horallapas yakunayachunchu, baldepipas yaku puchuchun.",
  "Los ajustes del comienzo ya lo logran: regar bajo 40 % y 30 minutos de espera. Compara los litros con los otros dos riegos.":
    "Qallariypi allichasqakunam chayta aypanña: 40 %-manta uraypi parquy, 30 minuto suyay. Litrokunata huk iskay parquykunapa litronkunawan tupanachiy.",
  "Ahorra de verdad: tres días sin sed gastando menos de 7 litros.":
    "Chiqaptapuni waqaychay: kimsa punchaw mana yakunayaspa, 7 litromanta aswan pisita gastaspa.",
  "Marca «Descanso al mediodía» y alarga la espera. Prueba regar bajo 45 % con 90 minutos de espera.":
    "«Chawpi punchaw samay» nisqata akllay, suyaytapas unayachiy. 45 %-manta uraypi parquyta, 90 minuto suyaywan pruebay.",
  "El cerebro. Mide la tierra cada media hora y decide si toca un pulso de riego.":
    "Ñutqu. Sapa kuskan horam allpata tupun, hinaspa huk pulso parquy tupasqanta akllan.",
  "Clavado en la tierra del almácigo. Con tus números SECO y MOJADO, dice de 0 a 100 % cuánta agua queda.":
    "Almacigopa allpanman satisqa. SECO, MOJADO yupayniykikunawanmi 0 %-manta 100 %-kama hayka yaku puchusqanta nin.",
  "El interruptor que maneja el pin 7. Deja pasar la energía de las pilas hacia la bomba.":
    "7 pinpa kamachisqan interruptor. Pilakunapa kallpantam bombaman pasachin.",
  "Un motor pequeño con una hélice. Va hundida en el balde y empuja el agua por la manguera. Nunca debe girar en seco.":
    "Helicechayuq uchuy motor. Baldepi chulluchisqam kan, yakutapas mangueranta tanqan. Amapuni chakillapi muyunanchu.",
  "Delgada, de acuario o de suero. Lleva el agua hasta cada planta por huequitos pequeños.":
    "Llañu, acuariopa utaq sueropa mangueran. Uchuy uchkuchakunantam sapa yuraman yakuta apan.",
  "Un riego para tu almácigo o tu surco. Un sensor clavado en la tierra mide la humedad. Cuando la tierra se seca, el Arduino enciende una bomba pequeña que saca agua de un balde y la lleva por una manguera hasta las plantas.":
    "Almacigoykipaq utaq surcoykipaq huk parquy. Allpaman satisqa sensormi humedadta tupun. Allpa chakiptinmi, Arduino uchuy bombata hapichin; chay bombam baldemanta yakuta hurqun, mangueranta yurakunakama apan.",
  "Lo especial es cómo riega: da un chorro corto, espera a que el agua baje y recién vuelve a medir. Así no hace charcos ni vacía el balde. Y sigue cuidando las plantas el día que estás en la faena o en la feria.":
    "Imayna parqusqanmi sapaqqa: pisi yakuta kachan, yaku uraykunanta suyan, chayraqmi musuqmanta tupun. Chaynapim mana quchachata ruwanchu, baldetapas mana chusaqyachinchu. Faenapi utaq feriapi kasqayki punchawpas yurakunata waqaychachkallanmi.",
  "Vas a usar lo que aprendiste en «Humedad del suelo», calibrar el sensor, y en «Relés y bombas», mover una bomba con un relé.":
    "«Allpapa humedadnin» yachanapi yachakusqaykitam llamkachinki, sensor calibrayta; «Relekuna, bombakuna» yachanapi yachakusqaykitapas, relewan bomba kuyuchiyta.",
  "Un Arduino Uno con su cable USB. Un sensor de humedad del suelo. Un módulo relé de 5 V. Una bomba sumergible pequeña de 5 V: la venden como «mini bomba de 3 a 6 V». Uno o dos metros de manguera delgada que entre justa en la bomba. Cables y un balde.":
    "USB cablenniyuq huk Arduino Uno. Huk allpapa humedadnin sensor. 5 V-niyuq huk rele modulo. 5 V-niyuq yaku ukupi llamkaq uchuy bomba: «mini bomba de 3 a 6 V» nispam rantikunku. Huk utaq iskay metro llañu manguera, bombaman kikillan yaykuq. Cablekuna, huk balde.",
  "La bomba necesita su propia energía: un portapilas de 4 pilas AA. El Arduino va con un cargador de celular o una batería externa.":
    "Bombaqa kikinpa kallpantam munan: 4 AA pilayuq portapilasta. Arduinoñataq celularpa cargadorninwan utaq bateria externawan llamkan.",
  "Alternativas baratas: la manguera puede ser de suero o de acuario. El balde puede ser un bidón cortado. Si no consigues un relé, sirve un transistor, como viste en «Relés y bombas». La caja para guardar todo puede ser un táper.":
    "Pisi chaniyuq akllanakuna: mangueraqa sueropa utaq acuariopa kanman. Baldeqa kuchusqa bidon kanman. Releta mana tarispaqa, transistorpas allinmi, «Relekuna, bombakuna» yachanapi qawasqaykiman hina. Tukuy imata waqaychanapaq cajaqa taper kanman.",
  "1. Calibra el sensor como en «Humedad del suelo»: anota la lectura con la tierra seca (SECO) y con la tierra empapada (MOJADO).":
    "1. Sensorta calibray «Allpapa humedadnin» yachanapi hina: chaki allpawan tupusqanta (SECO), nuyusqa allpawan tupusqantapas (MOJADO) qillqay.",
  "2. Sensor: VCC al pin 5V, GND a GND y la salida analógica (A0 o AOUT) al pin A0 del Arduino.":
    "2. Sensor: VCC-ta 5V pinman, GND-ta GND-man, analogica lluqsinata (A0 utaq AOUT) Arduinopa A0 pinninman.",
  "3. Relé, lado de control: VCC al pin 5V, GND a GND e IN al pin 7.":
    "3. Rele, kamachina ladon: VCC-ta 5V pinman, GND-ta GND-man, IN-ta 7 pinman.",
  "4. Relé, lado de la bomba: el positivo de las pilas va al borne COM. Del borne NO sale un cable al cable rojo de la bomba. El cable negro de la bomba vuelve al negativo de las pilas.":
    "4. Rele, bombapa ladon: pilakunapa positivonmi COM borneman rin. NO bornemantam huk cable bombapa puka cablenman lluqsin. Bombapa yana cablenñataq pilakunapa negativonman kutin.",
  "5. La bomba nunca va directo a un pin del Arduino: pide mucha más corriente de la que un pin puede dar. Con el relé, el circuito de la bomba queda aparte, con sus propias pilas.":
    "5. Bombaqa manam haykapipas Arduinopa pinninman chiqanta rinchu: pinpa quy atisqanmanta aswan achka corrientetam mañakun. Relewanqa bombapa circuiton sapaqmi kan, kikinpa pilankunawan.",
  "6. Hunde la bomba hasta el fondo del balde y ponle la manguera. Tiende la manguera sobre la tierra del almácigo y hazle un huequito junto a cada planta, con una aguja caliente. Cierra la punta con un nudo. La aguja caliente quema: pide ayuda a un adulto.":
    "6. Bombata baldepa pampankama chulluchiy, mangueratapas churay. Mangueratam almacigopa allpanpa hawanman mastay, sapa yurapa waqtanpitaq huk uchkuchata ruway, quñi agujawan. Puntanta kipuspa wichqay. Quñi agujaqa rupachikunmi: kuraq runata yanapasunaykipaq mañakuy.",
  "7. Pon el balde en el suelo, más abajo que la manguera. Si el agua del balde queda más alta que los huequitos, sigue saliendo sola aunque la bomba se apague.":
    "7. Baldeta pampapi churay, mangueramanta aswan uraypi. Baldepa yakun uchkuchakunamanta aswan hawapi kaptinqa, yakuqa kikillanmanta lluqsichkallanmi, bomba wañuptinpas.",
  "8. Clava el sensor entre dos plantas, a un palmo de la manguera: ni pegado al chorro ni lejos de él.":
    "8. Sensorta iskay yurapa chawpinpi satiy, mangueramanta huk kapa karupi: ama yaku lluqsinaman kaskasqata, ama karutapas.",
  "Regar por pulsos": "Pulsokunawan parquy",
  "El agua tarda en bajar por la tierra. Si la bomba riega hasta que el sensor diga «mojado», cuando el sensor se entera ya cayó demasiada agua. Se hace charco, se escurre fuera y se pierde.":
    "Yakuqa allpanta allillamantam uraykun. Sensor «huqu» ninankama bomba parquptinqa, sensor musyanankamaqa llumpay yakuñam urmarqun. Quchachata ruwan, hawaman suchun, chinkan.",
  "Por eso el programa da un pulso: 20 segundos de bomba y nada más. Luego espera media hora. Si la tierra sigue seca, da otro pulso. Es lo que hace quien riega bien a mano: poco a poco, mirando cómo la tierra chupa el agua.":
    "Chayraykum programaqa huk pulsota qun: 20 segundo bomba, manañam aswanchu. Chaymanta kuskan horata suyan. Allpa chakiraq kaptinqa, huk pulsotawan qun. Makiwan allinta parquq runapas chaynatam ruwan: pisi pisimanta, allpa yakuta imayna suqusqanta qawaspa.",
  "Tampoco conviene regar con el sol fuerte del mediodía: buena parte del agua se evapora antes de llegar a la raíz. En la chacra siempre se ha regado temprano o al atardecer. Tu riego puede aprender lo mismo.":
    "Chawpi punchaw sinchi intiwanpas manam allinchu parquy: achka yakum wapsiman tukun manaraq sapiman chayachkaspa. Chakrapiqa sapa kutim tutapayta utaq inti yaykuyta parqunku. Parquyniykipas chaytam yachanman.",
  "const int SECO = 520, MOJADO = 260; Tus dos números de calibración. Cambia estos por los tuyos.":
    "const int SECO = 520, MOJADO = 260; Calibrasqayki iskay yupaykuna. Kaykunata qampa yupayniykikunawan tikray.",
  "const int LIMITE = 40, RELE = 7; Regar por debajo de 40 % de humedad. El relé está en el pin 7.":
    "const int LIMITE = 40, RELE = 7; Humedad 40 %-manta uraypi kaptin parquy. Releqa 7 pinpim kachkan.",
  "int pulsos = 0; La cuenta de pulsos. Es el seguro del balde.":
    "int pulsos = 0; Pulsokunapa yupaynin. Baldepa seguronmi.",
  "En void setup() van dos órdenes: pinMode(RELE, OUTPUT); y digitalWrite(RELE, LOW); Preparan el pin y dejan la bomba apagada al empezar. Lo que sigue va dentro de void loop() { }.":
    "void setup() ukupim iskay kamachiy rin: pinMode(RELE, OUTPUT); hinaspa digitalWrite(RELE, LOW); Pinta allichanku, qallariypipas bombata wañusqata saqinku. Qatiqkunaqa void loop() { } ukupim rin.",
  "int h = map(analogRead(A0), SECO, MOJADO, 0, 100); Lee el sensor y convierte la lectura en un porcentaje, como en «Humedad del suelo».":
    "int h = map(analogRead(A0), SECO, MOJADO, 0, 100); Sensorta qawan, tupusqantapas porcentajeman tikran, «Allpapa humedadnin» yachanapi hina.",
  "if (h < LIMITE && pulsos < 60) { Si la tierra está seca y todavía queda agua en el balde, toca regar.":
    "if (h < LIMITE && pulsos < 60) { Allpa chaki kaptin, baldepipas yaku kachkaptinraq, parqunam.",
  "digitalWrite(RELE, HIGH); delay(20000); digitalWrite(RELE, LOW); Enciende la bomba, espera 20 segundos y la apaga. Eso es un pulso.":
    "digitalWrite(RELE, HIGH); delay(20000); digitalWrite(RELE, LOW); Bombata hapichin, 20 segundota suyan, hinaspa wañuchin. Chaymi huk pulso.",
  "pulsos++; } Suma un pulso a la cuenta y cierra el if.":
    "pulsos++; } Yupayman huk pulsota yapan, if-tapas wichqan.",
  "delay(1800000); Espera 30 minutos antes de volver a medir. Escribe el número completo: si pones 30 * 60 * 1000, el Arduino Uno se equivoca porque el resultado de esa multiplicación no le cabe.":
    "delay(1800000); 30 minutota suyan manaraq musuqmanta tupuchkaspa. Yupayta hunta-huntata qillqay: 30 * 60 * 1000 nispa churaptiykiqa, Arduino Uno pantanmi, chay miraypa lluqsisqan mana payman yaykusqanrayku.",
  "El seguro del balde": "Baldepa seguron",
  "Una bomba sumergible se malogra si gira sin agua. Y un balde vacío no riega a nadie. Por eso el programa cuenta los pulsos.":
    "Yaku ukupi llamkaq bombaqa mana yakuyuq muyuspa waqllikunmi. Chusaq baldepas manam pitapas parqunchu. Chayraykum programaqa pulsokunata yupan.",
  "Mide cuánta agua da un pulso: deja que la bomba llene una botella durante 20 segundos. Si da unos 200 mililitros, 60 pulsos son 12 litros: un balde entero. Al llegar a 60, el programa deja de regar. Si tu bomba da más agua, acorta el pulso.":
    "Huk pulso hayka yakuta qusqanta tupuy: bombata 20 segundo huk botellata huntachinanpaq saqiy. Yaqa 200 mililitrota quptinqa, 60 pulsom 12 litro: huk hunta balde. 60-man chayaspam programaqa manaña parqunchu. Bombayki aswan yakuta quptinqa, pulsota pisiyachiy.",
  "Cuando llenes el balde, aprieta el botón RESET del Arduino. La cuenta vuelve a cero.":
    "Baldeta huntachispaqa, Arduinopa RESET botonninta ñitiy. Yupayqa chusaqman kutin.",
  "Cómo probarlo sin agua": "Mana yakuwan imayna pruebanapaq",
  "Primero, sin bomba y sin balde. Conecta solo el Arduino, el sensor y el relé. Para la prueba, cambia la espera larga por delay(5000).":
    "Ñawpaqtaqa mana bombawan, mana baldewan. Arduinollata, sensorllata, relellata tinkiy. Pruebanapaqqa unay suyayta delay(5000) nisqawan tikray.",
  "Sostén el sensor en el aire: marca seco, y el relé debe hacer clic y soltar a los 20 segundos. Mete las puntas en un vaso con tierra mojada: el relé debe quedarse quieto.":
    "Sensorta wayrapi hapiy: chakitam nin, releñataq clic ninan, 20 segundomantataq kacharinan. Puntankunata huqu allpayuq vasoman churay: releqa mana kuyuspam qipanan.",
  "Si el relé hace lo contrario, tu módulo se activa con LOW. Cambia HIGH por LOW y LOW por HIGH en el programa.":
    "Rele tikrasqata ruwaptinqa, moduloykiqa LOW-wanmi hapin. Programapi HIGH-ta LOW-wan, LOW-ta HIGH-wan tikray.",
  "Recién entonces conecta la bomba, hundida en el balde con agua. Mira un pulso completo y revisa que no gotee nada cerca del Arduino. Al final, vuelve a poner la espera larga.":
    "Chayraqmi bombata tinkiy, yakuyuq baldepi chulluchisqata. Huk hunta pulsota qaway, Arduinopa waqtanpi mana imapas sutusqantapas qaway. Tukunapaq, unay suyayta musuqmanta churay.",
  "Llévalo a la chacra": "Chakraman apay",
  "El agua y la electrónica no se juntan. Guarda el Arduino, el relé y las pilas en un táper con tapa, con un huequito abajo para los cables. Ponlo en alto, sobre una estaca, lejos del balde y del chorro.":
    "Yakuwan electronicawanqa manam huñunakunchu. Arduinota, releta, pilakunatapas kirpanayuq taperpi waqaychay, uraypi cablekunapaq huk uchkuchayuqta. Hawapi churay, huk estacapa hawanpi, baldemanta yaku lluqsinamantapas karupi.",
  "Haz que los cables bajen y vuelvan a subir antes de entrar al táper: la gota de lluvia cae en la curva y no entra. Cubre las uniones con cinta aislante.":
    "Cablekunata uraykachiy, hinaspa musuqmanta wichachiy manaraq taperman yaykuchkaptinku: parapa sutunmi qiwisqa kaqman urman, manam yaykunchu. Tinkisqakunata cinta aislantewan pampay.",
  "Las puntas del sensor se oxidan con las semanas. Límpialas con una lija fina y vuelve a calibrar. Duran mucho más si conectas el VCC del sensor a un pin, por ejemplo el 8, y lo enciendes solo un momento para medir.":
    "Sensorpa puntankunam semanakunawan oxidakun. Llampu lijawan pichay, hinaspa musuqmanta calibray. Aswan unaytam aypan sensorpa VCC-ninta huk pinman tinkiptiyki, 8 pinman hina, tupunallapaq huk ratulla hapichiptiyki.",
  "Para que no riegue al mediodía, el Arduino tiene que saber cuándo hay sol fuerte. Un LDR, como el de «Luz y distancia», se lo puede decir: si hay muchísima luz, el programa espera.":
    "Chawpi punchaw mana parqunanpaqqa, Arduinom yachanan haykapi sinchi inti kasqanta. Huk LDR-mi, «Kanchay, karu kay» yachanapi hina, chayta willanman: ancha achka kanchay kaptinqa, programa suyan.",
  "Usa solo pilas, USB o un panel solar pequeño. Nunca el enchufe de la pared: con agua cerca es muy peligroso. Trabaja con un adulto.":
    "Pilakunallata, USB-llata utaq uchuy inti panelllata llamkachiy. Amapuni pirqapi enchufeta: yaku waqtanpiqa ancha manchakuypaqmi. Kuraq runawan llamkay.",
  "La bomba no arranca: revisa sus pilas y los bornes COM y NO. Escucha el relé: si hace clic y la bomba no gira, el problema está en el lado de la bomba.":
    "Bomba mana qallarinchu: pilankunata, COM, NO bornekunatapas qaway. Releta uyariy: clic niptin bomba mana muyuptinqa, sasachakuyqa bombapa ladonpim kachkan.",
  "La bomba suena pero no sale agua: está en seco, tiene aire o la manguera está doblada. Húndela bien y sacúdela un poco bajo el agua.":
    "Bomba uyarikun, ichaqa yaku mana lluqsinchu: chakillapim kachkan, wayrayuqmi, utaq mangueram qiwisqa. Allinta chulluchiy, yaku ukupitaq aslla maywiy.",
  "Riega todo el tiempo: tus números SECO y MOJADO no son los de tu tierra, o el sensor quedó flojo. Vuelve a calibrar y aprieta la tierra alrededor de las puntas.":
    "Sapa kutim parqun: SECO, MOJADO yupayniykikunaqa manam allpaykipachu, utaq sensor luqlum qiparqun. Musuqmanta calibray, puntakunapa muyuriqninpi allpatapas ñitiy.",
  "Nunca riega: mira en el Monitor Serie el número que lee el sensor. Quizá el sensor quedó junto al chorro y siempre está mojado. O la cuenta ya llegó a 60 pulsos: llena el balde y aprieta RESET.":
    "Manam haykapipas parqunchu: sensorpa qawasqan yupayta Monitor Seriepi qaway. Ichapas sensor yaku lluqsinapa waqtanpi qiparqun, sapa kutitaq huqu kachkan. Utaq yupayñam 60 pulsoman chayarqun: baldeta huntachiy, RESET-tapas ñitiy.",
  "El Arduino se reinicia cuando arranca la bomba: la bomba le está quitando energía. Dale sus propias pilas, separadas del Arduino.":
    "Bomba qallariptinmi Arduino musuqmanta qallarin: bombam kallpanta qichuchkan. Kikinpa pilankunata quy, Arduinomanta sapaqta.",
  "¿Por qué el programa riega con un pulso corto y luego espera?":
    "¿Imanasqataq programa pisi pulsowan parqun, chaymantataq suyan?",
  "Porque la bomba se cansa": "Bomba pisipasqanrayku",
  "Porque el agua tarda en bajar hasta el sensor":
    "Yaku sensorkama allillamanta uraykusqanrayku",
  "Porque el Arduino no sabe contar más de 20 segundos":
    "Arduino 20 segundomanta aswanta mana yupayta yachasqanrayku",
  "Si la bomba sigue hasta que el sensor note el agua, ya cayó demasiada. Con pulsos y espera, la tierra recibe solo lo que puede chupar.":
    "Sensor yakuta musyanankama bomba qatiptinqa, llumpay yakuñam urmarqun. Pulsokunawan suyaywanqa, allpa suquy atisqallantam chaskin.",
  "¿Dónde se conecta la bomba?": "¿Maymantaq bomba tinkikun?",
  "Directo al pin 7 del Arduino": "Arduinopa 7 pinninman chiqanta",
  "Al pin A0, junto al sensor": "A0 pinman, sensorpa waqtanman",
  "A los bornes COM y NO del relé, con sus propias pilas":
    "Relepa COM, NO bornenkunaman, kikinpa pilankunawan",
  "Un pin da muy poca corriente. El pin 7 solo maneja el relé, y el relé deja pasar la energía de las pilas hacia la bomba.":
    "Huk pinqa ancha pisi corrientetam qun. 7 pinqa relellatam kamachin, releñataq pilakunapa kallpanta bombaman pasachin.",
  "¿Para qué cuenta los pulsos el programa?":
    "¿Imapaqtaq programa pulsokunata yupan?",
  "Para dejar de bombear cuando el balde ya debe estar vacío":
    "Balde chusaqña kanan kaptin manaña bombeanapaq",
  "Para regar más rápido": "Aswan utqaylla parqunapaq",
  "Para calibrar el sensor": "Sensorta calibranapaq",
  "Una bomba que gira en seco se malogra. Al llegar a 60 pulsos el programa para, hasta que llenes el balde y aprietes RESET.":
    "Chakillapi muyuq bombaqa waqllikunmi. 60 pulsoman chayaspam programaqa sayan, baldeta huntachinaykikama, RESET-ta ñitinaykikama.",
  "¿Cuál es el mejor momento para regar?":
    "¿Mayqintaq parqunapaq aswan allin pacha?",
  "Al mediodía, con el sol más fuerte": "Chawpi punchaw, aswan sinchi intiwan",
  "Temprano o al atardecer, cuando el agua se evapora menos":
    "Tutapayta utaq inti yaykuyta, yaku aswan pisita wapsiman tukuptin",
  "Da igual la hora": "Ima horapas kikillanmi",
  "Con el sol fuerte, buena parte del agua se va al aire antes de llegar a la raíz. Regar temprano o tarde aprovecha cada litro.":
    "Sinchi intiwanqa, achka yakum wayraman ripun manaraq sapiman chayachkaspa. Tutapayta utaq tardeta parquspaqa sapa litrotam allinta llamkachinki.",
  "Proyecto: bebedero para cuyes y gallinas":
    "Proyecto: quwikunapaq wallpakunapaq yaku upyana",
  "Agua limpia todo el día": "Tukuy punchaw chuya yaku",
  "Los animales necesitan agua limpia todo el día, también cuando no estás. Este bebedero se llena solo: un sensor mira el nivel del agua y una bomba pequeña trae más desde un bidón. Y si el bidón se acaba, el programa apaga la bomba y te avisa.":
    "Uywakunaqa tukuy punchawmi chuya yakuta munanku, mana kaptiykipas. Kay upyanaqa kikillanmantam huntakun: huk sensormi yakupa sayayninta qawan, uchuy bombañataq bidonmanta aswan yakuta apamun. Bidon tukukuptinñataq, programam bombata wañuchin, willasunkitaq.",
  "Deja correr un día entero y mira los clics del relé. Luego cambia el sensor, el clima o el seguro: cada cambio empieza un día nuevo.":
    "Huk hunta punchawta purichiy, relepa clicninkunatapas qaway. Chaymanta sensorta, pachata utaq segurota tikray: sapa tikraymi musuq punchawta qallarichin.",
  "Un sensor de nivel hecho por ti: boya o sonda de alambres":
    "Qampa ruwasqayki sayay sensor: boya utaq alambre sonda",
  "Dos niveles, mínimo y lleno, para que la bomba no tiemble":
    "Iskay sayay, minimo hunta ima, bomba mana katatananpaq",
  "Un seguro de tiempo apaga la bomba si el bidón está vacío":
    "Tiempo segurom bombata wañuchin bidon chusaq kaptin",
  "Deja pasar un día entero con «Una boya» y cuenta los clics del relé.":
    "«Huk boya» nisqawan huk hunta punchawta pasachiy, relepa clicninkunatapas yupay.",
  "No cambies nada: el simulador empieza con una boya. Espera el resumen de las 24 horas. Con la velocidad 4× va más rápido.":
    "Ama imatapas tikraychu: simuladorqa huk boyawanmi qallarin. 24 horapa pisillapi willakuyninta suyay. 4× utqay kayninwanqa aswan utqaytam rin.",
  "Cambia a «Dos niveles» en un día fresco: que nunca falte agua y el relé haga pocos clics.":
    "Chiri-chiri punchawpi «Iskay sayay» nisqaman tikray: ama haykapipas yaku pisichunchu, relepas pisi clicllata ruwachun.",
  "Elige «Dos niveles» y «Fresco», y deja correr el día completo. Compara los clics con los de la boya.":
    "«Iskay sayay» nisqata «Chiri-chiri» nisqatapas akllay, hunta punchawtapas purichiy. Clickunata boyapa clicninkunawan tupanachiy.",
  "Mira qué pasa sin seguro: día de calor, seguro apagado y nadie llena el bidón.":
    "Mana segurowan imapas pasasqanta qaway: rupay punchaw, seguro wañusqa, manataq pipas bidonta huntachinchu.",
  "Elige «Calor» y apaga «Seguro de tiempo». Después de las 14:00 el bidón se acaba. No lo llenes: mira la bomba.":
    "«Rupay» nisqata akllay, «Tiempo seguro» nisqatapas wañuchiy. 14:00 pasaytam bidon tukukun. Ama huntachiychu: bombata qaway.",
  "Día de calor con el seguro puesto: cuando suene el aviso, llena el bidón a tiempo. Los animales no deben pasar más de 1 hora sin agua.":
    "Rupay punchaw, seguro churasqa: willakuy hapiptin, bidonta pachallanpi huntachiy. Uywakunaqa ama 1 horamanta aswanta mana yakuyuq kachunkuchu.",
  "Enciende «Seguro de tiempo» y elige «Calor». Cerca de las 14:00 baja la velocidad a 1×. Cuando se encienda AVISO, aprieta «Llenar el bidón».":
    "«Tiempo seguro» nisqata hapichiy, «Rupay» nisqatapas akllay. Yaqa 14:00 kaptin utqay kayninta 1×-man uraykachiy. WILLAKUY hapiptin, «Bidonta huntachiy» nisqata ñitiy.",
  "El cerebro. Mira el nivel cinco veces por segundo, maneja la bomba y cuenta cuánto tiempo lleva encendida.":
    "Ñutqu. Sapa segundopi pichqa kutitam sayayta qawan, bombata kamachin, hayka unay hapisqa kasqantapas yupan.",
  "Una boya con interruptor, o una sonda de tres alambres de acero. Le dice al Arduino si el agua llegó al mínimo o al lleno.":
    "Interruptorniyuq boya, utaq acero kimsa alambreyuq sonda. Yaku minimoman utaq huntaman chayasqantam Arduinoman willan.",
  "Hundida en el bidón, sube el agua por la manguera hasta el bebedero. No debe girar en seco.":
    "Bidonpi chulluchisqa, mangueranta yakuta upyanakama wichachin. Amam chakillapi muyunanchu.",
  "LED rojo de aviso": "Willakuq puka LED",
  "En el pin 8, con su resistencia de 220 Ω. Se enciende cuando el seguro apagó la bomba: toca llenar el bidón.":
    "8 pinpi, 220 Ω-niyuq resistenciantin. Seguro bombata wañuchiptinmi hapin: bidonta huntachinam.",
  "Un bebedero que se llena solo. Cuando el agua baja hasta el nivel mínimo, el Arduino enciende una bomba que trae agua de un bidón. Cuando llega al nivel lleno, la apaga.":
    "Kikillanmanta huntakuq upyana. Yaku minimo sayaykama uraykuptinmi, Arduino huk bombata hapichin; chaymi bidonmanta yakuta apamun. Hunta sayayman chayaptintaq, wañuchin.",
  "Sirve para cuyes, gallinas o conejos. Los días de calor beben el doble, y un cuy sin agua se enferma rápido. Tú sigues mirando a tus animales cada día; el bebedero solo cuida que el agua no falte entre una visita y otra.":
    "Quwikunapaq, wallpakunapaq utaq conejokunapaqmi allin. Rupay punchawkunaqa iskay kutitam upyanku, mana yakuyuq quwiñataq utqayllam unqun. Qamqa sapa punchawmi uywaykikunata qawachkallanki; upyanaqa huk watukuymanta hukkamallam yaku mana pisinanpaq waqaychan.",
  "Vas a usar la histéresis de «Relés y bombas»: dos niveles en vez de uno. Y vas a sumar algo nuevo: un seguro de tiempo.":
    "«Relekuna, bombakuna» yachanapa histeresisnintam llamkachinki: iskay sayay, mana hukllachu. Musuq kaqtapas yapanki: tiempo segurota.",
  "Un Arduino Uno, un módulo relé de 5 V, una bomba sumergible de 5 V, manguera delgada y un bidón de 5 litros o más. De bebedero sirve un táper hondo o una batea pequeña. Para avisar, un LED rojo con su resistencia de 220 Ω, o un zumbador.":
    "Huk Arduino Uno, 5 V-niyuq huk rele modulo, 5 V-niyuq yaku ukupi llamkaq bomba, llañu manguera, 5 litroyuq utaq aswan hatun bidon. Upyanapaqqa ukuyuq taper utaq uchuy batea allinmi. Willanapaqñataq, 220 Ω-niyuq resistenciantin puka LED, utaq huk zumbador.",
  "La bomba necesita su propia energía: un portapilas de 4 pilas AA.":
    "Bombaqa kikinpa kallpantam munan: 4 AA pilayuq portapilasta.",
  "El sensor de nivel lo puedes hacer tú. Hay dos caminos, y los dos son buenos.":
    "Sayay sensortaqa qam kikiykim ruwawaq. Iskay ñanmi kan, iskayninmi allin.",
  "Dos sensores de nivel": "Iskay sayay sensor",
  "Camino 1, la boya: un interruptor con flotador. Cuando el agua baja, la boya cae y cierra el contacto. Es limpia y dura años. Su punto débil: marca un solo nivel. Si la bomba obedece solo a la boya, arranca y para a cada sorbo.":
    "1 ñan, boya: tuytuqniyuq interruptor. Yaku uraykuptinmi, boya urman, contactotapas wichqan. Chuyam, achka watatam aypan. Pisi kallpan: huk sayayllatam señalan. Bomba boyallata kasuptinqa, sapa upyaypim qallarin, sayan.",
  "Camino 2, la sonda: tres alambres de acero inoxidable. Sirven rayos de bicicleta o clavos galvanizados. Uno llega hasta el fondo y va a GND. Otro llega hasta el nivel mínimo y el tercero hasta el nivel lleno. Cuando el agua toca un alambre, lo une con el del fondo.":
    "2 ñan, sonda: acero inoxidable kimsa alambre. Bicicletapa rayonkuna utaq galvanizado clavokunapas allinmi. Hukninmi pampankama chayan, GND-mantaq rin. Huknintaq minimo sayaykama chayan, kimsa kaqñataq hunta sayaykama. Yaku huk alambreta llamiptinmi, pampapi kaqwan huñun.",
  "La sonda marca dos niveles y casi no cuesta. Su punto débil: los alambres se ensucian y se gastan. No uses cobre pelado: suelta un óxido verde que hace daño a los animales.":
    "Sondaqa iskay sayaytam señalan, yaqa mana chaniyuqmi. Pisi kallpan: alambrekunam qachachakun, tukukuntaq. Ama lluchusqa antata llamkachiychu: qumir oxidotam kacharin, chaymi uywakunata dañan.",
  "Si prefieres la boya, conéctala entre el pin 2 y GND. Para que la bomba no tiemble, no la apagues apenas la boya suba: déjala bombear 15 segundos más. Ese tiempo extra hace el trabajo del segundo nivel.":
    "Boyata aswan munaspaqa, 2 pinpa GND-pa chawpinman tinkiy. Bomba mana katatananpaqqa, ama wañuchiychu boya wichariptin kama: 15 segundotawan bombeananta saqiy. Chay yapasqa tiempom iskay kaq sayaypa llamkayninta ruwan.",
  "1. Relé, lado de control: VCC al pin 5V, GND a GND e IN al pin 7.":
    "1. Rele, kamachina ladon: VCC-ta 5V pinman, GND-ta GND-man, IN-ta 7 pinman.",
  "2. Relé, lado de la bomba: el positivo de las pilas va al borne COM. Del borne NO sale un cable al cable rojo de la bomba. El cable negro de la bomba vuelve al negativo de las pilas. La bomba nunca va directo a un pin del Arduino.":
    "2. Rele, bombapa ladon: pilakunapa positivonmi COM borneman rin. NO bornemantam huk cable bombapa puka cablenman lluqsin. Bombapa yana cablenñataq pilakunapa negativonman kutin. Bombaqa manam haykapipas Arduinopa pinninman chiqanta rinchu.",
  "3. Sonda: el alambre largo, el que llega al fondo, va a GND. El alambre del nivel mínimo va al pin A1. El del nivel lleno, al pin A2. Sujétalos en una tablita, separados dos dedos, sin que se toquen.":
    "3. Sonda: suni alambre, pampankama chayaq, GND-manmi rin. Minimo sayaypa alambrenmi A1 pinman rin. Hunta sayaypa kaqñataq A2 pinman. Huk tablachapi hapichiy, iskay dedo karunchasqata, mana llaminakunankupaq.",
  "4. Aviso: del pin 8 sale la resistencia de 220 Ω, y de ella la pata larga del LED rojo. La pata corta va a GND.":
    "4. Willakuy: 8 pinmantam 220 Ω-niyuq resistencia lluqsin, paymantataq puka LED-pa suni chakin. Pisi chakinñataq GND-man rin.",
  "5. Pon el bidón en el suelo, junto al bebedero. La bomba va al fondo del bidón. La manguera sale por la boca del bidón, sube y entra al bebedero por arriba, amarrada al borde.":
    "5. Bidonta pampapi churay, upyanapa waqtanpi. Bombaqa bidonpa pampanmanmi rin. Mangueram bidonpa siminta lluqsin, wichan, hinaspa upyanaman hawanta yaykun, kantunman watasqa.",
  "6. La punta de la manguera debe quedar más alta que el agua del bidón. Si queda más baja, el agua sigue pasando sola aunque la bomba se apague, y el bebedero rebalsa. Si no puedes subirla, haz un huequito con un alfiler en la manguera, dentro del bidón y arriba del agua: por ahí entra aire y corta el paso.":
    "6. Manguerapa puntanqa bidonpa yakunmanta aswan hawapim kanan. Aswan uraypi kaptinqa, yakuqa kikillanmanta pasachkallanmi bomba wañuptinpas, upyanataq llimparin. Mana wichachiyta atispaqa, alfilerwan huk uchkuchata mangueraman ruway, bidonpa ukunpi, yakupa hawanpi: chaynintam wayra yaykun, yakupa pasaynintapas kuchun.",
  "Mínimo, lleno y un seguro": "Minimo, hunta, huk seguro",
  "Con dos niveles, la bomba enciende cuando el agua baja del mínimo y no para hasta el lleno. Luego descansa mientras los animales beben todo lo que hay entre los dos. Pocos arranques, relé y bomba que duran.":
    "Iskay sayaywanqa, bombam hapin yaku minimomanta uraykuptin, manataq sayanchu huntakama. Chaymanta saman, uywakuna iskayninpa chawpinpi kaq yakuta upyanankukama. Pisi qallariy; rele, bombapas unaytam aypan.",
  "El agua que queda bajo el mínimo es tu reserva. Si el bidón se acaba, los animales todavía tienen esa agua mientras llegas.":
    "Minimopa uranpi puchuq yakum waqaychasqayki. Bidon tukukuptinqa, uywakunaqa chay yakuyuqraqmi kanku chayamunaykikama.",
  "El seguro de tiempo es una pregunta más: ¿la bomba lleva demasiado rato encendida? Llenar el bebedero toma menos de un minuto. Si pasa más, algo anda mal: el bidón está vacío o la manguera se salió. El programa apaga la bomba y enciende el LED rojo.":
    "Tiempo seguroqa huk tapukuytawanmi: ¿bombaqa llumpay unayñachu hapisqa kachkan? Upyana huntachiyqa huk minutomanta aswan pisitam aypan. Aswan unay kaptinqa, imapas manam allinchu: bidon chusaqmi, utaq manguera lluqsirqun. Programam bombata wañuchin, puka LED-tapas hapichin.",
  "El seguro también te salva si el alambre del nivel lleno se suelta. Sin él, la bomba vaciaría el bidón entero en el piso del corral.":
    "Hunta sayaypa alambren kacharikuptinpas, segurom salvasunki. Mana segurowanqa, bombam hunta bidonta kanchapa pampanman chusaqyachinman.",
  "const int RELE = 7, AVISO = 8; El relé está en el pin 7 y el LED rojo en el pin 8.":
    "const int RELE = 7, AVISO = 8; Releqa 7 pinpim kachkan, puka LED-ñataq 8 pinpi.",
  "const long MAXIMO = 60000; El seguro: 60 000 milisegundos son 60 segundos. Mide cuánto tarda tu bomba en llenar el bebedero y pon el doble.":
    "const long MAXIMO = 60000; Seguro: 60 000 milisegundom 60 segundo. Bombayki upyanata hayka unaypi huntachisqanta tupuy, iskay kutitataq churay.",
  "long inicio = 0; bool bomba = false, fallo = false; La memoria del programa: cuándo arrancó la bomba, si está encendida y si el seguro ya saltó.":
    "long inicio = 0; bool bomba = false, fallo = false; Programapa yuyaynin: haykapi bomba qallarisqan, hapisqachu kachkan, seguro saltarqunñachu.",
  "En void setup() van cuatro órdenes: pinMode(RELE, OUTPUT); pinMode(AVISO, OUTPUT); pinMode(A1, INPUT_PULLUP); pinMode(A2, INPUT_PULLUP); INPUT_PULLUP enciende una resistencia que el Arduino trae adentro: mantiene la lectura alta, cerca de 1023, mientras nada toque el alambre. Lo que sigue va dentro de void loop() { }.":
    "void setup() ukupim tawa kamachiy rin: pinMode(RELE, OUTPUT); pinMode(AVISO, OUTPUT); pinMode(A1, INPUT_PULLUP); pinMode(A2, INPUT_PULLUP); INPUT_PULLUP-mi Arduinopa ukunpi apasqan resistenciata hapichin: tupusqatam hawapi hapin, yaqa 1023-pi, mana imapas alambreta llamichkaptin. Qatiqkunaqa void loop() { } ukupim rin.",
  "bool tocaMinimo = analogRead(A1) < 900; bool tocaLleno = analogRead(A2) < 900; Cuando el agua une un alambre con GND, su lectura baja. Menos de 900 quiere decir: el agua llega hasta aquí.":
    "bool tocaMinimo = analogRead(A1) < 900; bool tocaLleno = analogRead(A2) < 900; Yaku huk alambreta GND-wan huñuptinmi, tupusqan uraykun. 900-manta aswan pisiqa niyta munan: yakum kaykama chayan.",
  "if (!tocaMinimo && !bomba && !fallo) { bomba = true; inicio = millis(); } Si el agua ya no llega al mínimo, enciende la bomba y anota la hora. El signo ! quiere decir «no». millis() cuenta los milisegundos desde que el Arduino se encendió.":
    "if (!tocaMinimo && !bomba && !fallo) { bomba = true; inicio = millis(); } Yaku manaña minimoman chayaptinqa, bombata hapichin, horatapas qillqan. ! señalqa «mana» niyta munan. millis()-mi Arduino hapisqanmantapacha milisegundokunata yupan.",
  "if (tocaLleno) bomba = false; Si el agua llegó al nivel lleno, apaga.":
    "if (tocaLleno) bomba = false; Yaku hunta sayayman chayaptinqa, wañuchin.",
  "if (bomba && millis() - inicio > MAXIMO) { bomba = false; fallo = true; } El seguro: si la bomba lleva más de 60 segundos, la apaga y recuerda el fallo.":
    "if (bomba && millis() - inicio > MAXIMO) { bomba = false; fallo = true; } Seguro: bomba 60 segundomanta aswan unay kaptinqa, wañuchin, pantaytapas yuyan.",
  "digitalWrite(RELE, bomba); digitalWrite(AVISO, fallo); Pasa las dos decisiones a los pines: el relé y el LED rojo.":
    "digitalWrite(RELE, bomba); digitalWrite(AVISO, fallo); Iskay akllasqakunatam pinkunaman pasachin: releman, puka LED-man.",
  "delay(200); Espera un momento y vuelve a mirar.":
    "delay(200); Huk ratulla suyan, hinaspa musuqmanta qawan.",
  "Primero, sin bomba y sin agua. Conecta el Arduino, el relé, el LED y los tres alambres al aire. Al encender, el relé hace clic: el programa cree que el bebedero está vacío.":
    "Ñawpaqtaqa mana bombawan, mana yakuwan. Arduinota, releta, LED-ta, kimsa alambrekunatapas wayrapi tinkiy. Hapichiptiykim rele clic nin: programaqa upyana chusaq kasqantam yuyan.",
  "Une con un cable el alambre de GND con los otros dos, como si el agua los cubriera: el relé debe soltar. Separa solo el del nivel lleno: el relé sigue quieto. Separa también el del mínimo: el relé hace clic. Eso es la histéresis trabajando.":
    "Huk cablewan GND-pa alambrenta huk iskaywan huñuy, yaku paykunata pampachkanman hina: releqa kacharinanmi. Hunta sayaypa kaqllata rakiy: releqa mana kuyuspam qipan. Minimopa kaqtapas rakiy: rele clic nin. Chaymi histeresis llamkachkan.",
  "Ahora prueba el seguro: deja los alambres al aire y espera. Al minuto, el relé suelta solo y el LED rojo se enciende. Aprieta RESET para empezar de nuevo.":
    "Kunanñataq segurota pruebay: alambrekunata wayrapi saqiy, hinaspa suyay. Huk minutomantam rele kikillanmanta kacharin, puka LED-pas hapin. Musuqmanta qallarinapaq RESET-ta ñitiy.",
  "Si el relé hace todo al revés, tu módulo se activa con LOW. Escribe digitalWrite(RELE, !bomba);":
    "Rele tukuyta tikrasqata ruwaptinqa, moduloykiqa LOW-wanmi hapin. digitalWrite(RELE, !bomba); nispa qillqay.",
  "Recién entonces pon el agua y la bomba. Haz la primera prueba con un adulto y con el Arduino lejos del agua.":
    "Chayraqmi yakuta bombatapas churay. Ñawpaq pruebata kuraq runawan ruway, Arduino yakumanta karupi kachkaptin.",
  "Los cuyes roen y las gallinas picotean todo. Guarda el Arduino, el relé y las pilas en un táper cerrado, colgado en alto y fuera del corral. Pasa los cables por dentro de una manguera vieja.":
    "Quwikunaqa kachunku, wallpakunañataq tukuy imata chuqchanku. Arduinota, releta, pilakunatapas wichqasqa taperpi waqaychay, hawapi warkusqata, kanchapa hawanpi. Cablekunata mawka manguerapa ukunta pasachiy.",
  "El agua y la electrónica van separadas: el táper siempre más alto que el bidón y el bebedero. Haz que los cables bajen y vuelvan a subir antes de entrar al táper, para que las gotas no entren.":
    "Yakuwan electronicawanqa sapaqmi rin: taperqa sapa kutim bidonmanta upyanamantapas aswan hawapi. Cablekunata uraykachiy, hinaspa musuqmanta wichachiy manaraq taperman yaykuchkaptinku, sutukuna mana yaykunanpaq.",
  "Agua limpia: lava el bebedero y los alambres cada dos o tres días con una escobilla, y el bidón una vez por semana. El agua vieja cría verdín y enferma a los animales. Tapa el bidón para que no entre polvo ni guano.":
    "Chuya yaku: upyanata alambrekunatapas sapa iskay utaq kimsa punchaw escobillawan mayllay, bidontañataq semanapi huk kutita. Mawka yakuqa laquta wiñachin, uywakunatapas unquchin. Bidonta kirpay, ñutu allpa, wanupas mana yaykunanpaq.",
  "El bebedero automático no reemplaza tu visita. El LED rojo solo sirve si alguien lo ve: mira a tus animales todos los días. Cuando llenes el bidón, aprieta RESET.":
    "Kikillanmanta llamkaq upyanaqa manam watukuyniykita rantinchu. Puka LED-qa pipas qawaptillanmi allin: sapa punchaw uywaykikunata qaway. Bidonta huntachispaqa, RESET-ta ñitiy.",
  "Usa solo pilas, USB o un panel solar pequeño. Nunca el enchufe de la pared: con agua cerca es muy peligroso.":
    "Pilakunallata, USB-llata utaq uchuy inti panelllata llamkachiy. Amapuni pirqapi enchufeta: yaku waqtanpiqa ancha manchakuypaqmi.",
  "La bomba no para y el agua rebalsa: el alambre del nivel lleno está suelto, muy alto o sucio. O el agua pasa sola por la manguera: sube su punta.":
    "Bomba mana sayanchu, yakupas llimparin: hunta sayaypa alambrenmi kacharisqa, ancha hawapi utaq qachachasqa. Utaq yakum kikillanmanta mangueranta pasan: puntanta wichachiy.",
  "La bomba nunca arranca: mira el LED rojo. Si está encendido, el seguro ya saltó: llena el bidón y aprieta RESET. Si está apagado, una gota o suciedad une los alambres por arriba: sécalos y sepáralos más.":
    "Bomba manam haykapipas qallarinchu: puka LED-ta qaway. Hapisqa kaptinqa, seguroñam saltarqun: bidonta huntachiy, RESET-tapas ñitiy. Wañusqa kaptinqa, huk sutu utaq qacham alambrekunata hawanta huñun: chakichiy, aswantapas karunchay.",
  "El LED rojo se enciende aunque hay agua en el bidón: la bomba es lenta o la manguera está doblada. Mide cuánto tarda en llenar y sube MAXIMO.":
    "Bidonpi yaku kachkaptinpas puka LED hapin: bombam allillamanta llamkan, utaq mangueram qiwisqa. Hayka unaypi huntachisqanta tupuy, MAXIMO-tapas wichachiy.",
  "El relé tiembla: los alambres del mínimo y del lleno terminan casi a la misma altura. Sepáralos al menos tres dedos.":
    "Rele katatan: minimopa huntapa alambrenkunam yaqa kikin sayaypi tukunku. Kimsa dedotapas karunchay.",
  "Con agua de lluvia o de puquio muy pura, la sonda puede no notar el agua. Mira la lectura en el Monitor Serie y cambia el 900 por 1000, o usa una boya.":
    "Para yakuwan utaq ancha chuya pukyu yakuwanqa, sondaqa ichapas yakuta mana musyanmanchu. Tupusqanta Monitor Seriepi qaway, 900-tapas 1000-wan tikray, utaq huk boyata llamkachiy.",
  "¿Qué pasa si la bomba obedece a un solo nivel, sin ninguna espera?":
    "¿Imataq pasan bomba huk sayayllata kasuptin, mana ima suyaywan?",
  "El agua se enfría": "Yaku chiriyan",
  "La bomba arranca y para a cada sorbo, y el relé se gasta":
    "Bombam sapa upyaypi qallarin, sayan, relepas tukukun",
  "El bebedero nunca se llena": "Upyanaqa manam haykapipas huntakunchu",
  "Con un solo nivel, cada sorbo baja el agua del límite y la bomba vuelve a arrancar. Con dos niveles descansa entre el lleno y el mínimo.":
    "Huk sayayllawanqa, sapa upyaymi yakuta limitemanta uraykachin, bombapas musuqmanta qallarin. Iskay sayaywanqa huntapa minimopa chawpinpim saman.",
  "¿Para qué sirve el seguro de tiempo?": "¿Imapaqtaq tiempo seguro allin?",
  "Para apagar la bomba y avisar si lleva demasiado rato sin lograr llenar":
    "Bombata wañuchinapaq, willanapaqpas, llumpay unay mana huntachiyta atispa kaptin",
  "Para que los animales beban más despacio":
    "Uywakuna aswan allillamanta upyanankupaq",
  "Para que la bomba llene más rápido": "Bomba aswan utqaylla huntachinanpaq",
  "Si la bomba no logra llenar en un minuto, el bidón está vacío o algo se soltó. Apagarla la protege, y el LED rojo te avisa.":
    "Bomba huk minutopi mana huntachiyta atiptinqa, bidonmi chusaq, utaq imapas kacharikurqun. Wañuchiymi bombata waqaychan, puka LED-ñataq willasunki.",
  "¿Por qué la sonda no debe ser de cobre pelado?":
    "¿Imanasqataq sondaqa mana lluchusqa antamantachu kanan?",
  "Porque el cobre no deja pasar la electricidad":
    "Anta electricidadta mana pasachisqanrayku",
  "Porque el cobre flota": "Anta tuytusqanrayku",
  "Porque suelta un óxido verde que hace daño a los animales":
    "Uywakunata dañaq qumir oxidota kacharisqanrayku",
  "El cobre se oxida dentro del agua. El acero inoxidable aguanta mucho más y no ensucia el agua que beben.":
    "Antaqa yaku ukupim oxidakun. Acero inoxidableqa aswan unaytam aguantan, upyasqanku yakutapas manam qachachanchu.",
  "El bebedero ya es automático. ¿Qué te toca hacer a ti?":
    "Upyanaqa kikillanmantañam llamkan. ¿Imataq qamta tupasunki ruwanayki?",
  "Nada: ya no hace falta ir al corral":
    "Manam imapas: manañam kanchaman rinachu",
  "Solo cambiar las pilas una vez al año":
    "Watapi huk kutilla pilakunata tikray",
  "Mirar a los animales cada día, lavar el bebedero y llenar el bidón":
    "Sapa punchaw uywakunata qaway, upyanata mayllay, bidonta huntachiy",
  "El agua vieja enferma y el bidón se acaba. El bebedero ayuda entre una visita y otra, pero no reemplaza tu cuidado.":
    "Mawka yakuqa unquchinmi, bidonpas tukukunmi. Upyanaqa huk watukuymanta hukkamam yanapan, ichaqa manam waqaychayniykita rantinchu.",
  "Tres días: {u} L gastados · {p} L perdidos · {s} h de sed.":
    "Kimsa punchaw: {u} L gastasqa · {p} L usuchisqa · {s} h yakunayay.",
  "El día sin riego, las plantas sufrieron.":
    "Mana parqusqa punchawmi yurakuna ñakarirqaku.",
  "Cambia los ajustes y reinicia.":
    "Allichasqakunata tikray, hinaspa reiniciay.",
  "Sin sed, pero se perdió mucha agua.":
    "Mana yakunayaspa, ichaqa achka yakum usurqun.",
  "¡Poca agua y ninguna sed!": "¡Pisi yaku, mana ima yakunayay!",
  "Sin sed. ¿Puedes gastar menos agua?":
    "Mana yakunayaspa. ¿Aswan pisi yakuta gastayta atiwaqchu?",
  "Balde vacío: el seguro apagó la bomba para que no trabaje en seco.":
    "Chusaq balde: segurom bombata wañuchirqun, chakillapi mana llamkananpaq.",
  "Mucha agua de golpe: se hace charco y se escurre fuera.":
    "Qunqayllamanta achka yaku: quchachata ruwan, hawamantaq suchun.",
  "Riegas con regadera, despacio y temprano.":
    "Regaderawanmi parqunki, allillamanta, tutapayta.",
  "El almácigo tiene sed: el suelo está en {s} %.":
    "Almacigo yakunayachkan: allpaqa {s} %-pim kachkan.",
  "Día 2: hoy nadie pudo venir a regar.":
    "2 punchaw: kunanqa manam pipas parquq hamuyta atirqunchu.",
  "Mediodía: el sol se llevaría el agua. El riego descansa.":
    "Chawpi punchaw: intim yakuta apakunman. Parquyqa saman.",
  "Pulso corto. Ahora espera: el agua baja hasta el sensor.":
    "Pisi pulso. Kunanqa suyay: yakum sensorkama uraykun.",
  "Suelo seco: la bomba riega sin parar.":
    "Chaki allpa: bombam mana sayaspa parqun.",
  "Espera: el agua del pulso todavía baja hasta el sensor.":
    "Suyay: pulsopa yakunqa sensorkamaraqmi uraykuchkan.",
  "Suelo húmedo: {s} %. No hace falta regar.":
    "Huqu allpa: {s} %. Manam parqunachu.",
  REGADERA: "REGADERA",
  DESCANSO: "SAMAY",
  "BALDE VACÍO": "CHUSAQ BALDE",
  "Tres días en el almácigo": "Kimsa punchaw almacigopi",
  "Sensor · bomba · balde": "Sensor · bomba · balde",
  "Almácigo con sensor de humedad, bomba y balde. El suelo está en {s} % y quedan {b} L en el balde.":
    "Humedad sensorniyuq, bombayuq, baldeyuq almacigo. Allpaqa {s} %-pim kachkan, baldepitaq {b} L puchun.",
  "DÍA {d}": "{d} PUNCHAW",
  "SOL FUERTE": "SINCHI INTI",
  Gastado: "Gastasqa",
  Perdido: "Usuchisqa",
  Sed: "Yakunayay",
  "A mano": "Makiwan",
  "Si está seco": "Chaki kaptin",
  Pulsos: "Pulso",
  "Sin programa: riegas tú, cada mañana a las 7:00.":
    "Mana programawan: qammi parqunki, sapa tutapay 7:00-ta.",
  "Faltar el día 2": "2 punchaw mana hamuy",
  "Descanso al mediodía": "Chawpi punchaw samay",
  "La bomba giró en seco y se malogró. Con el seguro, el programa la apaga a tiempo.":
    "Bombam chakillapi muyurqun, hinaspa waqllikurqun. Segurowanqa, programam pachallanpi wañuchin.",
  "Día terminado: bebieron {b} L · {c} clics del relé · {s} h sin agua.":
    "Punchaw tukusqa: {b} L upyarqaku · relepa {c} clicnin · {s} h mana yakuyuq.",
  "Llena el bidón apenas suene el aviso.":
    "Willakuy hapiptin kama bidonta huntachiy.",
  "Tantos clics gastan el relé: prueba con dos niveles.":
    "Chay achka clicmi releta tukun: iskay sayaywan pruebay.",
  "¡Buen día en el corral!": "¡Kanchapi allin punchaw!",
  "¡Aviso! La bomba no logró llenar: el bidón está vacío. Llénalo pronto.":
    "¡Willakuy! Bombaqa manam huntachiyta atirqunchu: bidonmi chusaq. Utqaylla huntachiy.",
  "Bidón vacío y la bomba sigue girando en seco: se calienta.":
    "Chusaq bidon, bombataq chakillapi muyuchkallan: quñichkan.",
  "El bebedero está vacío: los animales no tienen agua.":
    "Upyanam chusaq: uywakunaqa manam yakuyuqchu.",
  "Con una sola boya, la bomba arranca a cada sorbo: ya van {c} clics.":
    "Huk boyallawanqa, bombam sapa upyaypi qallarin: {c} clicñam rin.",
  "Nivel bajo: la bomba llena el bebedero.":
    "Pisi sayay: bombam upyanata huntachin.",
  "Hay agua para todos: el bebedero está en {n} %.":
    "Llapanpaqmi yaku kan: upyanaqa {n} %-pim kachkan.",
  "BOMBA MALOGRADA": "WAQLLISQA BOMBA",
  "Un día en el corral": "Huk punchaw kanchapi",
  "Bidón · bomba · bebedero": "Bidon · bomba · upyana",
  "Corral con cuyes y una gallina. El bebedero está en {n} % y quedan {b} L en el bidón.":
    "Quwikunayuq, huk wallpayuq kancha. Upyanaqa {n} %-pim kachkan, bidonpitaq {b} L puchun.",
  BOYA: "BOYA",
  LLENO: "HUNTA",
  MÍNIMO: "MINIMO",
  CALOR: "RUPAY",
  FRESCO: "CHIRI-CHIRI",
  Bebedero: "Upyana",
  Clics: "Clickuna",
  "Sin agua": "Mana yakuyuq",
  "Una boya": "Huk boya",
  "Dos niveles": "Iskay sayay",
  Fresco: "Chiri-chiri",
  Calor: "Rupay",
  "Seguro de tiempo": "Tiempo seguro",
  "Llenar el bidón": "Bidonta huntachiy",
};

export default dict;
