// Proyectos «Puerta del gallinero» e «Incubadora de huevos», con sus simuladores, en quechua chanka.
// Traducción hecha con IA: debe revisarla una persona hablante de Ayacucho.
const dict: Record<string, string> = {
  "Proyecto: puerta del gallinero": "Proyecto: wallpa wasipa punkun",
  "Abre al amanecer, cierra al anochecer":
    "Achikyaptin kichan, tutayaptin wichqan",
  "Las gallinas madrugan más que tú, y de noche hay que protegerlas del zorro. En este proyecto vas a construir una puerta que se abre sola al amanecer y se cierra sola al anochecer. Usarás un sensor de luz, un servo y dos ideas nuevas: dos límites distintos y una espera.":
    "Wallpakunaqa qammanta aswan tutapaytam hatarinku, tutañataq atuqmanta waqaychana. Kay proyectopim huk punkuta ruwanki: achikyaptin kikillanmanta kichakun, tutayaptinñataq kikillanmanta wichqakun. Kanchay sensorta, servota, iskay musuq yuyaytawan llamkachinki: iskay hukniraq limiteta, huk suyaytawan.",
  "Deja correr el día con los ajustes como están y mira el fallo. Luego cambia los dos límites y la espera hasta que todas las gallinas duerman a salvo.":
    "Punchawta purichiy ajustekunata imayna kasqanpi saqispa, hinaspa pantayta qaway. Chaymanta iskaynin limiteta suyaytapas tikray, llapa wallpakuna waqaychasqa puñunankukama.",
  "Un LDR mira el cielo y un servo mueve la puerta":
    "Huk LDR-mi cielota qawan, huk servoñataq punkuta kuyuchin",
  "Dos límites distintos: uno para abrir y otro para cerrar":
    "Iskay hukniraq limite: huknin kichanapaq, huknintaq wichqanapaq",
  "Una espera de minutos para que una nube o una linterna no la muevan":
    "Minutokuna suyay, puyupas linternapas punkuta mana kuyuchinanpaq",
  "Mira el fallo: con los dos límites en 400 y sin espera, deja que la puerta se mueva 6 veces o más en un día.":
    "Pantayta qaway: iskaynin limite 400-pi kachkaptin, mana suyayniyuq, punkuta huk punchawpi 6 kutita utaq aswanta kuyunanta saqiy.",
  "No cambies nada. Al amanecer y al atardecer la luz tiembla cerca de 400 y la puerta baila.":
    "Ama imatapas tikraychu. Achikyaypi chisiyaypipas kanchayqa 400-pa hichpanpim katatan, punkuñataq tusun.",
  "Termina un día con las 5 gallinas adentro y sin que entre el zorro.":
    "Huk punchawta tukuy 5 wallpa ukupi kachkaptin, atuqpas mana yaykuptin.",
  "Baja «Cerrar bajo» a 150 para que cierre cuando ya entró la última, y pon una espera de 10 min para que la linterna no abra la puerta.":
    "«Wichqay, aswan pisi kaptin» nisqata 150-man uraykachiy, qipa kaq wallpa ña yaykuptin wichqananpaq; 10 min suyaytapas churay, linterna punkuta mana kichananpaq.",
  "Logra un día a salvo en que la puerta se mueva solo 2 veces: una para abrir y otra para cerrar.":
    "Waqaychasqa punchawta ruway, punku 2 kutillata kuyuptin: huk kutita kichananpaq, huk kutitañataq wichqananpaq.",
  "Ni el nubarrón de la 1 de la tarde ni la linterna de la noche deben moverla. Separa los dos límites y usa la espera.":
    "Manam 13:00 horapi hatun yana puyupas, tuta linternapas punkuta kuyuchinanchu. Iskaynin limiteta karunchay, suyaytapas llamkachiy.",
  "Las gallinas madrugan: que la puerta abra antes de las 06:00, con todas a salvo y solo 2 movimientos.":
    "Wallpakunaqa tutapaytam hatarinku: punku 06:00 manaraq kachkaptin kichachun, llapanku waqaychasqa, 2 kuyuyllawan.",
  "Baja «Abrir sobre» a 200. Con un límite tan bajo, solo la espera impide que la linterna abra la puerta de noche.":
    "«Kichay, aswan kaptin» nisqata 200-man uraykachiy. Chayna uchuy limitewanqa, suyayllam harkan linterna tuta punkuta kichananta.",
  "El cerebro. Lee la luz una vez por segundo y decide si ya es de día o de noche.":
    "Ñutqu. Sapa segundopi huk kutita kanchayta qawan, hinaspa punchawñachu tutañachu kasqanta akllan.",
  "Mira el cielo. Con una resistencia de 10 kΩ forma un divisor de voltaje que entrega un número de 0 a 1023.":
    "Cielotam qawan. 10 kΩ-niyuq resistenciawan voltaje rakiqta ruwan, chaymi 0-manta 1023-kama huk yupayta qun.",
  "El músculo. Con un palito largo y un hilo, sube y baja la puerta.":
    "Kallpa. Suni kaspichawan hilowan punkuta huqarin, uraykachin.",
  "Dos de 10 kΩ: una para el divisor del LDR y otra para el botón.":
    "10 kΩ-niyuq iskay: huknin LDR-pa voltaje rakiqninpaq, huknintaq botonpaq.",
  "Botón manual": "Manual boton",
  "Para abrir o cerrar la puerta a mano cuando tú lo decidas.":
    "Qam munaptiyki punkuta makiykiwan kichanapaq utaq wichqanapaq.",
  "Una puerta pequeña para el gallinero, que sube y baja sola. Un sensor de luz mira el cielo. Cuando amanece, un servo levanta la puerta y las gallinas salen a comer. Cuando anochece y ya todas entraron, el servo la baja.":
    "Wallpa wasipaq uchuy punku, kikillanmanta wichaq uraykuq. Huk kanchay sensormi cielota qawan. Achikyaptinmi huk servo punkuta huqarin, wallpakunañataq mikuq lluqsinku. Tutayaptin, llapanku ña yaykuptinñataq, servo punkuta uraykachin.",
  "En tu casa ya saben cuándo encerrar a las gallinas, y lo hacen bien. Esta puerta no reemplaza ese cuidado. Ayuda el día que la familia vuelve tarde de la chacra o sale de viaje, porque el zorro no perdona una noche con la puerta abierta.":
    "Wasiykipiqa ñam yachanku haykap wallpakunata wichqanata, allintataqmi ruwanku. Kay punkuqa manam chay cuidaypa rantinchu. Yanapanmi ayllu chakramanta tardeta kutimuptin utaq karuta riptin, atuqqa manam huk tutallatapas kichasqa punkuta pampachanchu.",
  "Hazla primero como maqueta, con una caja de cartón. Cuando funcione varios días seguidos, recién llévala al gallinero de verdad.":
    "Ñawpaqtaqa maquetata hina ruway, carton cajawan. Achka punchaw qatinasta allinta llamkaptinñam, chayraq chiqap wallpa wasiman apanki.",
  "Un Arduino Uno, un LDR, dos resistencias de 10 kΩ, un servomotor, un botón, una protoboard y cables. Para la energía: el cable USB con un banco de energía, y un portapilas de 4 pilas AA para el servo.":
    "Huk Arduino Uno, huk LDR, 10 kΩ-niyuq iskay resistencia, huk servomotor, huk boton, huk protoboard, cablekuna. Kallpapaq: USB cable huk kallpa waqaychanawan (banco de energía), servopaqñataq 4 AA pilayuq portapilas.",
  "Para la puerta: una lámina liviana de cartón grueso, plástico corrugado o triplay delgado, dos listones de madera como guías, un palito de unos 15 cm, hilo de pescar y un contrapeso, que puede ser una bolsita con piedras.":
    "Punkupaq: rakta cartonmanta, plastico corrugadomanta utaq llañu triplaymanta mana llasaq lamina; guiapaq iskay kullu liston; yaqa 15 cm-niyuq kaspicha; challwana hilo; huk contrapeso, rumichayuq bolsachapas kanmanmi.",
  "Casi todo se consigue sin gastar: el cartón de una caja, los listones de una jaba de fruta, el hilo de un costal. En la pestaña Piezas está el detalle de cada pieza electrónica.":
    "Yaqa llapanmi mana qullqita gastaspa tarikun: cajapa cartonnin, fruta jabapa listonninkuna, costalpa hilon. Piezakuna pestañapim sapa pieza electronicamanta willakuy kachkan.",
  "Cómo se mueve la puerta": "Imaynatam punku kuyun",
  "La puerta sube y baja entre dos guías, como una compuerta de acequia. Así el zorro no puede abrirla empujando con el hocico.":
    "Punkuqa iskay guiapa chawpinpim wichan uraykun, yarqapa compuertan hina. Chaynapim atuq sinqanwan tanqaspa mana kichayta atinchu.",
  "El brazo del servo es muy corto: solo movería la puerta unos centímetros. Por eso se le pega un palito de 15 cm. Cuando el servo gira de 0 a 90 grados, la punta del palito sube unos 20 cm y jala la puerta con un hilo.":
    "Servopa marqanqa ancha uchuyllam: punkuta pisi centimetrollata kuyuchinman. Chayraykum 15 cm-niyuq kaspichata ratachinchik. Servo 0 gradomanta 90 gradokama muyuptinmi, kaspichapa puntan yaqa 20 cm-ta wichan, hinaspa hilowan punkuta aysan.",
  "Pero un palito largo le quita fuerza al servo. Un servo pequeño levanta apenas unos 50 gramos en la punta de ese palito. La solución es un contrapeso: otro hilo sale de la puerta, pasa por un clavo liso arriba y termina en una bolsita con piedras. El contrapeso carga casi todo el peso y el servo solo hace la diferencia.":
    "Ichaqa suni kaspichaqa servopa kallpantam pisiyachin. Uchuy servoqa chay kaspichapa puntanpi yaqa 50 gramollatam huqarin. Allichanapaqqa contrapesom: huk hilo punkumanta lluqsin, hawapi lluchka clavonta pasan, hinaspa rumichayuq bolsachapi tukun. Contrapesom yaqa llapa llasayta apan, servoñataq puchuqllata.",
  "Deja la puerta un poco más pesada que el contrapeso. Así, si se acaba la energía, la puerta tiende a bajar y no a subir.":
    "Punkuta contrapesomanta aslla aswan llasaqta saqiy. Chaynapim, kallpa tukukuptin, punkuqa uraykuyta munan, manam wichaytachu.",
  "1. Sin conectar la energía, pon el LDR en la protoboard. Una pata va a 5 V. La otra pata va al pin A0 y también a una resistencia de 10 kΩ que termina en GND. Es el divisor de voltaje de Luz y distancia: más luz, número más alto.":
    "1. Kallpata manaraq tinkispa, LDR-ta protoboardman churay. Huk chakin 5 V-man rin. Huknin chakinñataq A0 pinman, GND-pi tukuq 10 kΩ-niyuq resistenciamanpas. Kanchay, karu kay yachanapa voltaje rakiqninmi: aswan kanchay, aswan hatun yupay.",
  "2. Conecta el servo: el cable naranja o amarillo va al pin 9, el rojo al positivo del portapilas y el marrón o negro al negativo.":
    "2. Servota tinkiy: naranja utaq qillu cable 9 pinman rin, puka cable portapilaspa positivonman, chumpi utaq yana cableñataq negativonman.",
  "3. Une el negativo del portapilas con un pin GND del Arduino. Sin esa tierra común, el servo no entiende la señal.":
    "3. Portapilaspa negativonta Arduinopa huk GND pinninwan hukllaway. Chay kuska GND mana kaptinqa, servo manam señalta hamutanchu.",
  "4. Pon el botón: una pata a 5 V y la otra al pin 2. Del pin 2 sale también una resistencia de 10 kΩ a GND, como en Pulsa un botón.":
    "4. Botonta churay: huk chakin 5 V-man, huknintaq 2 pinman. 2 pinmantapas 10 kΩ-niyuq resistencia GND-man lluqsin, Botonta ñitiy yachanapi hina.",
  "5. Pega el palito al brazo del servo y fija el servo arriba de la puerta. Amarra el hilo de la punta del palito a la puerta y arma el contrapeso.":
    "5. Kaspichata servopa marqanman ratachiy, servotañataq punkupa hawanpi takyachiy. Kaspichapa puntanmanta hilota punkuman watay, contrapesotapas huñuy.",
  "6. Saca el LDR afuera con dos cables largos. Ponlo mirando al cielo, lejos de focos y de ventanas con luz, y tápalo con un pedazo de botella transparente para que no se moje.":
    "6. LDR-ta iskay suni cablewan hawaman hurquy. Cielota qawachkaqta churay, focokunamanta kanchayniyuq ventanakunamantapas karupi; chuya botellapa huk pedazonwan qatay, mana nuyunanpaq.",
  "7. Pide a una persona adulta que te ayude a cortar la madera y a clavar las guías. Revisa todo y recién entonces conecta el USB.":
    "7. Kulluta kuchunapaq guiakunata clavanapaqpas kuraq runata yanapasunaykipaq mañakuy. Llapanta qawapay, chayraqmi USB-ta tinkinki.",
  "Dos límites y una espera": "Iskay limite, huk suyay",
  "La idea más simple sería una sola regla: si la luz pasa de 400, abre; si baja de 400, cierra. Pruébala en el simulador. Al amanecer y al atardecer la luz tiembla cerca de 400, y la puerta sube y baja sin parar.":
    "Aswan facil yuyayqa huk kamachiyllam kanman: kanchay 400-ta llalliptin, kichay; 400-manta uraykuptin, wichqay. Simuladorpi pruebay. Achikyaypi chisiyaypipas kanchayqa 400-pa hichpanpim katatan, punkuñataq mana sayaspa wichan uraykun.",
  "Primer arreglo: dos límites distintos, como en el fitotoldo. Abrir cuando la luz pasa de 200 y cerrar recién cuando baja de 150. Entre los dos números, la puerta se queda como está. Eso se llama histéresis.":
    "Ñawpaq allichay: iskay hukniraq limite, fitotoldopi hina. Kanchay 200-ta llalliptin kichay, 150-manta uraykuptinraq wichqay. Iskaynin yupaypa chawpinpiqa punku imayna kasqallanpim qipan. Chaytam histeresis ninku.",
  "Pero los dos límites no bastan. A media tarde pasa un nubarrón y la luz cae de golpe. De noche alguien cruza el patio con una linterna y el sensor cree que amaneció. Si la puerta se abre a las 9 de la noche, el zorro entra.":
    "Ichaqa iskay limitella manam aypanchu. Chawpi tardepi hatun yana puyu pasan, kanchayñataq qunqaymanta urman. Tutañataq pipas linternawan kanchata chimpan, sensorñataq achikyarunña nispa yuyan. Punku tuta 9 horata kichakuptinqa, atuqmi yaykun.",
  "Segundo arreglo: una espera. El programa no le cree a la luz hasta que el cambio dura 10 minutos seguidos. Una nube pasa y una linterna se va, pero el amanecer y el anochecer se quedan.":
    "Iskay kaq allichay: huk suyay. Programaqa manam kanchayta iñinchu, tikray 10 minuto qatinasta unanankama. Puyuqa pasanmi, linternapas ripunmi; achikyaywan tutayayñataq qipanku.",
  "Cerrar con un límite bajo tiene otra ventaja: da tiempo a las rezagadas. Las gallinas vuelven solas cuando la luz baja, pero siempre hay una que llega al final. Si la puerta cierra muy temprano, esa gallina se queda afuera.":
    "Uchuy limitewan wichqayqa huk allintapas qun: qipa hamuqkunapaqmi tiempota qun. Wallpakunaqa kanchay pisiyaptinmi kikillankumanta kutimunku, ichaqa huk wallpapunim qipataña chayamun. Punku ancha temprano wichqakuptinqa, chay wallpa hawapim qipan.",
  "Arriba de todo van los ajustes: const int ABRIR = 200, CERRAR = 150, ESPERA = 600; Son los dos límites de luz y la espera en segundos: 600 segundos son 10 minutos.":
    "Lliwpa hawanpim ajustekuna rin: const int ABRIR = 200, CERRAR = 150, ESPERA = 600; Kanchaypa iskay limitenmi, segundokunapi suyaypas: 600 segundoqa 10 minutom.",
  "Luego, la memoria: bool dia = false; int cuenta = 0; int angulo = 0; El programa recuerda si cree que es de día, cuántos segundos lleva dudando y dónde está la puerta.":
    "Chaymanta, yuyaynin: bool dia = false; int cuenta = 0; int angulo = 0; Programam yuyan punchawchus kasqanta, hayka segundoña iskayrayasqanta, punku maypi kasqantapas.",
  "En void setup() van dos órdenes: puerta.attach(9); y pinMode(2, INPUT); Preparan el servo en el pin 9 y el botón en el pin 2. Lo que sigue va dentro de void loop() { }.":
    "void setup() ukupim iskay kamachiy rin: puerta.attach(9); hinaspa pinMode(2, INPUT); Servota 9 pinpi, botontañataq 2 pinpi allichanku. Qatiqninkunaqa void loop() { } ukupim rin.",
  "int luz = analogRead(A0); Lee el LDR: un número de 0 a 1023.":
    "int luz = analogRead(A0); LDR-tam qawan: 0-manta 1023-kama huk yupay.",
  "if (luz > ABRIR && !dia) cuenta++; Si hay mucha luz y el programa cree que es de noche, suma un segundo a la cuenta. El signo ! quiere decir «no».":
    "if (luz > ABRIR && !dia) cuenta++; Achka kanchay kaptin, programañataq tutam nispa yuyaptin, yupayman huk segundota yapan. ! señalqa «mana» niytam munan.",
  "else if (luz < CERRAR && dia) cuenta++; Lo mismo al revés: hay poca luz y el programa cree que es de día.":
    "else if (luz < CERRAR && dia) cuenta++; Kikillantaq, tikrasqa: pisi kanchaymi kan, programañataq punchawmi nispa yuyan.",
  "else cuenta = 0; Si la luz vuelve a estar de acuerdo con lo que el programa cree, la cuenta empieza de nuevo. Por eso una nube corta nunca llega a 600.":
    "else cuenta = 0; Kanchay programapa yuyasqanwan huktawan tupaptinqa, yupay musuqmanta qallarin. Chayraykum pisi unaylla puyuqa mana haykapipas 600-man chayanchu.",
  "if (cuenta > ESPERA) { dia = !dia; mover(dia); cuenta = 0; } Si la duda duró más de 10 minutos, el programa cambia de idea y mueve la puerta: la abre si ahora es de día y la cierra si es de noche.":
    "if (cuenta > ESPERA) { dia = !dia; mover(dia); cuenta = 0; } Iskayrayay 10 minutomanta aswanta unaptinqa, programa yuyayninta tikran, punkutapas kuyuchin: kunan punchaw kaptinqa kichan, tuta kaptinñataq wichqan.",
  "if (digitalRead(2) == HIGH) mover(angulo == 0); El botón manual: si la puerta está abajo, la sube; si está arriba, la baja.":
    "if (digitalRead(2) == HIGH) mover(angulo == 0); Manual boton: punku urapi kaptinqa, huqarin; hawapi kaptinqa, uraykachin.",
  "delay(1000); Espera un segundo y vuelve a empezar.":
    "delay(1000); Huk segundota suyan, hinaspa musuqmanta qallarin.",
  "Cerrar despacio": "Allillamanta wichqay",
  "La orden mover no lleva el servo de golpe. Primero elige la meta: 90 grados para abrir y 0 para cerrar. Después repite una línea hasta llegar: while (angulo != meta) { angulo += paso; puerta.write(angulo); delay(80); }":
    "mover kamachiyqa manam servota qunqaymantachu apan. Ñawpaqtam metata akllan: kichanapaq 90 grado, wichqanapaq 0. Chaymantam huk siqita kutipan chayanankama: while (angulo != meta) { angulo += paso; puerta.write(angulo); delay(80); }",
  "La palabra while quiere decir «mientras»: mientras el ángulo no sea la meta, avanza un grado y espera 80 milisegundos. El paso vale 1 para subir y -1 para bajar. La puerta tarda unos 7 segundos en cerrar.":
    "while simiqa «chaykama» niytam munan: angulo manaraq meta kachkaptinqa, huk gradota purin, 80 milisegundotataq suyan. pasoqa wichanapaq 1-mi, uraykunapaqñataq -1. Punkuqa yaqa 7 segundopim wichqakun.",
  "Así, si una gallina está justo en la entrada, siente la puerta y tiene tiempo de moverse. Y el servo no da tirones que rompan el hilo, como viste en Motores y servos.":
    "Chaynapim, huk wallpa punkupa kikinpi kachkaptinqa, punkuta musyan, anchurinanpaqpas tiempoyuqmi. Servopas manam hilo pitiq chutaykunata ruwanchu, Motorkuna, servokuna yachanapi qawasqaykiman hina.",
  "No esperes al amanecer. Con todo armado, tapa el LDR con la mano y luego alúmbralo. Para probar rápido, cambia ESPERA a 5: la puerta debe moverse a los 5 segundos, no antes.":
    "Ama achikyayta suyaychu. Llapan huñusqaña kaptin, LDR-ta makiykiwan qatay, chaymanta kanchachiy. Utqaylla pruebanapaqqa ESPERA-ta 5-man tikray: punkuqa 5 segundopim kuyunan, manam ñawpaqtachu.",
  "Después mide tu propia luz. Los números 200 y 150 son del simulador: tu LDR y tu patio darán otros. Usa Serial.println(luz), como en Guardar y enviar datos, y anota cuánto marca cuando las gallinas piden salir y cuánto cuando ya entró la última.":
    "Chaymanta kikiykipa kanchayniykita tupuy. 200, 150 yupaykunaqa simuladorpam: LDR-niykiwan kanchaykiqa huk yupaykunatam qunqa. Serial.println(luz)-ta llamkachiy, Willakuykunata waqaychay, kachay yachanapi hina; hinaspa qillqay haykatam rikuchin wallpakuna lluqsiyta munaptinku, haykatataq qipa kaq ña yaykuptin.",
  "Pon ABRIR un poco por encima de la primera lectura y CERRAR un poco por debajo de la segunda. Vuelve ESPERA a 600 y deja la maqueta funcionando tres días seguidos antes de confiar en ella.":
    "ABRIR-ta ñawpaq tupusqamanta aslla hawapi churay, CERRAR-tañataq iskay kaq tupusqamanta aslla urapi. ESPERA-ta 600-man kutichiy, hinaspa maquetata kimsa punchaw qatinasta llamkachiy, manaraq paypi hapipakuchkaspa.",
  "Llévala al gallinero": "Wallpa wasiman apay",
  "El Arduino tiene que estar encendido día y noche. Usa un banco de energía por USB, o la batería con panel solar de Energía solar y baterías. Nunca conectes nada al enchufe de la pared.":
    "Arduinoqa punchawpas tutapas hapisqam kanan. USB-wan kallpa waqaychanata (banco de energía) llamkachiy, utaq Intipa kallpan, bateriakuna yachanapa inti panelniyuq bateriantapas. Pirqapi enchufemanqa ama haykapipas imatapas tinkiychu.",
  "Guarda el Arduino y las pilas en una caja de plástico, arriba, donde no lleguen la lluvia ni el polvo. Las gallinas picotean todo cable que cuelga: sujétalos bien a la pared.":
    "Arduinota pilakunatapas plastico cajapi waqaychay, hawapi, parapas ñutu allpapas mana chayananpi. Wallpakunaqa llapa warkurayaq cabletam tuspanku: pirqaman allinta watay.",
  "Las primeras semanas, revisa cada noche que la puerta cerró y que todas están adentro. Si un día falla, el botón manual y tus manos siguen ahí. Una máquina ayuda, pero quien cuida a los animales eres tú.":
    "Ñawpaq semanakunapiqa sapa tuta qawapay punku wichqakusqanta, llapanku ukupi kasqankutapas. Huk punchaw pantaptinqa, manual botonpas makiykikunapas chaypiraqmi kachkan. Maquinaqa yanapanmi, ichaqa uywakunata cuidaqqa qammi kanki.",
  "El servo tiembla o el Arduino se reinicia cuando la puerta se mueve: el servo le quita energía a la placa. Dale sus propias 4 pilas y une los negativos.":
    "Punku kuyuptin servo katatan utaq Arduino musuqmanta qallarin: servom placapa kallpanta qichun. Kikinpa 4 pilanta quy, negativokunatataq hukllaway.",
  "La puerta no sube: pesa demasiado para el servo. Aligera la puerta, añade piedritas al contrapeso o acorta el palito.":
    "Punku mana wichanchu: servopaqqa ancha llasaqmi. Punkuta mana llasaqman tukuchiy, contrapesoman rumichakunata yapay, utaq kaspichata uchuyyachiy.",
  "Abre y cierra muchas veces al amanecer: tus dos límites están muy juntos o la espera es muy corta.":
    "Achikyaypi achka kutita kichan wichqan: iskaynin limiteyki ancha kuskallam kachkan, utaq suyay ancha pisillam.",
  "Se abre de noche: algún foco alumbra al LDR. Gíralo hacia el cielo o cámbialo de lugar.":
    "Tuta kichakun: ima focopas LDR-tam kanchachkan. Cieloman muyuchiy utaq huk lawman astay.",
  "Abre cuando debería cerrar: el LDR y la resistencia están cambiados de lugar. Con el LDR hacia 5 V, más luz da un número más alto.":
    "Wichqanan kachkaptin kichan: LDR-wan resistenciawan rantinpuram kachkanku. LDR 5 V lawman kaptinqa, aswan kanchaymi aswan hatun yupayta qun.",
  "¿Para qué sirven dos límites distintos, uno para abrir y otro para cerrar?":
    "¿Imapaqtaq iskay hukniraq limite, huknin kichanapaq, huknintaq wichqanapaq?",
  "Para que la puerta no suba y baje cuando la luz tiembla cerca del límite":
    "Kanchay limitepa hichpanpi katataptin punku mana wichananpaq uraykunanpaq",
  "Para que el servo tenga más fuerza": "Servo aswan kallpayuq kananpaq",
  "Para que el LDR mida más rápido": "LDR aswan utqaylla tupunanpaq",
  "Entre los dos límites la puerta se queda como está. Ese espacio se llama histéresis.":
    "Iskaynin limitepa chawpinpiqa punku imayna kasqallanpim qipan. Chay chawpi kaqmi histeresis sutiyuq.",
  "Son las 9 de la noche y alguien alumbra el sensor con una linterna durante un minuto. La espera es de 10 minutos. ¿Qué hace la puerta?":
    "Tuta 9 horañam, pipas huk minutota linternawan sensorta kanchachin. Suyayqa 10 minutom. ¿Imatataq punku ruwan?",
  "Se abre un minuto y se vuelve a cerrar":
    "Huk minutota kichakun, hinaspa huktawan wichqakun",
  "Nada: la cuenta no llega a 10 minutos y vuelve a cero":
    "Manam imatapas: yupayqa manam 10 minutoman chayanchu, ceromanmi kutin",
  "Se queda abierta hasta el amanecer": "Achikyanankama kichasqa qipan",
  "El programa solo cambia de idea si la luz dura más que la espera. Una linterna de un minuto no alcanza.":
    "Programaqa yuyayninta tikran kanchay suyaymanta aswanta unaptillan. Huk minutolla linternaqa manam aypanchu.",
  "¿Por qué la puerta debe bajar despacio?":
    "¿Imanasqataq punku allillamanta uraykunan?",
  "Para gastar menos pilas": "Pilakunata aswan pisita tukunapaq",
  "Porque el LDR es lento": "LDR allillamanta llamkasqanrayku",
  "Para dar tiempo a una gallina que esté en la entrada y no dar tirones al hilo":
    "Punkupi kachkaq wallpaman tiempota qunapaq, hilotapas mana chutanapaq",
  "Un grado cada vez, con una pequeña espera, cuida a las gallinas, al hilo y al servo.":
    "Sapa kuti huk gradolla, pisi suyaywan, wallpakunata, hilota, servotapas cuidan.",
  "El servo tiembla y el Arduino se reinicia cada vez que la puerta se mueve. ¿Qué haces?":
    "Sapa kuti punku kuyuptin servo katatan, Arduinopas musuqmanta qallarin. ¿Imatataq ruwanki?",
  "Le doy al servo sus propias pilas y uno los negativos":
    "Servoman kikinpa pilankunata quni, negativokunatataq hukllawani",
  "Lo conecto al enchufe de la pared": "Pirqapi enchufeman tinkini",
  "Quito la resistencia del LDR": "LDR-pa resistencianta hurquni",
  "Un servo que hace fuerza pide más corriente de la que da la placa. Con su propia fuente y los GND unidos, el problema se va.":
    "Kallpachakuq servoqa placapa qusqanmanta aswan corrientetam mañan. Kikinpa fuentenwan, GND-kuna hukllawasqa kaptinqa, sasachakuy chinkan.",
  "Proyecto: incubadora de huevos": "Proyecto: runtu uqllana",
  "21 días de calor parejo": "21 punchaw kikin quñi",
  "Un huevo necesita 21 días de calor parejo para convertirse en pollito. La gallina clueca lo consigue sin estudiar. En este proyecto vas a construir una caja que intenta imitarla: mantiene 37,5 °C y voltea los huevos sola. Y vas a descubrir por qué es tan difícil hacerlo bien.":
    "Huk runtum 21 punchaw kikin quñita munan chiwchiman tikrakunanpaq. Uqllaq wallpaqa mana yachakuspallam chayta atin. Kay proyectopim huk cajata ruwanki, payta qatipayta munaq: 37,5 °C-pi waqaychan, runtukunatapas kikillanmanta tikran. Hinaspam tarinki imanasqam allinta ruwayqa ancha sasa kasqanta.",
  "Deja correr los 21 días y mira cuántos pollitos nacen. Cambia la caja, la banda, el volteo y el ajuste del sensor, y prueba de nuevo.":
    "21 punchawta purichiy, hinaspa hayka chiwchi paqarisqanta qaway. Cajata, bandata, tikrayta, sensorpa ajustentapas tikray, hinaspa huktawan pruebay.",
  "Un foco de 12 V da el calor y un relé lo enciende y lo apaga":
    "12 V-niyuq focom quñita qun, huk releñataq hapichin wañuchin",
  "Un servo inclina la bandeja para voltear los huevos":
    "Huk servom bandejata tiksuchin, runtukunata tikrananpaq",
  "Mira el fallo: deja la caja de cartón y espera la primera noche. ¿Qué hace el foco y qué pasa con la temperatura?":
    "Pantayta qaway: carton cajata saqiy, ñawpaq tutatataq suyay. ¿Imatataq foco ruwan, imataq temperaturawan pasan?",
  "No cambies nada. Cuando el cuarto se enfría, el foco se queda encendido y aun así el termómetro baja.":
    "Ama imatapas tikraychu. Cuarto chiriyaptinmi foco hapisqalla qipan, chaywanpas termometroqa uraykunmi.",
  "Calibra el sensor: mueve el ajuste hasta que el número que usa el programa sea igual al del termómetro bueno, y deja pasar un día.":
    "Sensorta calibray: ajusteta kuyuchiy, programapa llamkachisqan yupay allin termometropa yupayninwan kikin kanankama; hinaspa huk punchaw pasananta saqiy.",
  "Mira los números debajo del dibujo: el DHT22 marca 0,5 °C de más. El ajuste tiene que restar eso mismo.":
    "Dibujopa uranpi yupaykunata qaway: DHT22-qa 0,5 °C-ta yapasqatam rikuchin. Ajustem chay kikinta qichunan.",
  "Llega al final del día 8, con su noche fría, sin que la caja salga nunca de 36,5 a 38,5 °C.":
    "8 kaq punchawpa tukuyninman chayay, chiri tutantinta, caja mana haykapipas 36,5 °C-manta 38,5 °C-kama kaqmanta lluqsiptin.",
  "Logra que nazcan 10 o más de los 12 pollitos.":
    "12 chiwchimanta 10 utaq aswan paqarinanta ruway.",
  "Además del calor parejo, voltea los huevos solo hasta el día 18.":
    "Kikin quñimanta hawapas, runtukunata 18 kaq punchawkamalla tikray.",
  "El cerebro. Lee la temperatura cada 2 segundos, decide si enciende el foco y lleva la cuenta de los días.":
    "Ñutqu. Sapa 2 segundomanta temperaturata qawan, focota hapichinanta akllan, punchawkunatapas yupan.",
  "El calentador. Un foco de auto o de moto, de los que se calientan. Tiene su propia fuente de 12 V.":
    "Quñichiq. Autopa utaq motopa focon, quñiq kaqkunamanta. Kikinpa 12 V fuenteyuqmi.",
  "El interruptor que maneja el Arduino. Enciende y apaga el foco sin que los 12 V toquen la placa.":
    "Arduinopa kamachisqan interruptor. Focota hapichin wañuchin, 12 V placata mana llamichkaptin.",
  "Inclina la bandeja de los huevos a un lado y al otro, varias veces al día.":
    "Runtukunapa bandejanta huk lawman huk lawmanpas tiksuchin, punchawpi achka kutita.",
  "Una caja abrigada con un foco pequeño que da calor, un sensor que mide la temperatura y un Arduino que enciende y apaga el foco para mantener 37,5 °C. Una bandeja movida por un servo inclina los huevos varias veces al día.":
    "Allin pistusqa caja: quñita quq uchuy focoyuq, temperaturata tupuq sensorniyuq, 37,5 °C-pi waqaychananpaq focota hapichiq wañuchiq Arduinoyuq. Servopa kuyuchisqan bandejam runtukunata punchawpi achka kutita tiksuchin.",
  "Eso mismo hace la gallina clueca: da calor con su cuerpo, mueve los huevos con el pico y las patas, y casi no se levanta en 21 días. Lo hace mejor que cualquier caja. Una incubadora sirve cuando no hay clueca, o cuando hay más huevos de los que ella puede cubrir.":
    "Chay kikintam uqllaq wallpa ruwan: cuerponwan quñita qun, runtukunata piconwan chakinwan kuyuchin, 21 punchawpiñataq yaqa mana hatarinchu. Mayqin cajamantapas aswan allintam ruwan. Runtu uqllanaqa allinmi uqllaq wallpa mana kaptin, utaq pay uqllayta atisqanmanta aswan achka runtu kaptin.",
  "Te lo decimos desde el comienzo: con estas piezas, es probable que la primera vez nazcan pocos pollitos, o ninguno. No es un fracaso. Vas a aprender a medir, a dudar del sensor y a mejorar la caja. Empieza con pocos huevos.":
    "Qallariymantapacham nisunki: kay piezakunawanqa, ñawpaq kutipi icha pisi chiwchilla paqarinqa, icha mana mayqinpas. Chayqa manam yanqapaqchu. Tupuyta, sensormanta iskayrayayta, cajata allinyachiytapas yachanki. Pisi runtullawan qallariy.",
  "Lo que necesita un huevo": "Runtupa munasqan",
  "Calor parejo: 37,5 °C durante 21 días. Medio grado de más o de menos todavía sirve. Dos grados de menos atrasan al embrión y lo debilitan. Por encima de 39 °C, muere en pocas horas.":
    "Kikin quñi: 21 punchaw 37,5 °C. Kuskan grado aswan utaq pisi kaptinpas allinraqmi. Iskay grado pisi kaptinqa, embrionta (runtu ukupi wiñaq chiwchita) qipachin, pisi kallpayachin. 39 °C-manta hawapiqa pisi horallapim wañun.",
  "Humedad: entre 50 y 60 %. Se consigue con un plato de agua dentro de la caja. Los últimos 3 días se sube a 65 % o más, con un plato más ancho o una esponja mojada, para que el pollito pueda romper la cáscara.":
    "Humedad: 50 %-manta 60 %-kama. Cajapa ukunpi yakuyuq platowanmi tarikun. Qipa 3 punchawpiqa 65 %-man utaq aswanman wichachina, aswan hatun platowan utaq nuyusqa esponjawan, chiwchi runtupa qaranta pakiyta atinanpaq.",
  "Volteo: al menos 3 veces al día. Si el huevo se queda quieto, el embrión se pega a la cáscara. Pero desde el día 18 ya no se voltea: el pollito se acomoda para nacer.":
    "Tikray: punchawpi 3 kutitapas. Runtu mana kuyuspa qipaptinqa, embrion runtupa qaranman ratakun. Ichaqa 18 kaq punchawmantaqa manañam tikranachu: chiwchim paqarinanpaq allichakun.",
  "Aire: el embrión respira a través de la cáscara. La caja necesita unos huequitos arriba y abajo, del ancho de un lápiz.":
    "Wayra: embrionqa runtupa qarantam saman. Cajaqa hawapi urapipas uchuy uchkuchakunatam munan, lapiz yaykunallanpaq hina.",
  "Un Arduino Uno, un sensor DHT22, un módulo relé, un servomotor, un foco de 12 V de auto o de moto con su portafoco, una protoboard y cables. Para la energía: el USB para el Arduino, 4 pilas AA para el servo y una fuente de 12 V para el foco.":
    "Huk Arduino Uno, huk DHT22 sensor, huk rele modulo, huk servomotor, autopa utaq motopa 12 V-niyuq focon portafoconpiwan, huk protoboard, cablekuna. Kallpapaq: Arduinopaq USB, servopaq 4 AA pila, focopaqñataq 12 V fuente.",
  "El foco tiene que ser de los antiguos, de filamento, que se calientan. Uno de 10 a 21 watts alcanza para una caja chica. Un foco LED casi no calienta y no sirve.":
    "Focoqa ñawpa kaqkunamantam kanan, filamentoyuq, quñiq. 10 W-manta 21 W-kama kaqmi uchuy cajapaq aypan. LED focoqa yaqa mana quñichinchu, manam allinchu.",
  "La fuente de 12 V puede ser una batería de moto o un adaptador de 12 V y 2 amperios. El adaptador lo enchufa una persona adulta. Tú solo trabajas del lado de 12 V. Nunca uses un foco de casa de 220 V: ese voltaje mata.":
    "12 V fuenteqa motopa bateriampas kanmanmi, utaq 12 V-niyuq 2 amperioyuq adaptadorpas. Adaptadortaqa kuraq runam enchufan. Qamqa 12 V lawllapim llamkanki. Ama haykapipas 220 V-niyuq wasi focota llamkachiychu: chay voltajeqa wañuchinmi.",
  "La caja: una de tecnopor, como las que se usan para llevar pescado o helados. Si no hay, una caja de cartón forrada por dentro con tecnopor, paja o lana de oveja, y envuelta en una frazada vieja. También un plato para el agua, una malla o lata para rodear el foco y un termómetro bueno.":
    "Caja: tecnopormanta, challwata utaq heladota apanapaq kaqkuna hina. Mana kaptinqa, carton caja, ukunta tecnoporwan, ichuwan utaq uwiha millwawan qatasqa, mawka frazadawan pistusqa. Chaymantapas yakupaq huk plato, focota muyurichinapaq malla utaq lata, huk allin termometropas.",
  "El termómetro bueno puede ser uno clínico, de los que se usan para la fiebre: mide justo entre 35 y 42 °C y se equivoca muy poco.":
    "Allin termometroqa clinico kaqpas kanmanmi, fiebrepaq llamkachisqanku: 35 °C-manta 42 °C-kamam tupun, ancha pisillatataq pantan.",
  "2. Conecta el módulo relé: VCC a 5 V, GND a GND e IN al pin 7, como en Relés y bombas.":
    "2. Rele modulota tinkiy: VCC 5 V-man, GND GND-man, IN 7 pinman, Relekuna, bombakuna yachanapi hina.",
  "3. Arma el lado del foco, que es un circuito aparte. El módulo relé tiene tres bornes con tornillo. El positivo de la fuente de 12 V va al borne del medio, marcado COM. Del borne NO sale un cable al foco. El otro contacto del foco vuelve al negativo de la fuente. Los 12 V nunca tocan el Arduino.":
    "3. Focopa ladonta huñuy, sapaq circuitom. Rele moduloqa tornilloyuq kimsa borneyuqmi. 12 V fuentepa positivonmi chawpi borneman rin, COM nisqa señalasqaman. NO bornemantam huk cable focoman lluqsin. Focopa huknin contactonñataq fuentepa negativonman kutin. 12 V-qa manam haykapipas Arduinota llaminchu.",
  "4. Conecta el servo: la señal al pin 9, el cable rojo al positivo de las 4 pilas AA y el marrón al negativo. Une ese negativo con GND del Arduino.":
    "4. Servota tinkiy: señalta 9 pinman, puka cableta 4 AA pilapa positivonman, chumpi cabletañataq negativonman. Chay negativota Arduinopa GND-ninwan hukllaway.",
  "5. Fija el portafoco sobre una lata o una tabla, a un lado de la caja, a más de 10 cm de las paredes. Rodéalo con malla. El foco quema: el cartón puede arder y el tecnopor se derrite.":
    "5. Portafocota huk latapa utaq tablapa hawanpi takyachiy, cajapa huk lawninpi, pirqankunamanta 10 cm-manta aswan karupi. Mallawan muyurichiy. Focoqa rupachinmi: cartonqa rawranmanmi, tecnoporñataq chullun.",
  "6. Haz la bandeja con cartón grueso o malla, apoyada en un eje al centro: un palito o un alambre que cruza la caja. Otro alambre une el brazo del servo con un borde de la bandeja. Cuando el servo gira, la bandeja se inclina.":
    "6. Bandejata rakta cartonmanta utaq mallamanta ruway, chawpinpi huk ejepa hawanpi tiyaqta: cajata chimpaq kaspicha utaq alambre. Huk alambreñataq servopa marqanta bandejapa huk patanwan tinkin. Servo muyuptinmi bandeja tiksukun.",
  "7. Pon el DHT22 a la altura de los huevos, lejos del foco, y el termómetro bueno a su lado. Coloca el plato de agua abajo y haz los huequitos de aire.":
    "7. DHT22-ta runtukunapa sayayninpi churay, focomanta karupi, allin termometrotañataq waqtanpi. Yakuyuq platota urapi churay, wayrapaq uchkuchakunatapas ruway.",
  "8. Pide a una persona adulta que revise las conexiones del foco y de la fuente antes de encender.":
    "8. Manaraq hapichichkaspa, kuraq runata mañakuy focopa fuentepa tinkisqankunata qawapananpaq.",
  "En Temperatura y humedad viste que el DHT11 puede errar unos 2 grados. Para saber si hace frío en la chacra, eso no importa. Para un huevo es demasiado: si el sensor marca 37,5 °C, adentro puede haber 35,5 o 39,5 °C.":
    "Temperatura, humedad yachanapim qawarqanki DHT11 yaqa 2 gradopi pantayta atisqanta. Chakrapi chiri kasqanta yachanapaqqa, chayqa manam imananchu. Runtupaqqa ancha achkam: sensor 37,5 °C-ta rikuchiptin, ukupiqa 35,5 °C utaq 39,5 °C kanman.",
  "Además, muchos DHT11 solo cuentan de grado en grado: 37, 38, y nada en medio. Así no se puede cuidar medio grado.":
    "Chaymantapas, achka DHT11-qa gradomanta gradollamanmi yupan: 37, 38, chawpinpiqa manam imapas. Chaynaqa kuskan gradota manam cuidayta atikunchu.",
  "Y aun con un buen sensor, mira el termómetro bueno todos los días. Quienes crían con incubadoras de fábrica también lo hacen.":
    "Allin sensorwanpas, sapa punchaw allin termometrota qaway. Fabricapi ruwasqa runtu uqllanawan uywaqkunapas chaynatam ruwanku.",
  "Banda estrecha y caja abrigada": "Kichki banda, allin pistusqa caja",
  "El programa usa dos límites, igual que el fitotoldo: enciende el foco si la temperatura baja de 37,25 °C y lo apaga si pasa de 37,75 °C. Ese espacio de medio grado es la banda.":
    "Programaqa iskay limitetam llamkachin, fitotoldo hina: temperatura 37,25 °C-manta uraykuptin focota hapichin, 37,75 °C-ta llalliptinñataq wañuchin. Chay kuskan grado chawpi kaqmi banda.",
  "Con una banda ancha, de 4 grados, el relé descansa, pero los huevos pasan de 35,5 a 39,5 °C una y otra vez. Con una banda estrecha el calor es parejo. El costo: el relé hace clic muchas más veces. Es normal, pero un relé no dura para siempre. Ten uno de repuesto.":
    "Hatun bandawanqa, 4 gradoyuqwan, rele saman, ichaqa runtukunam kutin kutin 35,5 °C-manta 39,5 °C-man pasanku. Kichki bandawanqa quñi kikillanmi. Ichaqa releqa aswan achka kutitam clic nin. Chayqa allinllam, ichaqa releqa manam wiñaypaqchu kawsan. Huk releta repuestopaq waqaychay.",
  "La caja importa tanto como el programa. En una caja de cartón delgado el calor se escapa: en una noche fría el foco queda encendido todo el tiempo y aun así la temperatura cae. Ningún programa arregla eso. El tecnopor grueso, sí.":
    "Cajaqa programa hina chaniyuqmi. Llañu carton cajapiqa quñi ayqin: chiri tutapi foco tukuy tiempo hapisqa qipan, chaywanpas temperatura urman. Manam mayqin programapas chayta allichanchu. Rakta tecnoporñataq arí.",
  "Pruébalo en el simulador: la misma noche fría, con cartón y con tecnopor.":
    "Simuladorpi pruebay: kikin chiri tuta, cartonwan, tecnoporwanpas.",
  "Arriba van los ajustes: const float META = 37.5, BANDA = 0.5, AJUSTE = -0.5; La temperatura que quieres, el ancho de la banda y la corrección de tu sensor. En los programas, los decimales se escriben con punto.":
    "Hawapim ajustekuna rin: const float META = 37.5, BANDA = 0.5, AJUSTE = -0.5; Munasqayki temperatura, bandapa sayaynin, sensorniykipa allichayninpas. Programakunapiqa decimalkuna puntowanmi qillqakun.",
  "En void setup() se preparan las piezas: dht.begin(); bandeja.attach(9); pinMode(7, OUTPUT); El sensor, el servo en el pin 9 y el relé en el pin 7. Lo que sigue va dentro de void loop() { }.":
    "void setup() ukupim piezakuna allichakun: dht.begin(); bandeja.attach(9); pinMode(7, OUTPUT); Sensor, 9 pinpi servo, 7 pinpi rele. Qatiqninkunaqa void loop() { } ukupim rin.",
  "float t = dht.readTemperature() + AJUSTE; Lee el sensor y le suma la corrección.":
    "float t = dht.readTemperature() + AJUSTE; Sensorta qawan, hinaspa allichayta yapan.",
  "if (t < META - BANDA / 2) digitalWrite(7, HIGH); Si la temperatura bajó de 37,25 °C, enciende el foco.":
    "if (t < META - BANDA / 2) digitalWrite(7, HIGH); Temperatura 37,25 °C-manta uraykuptinqa, focota hapichin.",
  "if (t > META + BANDA / 2) digitalWrite(7, LOW); Si pasó de 37,75 °C, lo apaga. Entre los dos números no cambia nada.":
    "if (t > META + BANDA / 2) digitalWrite(7, LOW); 37,75 °C-ta llalliptinqa, wañuchin. Iskaynin yupaypa chawpinpiqa manam imatapas tikranchu.",
  "if (isnan(t)) digitalWrite(7, LOW); Si el sensor no responde, la lectura no es un número. Entonces el foco se apaga: es mejor un rato de frío que cocinar los huevos.":
    "if (isnan(t)) digitalWrite(7, LOW); Sensor mana kutichiptinqa, tupusqanqa manam yupaychu. Chaypim foco wañun: aswan allinmi pisi unaylla chiri, runtukunata yanuymantaqa.",
  "int dia = millis() / 86400000 + 1; La orden millis cuenta los milisegundos desde que se encendió el Arduino. Un día tiene 86 400 000. Así el programa sabe en qué día va.":
    "int dia = millis() / 86400000 + 1; millis kamachiymi milisegundokunata yupan Arduino hapisqanmantapacha. Huk punchawqa 86 400 000 milisegundoyuqmi. Chaynapim programa yachan mayqin punchawpi kasqanta.",
  "if (dia <= 18 && tocaVoltear()) inclinar(); Hasta el día 18, cada 8 horas inclina la bandeja hacia el otro lado, despacio, grado por grado. Desde el día 19 la deja quieta.":
    "if (dia <= 18 && tocaVoltear()) inclinar(); 18 kaq punchawkama, sapa 8 horamanta bandejata huknin lawman tiksuchin, allillamanta, gradomanta grado. 19 kaq punchawmantañataq mana kuyuchispa saqin.",
  "delay(2000); El DHT22 necesita 2 segundos entre una lectura y la siguiente.":
    "delay(2000); DHT22-qa huk tupuymanta qatiqninkama 2 segundotam munan.",
  "Primero, sin huevos. Enciende todo y deja la caja cerrada un día y una noche enteros. Anota lo que marca el termómetro bueno cada hora que puedas, sobre todo de madrugada.":
    "Ñawpaqtaqa, mana runtuyuq. Llapanta hapichiy, cajatañataq huk punchaw huk tuta hunta wichqasqata saqiy. Allin termometropa rikuchisqanta qillqay, atisqaykiman hina sapa hora, aswantaqa tutapayta.",
  "Si la temperatura se queda entre 37 y 38 °C también en la hora más fría, la caja sirve. Si cae, abriga más: más tecnopor, una frazada encima, un lugar sin corrientes de aire. Si sube demasiado, usa un foco más chico.":
    "Temperatura aswan chiri horapipas 37 °C-manta 38 °C-kama qipaptinqa, cajaqa allinmi. Urmaptinqa, aswanta pistuy: aswan tecnopor, hawanpi huk frazada, wayra mana pasanan kiti. Anchata wichaptinqa, aswan uchuy focota llamkachiy.",
  "Mira la humedad que da el DHT22: si marca menos de 50 %, usa un plato más ancho. Y cuenta los volteos: la bandeja debe cambiar de lado 3 veces al día.":
    "DHT22-pa qusqan humedadta qaway: 50 %-manta pisita rikuchiptinqa, aswan hatun platota llamkachiy. Tikraykunatapas yupay: bandejaqa punchawpi 3 kutitam lawninta tikranan.",
  "Recién entonces pon los huevos. Deben ser frescos, de menos de una semana, de gallinas que viven con gallo. Al día 7, míralos al trasluz con una linterna en un cuarto oscuro: en los que llevan pollito se ven venitas rojas.":
    "Chayraqmi runtukunata churanki. Musuqmi kananku, huk semanamanta pisi punchawniyuq, utuluwan kawsaq wallpakunapa. 7 kaq punchawpi, tutayasqa cuartopi linternawan kancharispa qaway: chiwchiyuq kaqkunapiqa puka sirkachakunam rikukun.",
  Cuidados: "Cuidanapaq",
  "El foco quema. No lo toques encendido y no dejes que roce cartón, paja, lana ni tecnopor. La caja debe estar donde una persona adulta la vea todos los días.":
    "Focoqa rupachinmi. Hapisqa kachkaptin ama llamiychu; ama saqiychu cartonta, ichuta, millwata, tecnoportapas llaminanta. Cajaqa kuraq runapa sapa punchaw qawananpim kanan.",
  "Solo bajo voltaje: USB, pilas y la fuente de 12 V. Nada de este proyecto va al enchufe de la pared, salvo el adaptador que conecta una persona adulta.":
    "Uchuy voltajella: USB, pilakuna, 12 V fuentepas. Kay proyectomantaqa manam imapas pirqapi enchufeman rinchu, kuraq runapa tinkisqan adaptadorllam.",
  "Abre la caja lo menos posible: cada vez se escapan el calor y la humedad. Y lávate las manos antes de tocar los huevos.":
    "Cajata pisi kutillata kichay: sapa kichaptiykim quñipas humedadpas ayqin. Runtukunata manaraq llamichkaspataq makiykita mayllakuy.",
  "Si se va la energía, la cuenta de días del Arduino empieza de nuevo. Anota en un papel el día en que pusiste los huevos, y abriga la caja con frazadas hasta que vuelva la energía.":
    "Kallpa chinkaptinqa, Arduinopa punchaw yupaynin musuqmanta qallarin. Runtukunata churasqayki punchawta huk papelpi qillqay; kallpa kutimunankamataq cajata frazadakunawan pistuy.",
  "El foco nunca enciende: revisa el lado de 12 V, cable por cable. Algunos módulos relé funcionan al revés y encienden con LOW, como viste en Relés y bombas.":
    "Foco mana haykapipas hapinchu: 12 V lawta qawapay, cablemanta cable. Wakin rele modulokunaqa tikrasqatam llamkan, LOW-wanmi hapin, Relekuna, bombakuna yachanapi qawasqaykiman hina.",
  "El foco enciende, pero no llega a 37,5 °C: la caja pierde calor. Abrígala o usa un foco de más watts.":
    "Foco hapin, ichaqa manam 37,5 °C-man chayanchu: cajam quñita chinkachin. Pistuy, utaq aswan achka W-niyuq focota llamkachiy.",
  "La temperatura salta mucho: el sensor está muy cerca o muy lejos del foco. Ponlo a la altura de los huevos.":
    "Temperatura anchata pawan: sensorqa focomanta ancha hichpapi utaq ancha karupim kachkan. Runtukunapa sayayninpi churay.",
  "El servo no puede con la bandeja: está mal equilibrada. El eje debe pasar justo por el centro.":
    "Servo manam bandejata atinchu: mana allin equilibrasqam kachkan. Ejeqa chawpi kikintam pasanan.",
  "No nació ninguno: pasa hasta en las mejores incubadoras. Revisa tus apuntes del termómetro: ahí verás qué noche faltó calor. Mejora la caja y vuelve a intentar con pocos huevos.":
    "Manam mayqinpas paqarirqachu: aswan allin runtu uqllanakunapipas chaynam pasan. Termometromanta qillqasqaykikunata qawapay: chaypim rikunki mayqin tuta quñi pisisqanta. Cajata allinyachiy, hinaspa pisi runtullawan huktawan pruebay.",
  "Exactamente 37,5 °C": "Kikin 37,5 °C",
  "Siempre menos de 30 °C": "Sapa kuti 30 °C-manta pisi",
  "¿Por qué el foco de 12 V tiene su propia fuente y pasa por un relé?":
    "¿Imanasqataq 12 V-niyuq foco kikinpa fuenteyuq, relentataq pasan?",
  "Porque un pin del Arduino no puede darle tanta corriente, y así los 12 V no tocan la placa":
    "Arduinopa huk pinnin chaychika corrienteta mana quyta atisqanrayku; chaynapitaq 12 V manam placata llaminchu",
  "Porque el relé mide la temperatura": "Rele temperaturata tupusqanrayku",
  "Porque así el foco alumbra más": "Chaynapi foco aswanta kanchasqanrayku",
  "El pin solo manda la señal. El relé es el interruptor que deja pasar la energía de la otra fuente.":
    "Pinqa señaltallam kachan. Relem interruptor, huknin fuentepa kallpanta pasachiq.",
  "¿Qué pasa con el volteo desde el día 18?":
    "¿Imataq tikraywan pasan 18 kaq punchawmanta?",
  "Se voltea el doble de veces": "Iskay kuti aswantam tikrakun",
  "Sigue igual hasta el final": "Tukunankama kikillan qatin",
  "Se detiene: el pollito se acomoda para nacer":
    "Sayanmi: chiwchim paqarinanpaq allichakun",
  "Los últimos 3 días la bandeja se queda quieta y se sube un poco la humedad.":
    "Qipa 3 punchawpiqa bandeja mana kuyuspa qipan, humedadñataq asllata wichachikun.",
  "En una noche fría el foco está siempre encendido y la temperatura igual baja. ¿Qué hay que mejorar?":
    "Chiri tutapi focoqa hapisqallam kachkan, temperaturañataq chaywanpas uraykun. ¿Imatataq allinyachina?",
  "La caja: necesita más abrigo": "Cajata: aswan pistusqam kanan",
  "El programa: una banda más ancha": "Programata: aswan hatun banda",
  "El servo: que voltee más rápido": "Servota: aswan utqaylla tikrachun",
  "Si el foco ya da todo lo que puede, el programa no tiene más que hacer. Hay que impedir que el calor se escape.":
    "Foco ña tukuy atisqanta quptinqa, programaqa manañam imatapas ruwayta atinchu. Quñi ayqinantam harkana.",
  "Día terminado: la puerta se movió {n} veces · {g} de 5 gallinas adentro.":
    "Punchaw tukurunña: punku {n} kutita kuyurun · 5 wallpamanta {g} ukupi.",
  "El zorro entró.": "Atuq yaykurun.",
  "{n} gallinas pasaron la noche afuera.": "{n} wallpa hawapi tutarun.",
  "Se salvaron, pero la puerta se movió de más.":
    "Waqaychasqam qiparunku, ichaqa punku yapasqata kuyurun.",
  "¡Todas a salvo!": "¡Llapanku waqaychasqa!",
  "Cambia los límites o la espera.": "Limitekunata utaq suyayta tikray.",
  "¡El zorro entró! La puerta está abierta de noche.":
    "¡Atuq yaykurun! Punkuqa tutapi kichasqam kachkan.",
  "La puerta cerró muy temprano: {n} gallinas quedaron afuera.":
    "Punku ancha temprano wichqakurun: {n} wallpa hawapi qiparun.",
  "CERRAR es mayor que ABRIR: entre los dos límites la puerta no sabe qué hacer.":
    "CERRAR-qa ABRIR-manta aswan hatunmi: iskaynin limitepa chawpinpi punku manam yachanchu imata ruwananta.",
  "Pasó un nubarrón y la puerta se cerró en pleno día.":
    "Hatun yana puyu pasarun, punkuñataq chawpi punchawpi wichqakurun.",
  "La puerta ya se movió {n} veces: baila con cada cambio de luz.":
    "Punkuqa {n} kutitañam kuyurun: sapa kanchay tikrakuptinmi tusun.",
  "Pasa un nubarrón, pero la puerta espera y no se mueve.":
    "Hatun yana puyu pasachkan, ichaqa punku suyan, manam kuyunchu.",
  "Alguien alumbra con linterna, pero la puerta espera.":
    "Pipas linternawan kanchachkan, ichaqa punku suyan.",
  "Ya hay luz, pero la puerta sigue cerrada. Las gallinas esperan.":
    "Kanchayñam kan, ichaqa punku wichqasqallaraqmi. Wallpakuna suyachkanku.",
  "Atardece: las gallinas vuelven solas al gallinero.":
    "Chisiyachkanmi: wallpakuna kikillankumanta wallpa wasiman kutimunku.",
  "Está oscuro y la puerta sigue abierta: el zorro puede entrar.":
    "Tutayasqañam, punkuñataq kichasqallaraq: atuq yaykunmanmi.",
  "De día: puerta abierta, las gallinas comen afuera.":
    "Punchaw: punku kichasqa, wallpakuna hawapi mikuchkanku.",
  "De noche: puerta cerrada, gallinas a salvo.":
    "Tuta: punku wichqasqa, wallpakuna waqaychasqa.",
  ABIERTA: "KICHASQA",
  CERRADA: "WICHQASQA",
  ADENTRO: "UKUPI",
  MOVIDAS: "KUYUSQAN",
  "Un día en el gallinero": "Wallpa wasipi huk punchaw",
  "LDR · servo · espera": "LDR · servo · suyay",
  "Gallinero con puerta automática. Son las {h}, el sensor de luz lee {l} y la puerta está {p}.":
    "Automatico punkuyuq wallpa wasi. {h} horañam, kanchay sensor {l}-ta rikuchin, punkuñataq {p} kachkan.",
  "El programa cree": "Programapaqqa",
  día: "punchaw",
  noche: "tuta",
  Cuenta: "Yupay",
  "Abrir sobre": "Kichay, aswan kaptin",
  "Cerrar bajo": "Wichqay, aswan pisi kaptin",
  "Pasaron frío {h} horas.": "{h} horata chiripi karqaku.",
  "Pasaron calor {h} horas.": "{h} horata ancha quñipi karqaku.",
  "La temperatura subió y bajó demasiado.":
    "Temperatura anchata wicharqa uraykurqa.",
  "Nadie volteó los huevos.": "Manam pipas runtukunata tikrarqachu.",
  "Los voltearon hasta el último día.": "Qipa punchawkamam tikrarqaku.",
  "Día 21: nacieron {n} de 12 pollitos.":
    "21 kaq punchaw: 12 chiwchimanta {n} paqarirun.",
  "¡Buena nacida! Ni la mejor incubadora saca todos.":
    "¡Allin paqariy! Aswan allin runtu uqllanapas manam llapantachu hurqun.",
  "El foco no se apaga y la caja igual se enfría: {r} °C. El cartón deja escapar el calor.":
    "Foco mana wañunchu, cajañataq chaywanpas chiriyan: {r} °C. Cartonmi quñita ayqichin.",
  "Demasiado calor: llega a {r} °C. Sobre 38,5 °C los embriones sufren.":
    "Ancha quñi: {r} °C-man chayan. 38,5 °C-manta hawapiqa embrionkuna ñakarinku.",
  "El DHT22 marca {s} °C, pero el termómetro bueno marca {r} °C. Corrige con el ajuste.":
    "DHT22-qa {s} °C-tam rikuchin, allin termometroñataq {r} °C-ta. Ajustewan allichay.",
  "La temperatura sube y baja {d} °C. Estrecha la banda.":
    "Temperatura {d} °C-ta wichan uraykun. Bandata kichkiyachiy.",
  "Nadie voltea los huevos: el embrión se pega a la cáscara.":
    "Manam pipas runtukunata tikranchu: embrion runtupa qaranman ratakun.",
  "Últimos 3 días: el pollito se acomoda para nacer. Ya no hay que voltear.":
    "Qipa 3 punchaw: chiwchim paqarinanpaq allichakun. Manañam tikranachu.",
  "Noche muy fría ({o} °C en el cuarto) y la caja sigue en {r} °C.":
    "Ancha chiri tuta (cuartopi {o} °C), cajañataq {r} °C-pillaraq kachkan.",
  "Últimos 3 días: bandeja quieta y un poco más de humedad.":
    "Qipa 3 punchaw: bandeja mana kuyuspa, aslla aswan humedad.",
  "Calor parejo: {r} °C. Así empolla la gallina clueca.":
    "Kikin quñi: {r} °C. Chaynatam uqllaq wallpa uqllan.",
  FOCO: "FOCO",
  "CLICS/DÍA": "CLIC/PUNCH.",
  POLLITOS: "CHIWCHI",
  HUEVOS: "RUNTU",
  "21 días en la incubadora": "Runtu uqllanapi 21 punchaw",
  "DHT22 · relé · servo": "DHT22 · rele · servo",
  "Incubadora en el día {d} de 21. El termómetro bueno marca {r} °C y el cuarto está a {o} °C.":
    "Runtu uqllana, 21 punchawmanta {d} kaq punchawpi. Allin termometro {r} °C-ta rikuchin, cuartoñataq {o} °C-pi kachkan.",
  CUARTO: "CUARTO",
  Termómetro: "Termometro",
  Caja: "Caja",
  Cartón: "Carton",
  Tecnopor: "Tecnopor",
  Banda: "Banda",
  Volteo: "Tikray",
  No: "Mana",
  Siempre: "Tukuy",
  "Hasta día 18": "18-kama",
  "Ajuste del sensor": "Sensorpa ajusten",
  "El DHT22 se calibra con un termómetro clínico antes de poner huevos":
    "DHT22-qa manaraq runtuta churachkaspam termometro clinicowan calibrakun",
  "Hacen falta la caja de tecnopor y la banda de 0,5 °C. Con el sensor calibrado, el calor queda justo en 37,5 °C.":
    "Tecnopor cajawan 0,5 °C-niyuq bandawanmi munakun. Calibrasqa sensorwanqa quñiy kikin 37,5 °C-pim qipan.",
  "Mide la temperatura y la humedad dentro de la caja. Se equivoca medio grado como máximo, y aun así se calibra con un termómetro clínico.":
    "Cajapa ukunpi temperaturata humedadtapas tupun. Kuskan gradollapim pantan, chaywanpas termometro clinicowanmi calibrakun.",
  "1. Sin conectar ninguna energía, lleva el DHT22 a la protoboard: la pata de energía a 5 V, la de tierra a GND y la de datos al pin 2. Es el mismo armado del DHT11 de Temperatura y humedad. Si tu DHT22 viene suelto, con 4 patas, una queda libre y hace falta una resistencia de 10 kΩ entre la pata de datos y 5 V. Si viene en módulo, con 3 patas, ya la trae.":
    "1. Ima kallpatapas manaraq tinkispa, DHT22-ta protoboardman apay: kallpa chakinta 5 V-man, tierra chakinta GND-man, datos chakintañataq 2 pinman. Temperatura, humedad yachanapi DHT11-ta armasqayki kikinmi. DHT22-niyki sapallan, 4 chakiyuq kaptinqa, huk chakinmi mana tinkisqa qipan, datos chakimanta 5 V-kamataq 10 kΩ resistencia munakun. Modulopi, 3 chakiyuq kaptinqa, chayta apamunñam.",
  "Por qué el DHT22 y no el DHT11": "Imanasqataq DHT22, manataq DHT11",
  "Por eso aquí se usa el DHT22. Es el hermano mayor del DHT11: se equivoca medio grado como máximo, nota cambios de una décima de grado y mide mejor la humedad. Cuesta un poco más y se conecta casi igual.":
    "Chayraykum kaypi DHT22 llamkachikun. DHT11-pa kuraq wawqinmi: kuskan gradollapim pantan, gradopa chunka kaq rakinta tikraptinpas musyanmi, humedadtapas aswan allintam tupun. Aslla aswan chaniyuqmi, yaqa kikillantataq tinkikun.",
  "En el programa solo cambia una palabra: donde decía DHT11 ahora dice DHT22. Así: DHT dht(2, DHT22);":
    "Programapiqa huk simillam tikrakun: DHT11 nisqanpi kunanqa DHT22 nin. Kaynata: DHT dht(2, DHT22);",
  "Medio grado todavía importa para un huevo. Por eso, antes de poner huevos, se calibra: se compara el sensor con un termómetro clínico y se corrige la diferencia. Es la sección que sigue.":
    "Kuskan gradopas runtupaqqa imananraqmi. Chayraykum, manaraq runtuta churachkaspa, calibrakun: sensorta termometro clinicowan tupachispa, hukniraq kasqanta allichakun. Chaytam qatiq rakipi qawasun.",
  "Calibra el sensor con un termómetro clínico":
    "Sensorta termometro clinicowan calibray",
  "Calibrar es comparar tu sensor con un instrumento en el que confías y corregir la diferencia. El termómetro clínico sirve muy bien: está hecho para medir justo alrededor de 37 °C.":
    "Calibrayqa sensorniykita iñisqayki instrumentowan tupachiymi, hukniraq kasqanta allichaymi. Termometro clinicoqa ancha allinmi: 37 °C-pa muyuriqninpi tupunapaq ruwasqam.",
  "1. Arma la caja sin huevos, enciéndela y espera a que el sensor marque cerca de 37,5 °C.":
    "1. Cajata mana runtuyuqta armay, hapichiy, hinaspa sensor yaqa 37,5 °C-ta rikuchinankama suyay.",
  "2. Pon el termómetro clínico a la altura de los huevos, pegado al DHT22 pero sin tocarlo. Cierra la caja y espera 30 minutos.":
    "2. Termometro clinicota runtukunapa sayayninpi churay, DHT22-pa waqtallanpi, mana tupaykuspa. Cajata wichqay, 30 minutota suyay.",
  "3. Abre, lee rápido el termómetro clínico y anota los dos números: el del termómetro y el que muestra el Arduino en ese momento.":
    "3. Kichay, termometro clinicota utqaylla ñawinchay, iskaynin yupayta qillqay: termometropa yupayninta, chay ratopi Arduinopa rikuchisqantapas.",
  "4. Repite la medida 3 veces, en distintos momentos del día, y saca el promedio de las diferencias.":
    "4. Tupuyta 3 kutita ruway, punchawpa hukniraq horankunapi, hinaspa hukniraq kasqankunapa promedionta hurquy.",
  "5. Escribe la corrección en el programa. Si el DHT22 marca 38,0 y el termómetro 37,5, tu sensor marca 0,5 de más: AJUSTE = -0.5. Si marcara de menos, el ajuste sería positivo.":
    "5. Allichayta programapi qillqay. DHT22 38,0-ta, termometroñataq 37,5-ta rikuchiptinqa, sensorniykiqa 0,5-ta yapasqatam rikuchin: AJUSTE = -0.5. Pisita rikuchiptinqa, ajusteqa positivom kanman.",
  "6. Sube el programa y compara otra vez. Los dos números deben quedar a menos de 0,2 °C uno del otro.":
    "6. Programata Arduinoman apachiy, hinaspa huktawan tupachiy. Iskaynin yupaymi 0,2 °C-manta pisipi hukniraq kanan.",
  "Ojo con el termómetro: el de vidrio guarda la temperatura más alta que sintió, así que sacúdelo para bajarlo antes de cada medida. El digital está hecho para tocar el cuerpo: en el aire tarda más y puede dar un número algo distinto. Si puedes, usa uno de vidrio o compara con dos termómetros.":
    "Termometrowan cuidakuy: vidriomanta kaqqa aswan hatun temperatura musyasqantam waqaychan; chayraykum sapa tupuypa ñawpaqninta maywispa uraykachinayki. Digital kaqqa cuerpota tupananpaq ruwasqam: wayrapiqa aswan unaytam suyachin, yupayninpas asllata hukniraqmi kanman. Atispaqa, vidriomanta kaqta llamkachiy utaq iskay termometrowan tupachiy.",
  "Repite la calibración antes de cada nueva tanda de huevos: los sensores cambian un poco con el tiempo.":
    "Sapa musuq runtu churaypa ñawpaqninta huktawan calibray: sensorkunaqa tiempowan asllata tikrakunku.",
  "Pruébalo en el simulador: el DHT22 de la caja marca 0,5 °C de más. Mueve el ajuste hasta que el programa use el mismo número que el termómetro.":
    "Simuladorpi pruebay: cajapi DHT22-qa 0,5 °C-ta yapasqatam rikuchin. Ajusteta kuyuchiy, programa termometropa kikin yupayninta llamkachinankama.",
  "El DHT22 sin calibrar marca 37,5 °C. ¿Cuánto calor hay de verdad dentro de la caja?":
    "Mana calibrasqa DHT22-qa 37,5 °C-tam rikuchin. ¿Hayka quñitaq chiqaptapuni cajapa ukunpi kachkan?",
  "Puede haber entre 37 y 38 °C: hay que calibrarlo con un termómetro clínico":
    "37 °C-manta 38 °C-kama kanman: termometro clinicowanmi calibrana",
  "El DHT22 puede errar medio grado. Para un huevo eso cuenta, y por eso se compara con el termómetro clínico y se corrige.":
    "DHT22-qa kuskan gradopim pantanman. Runtupaqqa chayqa imananmi, chayraykum termometro clinicowan tupachikun, allichakun.",
  "Sensor DHT22": "DHT22 sensor",
};

export default dict;
