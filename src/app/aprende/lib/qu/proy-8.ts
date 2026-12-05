// Proyectos «Carrito que esquiva» y «Lámpara solar para estudiar»: lecciones y simuladores.
// Traducción automática al quechua chanka: debe revisarla una persona hablante de Ayacucho.
const dict: Record<string, string> = {
  "Arduino Uno": "Arduino Uno",
  "Sensor de ultrasonido HC-SR04": "HC-SR04 ultrasonido sensor",
  "2 motores con ruedas": "2 motor, ruedayuq",
  Pilas: "Pilakuna",
  "Qué vas a construir": "Imatam ruwanki",
  "Cómo funciona": "Imaynam llamkan",
  "Qué necesitas": "Imakunatam munanki",
  "Pasos de armado": "Huñunapaq ruwaykuna",
  "El programa, línea por línea": "Programa, siqi-siqimanta",
  "Cómo probarlo": "Imaynatam pruebana",
  "Si no funciona": "Mana llamkaptinqa",
  "LEDs blancos": "Yuraq LED-kuna",
  Resistencias: "Resistenciakuna",
  "Sensor de luz (LDR)": "Kanchay sensor (LDR)",
  "Transistor NPN": "NPN transistor",
  Interruptor: "Interruptor",
  "Cómo probarla": "Imaynatam pruebana",
  Igual: "Kikillan",
  Velocidad: "Utqay kaynin",
  Normal: "Normal",
  Reiniciar: "Reiniciay",
  Batería: "Bateria",
  Entra: "Yaykun",
  Sale: "Lluqsin",
  Repetir: "Kutipay",
  Ventana: "Ventana",
  Brillo: "Kanchay",
  Sol: "Inti",
  Nublado: "Puyusqa",
  Lluvia: "Para",
  "Proyecto: carrito que esquiva": "Proyecto: mana takakuq carrito",
  "Anda solo y no se choca": "Sapallan purin, manataq takakunchu",
  "Un carrito que anda solo por el patio y no se choca con nada. Lleva dos motores, un sensor que mide lo que tiene delante y un Arduino que decide: avanzar, frenar o girar. Primero pruébalo aquí, donde chocar no rompe nada.":
    "Patiopi sapallan puriq carrito, mana imawanpas takakuq. Iskay motorniyuqmi, ñawpaqninpi kaqta tupuq sensorniyuq, Arduinoyuqtaq, paymi akllan: ñawpaqman riyta, sayayta utaq muyuyta. Ñawpaqta kaypi pruebay, kaypiqa takakuspapas manam imatapas pakinchu.",
  "El carrito ya está andando. El cono naranja es lo que ve el sensor. Cambia la velocidad, la distancia de frenado y la forma de girar, y fíjate en los choques y en cuánto patio recorre.":
    "Carritoqa purichkanñam. Naranja conoqa sensorpa rikusqanmi. Utqay kayninta, sayananpaq karu kayta, imayna muyunantapas tikray, hinaspa hayka kuti takakusqanta, hayka patiota purisqantapas qaway.",
  "Un sensor de ultrasonido mide la distancia a lo que hay delante":
    "Ultrasonido sensormi ñawpaqpi kaqkama karu kayta tupun",
  "Un controlador de motores da la fuerza que los pines no tienen":
    "Motor controladormi pinkunapa mana kapuqnin kallpata qun",
  "Cuanto más rápido va, desde más lejos tiene que frenar":
    "Aswan utqaylla riptinqa, aswan karumantam sayayta qallarinan",
  "Con la velocidad en PWM 200 o más, logra que el carrito ande 30 segundos sin chocar.":
    "Utqay kaynin PWM 200 utaq aswan kaptin, carritota 30 segundo mana takakuspa purichiy.",
  "El recuadro dice cuántos centímetros necesita para frenar. La distancia «Frena a» tiene que ser mayor que ese número.":
    "Recuadrom willan sayananpaq hayka centimetro munasqanta. «Sayan» karu kayqa chay yupaymanta aswan hatunmi kanan.",
  "A toda velocidad: con PWM 250 o más, 30 segundos sin chocar.":
    "Llapan utqaywan: PWM 250 utaq aswanwan, 30 segundo mana takakuspa.",
  "A más velocidad, más largo el frenado. A 255 necesita casi 30 cm: sube «Frena a» hasta pasar ese número.":
    "Aswan utqaylla riptinqa, sayananpaq aswan karutam munan. 255-pi yaqa 30 cm-tam munan: «Sayan» nisqata wichachiy chay yupayta llallinankama.",
  "Descubre una trampa: haz que el carrito pase 20 segundos sin pisar terreno nuevo.":
    "Huk trampata tariy: carritota 20 segundo mana musuq pampata sarustin purichiy.",
  "Elige «Alterna» y espera. Gira a un lado y después al otro: un giro deshace al anterior, y va y viene entre las mismas paredes. Con «Rápido» el tiempo corre más.":
    "«Tikrapayan» nisqata akllay, hinaspa suyay. Huk lawman muyun, chaymanta huknin lawman: huk muyuymi ñawpaq muyuyta paskan, hinaspa kikin pirqakunapa chawpinpi rin kutimun. «Utqay» nisqawan tiempoqa aswan utqaytam pasan.",
  "Haz que recorra el 60 % del patio sin un solo choque.":
    "Patiopa 60 %-ninta purichiy, mana huk kutillapas takakuspa.",
  "Primero arregla el frenado. Después elige «Al azar»: cada giro sale distinto y tarde o temprano entra a todos los rincones.":
    "Ñawpaqta sayayninta allichay. Chaymanta «Suertepi» nisqata akllay: sapa muyuymi hukniray lluqsin, hinaspa haykapipas llapan kuchukunamanmi yaykun.",
  "El cerebro. Lee el sensor, decide y da órdenes al controlador de motores.":
    "Ñutqun. Sensorta ñawinchan, akllan, motor controladortapas kamachin.",
  "Los ojos del carrito. Va adelante y mide la distancia a lo que tiene enfrente.":
    "Carritopa ñawinkuna. Ñawpaqpim rin, chimpanpi kaqkama karu kaytataq tupun.",
  "Uno a cada lado. Si los dos giran igual, el carrito avanza. Si uno gira al revés, el carrito da la vuelta en su sitio.":
    "Sapa lawpi huk. Iskayninku kaqlla muyuptinkuqa, carrito ñawpaqman rin. Huknin tikrasqata muyuptinqa, carrito kikin sitionpi muyun.",
  "Controlador de motores (L298N o L293D)":
    "Motor controlador (L298N utaq L293D)",
  "Trae dos puentes H, uno por motor. Recibe las órdenes del Arduino y entrega a los motores la corriente de las pilas, hacia adelante o hacia atrás.":
    "Iskay H puenteyuqmi, sapa motorpaq huk. Arduinopa kamachisqanta chaskin, pilakunapa corrientenkutataq motorkunaman qun, ñawpaqman utaq qipaman.",
  "Seis pilas AA en un portapilas para los motores y una batería de 9 V para el Arduino. Los negativos de todo van unidos.":
    "Motorkunapaq portapilaspi suqta AA pila, Arduinopaqñataq 9 V bateria. Llapanpa negativonkunam tinkisqa rin.",
  "Un carrito de tres ruedas que anda solo. Avanza derecho y, cuando su sensor ve algo a menos de 20 cm, frena, retrocede un poco, gira y sigue por otro lado. Así recorre el patio sin chocar con las piedras, el balde ni la pared.":
    "Kimsa ruedayuq carrito, sapallan puriq. Chiqanta rin, sensornin imatapas 20 cm-manta aswan qayllapi rikuptinñataq sayan, asllata qipaman kutin, muyun, hinaspa huk lawninta rin. Chaynatam patiota purin mana rumikunawan, baldewan, pirqawanpas takakuspa.",
  "Es un robot pequeño, pero de verdad: tiene ojos (el sensor), cerebro (el Arduino) y músculos (los motores).":
    "Uchuy robotmi, ichaqa chiqap: ñawiyuqmi (sensor), ñutquyuq (Arduino), kallpayuq aychayuqtaq (motorkuna).",
  "Aquí juntas tres cosas que ya aprendiste: medir con eco en Luz y distancia, dar más o menos fuerza en Regula con PWM y mover cosas en Motores y servos.":
    "Kaypim ña yachasqayki kimsa imakunata huñunki: Kanchay, karu kay yachanapi ecowan tupuyta, PWM-wan kamachiy yachanapi aswan utaq pisi kallpata quyta, Motorkuna, servokuna yachanapi imakunatapas kuyuchiyta.",
  "Un motor pide mucha más corriente de la que da un pin del Arduino. Por eso un motor nunca se conecta directo a un pin: el pin se malogra. Además, este carrito necesita que cada motor gire hacia adelante y hacia atrás.":
    "Motorqa Arduinopa huk pinninpa qusqanmanta aswan achka corrientetam mañan. Chaymi motorqa mana haykapipas chiqanta pinman tinkikunchu: pinmi waqllin. Chaymantapas, kay carritoqa sapa motor ñawpaqman qipamanpas muyunantam munan.",
  "Un motor cambia de sentido cuando le cambias el positivo por el negativo. El puente H hace ese cambio sin mover los cables. Son cuatro interruptores hechos con transistores, puestos como una letra H, con el motor al medio. Si se cierran dos en diagonal, la corriente pasa en un sentido. Si se cierran los otros dos, pasa al revés.":
    "Motorqa huk lawman muyun positivonta negativowan tikraptiyki. H puentem chay tikrayta ruwan cablekunata mana kuyuchispa. Transistorkunawan ruwasqa tawa interruptormi, H letra hina churasqa, motorñataq chawpipi. Iskay diagonalpi kaqkuna wichqakuptinqa, corriente huk lawman pasan. Huknin iskay wichqakuptinqa, tikrasqata pasan.",
  "El controlador de motores trae dos puentes H, uno para cada motor. El módulo L298N y el chip L293D son los más fáciles de conseguir. El Arduino solo da órdenes: con dos pines dice el sentido de cada motor y con un pin de PWM dice la fuerza. La corriente fuerte sale de las pilas, no del Arduino.":
    "Motor controladorqa iskay H puenteyuqmi, sapa motorpaq huk. L298N modulowan L293D chipwanmi aswan facil tarina. Arduinoqa kamachillanmi: iskay pinwan sapa motor mayman muyunanta nin, huk PWM pinwanñataq kallpanta nin. Sinchi corrienteqa pilakunamantam lluqsin, manam Arduinomantachu.",
  "El sensor HC-SR04 va adelante. Manda un sonido que no oímos y mide cuánto tarda el eco. Ve en forma de cono: lo que está al frente lo ve bien, lo que está muy de costado no.":
    "HC-SR04 sensorqa ñawpaqpim rin. Mana uyarisqanchik waqayta kachan, hinaspa eco hayka tiempopi kutimusqanta tupun. Cono hinatam rikun: ñawpaqninpi kaqtaqa allintam rikun, ancha waqtanpi kaqtañataq manam.",
  "Un Arduino Uno, un sensor HC-SR04, dos motores amarillos con engranajes y sus ruedas, un controlador L298N, un portapilas de 6 pilas AA, una batería de 9 V con su broche, un interruptor y cables. En la pestaña Piezas está el detalle de cada cosa.":
    "Huk Arduino Uno, huk HC-SR04 sensor, engranajeyuq iskay qillu motor ruedankunapiwan, huk L298N controlador, 6 AA pilapaq portapilas, 9 V bateria brochenpiwan, huk interruptor, cablekunapas. Piezakuna pestañapim sapa imamanta willakuy kachkan.",
  "El L298N se queda con casi 2 V en el camino. Por eso con 4 pilas los motores andan sin fuerza: usa 6. Las pilas recargables van muy bien. Si consigues un controlador más pequeño, como el L9110S, casi no pierde voltaje y bastan 4 pilas.":
    "L298N-qa ñanpi yaqa 2 V-wanmi qipan. Chaymi 4 pilawanqa motorkuna mana kallpayuq purin: 6-ta churay. Huntachina pilakunaqa ancha allinmi. L9110S hina aswan uchuy controladorta tariptiykiqa, yaqa manam voltajeta chinkachinchu, 4 pilallapas aypanmi.",
  "El cuerpo puede ser de cartón grueso, de triplay o una botella de plástico echada. Las ruedas pueden ser tapas de botella pegadas al eje. Atrás va una tercera rueda que gire libre: sirve una canica dentro de una tapa, o un pedazo de plástico redondo que resbale.":
    "Cuerponqa rakta cartonmanta, triplaymanta utaq siriq plastico botellamanta kanman. Ruedakunaqa ejeman ratachisqa botella tapakunam kanman. Qipapim kimsa kaq rueda rin, libre muyuq: huk tapa ukupi canicapas allinmi, utaq lluchkaq muyu plastico pedazopas.",
  "Los motores sueltos de un juguete viejo giran muy rápido y casi no tienen fuerza. Los amarillos con engranajes giran más lento y empujan más: esos sirven para un carrito.":
    "Mawka pukllanapa sapallan motornkunaqa ancha utqayllatam muyunku, yaqa mana kallpayuqtaq. Engranajeyuq qillukunañataqmi aswan allillamanta muyunku, aswantataq tanqanku: chaykunam carritopaq allin.",
  "Arma todo con las pilas fuera del portapilas.":
    "Llapanta huñuy pilakuna portapilasmanta hawapi kachkaptin.",
  "1. Pega los dos motores debajo del cartón, uno a cada lado, con las ruedas hacia afuera. Atrás pon la tercera rueda.":
    "1. Iskay motorta cartonpa uranman ratachiy, sapa lawman hukta, ruedakuna hawaman qawachkaqta. Qipapi kimsa kaq ruedata churay.",
  "2. Sujeta arriba el Arduino, el controlador y los portapilas con cinta o ligas. Pon el sensor adelante, mirando al frente, a unos 5 cm del suelo.":
    "2. Hawanpi Arduinota, controladorta, portapilaskunatapas cintawan utaq ligakunawan watay. Sensorta ñawpaqpi churay, ñawpaqman qawachkaqta, pampamanta yaqa 5 cm-pi.",
  "3. Conecta los dos cables del motor izquierdo a las borneras OUT1 y OUT2 del L298N. Los del motor derecho van a OUT3 y OUT4.":
    "3. Lluqi motorpa iskay cablenta L298N-pa OUT1, OUT2 bornerankunaman tinkiy. Paña motorpa cablenkunañataq OUT3-man, OUT4-man rin.",
  "4. Quita los dos puentecitos de plástico que tapan ENA y ENB. Une el Arduino con el controlador: pin 5 a ENA, pin 7 a IN1, pin 8 a IN2, pin 9 a IN3, pin 10 a IN4 y pin 6 a ENB.":
    "4. ENA-ta ENB-ta tapaq iskay plastico puentechakunata hurquy. Arduinota controladorwan tinkiy: 5 pinta ENA-man, 7 pinta IN1-man, 8 pinta IN2-man, 9 pinta IN3-man, 10 pinta IN4-man, 6 pintañataq ENB-man.",
  "5. Conecta el sensor: VCC a 5 V, GND a GND, TRIG al pin 12 y ECHO al pin 11.":
    "5. Sensorta tinkiy: VCC-ta 5 V-man, GND-ta GND-man, TRIG-ta 12 pinman, ECHO-tañataq 11 pinman.",
  "6. Lleva el positivo del portapilas al interruptor y del interruptor a la bornera de 12 V del L298N. El negativo va a la bornera GND. La bornera de 5 V queda libre.":
    "6. Portapilaspa positivonta interruptorman apay, interruptormantañataq L298N-pa 12 V borneranman. Negativoqa GND borneramanmi rin. 5 V borneraqa libren qipan.",
  "7. Une con un cable esa misma bornera GND con un pin GND del Arduino. Sin esta unión, el controlador no entiende las órdenes.":
    "7. Chay kikin GND bornerata Arduinopa huk GND pinninwan huk cablewan tinkiy. Mana kay tinkiywanqa, controlador manam kamachiykunata entiendenchu.",
  "8. Conecta la batería de 9 V al conector redondo del Arduino. Revisa todo con calma y recién entonces pon las pilas.":
    "8. 9 V bateriata Arduinopa muyu conectorninman tinkiy. Llapanta allillamanta qawapay, chayraq pilakunata churay.",
  "Pide ayuda a una persona adulta para pelar cables, usar silicona caliente o soldar los cables de los motores.":
    "Cablekunata lluchunapaq, quñi siliconata llamkachinapaq utaq motorkunapa cablenkunata soldanapaq kuraq runata yanapasunaykipaq mañakuy.",
  "El programa repite una sola pregunta: ¿hay algo cerca? Primero mide: int d = medir(); guarda en d la distancia en centímetros. La función medir() es la de Luz y distancia: manda un pulso por TRIG, espera el eco con pulseIn(11, HIGH, 30000) y divide el tiempo entre 58.":
    "Programaqa huk tapukuyllatam kutipan: ¿imapas qayllapichu kachkan? Ñawpaqta tupun: int d = medir(); nisqam karu kayta centimetropi d-pi waqaychan. medir() funcionqa Kanchay, karu kay yachanapi kaqmi: TRIG-ninta huk pulsota kachan, pulseIn(11, HIGH, 30000)-wan ecota suyan, tiempotañataq 58-wan rakin.",
  "El 30000 es para no quedarse esperando un eco que nunca llega. En ese caso pulseIn devuelve 0. Por eso sigue la línea if (d == 0) d = 400; que significa: si no hubo eco, el camino está libre.":
    "30000-qa mana haykapipas chayamuq ecota mana suyastin qipananpaqmi. Chayna kaptinqa pulseIn 0-ta kutichin. Chaymi if (d == 0) d = 400; siqi qatin, kaytam nin: eco mana kaptinqa, ñan librem kachkan.",
  "Si no hay nada cerca, avanza: if (d > 20) avanzar(150);. La función avanzar pone el motor izquierdo hacia adelante con digitalWrite(7, HIGH) y digitalWrite(8, LOW), hace lo mismo con los pines 9 y 10 para el derecho, y da la fuerza con analogWrite(5, 150) y analogWrite(6, 150). Ese número va de 0 a 255.":
    "Qayllapi mana imapas kaptinqa, ñawpaqman rin: if (d > 20) avanzar(150);. avanzar funcionmi lluqi motorta ñawpaqman churan digitalWrite(7, HIGH)-wan, digitalWrite(8, LOW)-wan, pañapaqpas kaqllata ruwan 9, 10 pinkunawan, kallpatañataq qun analogWrite(5, 150)-wan, analogWrite(6, 150)-wan. Chay yupayqa 0-manta 255-kamam rin.",
  "Si hay algo cerca, hace cuatro cosas en orden. parar() pone la fuerza en 0. retroceder(150) invierte los dos motores y delay(400) lo deja retroceder casi medio segundo. girar(150) pone un motor hacia adelante y el otro hacia atrás: el carrito da la vuelta en su sitio.":
    "Qayllapi imapas kaptinqa, tawa imata qatinasninta ruwan. parar() kallpata 0-pi churan. retroceder(150) iskaynin motorta tikran, delay(400)-ñataq yaqa chawpi segundo qipaman kutichin. girar(150) huk motorta ñawpaqman churan, hukninta qipaman: carrito kikin sitionpi muyun.",
  "El tiempo del giro decide el ángulo. Con delay(500) gira siempre lo mismo. Con delay(random(300, 700)) gira un poco distinto cada vez. Para elegir también el lado se usa random(2), que da 0 o 1. En el simulador verás por qué eso ayuda.":
    "Muyuypa tiemponmi angulota akllan. delay(500)-wanqa sapa kuti kaqllata muyun. delay(random(300, 700))-wanqa sapa kuti asllata hukniray muyun. Lawtapas akllanapaqqa random(2) llamkan, 0-ta utaq 1-ta quq. Simuladorpim rikunki imarayku chay yanapasqanta.",
  "Al final va delay(60) antes de medir otra vez. Así el eco anterior se apaga y no confunde al sensor.":
    "Tukuyninpi delay(60) rin manaraq huktawan tupuchkaspa. Chaynapim ñawpaq eco chinkan, sensortapas mana pantachinchu.",
  "Primero prueba sin que se escape: pon el carrito sobre una caja, con las ruedas en el aire, y enciéndelo. Las dos ruedas deben girar hacia adelante. Si una gira al revés, cambia de lugar sus dos cables en la bornera.":
    "Ñawpaqta mana ayqinanpaq hina pruebay: carritota huk caja hawanman churay, ruedakuna wayrapi kachkaptin, hinaspa hapichiy. Iskaynin ruedam ñawpaqman muyunan. Huknin tikrasqata muyuptinqa, iskay cablenta bornerapi tikray.",
  "Acerca la mano al sensor. Las ruedas deben parar, girar al revés un momento y después girar una para cada lado. Con Serial.println(d) puedes ver en la computadora la distancia que mide.":
    "Makikita sensorman asuykachiy. Ruedakunam sayanan, huk ratulla tikrasqata muyunan, chaymantañataq sapa huk huk lawman muyunan. Serial.println(d)-wanmi computadorapi tupusqan karu kayta qawayta atinki.",
  "Recién entonces bájalo al suelo, en un patio plano. Empieza lento, con 120 de fuerza, y sube de a pocos. Si choca, haz lo mismo que en el simulador: baja la velocidad o frena desde más lejos.":
    "Chayraq pampaman uraykachiy, pampa patiopi. Allillamanta qallariy, 120 kallpawan, hinaspa as asmanta wichachiy. Takakuptinqa, simuladorpi hina ruway: utqay kayninta uraykachiy utaq aswan karumanta sayachiy.",
  "Si no se mueve nada, revisa las pilas, el interruptor y el cable que une los GND. Mira que ENA y ENB estén en los pines 5 y 6.":
    "Mana imapas kuyuptinqa, pilakunata, interruptorta, GND-kunata tinkiq cabletapas qawapay. ENA-wan ENB-wan 5, 6 pinkunapi kasqanta qaway.",
  "Si los motores zumban pero no giran, les falta fuerza. Sube el número de analogWrite o cambia las pilas. Con menos de 80 casi ningún motor arranca.":
    "Motorkuna waqaspapas mana muyuptinkuqa, kallpam pisin. analogWrite-pa yupayninta wichachiy utaq pilakunata tikray. 80-manta pisiwanqa yaqa mana mayqin motorpas qallarinchu.",
  "Si da vueltas en vez de avanzar, un motor está al revés. Cambia de lugar sus dos cables.":
    "Ñawpaqman rinanmantaqa muyullaptinqa, huk motormi tikrasqa kachkan. Iskay cablenta tikray.",
  "Si se va de costado, es normal: no hay dos motores iguales. Dale un poco más de fuerza al lado lento, por ejemplo 150 a uno y 165 al otro.":
    "Waqtaman riptinqa, chayqa normalmi: manam kanchu kaqlla iskay motor. Allillamanta riq lawman asllata aswan kallpata quy, kayna: hukman 150-ta, hukninmanñataq 165-ta.",
  "Si el Arduino se reinicia cuando arrancan los motores, los motores le están quitando energía. Por eso llevan sus propias pilas. Revisa que el Arduino tenga su batería aparte.":
    "Motorkuna qallariptin Arduino musuqmanta qallariptinqa, motorkunam kallpanta qichuchkanku. Chaymi kikinkupa pilayuq kanku. Arduino sapaq bateriayuq kasqanta qawapay.",
  "Si choca con las patas de una silla o con una tela, no es tu programa. El ultrasonido casi no ve las cosas muy delgadas o blandas, porque no devuelven eco. Tampoco ve lo que está muy de costado.":
    "Sillapa chakinkunawan utaq telawan takakuptinqa, manam programaykichu. Ultrasonidoqa ancha llañu utaq llampu imakunataqa yaqa manam rikunchu, ecota mana kutichisqankurayku. Ancha waqtanpi kaqtapas manam rikunchu.",
  "Cuidado: usa solo pilas. No acerques los dedos ni el pelo a las ruedas y los engranajes. Si un cable se calienta o algo huele a quemado, apaga y revisa: hay un corto.":
    "¡Paqtataq!: pilakunallata llamkachiy. Ruedakunaman engranajekunamanpas ama rukanaykita nitaq chukchaykita asuykachiychu. Huk cable quñiptin utaq imapas rupasqaman asnaptinqa, wañuchiy, hinaspa qawapay: cortom kachkan.",
  "¿Para qué sirve el puente H?": "¿Imapaqtaq H puente?",
  "Para que el Arduino mida la distancia": "Arduino karu kayta tupunanpaq",
  "Para dar a los motores la corriente de las pilas y poder cambiarles el sentido":
    "Motorkunaman pilakunapa corrientenkuta qunapaq, mayman muyunankutapas tikrayta atinapaq",
  "Para cargar las pilas": "Pilakunata huntachinapaq",
  "Un pin no tiene fuerza para un motor. El puente H le pasa la corriente de las pilas y puede invertirla para que el motor gire al revés.":
    "Pinqa manam motorpaq kallpayuqchu. H puentem pilakunapa corrientenkuta pasachin, tikraytapas atin motor tikrasqata muyunanpaq.",
  "Subiste la velocidad del carrito y ahora choca. ¿Qué cambias?":
    "Carritopa utqay kayninta wichachirqanki, kunanñataq takakun. ¿Imatataq tikranki?",
  "Lo hago frenar desde más lejos": "Aswan karumanta sayachini",
  "Lo hago girar más grados": "Aswan achka gradota muyuchini",
  "Pongo el sensor atrás": "Sensorta qipapi churani",
  "A más velocidad, más largo el frenado. Si el aviso llega muy cerca del obstáculo, no alcanza a detenerse.":
    "Aswan utqaylla riptinqa, sayananpaq aswan karutam munan. Willakuy harkaqpa ancha qayllanpi chayamuptinqa, manam sayayta atinchu.",
  "¿Por qué se unen los GND del Arduino, del controlador y de las pilas?":
    "¿Imanasqataq Arduinopa, controladorpa, pilakunapa GND-ninku tinkikun?",
  "Para que las pilas duren más": "Pilakuna aswan unay kananpaq",
  "Para que el carrito pese menos": "Carrito pisillata llasananpaq",
  "Para que todos midan el voltaje desde el mismo punto y se entiendan":
    "Llapanku voltajeta kikin puntomanta tupunankupaq, entiendenakunankupaqpas",
  "Una señal es un voltaje medido contra GND. Si los GND no están unidos, el controlador no puede leer las órdenes del Arduino.":
    "Señalqa GND-manta tupusqa voltajem. GND-kuna mana tinkisqa kaptinqa, controlador manam Arduinopa kamachiyninkunata ñawinchayta atinchu.",
  "El carrito gira una vez a la izquierda y otra a la derecha, siempre el mismo ángulo, y se queda yendo y viniendo. ¿Qué lo arregla?":
    "Carritoqa huk kuti lluqiman muyun, huk kutiñataq pañaman, sapa kuti kikin angulota, hinaspa rispa kutimuspalla qipan. ¿Imataq allichan?",
  "Ponerle pilas nuevas": "Musuq pilakunata churay",
  "Girar un ángulo distinto cada vez, con random":
    "Sapa kuti hukniray angulota muyuy, random-wan",
  "Subir la velocidad": "Utqay kayninta wichachiy",
  "Si los giros son siempre iguales, el camino se repite. Con un poco de azar, cada vuelta sale distinta y el carrito escapa.":
    "Muyuykuna sapa kuti kaqlla kaptinqa, ñanmi kutipakun. Aslla suertewanqa, sapa muyuy hukniray lluqsin, carritoñataq ayqin.",
  "Fin de la prueba: {n} choques. Baja la velocidad o frena desde más lejos.":
    "Prueba tukun: {n} takakuy. Utqay kayninta uraykachiy utaq aswan karumanta sayachiy.",
  "Fin de la prueba: recorrió el {c} % del patio sin chocar.":
    "Prueba tukun: patiopa {c} %-ninta purirqa mana takakuspa.",
  "Fin de la prueba sin choques, pero solo recorrió el {c} % del patio.":
    "Prueba mana takakuspa tukun, ichaqa patiopa {c} %-llantam purirqa.",
  "¡Chocó! A {v} cm/s necesita {x} cm para detenerse y recién frena a {l} cm.":
    "¡Takakurunmi! {v} cm/s-pi sayananpaq {x} cm-ta munan, {l} cm-piñataq chayraq sayayta qallarin.",
  "Hace {s} s que no pisa terreno nuevo: repite el mismo camino.":
    "{s} s-ñam mana musuq pampata sarunchu: kikin ñanllata kutipan.",
  "Lleva {n} choques. Para frenar a tiempo, baja la velocidad o sube la distancia.":
    "{n} kutiñam takakun. Tiemponpi sayananpaq, utqay kayninta uraykachiy utaq karu kayta wichachiy.",
  "¡Bien! Ya recorrió el {c} % del patio sin chocar.":
    "¡Allinmi! Patiopa {c} %-nintañam purirqa mana takakuspa.",
  "El sensor ve {d} cm. Frena si ve menos de {l} cm.":
    "Sensor {d} cm-ta rikun. {l} cm-manta pisita rikuspaqa sayan.",
  "El patio": "Patio",
  "Patio visto desde arriba con piedras y un balde. El carrito lleva {s} s, {n} choques y recorrió el {c} % del patio.":
    "Hawamanta qawasqa patio, rumikunayuq, huk baldeyuq. Carrito {s} s-ña purin, {n} kuti takakun, patiopa {c} %-nintataq purirqa.",
  Choques: "Takakuykuna",
  Patio: "Patio",
  "frena en": "sayan",
  "Programa del carrito": "Carritopa programan",
  "Cómo gira": "Imayna muyun",
  Alterna: "Tikrapayan",
  "Al azar": "Suertepi",
  "Frena a": "Sayan",
  Giro: "Muyuy",
  "Velocidad del reloj": "Relojpa utqay kaynin",
  Rápido: "Utqay",
  "Reiniciar la prueba": "Pruebata musuqmanta qallariy",
  "Proyecto: lámpara solar para estudiar":
    "Proyecto: yachakunapaq inti lampara",
  "Sol de día, luz para leer de noche":
    "Punchaw inti, tuta ñawinchanapaq kanchay",
  "En muchas casas de la sierra la luz se corta o todavía no llega. Pero sol hay de sobra. En este proyecto armas una lámpara que guarda el sol del día en una batería y lo devuelve de noche, justo sobre tu cuaderno. Antes de comprar nada, diseña la tuya en el simulador.":
    "Sallqapi achka wasikunapim luz pitikun utaq manaraq chayanchu. Ichaqa intiqa achkam kan. Kay proyectopim huk lamparata huñunki, punchaw intita bateriapi waqaychaq, tutañataq cuadernoyki hawallanman kutichiq. Manaraq imatapas rantichkaspa, qampa lamparaykita simuladorpi diseñay.",
  "La semana corre sola: de día carga y de noche alumbra. La línea verde es la batería. Toca los días para cambiar el clima y prueba con más o menos LEDs, horas de estudio y lugares para el panel.":
    "Semanaqa sapallanmi purin: punchaw huntachin, tutañataq kanchan. Qumir siqiqa bateriam. Punchawkunata llamiy climata tikranaykipaq, hinaspa pruebay aswan utaq pisi LED-kunawan, yachakuy horakunawan, panelpaq sitiokunawan.",
  "Un panel pequeño de 6 V carga la batería durante el día":
    "6 V uchuy panelmi punchaw bateriata huntachin",
  "Una batería de litio nunca se carga sin su módulo de protección":
    "Litio bateriaqa mana haykapipas huntachikunchu mana waqaychaq modulonwan",
  "La cuenta: lo que entra de día contra lo que sale de noche":
    "Yupay: punchaw yaykuq, tuta lluqsiqwan tupachisqa",
  "El lugar del panel importa. Pon 5 días de sol, 6 LEDs fuertes y 4 horas. Con el panel en el techo aguanta. Pásalo a la ventana y mira qué noche se apaga.":
    "Panelpa sitionmi ancha chaniyuq. 5 inti punchawta, 6 sinchi LED-ta, 4 horata churay. Panel wasi qatapi kaptinqa aguantanmi. Ventanaman astay, hinaspa mayqin tuta wañusqanta qaway.",
  "Toca cada día hasta que todos tengan sol. En la ventana el sol le da pocas horas: entra menos de la mitad y cada noche la batería baja un poco más.":
    "Sapa punchawta llamiy llapanku intiyuq kanankukama. Ventanapiqa inti pisi horallam chayan: chawpinmanta pisillam yaykun, sapa tutañataq bateria asllata aswan uraykun.",
  "Logra una semana completa: 3 horas o más de estudio cada noche, con luz suficiente para leer y sin que la lámpara se apague.":
    "Huk hunta semanata aypay: sapa tuta 3 hora utaq aswan yachakuy, ñawinchanapaq aypaq kanchaywan, lampara mana wañuspa.",
  "Sube el panel al techo. Para leer bien hacen falta 60 mA de LEDs: 3 fuertes o 6 suaves. Más LEDs dan más luz, pero vacían la batería más rápido.":
    "Panelta wasi qataman wichachiy. Allinta ñawinchanapaqqa LED-kunapa 60 mA-ninmi munakun: 3 sinchi utaq 6 llampu. Aswan achka LED-qa aswan kanchaytam qun, ichaqa bateriata aswan utqayllatam chusaqyachin.",
  "Una lámpara para todo el año: en una semana con un día nublado y uno de lluvia, estudia 3 horas cada noche y termina con la batería igual o más llena que al empezar.":
    "Llapan watapaq lampara: huk puyusqa punchawniyuq, huk para punchawniyuq semanapi, sapa tuta 3 horata yachakuy, hinaspa bateriata qallariypi hina utaq aswan huntata tukuy.",
  "La batería empieza en 25 %. Suma lo que entra en los 5 días y repártelo entre las 5 noches. Si cada noche sale menos que eso, la batería no baja.":
    "Bateriaqa 25 %-pim qallarin. 5 punchawpi yaykuqta yapay, hinaspa 5 tutaman rakiy. Sapa tuta chaymanta pisi lluqsiptinqa, bateria manam uraykunchu.",
  "Empieza la semana con lluvia: pon lluvia en los días 1, 2 y 3, y aun así estudia 3 horas cada noche con luz suficiente.":
    "Semanata parawan qallariy: 1, 2, 3 punchawkunapi parata churay, chaywanpas sapa tuta 3 horata yachakuy aypaq kanchaywan.",
  "La batería empieza con 500 mAh y con lluvia entran apenas 60 mAh al día. Son unos 680 mAh para tres noches. Usa solo la luz justa para leer.":
    "Bateriaqa 500 mAh-wanmi qallarin, parawanñataq sapa punchaw 60 mAh-llam yaykun. Kimsa tutapaq yaqa 680 mAh-mi. Ñawinchanapaq aypaq kanchayllata llamkachiy.",
  "Panel solar pequeño de 6 V": "6 V uchuy inti panel",
  "Del tamaño de una mano. Da hasta 100 mA a pleno sol. No uses paneles de 9 o 12 V: queman el módulo de carga.":
    "Huk maki sayaymi. Sinchi intipi 100 mA-kama qun. Ama 9 V-niyuq utaq 12 V-niyuq panelkunata llamkachiychu: huntachina modulotam rupachinku.",
  "Batería recargable con su módulo de carga":
    "Huntachina bateria, huntachina modulonpiwan",
  "Una batería de litio 18650 y un módulo TP4056 con protección. El módulo deja de cargar cuando está llena y la desconecta antes de que se vacíe del todo.":
    "18650 litio bateria, waqaychayniyuq TP4056 modulopiwan. Moduloqa bateria hunta kaptin huntachiyta saqin, manaraq llapanta chusaqyachkaptintaq paskan.",
  "De 3 a 6. Cada uno alumbra con unos 20 mA. Van en paralelo, cada uno con su propia resistencia.":
    "3-manta 6-kama. Sapakamam yaqa 20 mA-wan kanchan. Paralelopim rinku, sapakama kikinpa resistencianwan.",
  "Una de 56 Ω por cada LED y una de 4,7 kΩ para el sensor de luz.":
    "Sapa LED-paq 56 Ω-niyuq huk, kanchay sensorpaqñataq 4,7 kΩ-niyuq huk.",
  "Avisa cuando hay luz de día. Así la lámpara no se queda encendida por descuido.":
    "Punchaw kanchay kaptin willan. Chaynapim lampara mana qunqaypi hapisqa qipanchu.",
  "Un 2N2222 o un S8050. Es el interruptor que el LDR maneja: deja encender los LEDs solo cuando oscurece.":
    "Huk 2N2222 utaq huk S8050. LDR-pa kamachisqan interruptormi: tutayaptillanmi LED-kunata hapichin.",
  "Para apagar la lámpara cuando terminas la tarea. Así la batería guarda energía para mañana.":
    "Tareata tukuspa lamparata wañuchinapaq. Chaynapim bateria paqarinpaq kallpata waqaychan.",
  "Una lámpara de mesa que no necesita enchufe. De día, un panel pequeño en el techo carga una batería. De noche, la batería enciende unos LEDs blancos sobre tu cuaderno. Un interruptor la apaga cuando terminas.":
    "Mana enchufeta munaq mesa lampara. Punchawmi wasi qatapi uchuy panel huk bateriata huntachin. Tutañataq bateria cuadernoyki hawapi yuraq LED-kunata hapichin. Tukuptiykim huk interruptor wañuchin.",
  "No lleva Arduino. Un Arduino gasta unos 50 mA todo el tiempo, más que dos LEDs encendidos. Aquí basta un transistor, y toda la energía se va en dar luz.":
    "Manam Arduinoyuqchu. Arduinoqa tukuy tiempom yaqa 50 mA-ta gastan, iskay hapisqa LED-manta aswanta. Kaypiqa huk transistorllam aypan, llapan kallpañataq kanchayman rin.",
  "Usarás la cuenta de Energía solar y baterías: lo que entra de día contra lo que sale de noche. Y el sensor de luz con transistor del proyecto Luz de noche automática.":
    "Inti kallpa, bateriakuna yachanapa yupaynintam llamkachinki: punchaw yaykuq, tuta lluqsiqwan tupachisqa. Kikillanmanta kanchaq tuta kanchay proyectopa transistoryuq kanchay sensornintapas.",
  "El panel de 6 V entrega su corriente al módulo de carga, y el módulo la pasa a la batería con cuidado. De la batería sale la energía hacia los LEDs.":
    "6 V panelmi corrienteta huntachina moduloman qun, moduloñataq allillamanta bateriaman pasachin. Bateriamantam kallpa LED-kunaman lluqsin.",
  "Cada LED blanco necesita unos 3 V y lleva su propia resistencia de 56 Ω, como viste en Diodos y LEDs. Con la batería llena pasan unos 20 mA por cada LED. Cuando la batería baja, pasa un poco menos y alumbran algo menos.":
    "Sapa yuraq LED-mi yaqa 3 V-ta munan, kikinpa 56 Ω resistenciantataq apan, Diodokuna hinaspa LED-kuna yachanapi qawasqaykiman hina. Bateria hunta kaptinqa sapa LED-ninta yaqa 20 mA pasan. Bateria uraykuptinqa asllata pisi pasan, asllata pisitataq kanchanku.",
  "Entre los LEDs y el negativo va un transistor que hace de interruptor. Lo maneja un divisor de voltaje con un LDR, igual que en la luz de noche: con buena luz de día el transistor corta, y cuando oscurece deja pasar. Si olvidas la lámpara encendida, de día no gasta.":
    "LED-kunawan negativowan chawpinpim interruptor hina llamkaq transistor rin. LDR-niyuq voltaje rakiqmi kamachin, tuta kanchaypi hina: punchaw allin kanchaywanqa transistor kuchun, tutayaptinñataq pasachin. Lamparata hapisqata qunqaptiykipas, punchawqa manam gastanchu.",
  "Para tener un brillo suave se pone una resistencia más en el camino de todos los LEDs, de 10 Ω si son 6 LEDs o de 22 Ω si son 3, y un segundo interruptor que la salta. Con esa resistencia en el camino pasa cerca de la mitad de la corriente.":
    "Llampu kanchayta munaspaqa llapan LED-kunapa ñanninpi huk resistenciatawan churana, 6 LED kaptin 10 Ω-niyuqta, 3 kaptinñataq 22 Ω-niyuqta, chay resistenciata pawaq iskay kaq interruptortapas. Chay resistencia ñanpi kaptinqa corrientepa yaqa chawpillanmi pasan.",
  "La batería se respeta": "Bateriataqa respetanam",
  "Una batería de litio guarda mucha energía en poco espacio. Por eso hay que tratarla con respeto. Si se carga de más, se hincha, se calienta y puede prenderse fuego. Si se vacía del todo, se malogra para siempre.":
    "Litio bateriaqa uchuy sitiollapim achka kallpata waqaychan. Chaymi respetowan hapina. Llumpayta huntachikuptinqa punkin, quñin, rupaytapas atin. Llapanta chusaqyaptinqa wiñaypaqmi waqllin.",
  "El módulo TP4056 con protección cuida las dos cosas. Deja de cargar cuando la batería llega a 4,2 V y la desconecta si baja demasiado o si hay un corto. Se reconoce porque tiene dos salidas marcadas OUT+ y OUT−. Por eso una batería de litio nunca se conecta directo al panel: siempre va con su módulo.":
    "Waqaychayniyuq TP4056 modulom iskaynin imata cuidan. Bateria 4,2 V-man chayaptin huntachiyta saqin, llumpayta uraykuptin utaq corto kaptinñataq paskan. OUT+, OUT− nisqa iskay lluqsinayuq kasqanpim riqsikun. Chaymi litio bateriaqa mana haykapipas chiqanta panelman tinkikunchu: sapa kutim modulonwan rin.",
  "Reglas que no se rompen: no la perfores ni la golpees, no juntes sus dos polos, no la dejes al sol ni cerca del fuego, y cárgala donde puedas verla. Si está hinchada, abollada o huele raro, no la uses. Trabaja con una persona adulta.":
    "Mana pakina kamachiykuna: ama tuqsiychu nitaq takaychu, iskay polonta ama tinkiychu, ama intipi nitaq nina qayllapi saqiychu, rikunaykipi huntachiy. Punkisqa, qapñusqa kaptin utaq mana allinta asnaptinqa, ama llamkachiychu. Kuraq runawan llamkay.",
  "Hay una opción más sencilla y más tranquila: tres pilas recargables AA de NiMH en un portapilas. Juntas dan 3,6 V. Aguantan sin módulo la carga lenta de este panel pequeño: basta un diodo 1N5819 entre el panel y las pilas, con la raya hacia las pilas, para que de noche la energía no se regrese al panel. Guardan un poco menos, pero perdonan los errores.":
    "Aswan facil, aswan hawka akllanapas kanmi: portapilaspi kimsa NiMH AA huntachina pila. Kuska 3,6 V-ta qunku. Kay uchuy panelpa allillamanta huntachiyninta mana modulowan aguantanku: panelwan pilakunawan chawpinpi huk 1N5819 diodollam aypan, rayan pilakunaman qawachkaqta, tuta kallpa mana panelman kutinanpaq. Asllata pisita waqaychanku, ichaqa pantaykunata pampachanku.",
  "La cuenta de la luz": "Kanchaypa yupaynin",
  "Lo que sale: cada LED fuerte gasta 20 mA. Tres LEDs son 60 mA. En 3 horas de tarea son 60 × 3 = 180 mAh.":
    "Lluqsiq: sapa sinchi LED-mi 20 mA-ta gastan. Kimsa LED-qa 60 mA-m. 3 hora tareapiqa 60 × 3 = 180 mAh-mi.",
  "Lo que entra: el panel da 100 mA solo al mediodía, con el sol de frente. Sumando todo el día, un día despejado de la sierra vale como 6 horas de sol fuerte: 100 × 6 = 600 mAh. Un día nublado deja cerca de la tercera parte, y uno de lluvia apenas la décima parte.":
    "Yaykuq: panelqa chawpi punchawllapim 100 mA-ta qun, inti chimpanmanta chayaptin. Llapan punchawta yapaspaqa, sallqapi huk chuya punchawmi 6 hora sinchi inti hina valen: 100 × 6 = 600 mAh. Puyusqa punchawqa yaqa kimsa kaq partellanta saqin, para punchawñataq chunka kaq partellanta.",
  "Con sol sobra. Pero la cuenta hay que hacerla para la semana mala, no para la buena. La batería es la reserva para los días de lluvia: una de 2000 mAh aguanta varias noches sin sol si no malgastas luz.":
    "Intiwanqa puchunmi. Ichaqa yupaytaqa mana allin semanapaqmi ruwana, manam allin semanapaqchu. Bateriaqa para punchawkunapaq waqaychasqam: 2000 mAh-niyuqqa achka tutata mana intiyuqta aguantan, kanchayta mana yanqa gastaptiyki.",
  "Para leer no hace falta alumbrar todo el cuarto. Tres LEDs fuertes a unos 25 cm del cuaderno dan una luz parecida a la de una linterna solar pequeña. Con menos, la vista se cansa.":
    "Ñawinchanapaqqa manam llapan cuartota kanchana munakunchu. Cuadernomanta yaqa 25 cm-pi kimsa sinchi LED-mi uchuy inti linternapa hina kanchayta qun. Pisiwanqa ñawim saykun.",
  "Un panel solar de 6 V y 100 mA, una batería de litio 18650 con su portapila, un módulo TP4056 con protección, de 3 a 6 LEDs blancos, una resistencia de 56 Ω por cada LED, un LDR, una resistencia de 4,7 kΩ, un transistor NPN, un interruptor y cables. En la pestaña Piezas está el detalle de cada cosa.":
    "6 V-niyuq, 100 mA-niyuq inti panel, 18650 litio bateria portapilanpiwan, waqaychayniyuq TP4056 modulo, 3-manta 6-kama yuraq LED, sapa LED-paq 56 Ω resistencia, huk LDR, 4,7 kΩ resistencia, huk NPN transistor, huk interruptor, cablekunapas. Piezakuna pestañapim sapa imamanta willakuy kachkan.",
  "El panel, el LDR y los LEDs se pueden rescatar de lámparas solares de jardín malogradas. Si tu panel es más chico, la cuenta cambia: mira cuántos mA dice su etiqueta. No uses baterías sacadas de aparatos viejos sin que las revise una persona adulta que sepa.":
    "Paneltapas, LDR-tapas, LED-kunatapas waqllisqa jardin inti lamparakunamanta hurquyta atinki. Panelniyki aswan uchuy kaptinqa, yupay tikrakun: etiquetan hayka mA nisqanta qaway. Mawka aparatokunamanta hurqusqa bateriakunataqa ama llamkachiychu, yachaq kuraq runa mana qawapaptin.",
  "La pantalla puede ser un frasco de vidrio o media botella de plástico. Forra la parte de arriba por dentro con papel de aluminio o con el lado brillante de una bolsa de galletas: rebota la luz hacia el cuaderno. Un alambre grueso o un palo hacen de pie.":
    "Pantallanqa vidrio frasco utaq chawpi plastico botella kanman. Hawa partenta ukunmanta aluminio papelwan utaq galleta bolsapa llipipiq lawninwan pistuy: kanchaytam cuadernoman kutichin. Rakta alambre utaq kaspim chakin hina sayachin.",
  "Sella con silicona los bordes del panel y la salida de sus cables, para que no entre la lluvia. El módulo y la batería van dentro de la casa, en una cajita seca.":
    "Panelpa kantunkunata, cablenkunapa lluqsinantapas siliconawan wichqay, para mana yaykunanpaq. Modulowan bateriawanqa wasi ukupim rinku, chaki cajachapi.",
  "Arma todo sin la batería. La batería entra al final.":
    "Llapanta mana bateriayuqta huñuy. Bateriaqa tukuyninpim yaykun.",
  "1. Une los LEDs en paralelo. Cada pata larga lleva su resistencia de 56 Ω, y los extremos libres de las resistencias van juntos. Todas las patas cortas van juntas.":
    "1. LED-kunata paralelopi tinkiy. Sapa suni chakim 56 Ω resistencianta apan, resistenciakunapa libre puntankunañataq kuska rin. Llapan uchuy chakikunam kuska rin.",
  "2. Lleva el grupo de resistencias a un lado del interruptor. El otro lado del interruptor va a OUT+ del módulo.":
    "2. Resistenciakunapa huñunta interruptorpa huk lawninman apay. Interruptorpa huknin lawninmi modulopa OUT+ nisqanman rin.",
  "3. Lleva las patas cortas de los LEDs al colector del transistor. El emisor va a OUT−.":
    "3. LED-kunapa uchuy chakinkunata transistorpa colectorninman apay. Emisorqa OUT−-manmi rin.",
  "4. Pon la resistencia de 4,7 kΩ entre el interruptor, del lado de los LEDs, y la base del transistor. Pon el LDR entre la base y OUT−.":
    "4. 4,7 kΩ resistenciata churay interruptorpa LED-kuna lawninwan transistorpa basenwan chawpinpi. LDR-tañataq basewan OUT−-wan chawpinpi churay.",
  "5. Conecta el portapila al módulo: positivo a B+ y negativo a B−. Míralo dos veces: al revés, el módulo se quema.":
    "5. Portapilata moduloman tinkiy: positivota B+-man, negativotañataq B−-man. Iskay kutita qaway: tikrasqa kaptinqa, modulo rupan.",
  "6. Conecta el panel: cable positivo a IN+ y negativo a IN−. Usa un cable largo de dos hilos para llegar del techo a la mesa.":
    "6. Panelta tinkiy: positivo cableta IN+-man, negativotañataq IN−-man. Iskay hiloyuq suni cableta llamkachiy wasi qatamanta mesakama chayananpaq.",
  "7. Sujeta los LEDs dentro de la pantalla, mirando hacia abajo. El LDR queda fuera de la pantalla, mirando hacia la ventana, para que no le caiga la luz de la propia lámpara.":
    "7. LED-kunata pantalla ukupi watay, uraman qawachkaqta. LDR-qa pantallamanta hawapim qipan, ventanaman qawachkaspa, kikin lamparapa kanchaynin mana chayananpaq.",
  "8. Pide a una persona adulta que revise las conexiones. Recién entonces pon la batería en el portapila, con el positivo hacia el lado marcado +.":
    "8. Kuraq runata mañakuy tinkisqakunata qawapananpaq. Chayraq bateriata portapilapi churay, positivonta + nisqa lawman.",
  "9. Sube el panel al techo o a un muro donde le dé el sol todo el día. Inclínalo un poco hacia el norte: en el Perú el sol pasa por ese lado del cielo casi todo el año.":
    "9. Panelta wasi qataman utaq huk pirqaman wichachiy, llapan punchaw inti chayananpi. Norte lawman asllata kumuykachiy: Perupiqa yaqa llapan watam inti hanaq pachapa chay lawninta pasan.",
  "Con el interruptor encendido, tapa el LDR con la mano: los LEDs deben encender. Destápalo junto a una ventana con sol: deben apagarse.":
    "Interruptor hapisqa kaptin, LDR-ta makikiwan tapay: LED-kunam hapinan. Intiyuq ventana qayllapi kichay: wañunankum.",
  "Pon el panel al sol. En el módulo se enciende una lucecita roja mientras carga, y una azul o verde cuando la batería está llena.":
    "Panelta intiman churay. Modulopim huntachichkaptin puka kanchaycha hapin, bateria hunta kaptinñataq anqas utaq qumir.",
  "La primera vez deja cargar un día entero de sol antes de usarla. Esa noche mide cuántas horas alumbra y compara con tu cuenta.":
    "Ñawpaq kutipiqa manaraq llamkachichkaspa huk hunta inti punchaw huntachiy. Chay tuta hayka hora kanchasqanta tupuy, yupayniykiwantaq tupachiy.",
  "Si tienes multímetro, mide la batería como aprendiste en El multímetro: llena marca cerca de 4,2 V y casi vacía, unos 3,3 V.":
    "Multimetroyuq kaspaqa, bateriata tupuy Multimetro yachanapi yachasqaykiman hina: huntaqa yaqa 4,2 V-tam rikuchin, yaqa chusaqñataq yaqa 3,3 V-ta.",
  "Si nunca enciende, revisa que los LEDs no estén al revés y que el LDR quede a oscuras. Mide la batería: si marca menos de 3 V, está descargada y el módulo la desconectó. Ponla a cargar al sol.":
    "Mana haykapipas hapiptinqa, qawapay LED-kuna mana tikrasqa kasqanta, LDR tutayaypi kasqantapas. Bateriata tupuy: 3 V-manta pisita rikuchiptinqa, chusaqmi kachkan, modulotaq paskarqa. Intipi huntachinapaq churay.",
  "Si no se apaga de día, al LDR le falta luz. Sácalo de la pantalla y apúntalo a la ventana. En un cuarto muy oscuro es normal que la lámpara encienda de día.":
    "Punchaw mana wañuptinqa, LDR-manmi kanchay pisin. Pantallamanta hurquy, ventanamantaq qawachiy. Ancha tutayaq cuartopiqa lampara punchawpas hapinanqa normalmi.",
  "Si parpadea o alumbra a medias, la luz de los LEDs le está cayendo al LDR. Aléjalo o ponle un tubito de cartulina negra.":
    "Kanchaspa wañuspa kaptin utaq chawpillata kanchaptinqa, LED-kunapa kanchayninmi LDR-man chayachkan. Karunchay utaq yana cartulinamanta tubochata churay.",
  "Si con más de 4 LEDs alumbran poco, cambia la resistencia de 4,7 kΩ por una de 2,2 kΩ: el transistor necesita más corriente en la base para dejar pasar tanta.":
    "4 LED-manta aswanwan pisillata kanchaptinkuqa, 4,7 kΩ resistenciata 2,2 kΩ-niyuqwan tikray: transistorqa basenpi aswan corrientetam munan chay achkata pasachinanpaq.",
  "Si no carga, mira la lucecita del módulo con el panel a pleno sol. Si no enciende, revisa los cables del panel y que el positivo y el negativo no estén cambiados. Limpia el polvo del panel con un trapo húmedo.":
    "Mana huntachiptinqa, modulopa kanchaychanta qaway panel sinchi intipi kachkaptin. Mana hapiptinqa, panelpa cablenkunata qawapay, positivowan negativowan mana tikrasqa kasqantapas. Panelpa ñutu allpanta huqu trapowan pichay.",
  "Si alumbra pocas horas, haz la cuenta otra vez. Tal vez el panel está en sombra parte del día, hay muchos LEDs o la batería es vieja y ya guarda poco.":
    "Pisi horallata kanchaptinqa, yupayta huktawan ruway. Ichapas panel punchawpa huk partenpi llantupi kachkan, achka LED kan, utaq bateria mawkaña, pisillatañataq waqaychan.",
  "Si la batería o el módulo se calientan tanto que no puedes tocarlos, desconecta el panel y saca la batería con cuidado. No la vuelvas a usar hasta que una persona adulta la revise.":
    "Bateria utaq modulo mana llamiy atina hina quñiptinqa, panelta paskay, bateriatapas allillamanta hurquy. Ama huktawan llamkachiychu kuraq runa qawapanankama.",
  "¿Por qué una batería de litio nunca se carga sin su módulo de protección?":
    "¿Imanasqataq litio bateria mana haykapipas huntachikunchu mana waqaychaq modulonwan?",
  "Porque sin módulo alumbra menos": "Mana modulowan pisita kanchasqanrayku",
  "Porque si se carga de más puede calentarse y prenderse fuego":
    "Llumpayta huntachikuspa quñiyta rupaytapas atisqanrayku",
  "Porque el módulo hace que el panel dé más corriente":
    "Modulo panelman aswan corrienteta quchisqanrayku",
  "El módulo corta la carga cuando la batería está llena y la desconecta si se vacía demasiado. Sin él, la batería se daña y puede ser peligrosa.":
    "Modulom bateria hunta kaptin huntachiyta kuchun, llumpayta chusaqyaptintaq paskan. Mana paywanqa bateria waqllin, peligrosopas kanmanmi.",
  "Tu lámpara tiene 4 LEDs de 20 mA y estudias 3 horas. ¿Cuánto gasta cada noche?":
    "Lamparaykiqa 20 mA-niyuq 4 LED-niyuqmi, 3 horatataq yachakunki. ¿Haykatataq sapa tuta gastan?",
  "60 mAh": "60 mAh",
  "80 mAh": "80 mAh",
  "240 mAh": "240 mAh",
  "Los 4 LEDs juntos gastan 4 × 20 = 80 mA. En 3 horas son 80 × 3 = 240 mAh.":
    "4 LED-kuna kuska 4 × 20 = 80 mA-ta gastanku. 3 horapiqa 80 × 3 = 240 mAh-mi.",
  "Van tres días de lluvia y la lámpara se apaga temprano. ¿Qué conviene hacer?":
    "Kimsa punchawñam paran, lamparañataq temprano wañun. ¿Imatataq ruwana?",
  "Usar el brillo suave o menos LEDs hasta que vuelva el sol":
    "Llampu kanchayta utaq pisi LED-kunata llamkachiy inti kutimunankama",
  "Poner más LEDs para aprovechar": "Aswan LED-kunata churay aprovechanapaq",
  "Tapar el panel para que descanse": "Panelta tapay samananpaq",
  "Con lluvia entra muy poca energía. Si gastas menos cada noche, la reserva de la batería alcanza hasta que salga el sol.":
    "Parawanqa ancha pisi kallpallam yaykun. Sapa tuta pisita gastaptiykiqa, bateriapa waqaychasqan aypanmi inti lluqsimunankama.",
  "¿Dónde junta más energía el panel?": "¿Maypitaq panel aswan kallpata huñun?",
  "Detrás de la ventana, para que no se moje":
    "Ventanapa qipanpi, mana nuyunanpaq",
  "Echado boca abajo, para que no se empolve":
    "Pakchasqa, mana ñutu allpawan qatakunanpaq",
  "En el techo, sin sombras, inclinado hacia el norte":
    "Wasi qatapi, mana llantuyuq, norte lawman kumuykusqa",
  "El panel rinde cuando el sol le da de frente todo el día. En el Perú el sol pasa por el norte del cielo casi todo el año.":
    "Panelqa allinta qun inti llapan punchaw chimpanmanta chayaptin. Perupiqa yaqa llapan watam inti hanaq pachapa norte lawninta pasan.",
  "Fin de la semana: la lámpara se apagó {n} de 5 noches antes de terminar la tarea. Sale más de lo que entra.":
    "Semana tukun: lamparaqa 5 tutamanta {n} tutapi wañurqa manaraq tarea tukuchkaptin. Yaykuqmanta aswanmi lluqsin.",
  "Aguantó las 5 noches, pero con tan poca luz no se lee bien. Pon más LEDs.":
    "5 tutata aguantarqa, ichaqa chay pisi kanchaywanqa manam allintachu ñawinchakun. Aswan LED-kunata churay.",
  "Aguantó las 5 noches, pero la batería terminó en {b} %, menos que al empezar. Con más días así, se apagará.":
    "5 tutata aguantarqa, ichaqa bateria {b} %-pi tukurqa, qallariypimanta pisi. Aswan chayna punchawkunawanqa wañunqam.",
  "¡Semana completa! 5 noches de estudio y la batería terminó en {b} %, igual o más llena que al empezar.":
    "¡Hunta semana! 5 tuta yachakuy, bateriañataq {b} %-pi tukurqa, qallariypi hina utaq aswan hunta.",
  "Batería llena: el módulo corta la carga para cuidarla. Hoy sobra sol.":
    "Bateria hunta: modulom huntachiyta kuchun cuidananpaq. Kunan punchaw inti puchun.",
  "Día {n}, {hora}. {clima}: el panel da {i} mA.":
    "{n} punchaw, {hora}. {clima}: panel {i} mA-ta qun.",
  "Noche {n}: la batería se acabó a las {hora}. Faltaba tarea por hacer.":
    "{n} tuta: bateria {hora}-ta tukurqa. Tarea ruwanaraqmi karqa.",
  "Noche {n}, {hora}. La lámpara gasta {i} mA. Queda {b} %.":
    "{n} tuta, {hora}. Lampara {i} mA-ta gastan. {b} %-raqmi kan.",
  "Noche {n}, {hora}. Gasta solo {i} mA, pero con tan poca luz cuesta leer.":
    "{n} tuta, {hora}. {i} mA-llata gastan, ichaqa chay pisi kanchaywanqa ñawinchay sasam.",
  "Noche {n}, {hora}. Tarea terminada: lámpara apagada.":
    "{n} tuta, {hora}. Tarea tukusqa: lampara wañusqa.",
  "Una semana de estudio": "Huk semana yachakuy",
  "Panel · batería · lámpara": "Panel · bateria · lampara",
  "Casa con panel solar y lámpara de estudio, y gráfico de la batería en 5 días. Día {n}, batería al {p} %.":
    "Inti panelniyuq, yachakuna lamparayuq wasi, 5 punchawpi bateriapa graficonpiwan. {n} punchaw, bateria {p} %-pi.",
  "POCA LUZ": "PISI KANCHAY",
  "Día {n}": "{n} punchaw",
  "Clima de cada día": "Sapa punchawpa climan",
  "Día {n}: {clima}. Toca para cambiar.":
    "{n} punchaw: {clima}. Tikranaykipaq llamiy.",
  "Repetir la semana": "Semanata kutipay",
  "Dónde va el panel": "Maypi panel rin",
  Techo: "Qata",
  Echado: "Sirisqa",
  Fuerte: "Sinchi",
  Suave: "Llampu",
  LEDs: "LED-kuna",
  Estudio: "Yachakuy",
};

export default dict;
