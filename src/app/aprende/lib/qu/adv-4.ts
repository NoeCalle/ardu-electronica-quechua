// Nivel avanzado, módulo «Mover y avisar»: relés y bombas, motores y servos (lecciones y simuladores).
const dict: Record<string, string> = {
  // ── Simulador del relé ──
  Relé: "Rele",
  "Pin 7 · relé · bomba con sus pilas": "7 pin · rele · bomba pilankunawan",
  "Arduino que maneja una bomba con un relé. Bomba {estado}, bebedero al {level} por ciento.":
    "Arduinom relewan bombata kamachin. Bomba {estado}, yaku upyana {level} por cientopi.",
  encendida: "hapisqa",
  apagada: "wañusqa",
  RELÉ: "RELE",
  "1 clic": "1 clic",
  "{n} clics": "{n} clic",
  "PILAS 6 V": "PILA 6 V",
  BEBEDERO: "UPYANA",
  BOMBA: "BOMBA",
  "Pin 7 en": "7 pin:",
  "relé cerrado": "rele wichqasqa",
  "relé abierto": "rele kichasqa",
  "bomba encendida": "bomba hapisqa",
  "bomba apagada": "bomba wañusqa",
  Modo: "Modo",
  Manual: "Manual",
  Auto: "Auto",
  Apagar: "Wañuchiy",
  Encender: "Hapichiy",
  "Apagar bomba": "Bombata wañuchiy",
  "Encender bomba": "Bombata hapichiy",
  "El programa decide solo": "Programam kikillan akllan",
  "Programa de Arduino": "Arduinopa programan",
  "Encender bajo": "Uraypi hapichiy",
  "Apagar sobre": "Hawapi wañuchiy",
  "¡Se rebalsa! Nadie apagó la bomba a tiempo. Para eso sirve el modo Auto (automático).":
    "¡Yaku llimparichkanmi! Manam pipas bombata tiempollanpi wañuchirqachu. Chaypaqmi Auto (automatico) modo allin.",
  "Bebedero vacío: los cuyes tienen sed. Enciende la bomba.":
    "Yaku upyana chusaqmi: quwikuna yakunayachkanku. Bombata hapichiy.",
  "El pin 7 está en HIGH: el relé cierra el circuito y las pilas mueven la bomba.":
    "7 pinqa HIGH-pim kachkan: relem circuitota wichqan, pilakunañataq bombata kuyuchin.",
  "El pin 7 está en LOW: el relé está abierto y la bomba no recibe energía. El agua baja mientras los cuyes beben.":
    "7 pinqa LOW-pim kachkan: releqa kichasqam, bombamanñataq kallpa mana chayanchu. Quwikuna upyachkaptinmi yaku pisiyan.",
  "Límites casi pegados: el relé hace clic sin parar y se gasta. Sepáralos.":
    "Limitekuna yaqa kuskallam: releqa mana sayaspa clic nin, chaymi utqaylla tukukun. Karunchay.",
  "El nivel bajó de {low} %: la bomba llena el bebedero hasta pasar de {high} %.":
    "Yakupa sayaynin {low} %-manta uraykurun: bombam yaku upyanata huntachin, {high} %-manta aswan kanankama.",
  "Entre {low} % y {high} % el programa no cambia nada: la bomba descansa.":
    "{low} %-manta {high} %-kama programaqa manam imatapas tikranchu: bombaqa samachkan.",

  // ── Simulador del servo ──
  Servomotor: "Servomotor",
  "Servo en el pin 9": "Servo 9 pinpi",
  "Servo en el pin 9 · sensor de luz en A0":
    "Servo 9 pinpi · kanchay sensor A0-pi",
  "Servomotor con el brazo en {angle} grados":
    "Servomotor, marqan {angle} gradopi",
  "ÁNGULO PEDIDO": "MAÑASQA ANGULO",
  DÍA: "PUNCHAW",
  NOCHE: "TUTA",
  Luz: "Kanchay",
  abrir: "kichay",
  cerrar: "wichqay",
  Ángulo: "Angulo",
  Puerta: "Punku",
  "Tú eliges el ángulo": "Qammi angulota akllanki",
  "La luz decide": "Kanchaymi akllan",
  "Luz del día": "Punchawpa kanchaynin",
  "día · {n}": "punchaw · {n}",
  "noche · {n}": "tuta · {n}",
  "El servo gira hasta {goal}° y ahí se queda, sujetando la posición.":
    "Servoqa {goal}°-kama muyun, chaypitaq takyasqa qipan.",
  "servo.write({goal}) deja el brazo en {goal}°. Un motor común no sabe hacer esto: solo gira y gira.":
    "servo.write({goal})-mi marqata {goal}°-pi saqin. Comun motorqa manam kayta ruwayta yachanchu: muyullan muyun.",
  "Amanece: la puerta sube de a pocos, un grado cada vez, para no golpear.":
    "Achikyachkanmi: punkuqa pisi pisillamanta wichan, sapa kuti huk gradollata, mana takakunanpaq.",
  "Puerta abierta: las gallinas ya pueden salir.":
    "Punku kichasqam: wallpakuna lluqsiyta atinkuñam.",
  "Oscurece: la puerta baja despacio.":
    "Tutayachkanmi: punkuqa allillamanta uraykun.",
  "Puerta cerrada: el zorro se queda afuera.":
    "Punku wichqasqam: atuqqa hawapim qipan.",

  // ── Lección: Relés y bombas ──
  "Relés y bombas": "Relekuna, bombakuna",
  "Mandar sobre cosas grandes": "Hatun kaqkunata kamachiy",
  "Un pin del Arduino apenas tiene fuerza para un LED. Una bomba de agua o un ventilador piden mucha más corriente. Para mandarlos hace falta un ayudante: un interruptor que el Arduino maneja con una señal pequeña.":
    "Arduinopa huk pinninqa huk LED-llapaqmi kallpayuq. Yaku bombaqa utaq ventiladorqa aswan achka corrientetam mañanku. Paykunata kamachinapaqqa yanapaqmi munakun: Arduinopa uchuy señalwan kamachisqan interruptor.",
  "Prueba primero en Manual. Luego pasa a Auto (automático) y mueve los dos límites para ver cuántos clics hace el relé.":
    "Ñawpaqta Manualpi pruebay. Chaymanta Automan (automatico) tikray, iskaynin limitetapas kuyuchiy, rele hayka kutita clic nisqanta qawanaykipaq.",
  "Un pin da unos 20 mA; una bomba pequeña pide diez veces más":
    "Huk pinqa yaqa 20 mA-llatam qun; uchuy bombañataq chunka kuti aswanta mañan",
  "El relé es un interruptor que se maneja con una señal":
    "Releqa señalwan kamachisqa interruptormi",
  "Dos límites separados evitan que la bomba prenda y apague sin parar":
    "Iskay karunchasqa limitem bombata mana sayaspa hapinanta wañunanta harkan",
  "En modo Manual, enciende la bomba y mira cómo sube el agua.":
    "Manual modopi bombata hapichiy, hinaspa yaku imayna wichasqanta qaway.",
  "Pasa a Auto y espera a que la bomba se encienda y se apague sola.":
    "Automan tikray, hinaspa suyay bomba kikillanmanta hapinankama wañunankama.",
  "No toques nada: cuando el agua baje del primer límite, el programa encenderá la bomba.":
    "Ama imatapas llamiychu: yaku ñawpaq limitemanta uraykuptinmi programa bombata hapichinqa.",
  "Junta los dos límites (5 puntos o menos de diferencia) y deja que el relé haga 10 clics.":
    "Iskaynin limiteta asuykachiy (5 punto utaq aswan pisilla chawpinkupi kachun), hinaspa rele 10 kutita clic ninankama suyay.",
  "Por ejemplo: «Encender bajo» en 40 % y «Apagar sobre» en 44 %.":
    "Qawarichiypaq: «Uraypi hapichiy» 40 %-pi, «Hawapi wañuchiy» 44 %-pi.",
  "Ahora sepáralos 40 puntos o más y espera un ciclo completo: la bomba descansa mucho más.":
    "Kunanqa 40 puntota utaq aswanta karunchay, hinaspa huk hunta muyuyta suyay: bombaqa aswan unaytam saman.",
  "Por ejemplo 30 % y 80 %. Espera a que la bomba se encienda y se vuelva a apagar.":
    "Qawarichiypaq: 30 %, 80 %. Suyay bomba hapinankama, hinaspa huktawan wañunankama.",
  "Módulo relé": "Rele modulo",
  "Un interruptor que se cierra cuando el Arduino le manda una señal. Se alimenta con 5 V y GND. Ojo: algunos módulos se activan con LOW en vez de HIGH.":
    "Arduino señalta kachaptin wichqakuq interruptor. 5 V-wan GND-wanmi kallpata chaskin. ¡Paqtataq!: wakin modulokunaqa LOW-wanmi hapin, manam HIGH-wanchu.",
  "Bomba de agua de 5 V": "5 V-niyuq yaku bomba",
  "Un motor pequeño que empuja agua. Pide más de 100 mA: demasiado para un pin del Arduino.":
    "Yakuta tanqaq uchuy motor. 100 mA-manta aswantam mañan: Arduinopa huk pinninpaqqa nisyum.",
  "Fuente aparte": "Sapaq fuente",
  "Pilas o una fuente de 5 a 12 V solo para la bomba. Así el motor no le quita energía al Arduino ni lo reinicia.":
    "Pilakuna utaq 5 V-manta 12 V-kama fuente, bomballapaq. Chaynapim motorqa Arduinopa kallpanta mana qichunchu, manataqmi musuqmanta qallarichinchu.",
  "Diodo de protección": "Waqaychaq diodo",
  "Al apagarse, un motor o una bobina da una patada de voltaje. El diodo la desvía para que no dañe nada. Los módulos relé ya lo traen puesto.":
    "Wañuspanmi motorpas bobinapas voltajewan haytan. Diodom chayta huk ñanninta pusan, mana imatapas waqllichinanpaq. Rele modulokunaqa churasqatañam apamun.",
  "Por qué el pin no puede solo": "Imanasqam pin sapallan mana atinchu",
  "Un pin del Arduino entrega como máximo unos 20 mA. Alcanza para un LED, pero una bomba pequeña pide 100 mA o más. Si la conectas directo al pin, la bomba no arranca y el pin se puede quemar.":
    "Arduinopa huk pinninqa yaqa 20 mA-llatam qun, manam aswantachu. Huk LED-paqqa aypanmi, uchuy bombañataq 100 mA-ta utaq aswanta mañan. Pinman chiqanta tinkiptiykiqa, bombaqa manam qallarinchu, pinpas rupanmanmi.",
  "Piensa en la compuerta de una acequia. Tú no empujas el agua: solo levantas la compuerta, y el agua corre con su propia fuerza. El pin hace lo mismo: da la orden, y la energía para la bomba viene de otra fuente.":
    "Yarqapa punkunpi yuyay. Qamqa manam yakuta tanqankichu: punkullatam huqarinki, yakuñataq kikinpa kallpanwan purin. Pinpas kikillantam ruwan: kamachillan, bombapaq kallpañataq huk fuentemanta hamun.",
  "Relé o transistor": "Rele utaq transistor",
  "Un relé tiene adentro un electroimán y un contacto de metal. Cuando el pin manda HIGH, el electroimán jala el contacto, el circuito de la bomba se cierra y se oye un clic. El lado de la bomba queda separado del Arduino: no se tocan.":
    "Relepa ukunpim huk electroiman, huk metal contactopas kan. Pin HIGH-ta kachaptinmi electroiman contactota aysan, bombapa circuiton wichqakun, hinaspa clic nisqan uyarikun. Bombapa ladonqa Arduinomanta rakisqam qipan: manam tupanakunkuchu.",
  "Un transistor hace el mismo trabajo sin partes que se mueven, y sirve muy bien para motores pequeños. Con él hay que unir el GND del Arduino con el negativo de las pilas, y poner un diodo junto al motor.":
    "Transistorqa kikin llamkaytam ruwan, mana kuyuq piezakunayuq, uchuy motorkunapaqmi ancha allin. Paywanqa Arduinopa GND-nintam pilakunapa negativonwan hukllawana, motorpa waqtanpitaq huk diodota churana.",
  "Que no se vuelva loco": "Ama muspachunchu",
  "Si el programa usa un solo límite, por ejemplo 50 %, la bomba prende, el agua sube un poquito, se apaga, baja un poquito y vuelve a prender. El relé hace clic sin parar y se gasta rápido.":
    "Programa huk limitellata llamkachiptinqa, qawarichiypaq 50 %, bomba hapin, yaku pisillata wichan, bomba wañun, yaku pisillata uraykun, hinaspa huktawan hapin. Releqa mana sayaspam clic nin, utqayllam tukukun.",
  "La solución es usar dos límites: encender por debajo de 30 % y apagar por encima de 80 %. Entre los dos, el programa no cambia nada. Eso se llama histéresis y sirve igual para el bebedero de los cuyes o para el riego. Y recuerda: aquí trabajamos con pilas o fuentes de 5 a 12 V, nunca con el enchufe de la pared.":
    "Allichanapaqqa iskay limitetam llamkachina: 30 %-manta uraypi hapichiy, 80 %-manta hawapi wañuchiy. Iskayninpa chawpinpiqa programa manam imatapas tikranchu. Chaytam histeresis ninku, quwikunapa yaku upyananpaqpas parquypaqpas kikillanmi allin. Yuyaytaq: kaypiqa pilakunawan utaq 5 V-manta 12 V-kama fuentekunawanmi llamkanchik, manam haykapipas pirqapi enchufewanchu.",
  "¿Por qué no se conecta una bomba directo a un pin del Arduino?":
    "¿Imanasqataq bombata Arduinopa pinninman chiqanta mana tinkinachu?",
  "Porque el pin da muy poca corriente y se puede quemar":
    "Pin ancha pisi corrientellata qusqanrayku, rupanmanmi",
  "Porque la bomba giraría al revés": "Bomba tikrasqaman muyunman kasqanrayku",
  "Porque el Arduino no sabe apagarla":
    "Arduino wañuchiyta mana yachasqanrayku",
  "Un pin entrega unos 20 mA. La bomba pide mucho más: necesita su propia fuente y un interruptor mandado.":
    "Huk pinqa yaqa 20 mA-tam qun. Bombaqa aswan achkatam mañan: kikinpa fuententa, kamachisqa interruptortapas munan.",
  "¿Qué hace un relé?": "¿Imatataq rele ruwan?",
  "Mide cuánta agua hay": "Hayka yaku kasqanta tupun",
  "Cierra o abre otro circuito cuando recibe una señal":
    "Señalta chaskispa huk circuitota wichqan utaq kichan",
  "Guarda energía como una pila": "Pila hina kallpata waqaychan",
  "El relé es un interruptor: una señal pequeña del Arduino mueve el contacto que prende la bomba.":
    "Releqa interruptormi: Arduinopa uchuy señalninmi bombata hapichiq contactota kuyuchin.",
  "¿Para qué sirven dos límites en vez de uno?":
    "¿Imapaqtaq iskay limite allin, hukllapa rantinpi?",
  "Para que la bomba gire más rápido": "Bomba aswan utqaylla muyunanpaq",
  "Para gastar más agua": "Aswan yakuta usuchinapaq",
  "Para que la bomba no prenda y apague a cada rato":
    "Bomba mana sapa kutilla hapinanpaq wañunanpaq",
  "Con dos límites separados, la bomba llena de una vez y luego descansa un buen rato. El relé dura más.":
    "Iskay karunchasqa limitewanqa bomba huk kutillapi huntachin, chaymanta unayta saman. Releqa aswan unaytam kawsan.",

  // ── Lección: Motores y servos ──
  "Motores y servos": "Motorkuna, servokuna",
  "Girar y abrir": "Muyuchiy, kichay",
  "Un motor común gira y gira mientras tenga energía. Un servo es distinto: va hasta el ángulo que le pides y se queda ahí. Con eso puedes abrir una puerta, mover una palanca o voltear los huevos de una incubadora.":
    "Comun motorqa kallpayuq kaspaqa muyullan muyun. Servoqa hukniraqmi: mañasqayki angulokama rin, chaypitaq qipan. Chaywanmi punkuta kichawaq, palancata kuyuchiwaq utaq runtu uqllanapi runtukunata tikrawaq.",
  "Mueve el ángulo y mira el brazo. Luego cambia a Puerta y haz de día y de noche.":
    "Angulota kuyuchiy, marqatataq qaway. Chaymanta Punkuman tikray, punchawta tutatapas ruway.",
  "servo.write(90) lleva el brazo a 90° y lo deja ahí":
    "servo.write(90)-mi marqata 90°-man apan, chaypitaq saqin",
  "Tres cables: 5 V, GND y señal": "Kimsa cable: 5 V, GND, señal",
  "Moverlo de a pocos evita golpes":
    "Pisi pisillamanta kuyuchiymi takaykunata harkan",
  "Lleva el brazo exactamente a 90°.": "Marqata chiqap 90°-man apay.",
  "Recorre todo el camino: llega a 0° y también a 180°.":
    "Tukuy ñanta puriy: 0°-man chayay, 180°-manpas.",
  "Espera a que el brazo llegue a cada extremo antes de mover otra vez.":
    "Marqa sapa puntaman chayanankama suyay, manaraq huktawan kuyuchichkaspa.",
  "Cambia a Puerta y haz de día: espera a que la puerta se abra del todo.":
    "Punkuman tikray, punchawta ruway: punku llapanta kichakunankama suyay.",
  "Sube la luz hasta que la lectura pase de 500.":
    "Kanchayta wichachiy, qawasqa 500-manta aswan kanankama.",
  "Ahora haz de noche y espera a que la puerta se cierre sola.":
    "Kunanqa tutata ruway, punku kikillanmanta wichqakunankama suyay.",
  "Baja la luz hasta que la lectura sea 500 o menos.":
    "Kanchayta uraykachiy, qawasqa 500 utaq aswan pisi kanankama.",
  "Un motor con engranajes y un sensor adentro. Gira hasta el ángulo que le pides, entre 0° y 180°.":
    "Ukunpi engranajekunayuq, sensorniyuq motor. Mañasqayki angulokama muyun, 0°-manta 180°-kama.",
  "Cable de señal": "Señal cable",
  "El cable naranja o amarillo. Por él el Arduino manda unos 50 pulsos por segundo: el largo de cada pulso le dice el ángulo.":
    "Naranja utaq qillu cable. Chaynintam Arduino sapa segundopi yaqa 50 pulsota kachan: sapa pulsopa unayninmi angulota willan.",
  "Librería Servo": "Servo libreria",
  "Código ya hecho que viene con Arduino. Con servo.attach(9) eliges el pin y con servo.write(angulo) lo mueves.":
    "Ruwasqaña codigo, Arduinowan hamuq. servo.attach(9)-wanmi pinta akllanki, servo.write(angulo)-wanñataq kuyuchinki.",
  "Motor común": "Comun motor",
  "Gira sin parar mientras tenga energía. Sirve para bombas y ventiladores, pero no sabe en qué posición está.":
    "Kallpayuq kaspaqa mana sayaspam muyun. Bombakunapaq ventiladorkunapaqmi allin, ichaqa manam maypi kasqanta yachanchu.",
  "Un motor que sabe dónde está": "Maypi kasqanta yachaq motor",
  "Dentro de un servo hay un motor pequeño, unos engranajes que le dan fuerza y una perilla escondida que mide en qué posición está el brazo. Un circuito compara esa posición con la que tú pediste y mueve el motor hasta que coincidan.":
    "Servopa ukunpim uchuy motor, kallpata quq engranajekuna, marqa maypi kasqanta tupuq pakasqa muyuchinapas kan. Huk circuitom chay kasqanta mañasqaykiwan tupachin, hinaspa motorta kuyuchin kikin kanankukama.",
  "Por eso el servo no da vueltas completas: va de 0° a 180°, media vuelta. Y si algo empuja el brazo, el servo hace fuerza para volver a su sitio.":
    "Chayraykum servoqa hunta muyuyta mana ruwanchu: 0°-manta 180°-kamallam rin, kuskan muyuy. Imapas marqata tanqaptinqa, servom kallpachakun sitionman kutinanpaq.",
  "Tres cables y dos líneas": "Kimsa cable, iskay siqi",
  "El servo tiene tres cables: rojo a 5 V, marrón o negro a GND y naranja a un pin del Arduino. Por el cable naranja viaja la señal: un pulso corto, de cerca de 1 milisegundo, significa 0°; uno largo, de cerca de 2 milisegundos, significa 180°.":
    "Servoqa kimsa cableyuqmi: puka 5 V-man, chumpi utaq yana GND-man, naranjañataq Arduinopa huk pinninman. Naranja cablentam señal purin: pisi unaylla pulso, yaqa 1 milisegundo, 0° nin; aswan unay pulsoñataq, yaqa 2 milisegundo, 180° nin.",
  "No tienes que contar milisegundos. La librería Servo lo hace por ti: servo.attach(9) dice en qué pin está el servo y servo.write(90) lo lleva a 90°. Un servo pequeño puede usar los 5 V del Arduino. Si usas varios o uno grande, dales su propia fuente de 5 V y une los GND.":
    "Manam milisegundokunata yupanaykichu. Servo libreriam qampaq ruwan: servo.attach(9)-mi servo mayqin pinpi kasqanta nin, servo.write(90)-ñataq 90°-man apan. Uchuy servoqa Arduinopa 5 V-nintam llamkachinman. Achka servota utaq hatunta llamkachispaqa, kikinkupa 5 V fuententa quy, GND-kunatataq hukllaway.",
  "De a pocos, sin golpes": "Pisi pisillamanta, mana takaspa",
  "Si le pides al servo saltar de 0° a 90°, va lo más rápido que puede y da un golpe. Para una puerta eso es malo. Mejor avanzar un grado, esperar un momento con delay(15) y repetir: así la puerta sube suave.":
    "Servota 0°-manta 90°-man pawananpaq mañaptiykiqa, atisqanman hina utqayllam rin, hinaspa takan. Punkupaqqa chayqa manam allinchu. Aswan allinmi huk gradollata puriy, delay(15)-wan pisillata suyay, hinaspa kutipay: chaynapim punku llampullata wichan.",
  "Con un sensor de luz y un servo ya tienes la puerta del gallinero: se abre al amanecer y se cierra al anochecer, para que el zorro no entre. Cuida tus dedos y no fuerces el brazo con la mano: los engranajes son pequeños y se pueden romper.":
    "Kanchay sensorwan servowanqa wallpa wasipa punkunñam kapusunki: achikyaptin kichakun, tutayaptin wichqakun, atuq mana yaykunanpaq. Rukanaykikunata cuiday, marqatapas ama makiykiwan kallpachaychu: engranajekunaqa uchuyllam, pakikunmanmi.",
  "¿Qué hace servo.write(90)?": "¿Imatataq servo.write(90) ruwan?",
  "Hace girar el servo 90 vueltas": "Servota 90 kutita muyuchin",
  "Lleva el brazo a 90° y lo deja ahí": "Marqata 90°-man apan, chaypitaq saqin",
  "Enciende el servo durante 90 segundos": "Servota 90 segundo hapichin",
  "El número es un ángulo. El servo va hasta esa posición y la sujeta.":
    "Chay yupayqa angulom. Servoqa chaykama rin, chaypitaq takyan.",
  "¿Cuántos cables tiene un servo?": "¿Hayka cableyuqtaq servo?",
  "Dos: positivo y negativo": "Iskay: positivo, negativo",
  "Tres: 5 V, GND y señal": "Kimsa: 5 V, GND, señal",
  "Cuatro: uno por cada lado": "Tawa: sapa ladopaq huk",
  "Dos cables le dan energía y el tercero lleva la señal que le dice el ángulo.":
    "Iskay cablem kallpata qun, kimsa kaqñataq angulota willaq señalta apan.",
  "¿Por qué conviene mover la puerta de a pocos?":
    "¿Imanasqataq punkuta pisi pisillamanta kuyuchiy aswan allin?",
  "Para gastar más pila": "Aswan pilata tukunapaq",
  "Porque el servo no puede ir rápido":
    "Servo utqaylla riyta mana atisqanrayku",
  "Para que no golpee ni se dañe": "Mana takananpaq, mana waqllinanpaq",
  "Un grado cada vez, con una pequeña espera, hace un movimiento suave que cuida la puerta y los engranajes.":
    "Sapa kuti huk gradolla, pisi suyaywan, llampu kuyuytam ruwan, punkuta engranajekunatapas cuidaq.",
};

export default dict;
