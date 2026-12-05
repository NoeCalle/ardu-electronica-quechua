// Proyectos del nivel básico: «Pila de papas» y «La maceta que avisa» (lecciones y simuladores).
// Clave = texto en español tal como aparece en el código. Las cadenas que ya están en otros
// diccionarios (por ejemplo "LED rojo", "En serie" o "Día de sol") no se repiten aquí.
const dict: Record<string, string> = {
  // ── Lección: Proyecto pila de papas ────────────────────────────────────────
  "Proyecto: pila de papas": "Proyecto: papa pila",
  "Electricidad hecha en casa": "Wasipi ruwasqa electricidad",
  "¿Puede una papa encender una luz? Una sola no. Cuatro en fila, sí. En este proyecto vas a fabricar tu propia pila con papas, clavos y cobre. No va a alumbrar tu casa, pero vas a ver con tus ojos de dónde sale el voltaje de cualquier pila.":
    "¿Huk papa kanchayta kanchachiyta atinmanchu? Sapallanqa manam. Sinrupi tawa papaqa arí. Kay proyectopim kikiykipa pilaykita ruwanki papakunawan, clavokunawan, antawan. Manam wasiykita kanchanqachu, ichaqa ñawiykiwanmi qawanki maymantam mayqin pilapapas voltajen lluqsisqanta.",
  "Agrega papas y cambia la forma de conectarlas. Mira el voltaje y la corriente, y busca cuándo enciende el LED.":
    "Papakunata yapay, imayna tinkisqa kasqantapas tikray. Voltajeta corrienteta qaway, hinaspa LED haykap kanchasqanta maskay.",
  "Una papa con un clavo de zinc y un cobre da cerca de 0,85 V":
    "Huk papam, zinc clavowan antawan, yaqa 0,85 V-ta qun",
  "En serie los voltajes se suman: cuatro papas pasan de 3 V":
    "Seriepiqa voltajekuna yapakun: tawa papam 3 V-ta llallin",
  "Dan muy poca corriente: alcanza para un LED rojo con brillo débil":
    "Ancha pisi corrientetam qunku: puka LED pisillata kanchananpaqmi aypan",
  "Enciende el LED con papas crudas.": "Chawa papakunawan LED-ta kanchachiy.",
  "El LED rojo pide 1,7 V y cada papa da 0,85 V. Además tiene que pasar al menos 0,1 mA.":
    "Puka LED-mi 1,7 V-ta mañan, sapa papañataq 0,85 V-ta qun. Chaymantapas 0,1 mA-llapas pasananmi.",
  "Ahora conecta 4 papas o más en paralelo. ¿Qué pasa con el voltaje?":
    "Kunanqa 4 papata utaq aswan achkata paralelopi tinkiy. ¿Imataq voltajewan pasan?",
  "En paralelo todos los cobres van juntos y todos los clavos van juntos.":
    "Paralelopiqa llapan antakunam kuska rin, llapan clavokunapas kuskam rin.",
  "Cambia el cobre por otro clavo de zinc en 2 papas o más. ¿Cuánto voltaje queda?":
    "2 papapi utaq aswan achkapi antata huk zinc clavowan tikray. ¿Hayka voltajetaq qipan?",
  "Elige «Dos de zinc» en los metales.":
    "Metalkunapi «Iskaynin zinc» nisqata akllay.",
  "Enciende el LED con solo 3 papas, con zinc y cobre.":
    "3 papallawan LED-ta kanchachiy, zincwan antawan.",
  "Con 3 papas crudas el voltaje alcanza, pero la corriente es muy poca. Hay una forma de que la papa deje pasar más corriente.":
    "3 chawa papawanqa voltaje aypanmi, ichaqa corrienteqa ancha pisillam. Papa aswan corrienteta pasachinanpaqmi huk ruway kan.",
  "Cada papa es una celda de la pila. Su jugo deja que los dos metales reaccionen. También sirven limones.":
    "Sapa papam pilapa huk celdan. Yakunmi iskaynin metal reaccionananta saqin. Limonkunapas allinmi.",
  "Están cubiertos de zinc. Son el lado negativo de cada papa. Un clavo común, sin zinc, da menos voltaje.":
    "Zincwan qatasqam kachkanku. Sapa papapa negativo lawninmi. Comun clavoqa, mana zincniyuq, aswan pisi voltajetam qun.",
  "Es el lado positivo. Sirve un trozo grueso de cobre sacado de un cable eléctrico viejo.":
    "Positivo lawmi. Mawka electrico cablemanta hurqusqa rakta anta pedazom allin.",
  "El rojo es el que menos voltaje pide: unos 1,7 V. Uno azul o blanco necesita casi el doble.":
    "Puka kaqmi aswan pisi voltajeta mañan: yaqa 1,7 V-ta. Anqas utaq yuraq kaqñataq yaqa iskay kuti aswanta munan.",
  "Para unir una papa con la siguiente. Sirven cables con pinza o alambre delgado bien enrollado en cada metal.":
    "Huk papata qatiqninwan tinkinapaq. Pinzayuq cablekuna allinmi, utaq sapa metalman allin maytusqa llañu alambre.",
  "Multímetro, si tienes": "Multimetro, kapusuptiyki",
  "Para medir el voltaje de cada papa y encontrar la que está mal conectada.":
    "Sapa papapa voltajenta tupunapaq, mana allin tinkisqa kaqta tarinapaqpas.",
  "Qué vas a construir": "Imatam ruwanki",
  "Una pila de verdad, hecha con cuatro papas. Con ella vas a encender un LED rojo. El brillo es débil: se ve mejor con la luz apagada.":
    "Chiqap pila, tawa papawan ruwasqa. Chaywanmi puka LED-ta kanchachinki. Pisillatam kanchan: kanchay wañusqa kaptinmi aswan allinta rikukun.",
  "No sirve para alumbrar ni para cargar un celular, porque una papa da muy poca corriente. Sirve para algo mejor: entender cómo funciona cualquier pila. La de tu linterna también tiene dos materiales distintos y una pasta húmeda entre ellos.":
    "Manam kanchanapaqchu, manataqmi celularta huntachinapaqchu, papa ancha pisi corrienteta qusqanrayku. Aswan allinpaqmi: mayqin pilapas imayna llamkasqanta hamutanapaq. Linternaykipa pilanpas iskay hukniraq materialniyuqmi, chawpinkupitaq huqu pastayuq.",
  "Por qué funciona": "Imanasqam llamkan",
  "El zinc del clavo suelta electrones con más facilidad que el cobre. El jugo de la papa, que es un poco ácido, permite esa reacción. Si unes los dos metales con un cable, los electrones viajan del zinc al cobre: eso ya es corriente.":
    "Clavopa zincninmi antamanta aswan mana sasallata electronkunata kacharin. Papapa yakunmi, pisi puchqu kaspa, chay reaccionta saqin. Iskaynin metalta huk cablewan tinkiptiykiqa, electronkunam zincmanta antaman rin: chayqa corrienteñam.",
  "La energía no sale de la papa. Sale del zinc, que se gasta poco a poco. La papa solo hace de puente entre los dos metales. Por eso con dos metales iguales no pasa nada.":
    "Kallpaqa manam papamantachu lluqsin. Zincmantam lluqsin, paymi pisi pisillamanta tukukun. Papaqa iskaynin metalpa chawpinpi chakallam. Chayraykum iskay kikin metalwanqa mana imapas pasanchu.",
  "Cada papa da cerca de 0,85 V. Como viste en Serie y paralelo, en serie los voltajes se suman: cuatro papas dan unos 3,4 V. En paralelo el voltaje no sube.":
    "Sapa papam yaqa 0,85 V-ta qun. Serie, paralelo yachanapi qawasqaykiman hina, seriepiqa voltajekuna yapakun: tawa papam yaqa 3,4 V-ta qun. Paralelopiqa voltaje manam wichanchu.",
  "Qué necesitas": "Imakunatam munanki",
  "Todo se consigue en casa o en una ferretería: 4 papas grandes, 4 clavos galvanizados, medio metro de alambre de cobre grueso, un LED rojo y unos cables delgados.":
    "Llapanmi wasipi utaq ferreteriapi tarikun: 4 hatun papa, 4 galvanizado clavo, kuskan metro rakta anta alambre, huk puka LED, hinaspa llañu cablekuna.",
  "Si no hay papas grandes, sirven limones. Si no tienes cables con pinza, enrolla alambre delgado bien apretado en cada metal. En la pestaña Piezas está el detalle de cada cosa.":
    "Hatun papa mana kaptinqa, limonkunapas allinmi. Pinzayuq cable mana kapusuptiykiqa, llañu alambreta sapa metalman allin matisqata maytuy. Piezakuna pestañapim sapa imamanta willakuy kachkan.",
  "Pasos de armado": "Huñunapaq ruwaykuna",
  "1. Pide ayuda a una persona adulta para cortar y pelar el alambre de cobre. Necesitas 4 trozos de unos 5 cm.":
    "1. Anta alambreta kuchunapaq lluchunapaqpas kuraq runata yanapasunaykipaq mañakuy. Yaqa 5 cm-niyuq 4 pedazotam munanki.",
  "2. Clava en cada papa un clavo galvanizado y un trozo de cobre, separados unos 3 cm. No deben tocarse dentro de la papa.":
    "2. Sapa papaman huk galvanizado clavota huk anta pedazotapas satiy, yaqa 3 cm karunchasqata. Papa ukupiqa manam tupanakunankuchu.",
  "3. Une con un cable el cobre de la primera papa con el clavo de la segunda. Sigue igual hasta la cuarta: siempre cobre con clavo.":
    "3. Ñawpaq papapa antanta iskay kaq papapa clavonwan huk cablewan tinkiy. Chaynallata tawa kaq papakama qatipay: sapa kuti antata clavowan.",
  "4. Quedan libres un clavo en una punta y un cobre en la otra. Son el negativo y el positivo de tu pila.":
    "4. Huk puntapi huk clavo, huknin puntapitaq huk anta mana tinkisqa qipan. Chaykunam pilaykipa negativon positivon.",
  "5. Conecta la pata larga del LED al cobre libre y la pata corta al clavo libre. Aquí no hace falta resistencia: las papas dan tan poca corriente que el LED no corre peligro.":
    "5. LED-pa suni chakinta mana tinkisqa antaman tinkiy, uchuy chakintañataq mana tinkisqa clavoman. Kaypiqa manam resistencia munakunchu: papakunaqa ancha pisi corrientetam qunku, chaymi LED mana imananchu.",
  "6. Apaga la luz o tapa el LED con la mano para ver su brillo.":
    "6. Kanchayta wañuchiy utaq LED-ta makiykiwan llantuy, kanchasqanta qawanaykipaq.",
  "Cómo probarlo": "Imaynatam pruebana",
  "Si tienes un multímetro, mide en voltios cada papa: la punta roja en el cobre y la negra en el clavo. Debe marcar entre 0,7 y 0,9 V. Las cuatro en fila deben pasar de 3 V.":
    "Multimetro kapusuptiykiqa, sapa papata voltiokunapi tupuy: puka puntata antapi, yanatañataq clavopi. 0,7 V-manta 0,9 V-kamam qawachinan. Sinrupi tawantinmi 3 V-ta llallinan.",
  "Sin multímetro, el LED es tu medidor. Si enciende, la fila está bien armada.":
    "Mana multimetroyuq kaspaqa, LED-mi tupunayki. Kanchaptinqa, sinruqa allin huñusqam kachkan.",
  "Si no enciende": "Mana kanchaptinqa",
  "Dale la vuelta al LED. Como viste en Diodos y LEDs, solo deja pasar la corriente en un sentido.":
    "LED-ta tikray. Diodokuna hinaspa LED-kuna yachanapi qawasqaykiman hina, huk lawllamanmi corrienteta pasachin.",
  "Revisa la fila: cobre con clavo, cobre con clavo. Una papa conectada al revés resta voltaje en vez de sumar.":
    "Sinruta qawapay: anta clavowan, anta clavowan. Tikrasqa tinkisqa papaqa voltajetam qichun, manam yapanchu.",
  "Mira que el clavo y el cobre no se toquen dentro de la papa, y que los cables aprieten bien el metal.":
    "Qaway: papa ukupi clavowan antawan ama tupanakuchunchu, cablekunapas metalta allinta hapichun.",
  "Si el brillo sigue muy débil, hierve las papas unos 8 minutos y deja que enfríen. La papa cocida deja pasar mucho mejor la corriente.":
    "Ancha pisillataraq kanchaptinqa, papakunata yaqa 8 minuto timpuchiy, hinaspa chiriyananta saqiy. Yanusqa papaqa aswan allintam corrienteta pasachin.",
  "No comas las papas que usaste: se quedan con restos de zinc y cobre. Al terminar, lávate las manos.":
    "Llamkachisqayki papakunata ama mikuychu: zincpa antapa puchunkunawanmi qipanku. Tukuspaykiqa makiykita mayllakuy.",
  "¿De dónde sale la energía de la pila de papas?":
    "¿Maymantataq papa pilapa kallpan lluqsin?",
  "Del almidón de la papa": "Papapa almidonninmanta",
  "Del zinc del clavo, que reacciona y se gasta":
    "Clavopa zincninmanta, reaccionaspa tukukuq",
  "Del LED": "LED-manta",
  "El zinc suelta electrones y se va gastando. La papa solo hace de puente entre el zinc y el cobre.":
    "Zincmi electronkunata kacharin, hinaspa pisi pisillamanta tukukun. Papaqa zincwan antapa chawpinpi chakallam.",
  "Conectas 4 papas en paralelo. ¿Cuánto voltaje tienes?":
    "4 papata paralelopi tinkinki. ¿Hayka voltajetaq kapusunki?",
  "Unos 3,4 V": "Yaqa 3,4 V",
  "Unos 0,85 V": "Yaqa 0,85 V",
  "En paralelo el voltaje no se suma: queda el de una sola papa. Para sumar voltajes hay que conectar en serie.":
    "Paralelopiqa voltaje manam yapakunchu: huk papallapa voltajenmi qipan. Voltajekunata yapanapaqqa seriepim tinkina.",
  "¿Por qué se usa un LED rojo y no uno azul?":
    "¿Imanasqataq puka LED-ta llamkachinchik, manataq anqastachu?",
  "Porque el rojo gasta más corriente":
    "Puka kaq aswan corrienteta tukusqanrayku",
  "Porque el rojo necesita menos voltaje para encender":
    "Puka kaq kanchananpaq aswan pisi voltajeta munasqanrayku",
  "Porque el azul se quema con las papas":
    "Anqas kaq papakunawan rupasqanrayku",
  "El LED rojo enciende desde unos 1,7 V. El azul pide cerca de 3 V, y con tan poca corriente apenas se vería.":
    "Puka LED-qa yaqa 1,7 V-mantam kanchan. Anqas kaqñataq yaqa 3 V-ta mañan, chayna pisi corrientewanqa yaqa manam rikukunmanchu.",
  "Clavas dos clavos galvanizados iguales en una papa. ¿Qué mide el multímetro?":
    "Huk papaman iskay kikin galvanizado clavota satinki. ¿Imatataq multimetro tupun?",
  "Casi 0 V": "Yaqa 0 V",
  "Con dos metales iguales ninguno empuja más que el otro. El voltaje aparece solo cuando los metales son distintos.":
    "Iskay kikin metalwanqa manam mayqinpas hukninmanta aswanta tanqanchu. Metalkuna hukniraq kaptillanmi voltaje rikurin.",

  // ── Simulador de la pila de papas ──────────────────────────────────────────
  "Papas, clavos, cobre y un LED rojo":
    "Papakuna, clavokuna, anta, huk puka LED",
  "{n} papas {conexion}: {v} V, {i} mA por el LED, que está {estado}":
    "{n} papa {conexion}: {v} V, LED-nta {i} mA; LED {estado}",
  "en serie": "seriepi",
  "en paralelo": "paralelopi",
  CORRIENTE: "CORRIENTE",
  "PAPAS HERVIDAS": "YANUSQA PAPAKUNA",
  "PAPAS CRUDAS": "CHAWA PAPAKUNA",
  "Número de papas": "Hayka papa",
  Conexión: "Tinkiy",
  "Tipo de papa": "Imayna papa",
  Crudas: "Chawa",
  Hervidas: "Yanusqa",
  Metales: "Metalkuna",
  "Zinc y cobre": "Zinc, anta",
  "Dos de zinc": "Iskaynin zinc",
  "Con dos metales iguales no hay voltaje: ninguno empuja más que el otro. Hacen falta zinc y cobre.":
    "Iskay kikin metalwanqa manam voltaje kanchu: manam mayqinpas hukninmanta aswanta tanqanchu. Zincwan antawanmi munakun.",
  "En paralelo el voltaje no se suma: sigue en {v} V y el LED rojo pide 1,7 V. Conéctalas en serie.":
    "Paralelopiqa voltaje manam yapakunchu: {v} V-llapim qipan, puka LED-ñataq 1,7 V-ta mañan. Seriepi tinkiy.",
  "{v} V no alcanzan. El LED rojo empieza a encender cerca de 1,7 V: agrega más papas.":
    "{v} V manam aypanchu. Puka LED-qa yaqa 1,7 V-wanmi kanchayta qallarin: aswan papakunata yapay.",
  "Con {v} V el LED queda justo en el límite: todavía no pasa corriente. Agrega una papa más.":
    "{v} V-wanqa LED-qa limitellapim qipan: corrienteqa manaraqmi pasanchu. Huk papatawan yapay.",
  "Pasan apenas {i} mA. El LED brilla tan poco que solo se nota a oscuras. Agrega una papa más.":
    "{i} mA-llam pasan. LED-qa ancha pisillatam kanchan, tutayaypillam rikukun. Huk papatawan yapay.",
  "¡Enciende! Pasan {i} mA: un brillo débil, que se ve mejor en un cuarto oscuro.":
    "¡Kanchanmi! {i} mA-mi pasan: pisillatam kanchan, tutayaq cuartopim aswan allinta rikukun.",
  "Pasan {i} mA y el LED se ve claro. La papa hervida deja pasar mucho mejor la corriente.":
    "{i} mA-mi pasan, LED-pas sutillam rikukun. Yanusqa papaqa aswan allintam corrienteta pasachin.",

  // ── Lección: Proyecto la maceta que avisa ──────────────────────────────────
  "Proyecto: la maceta que avisa": "Proyecto: willakuq maceta",
  "La tierra pide agua con una luz": "Allpam kanchaywan yakuta mañakun",
  "Las plantas no hablan, pero su tierra puede avisar por ellas. Con dos clavos, un transistor y un LED vas a armar una luz que se enciende cuando la maceta está seca. Sin Arduino y sin programar: solo con lo que ya sabes de transistores y divisores de voltaje.":
    "Yurakunaqa manam rimankuchu, ichaqa allpankum paykunapa rantinpi willayta atin. Iskay clavowan, huk transistorwan, huk LED-wanmi maceta chaki kaptin kanchaq kanchayta huñunki. Mana Arduinowan, mana programaspa: transistorkunamanta voltaje rakiqkunamanta ña yachasqallaykiwan.",
  "Cambia la humedad de la tierra y mira cuándo enciende el LED. Después prueba otra resistencia R1 para decidir qué tan seca debe estar la tierra antes de avisar.":
    "Allpapa humedadninta tikray, LED haykap kanchasqantapas qaway. Chaymanta huk R1 resistenciawan pruebay, manaraq willachkaptin allpa hayka chaki kananta akllanaykipaq.",
  "La tierra húmeda conduce la electricidad; la tierra seca casi no":
    "Huqu allpaqa electricidadta pasachinmi; chaki allpaqa yaqa manam",
  "El transistor enciende el LED cuando la corriente ya no se escapa por la tierra":
    "Corriente allpanta manaña ayqiptinmi transistor LED-ta kanchachin",
  "La resistencia R1 decide qué tan seca debe estar la tierra para avisar":
    "R1 resistenciam kamachin, willananpaq allpa hayka chaki kananta",
  "Deja secar la tierra hasta 30 % o menos y mira cómo el LED pide agua.":
    "Allpata 30 %-kama utaq aswan pisikama chakinanta saqiy, hinaspa LED imayna yakuta mañakusqanta qaway.",
  "Baja la humedad con el deslizador o pulsa «Día de sol» varias veces.":
    "Kuyuchinawan humedadta uraykachiy, utaq «Inti punchaw» nisqata achka kuti ñitiy.",
  "Ahora riega hasta que el LED se apague, con 70 % o más.":
    "Kunanqa LED wañunankama parquy, 70 %-wan utaq aswanwan.",
  "Pulsa «Regar». Con R1 de 100 kΩ hace falta empapar la tierra.":
    "«Parquy» nisqata ñitiy. 100 kΩ R1-wanqa allpatam nuyuchina.",
  "Provoca una falsa alarma: que el LED pida agua con la tierra todavía húmeda, a 60 % o más.":
    "Yanqa willakuyta ruway: allpa huquraq kachkaptin, 60 %-pi utaq aswanpi, LED yakuta mañakuchun.",
  "Una R1 pequeña manda mucha corriente a la base. La tierra tiene que estar empapada para llevársela toda.":
    "Uchuy R1-qa achka corrientetam baseman kachan. Llapanta apananpaqqa allpa nuyum kanan.",
  "Haz que avise solo cuando de verdad falta agua: apagado con 45 % de humedad y encendido entre 30 % y 40 %.":
    "Chiqaptapuni yaku pisiptillan willachun: 45 % humedadwan wañusqa, 30 %-manta 40 %-kamañataq kanchachkaq.",
  "Solo una de las tres R1 deja el LED apagado a 45 %. Elígela y baja la humedad poco a poco.":
    "Kimsa R1-manta hukllam 45 %-pi LED-ta wañusqata saqin. Chayta akllay, hinaspa humedadta pisi pisillamanta uraykachiy.",
  "Transistor NPN": "NPN transistor",
  "El interruptor del circuito. Sirve un 2N2222 o un BC547. Con un poquito de corriente en la base enciende el LED.":
    "Circuitopa interruptornin. 2N2222 utaq BC547 allinmi. Basepi pisi corrientellawanmi LED-ta kanchachin.",
  "Son la sonda. Clavados en la tierra, a unos 3 cm uno del otro, sienten cuánto conduce. Mejor galvanizados: se oxidan menos.":
    "Paykunam sonda. Allpaman satisqa, yaqa 3 cm karunchasqa, allpa hayka pasachisqanta musyanku. Galvanizado kaqmi aswan allin: aswan pisitam oxidakun.",
  "El aviso. Encendido quiere decir: la tierra está seca.":
    "Willakuy. Kanchachkaptinqa kaytam nin: allpaqa chakim.",
  "Resistencias de 470 kΩ y 470 Ω": "470 kΩ, 470 Ω resistenciakuna",
  "La de 470 kΩ es R1: lleva corriente a la base. La de 470 Ω protege al LED. Ten a mano también una de 100 kΩ y una de 1 MΩ para ajustar.":
    "470 kΩ kaqmi R1: baseman corrienteta apan. 470 Ω kaqñataq LED-ta waqaychan. 100 kΩ kaqta 1 MΩ kaqtapas makiykipi hapiy, allichanaykipaq.",
  "Da la energía. Mientras la tierra está húmeda casi no se gasta.":
    "Kallpata qun. Allpa huqu kanankamaqa yaqa manam tukukunchu.",
  "Protoboard y cables": "Protoboard, cablekuna",
  "Para armar sin soldar. Dos cables largos van desde la protoboard hasta los clavos.":
    "Mana soldaspa huñunapaq. Iskay suni cablem protoboardmanta clavokunakama rin.",
  "Un aviso de riego. Dos clavos en la tierra sienten si está húmeda o seca. Cuando se seca, un LED rojo se enciende y te dice: hay que regar.":
    "Parquypaq willakuy. Allpapi iskay clavom huqu utaq chaki kasqanta musyan. Chakiptinmi huk puka LED kanchan, hinaspa nisunki: parqunañam.",
  "Sirve para una maceta, para un almácigo o para una cama pequeña de hortalizas. No riega solo: eso lo harás más adelante con un Arduino y una bomba. Este circuito solo avisa, pero lo hace con muy pocas piezas.":
    "Macetapaq, almacigopaq utaq verdurakunapa uchuy camanpaqmi allin. Manam kikillanmantachu parqun: chaytaqa qipamanmi Arduinowan bombawan ruwanki. Kay circuitoqa willallanmi, ichaqa ancha pisi piezallawanmi ruwan.",
  "Cómo funciona": "Imaynam llamkan",
  "El agua de la tierra lleva sales disueltas, y por eso la tierra húmeda conduce la electricidad. La tierra seca casi no conduce. Entre los dos clavos, la tierra se comporta como una resistencia que cambia: pequeña si está mojada, enorme si está seca.":
    "Allpapa yakunqa chullusqa kachikunayuqmi, chayraykum huqu allpa electricidadta pasachin. Chaki allpaqa yaqa manam pasachinchu. Iskaynin clavopa chawpinpi allpaqa tikrakuq resistencia hinam: huqu kaspaqa uchuylla, chaki kaspañataq ancha hatun.",
  "Es el mismo divisor de voltaje de la luz de noche, pero en el lugar del LDR está la tierra. La resistencia R1 trae un poco de corriente desde el positivo hasta la base del transistor. Los clavos unen esa misma base con el negativo, pasando por la tierra.":
    "Tuta kanchaypa kikin voltaje rakiqninmi, ichaqa LDR-pa rantinpim allpa kachkan. R1 resistenciam positivomanta transistorpa basenkama pisi corrienteta apamun. Clavokunañataq chay kikin baseta negativowan tinkinku, allpanta pasaspa.",
  "Con la tierra húmeda, la corriente de R1 se escapa por la tierra. A la base le queda muy poco voltaje, el transistor no conduce y el LED está apagado.":
    "Allpa huqu kaptinqa, R1-pa corrientenmi allpanta ayqin. Basepaqqa ancha pisi voltajellam qipan, transistor manam pasachinchu, LED-pas wañusqam kachkan.",
  "Con la tierra seca, la corriente ya no tiene por dónde escapar y entra a la base. Como viste en Transistores, un poquito de corriente en la base deja pasar mucha por el LED. Por eso este circuito se enciende cuando falta algo.":
    "Allpa chaki kaptinqa, corrienteqa manañam maynintapas ayqiyta atinchu, chaymi baseman yaykun. Transistorkuna yachanapi qawasqaykiman hina, basepi pisi corrientellam LED-nta achka corrienteta pasachin. Chayraykum kay circuitoqa imapas pisiptin kanchan.",
  "Un transistor NPN, un LED rojo, una resistencia de 470 kΩ, otra de 470 Ω, una pila de 9 V con su broche, una protoboard, cables y dos clavos largos.":
    "Huk NPN transistor, huk puka LED, huk 470 kΩ resistencia, huktaq 470 Ω, 9 V-niyuq pila brochentin, huk protoboard, cablekuna, hinaspa iskay suni clavo.",
  "Los clavos pueden ser de cualquier ferretería. Si no tienes protoboard, puedes unir las patas enrollando los cables y cubriendo cada unión con cinta aislante. En la pestaña Piezas está el detalle de cada cosa.":
    "Clavokunaqa mayqin ferreteriamantapas kanmanmi. Protoboard mana kapusuptiykiqa, chakikunata tinkiyta atinki cablekunata maytuspa, sapa tinkisqatapas cinta aislantewan qataspa. Piezakuna pestañapim sapa imamanta willakuy kachkan.",
  "1. Pon el transistor en la protoboard con la cara plana hacia ti. En el 2N2222 las patas son, de izquierda a derecha: emisor, base y colector. En el BC547 van al revés.":
    "1. Transistorta protoboardman churay, pampa uyanta qamman qawachispa. 2N2222-pi chakikunaqa, lluqimanta pañaman: emisor, base, colector. BC547-piñataq tikrasqam rin.",
  "2. Une el emisor con el negativo de la pila.":
    "2. Emisorta pilapa negativonwan tinkiy.",
  "3. Conecta la pata corta del LED al colector. La pata larga va a la resistencia de 470 Ω, y la otra punta de esa resistencia va al positivo.":
    "3. LED-pa uchuy chakinta colectorman tinkiy. Suni chakinmi 470 Ω resistenciaman rin, chay resistenciapa huknin puntanñataq positivoman.",
  "4. Pon la resistencia R1, de 470 kΩ, entre el positivo y la base.":
    "4. 470 kΩ R1 resistenciata positivowan basewan chawpinman churay.",
  "5. Lleva un cable largo desde la base hasta un clavo, y otro cable largo desde el negativo hasta el otro clavo. Pide ayuda a una persona adulta para cortar y pelar los cables.":
    "5. Huk suni cableta basemanta huk clavokama apay, huk suni cabletañataq negativomanta huknin clavokama. Cablekunata kuchunapaq lluchunapaqpas kuraq runata yanapasunaykipaq mañakuy.",
  "6. Clava los dos clavos en la tierra, a unos 3 cm uno del otro. No deben tocarse.":
    "6. Iskaynin clavota allpaman satiy, yaqa 3 cm karunchasqata. Manam tupanakunankuchu.",
  "7. Conecta la pila al final, cuando todo lo demás esté en su sitio.":
    "7. Pilataqa tukuyninpiña tinkiy, wakin llapan sitionpi kachkaptinña.",
  "Antes de ir a la maceta, deja los clavos al aire. El aire no conduce, igual que la tierra muy seca: el LED debe encender.":
    "Macetaman manaraq richkaspa, clavokunata wayrapi saqiy. Wayraqa manam pasachinchu, ancha chaki allpa hinam: LED-mi kanchanan.",
  "Ahora junta los dos clavos hasta que se toquen. Toda la corriente de R1 se va por ahí y el LED debe apagarse. Si pasa eso, tu circuito funciona.":
    "Kunanqa iskaynin clavota tupanakunankukama huñuy. R1-pa llapan corrientenmi chayninta rin, LED-ñataq wañunan. Chayna kaptinqa, circuitoykiqa allintam llamkan.",
  "Clava los clavos en tierra recién regada: el LED queda apagado. Deja pasar los días sin regar y un día lo verás encendido.":
    "Clavokunata chayraq parqusqa allpaman satiy: LED-qa wañusqam qipan. Mana parquspa punchawkuna pasananta saqiy, huk punchawmi kanchachkaqta rikunki.",
  "Si no funciona, y cómo ajustarlo": "Mana llamkaptinqa, imaynatam allichana",
  "Si el LED nunca enciende, ni con los clavos al aire, revisa que no esté al revés y que las patas del transistor estén en su lugar.":
    "LED mana haykapipas kanchaptinqa, clavokuna wayrapi kachkaptinpas, qawapay: ama tikrasqachu kachun, transistorpa chakinkunapas sitionpi kachun.",
  "Si pide agua aunque acabas de regar, la tierra no alcanza a llevarse la corriente. Acerca los clavos, húndelos más o cambia R1 por una de 1 MΩ.":
    "Chayraq parquchkaptiykipas yakuta mañakuptinqa, allpa manam corrienteta apayta aypanchu. Clavokunata asuykachiy, aswan ukuman satiy, utaq R1-ta 1 MΩ kaqwan tikray.",
  "Si no avisa aunque la tierra ya está seca, haz lo contrario: separa los clavos o usa una R1 más pequeña. Con una R1 muy grande el LED brilla menos, porque llega menos corriente a la base.":
    "Allpa chakiña kachkaptinpas mana willaptinqa, huk lawninta ruway: clavokunata karunchay utaq aswan uchuy R1-ta churay. Ancha hatun R1-wanqa LED aswan pisitam kanchan, baseman aswan pisi corriente chayasqanrayku.",
  "Con las semanas los clavos se oxidan y conducen peor. Líjalos o cámbialos de vez en cuando.":
    "Semanakuna pasaptinmi clavokuna oxidakun, hinaspa aswan mana allinta pasachinku. Lijay utaq mayninpi musuqwan tikray.",
  "Con el LED apagado la pila dura meses. Encendido la gasta en pocos días. Así que cuando avise, riega.":
    "LED wañusqa kaptinqa pila killakunatam kawsan. Kanchachkaspañataq pisi punchawllapim tukun. Chaynaqa, willaptinqa, parquy.",
  "Usa solo la pila. Nunca conectes este circuito al enchufe de la pared.":
    "Pilallata llamkachiy. Amapuni kay circuitota pirqapi enchufeman tinkiychu.",
  "¿Por qué el LED se apaga cuando riegas?":
    "¿Imanasqataq parquptiyki LED wañun?",
  "Porque el agua moja el LED": "Yaku LED-ta huquchasqanrayku",
  "Porque la tierra húmeda conduce y se lleva la corriente que iba a la base":
    "Huqu allpa pasachispa baseman riq corrienteta apasqanrayku",
  "Porque la pila se descansa": "Pila samasqanrayku",
  "La tierra húmeda es un camino fácil hacia el negativo. La base se queda sin corriente y el transistor deja de conducir.":
    "Huqu allpaqa negativoman mana sasa ñanmi. Baseqa mana corrienteyuqmi qipan, transistorñataq manaña pasachinchu.",
  "El LED pide agua aunque acabas de regar. ¿Qué puedes hacer?":
    "Chayraq parquchkaptiykipas LED yakuta mañakun. ¿Imatataq ruwawaq?",
  "Usar una R1 más grande o acercar los clavos":
    "Aswan hatun R1-ta churay utaq clavokunata asuykachiy",
  "Quitar la resistencia del LED": "LED-pa resistencianta hurquy",
  "Con una R1 más grande llega menos corriente a la base, y con los clavos más cerca la tierra se lleva más. Las dos cosas hacen que avise más tarde.":
    "Aswan hatun R1-wanqa baseman aswan pisi corrientem chayan, clavokuna aswan kaylla kaptinñataq allpa aswanta apan. Iskayninmi aswan qipata willachin.",
  "Sacas los clavos de la tierra y los dejas al aire. ¿Qué pasa?":
    "Clavokunata allpamanta hurqunki, hinaspa wayrapi saqinki. ¿Imataq pasan?",
  "El LED se apaga": "LED wañun",
  "El transistor se quema": "Transistor rupan",
  "El LED se enciende, porque el aire no conduce":
    "LED kanchan, wayra mana pasachisqanrayku",
  "El aire se comporta como la tierra muy seca: no se lleva la corriente de R1. Toda entra a la base y el LED enciende.":
    "Wayraqa ancha chaki allpa hinam: manam R1-pa corriententa apanchu. Llapanmi baseman yaykun, LED-pas kanchan.",
  "¿Para qué sirve la resistencia de 470 Ω?": "¿Imapaqtaq 470 Ω resistencia?",
  "Para medir la humedad": "Humedadta tupunapaq",
  "Para proteger al LED de demasiada corriente":
    "LED-ta nisyu corrientemanta waqaychanapaq",
  "Para que la tierra conduzca mejor": "Allpa aswan allinta pasachinanpaq",
  "Como en todos los circuitos con LED, una resistencia en serie limita la corriente para que no se queme.":
    "LED-niyuq llapa circuitokunapi hina, seriepi huk resistenciam corrienteta harkan, LED mana rupananpaq.",

  // ── Simulador de la maceta que avisa ───────────────────────────────────────
  "Dos clavos, un transistor y un LED": "Iskay clavo, huk transistor, huk LED",
  "Maceta con {h} por ciento de humedad: la tierra mide {r}, la base tiene {v} V y el LED está {estado}":
    "Maceta, {h} % humedadniyuq: allpa {r}, basepi {v} V, LED {estado}",
  TIERRA: "ALLPA",
  AVISO: "WILLAKUY",
  "Pide agua": "Yakunayan",
  Tierra: "Allpa",
  "Humedad de la tierra": "Allpapa humedadnin",
  Seca: "Chaki",
  "Poco húmeda": "Pisi huqu",
  Húmeda: "Huqu",
  Empapada: "Nuyu",
  Regar: "Parquy",
  "Resistencia R1": "R1 resistencia",
  "Falsa alarma: la tierra todavía está húmeda y el LED ya pide agua. Prueba con una R1 más grande.":
    "Yanqa willakuy: allpaqa huquraqmi kachkan, LED-ñataq yakuta mañakuchkanña. Aswan hatun R1-wan pruebay.",
  "La tierra está seca y el LED pide agua, pero brilla poco: por una R1 tan grande llega muy poca corriente a la base.":
    "Allpaqa chakim, LED-pas yakuta mañakun, ichaqa pisillatam kanchan: chayna hatun R1-ntaqa ancha pisi corrientellam baseman chayan.",
  "La tierra seca casi no conduce. La corriente de R1 entra a la base, el transistor conduce y el LED pide agua.":
    "Chaki allpaqa yaqa manam pasachinchu. R1-pa corrientenmi baseman yaykun, transistor corrienteta pasachin, LED-ñataq yakuta mañakun.",
  "La tierra húmeda conduce y se lleva la corriente de R1. A la base le quedan {v} V: con menos de 0,65 V el transistor no conduce.":
    "Huqu allpaqa pasachinmi, hinaspa R1-pa corriententa apan. Basepaqqa {v} V-llam qipan: 0,65 V-manta pisi kaptinqa transistor manam pasachinchu.",
};

export default dict;
