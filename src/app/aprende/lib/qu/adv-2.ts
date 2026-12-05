// Lecciones «El divisor de voltaje» y «Luz y distancia», con sus simuladores, en quechua chanka.
const dict: Record<string, string> = {
  // ── Simulador del divisor de voltaje ──
  "Divisor de voltaje": "Voltaje rakiq",
  "Luz de noche con LDR y transistor": "Tuta kanchay, LDR-wan transistorwan",
  "Divisor con R1 de {r1} y LDR de {ldr}: {v} V en el medio, LED {estado}":
    "Voltaje rakiq: R1 {r1}, LDR {ldr}; chawpipi {v} V, LED {estado}",
  encendido: "kanchachkan",
  apagado: "wañusqa",
  "LUZ DE NOCHE": "TUTA KANCHAY",
  Encendida: "Hapisqa",
  Apagada: "Wañusqa",
  "Resistencia fija R1": "Mana tikrakuq R1",
  "Luz que llega al LDR": "LDR-man chayaq kanchay",
  Noche: "Tuta",
  Anochecer: "Tutayay",
  Atardecer: "Inti yaykuy",
  Nublado: "Puyusqa",
  "Pleno sol": "Sinchi inti",
  "Todavía hay luz y el LED ya está encendido: la pila se gasta de día. Prueba con una R1 más grande.":
    "Kanchayraqmi kachkan, LED-ñataq kanchachkanña: pilaqa punchawpim tukukun. Aswan hatun R1-wan pruebay.",
  "El LDR se queda con {v} V. Pasa de 0,7 V: el transistor conduce y la luz de noche se enciende.":
    "LDR-mi {v} V-ta hapin. 0,7 V-tam llallin: transistor corrienteta pasachin, tuta kanchaypas kanchan.",
  "Al LDR le tocan solo {v} V. Con menos de 0,7 V el transistor no conduce y el LED queda apagado.":
    "LDR-manqa {v} V-llam tupan. 0,7 V-manta pisi kaptinqa transistor manam pasachinchu, LED-pas wañusqallam qipan.",

  // ── Lección: El divisor de voltaje ──
  "El divisor de voltaje": "Voltaje rakiq",
  "Repartir la pila": "Pilata rakiy",
  "Dos resistencias en fila se reparten el voltaje de la pila, y la más grande se lleva la parte más grande. Si una de ellas cambia con la luz, ese reparto se convierte en un sensor. Con eso y un transistor harás una luz que se enciende sola de noche, sin programar nada.":
    "Sinrupi iskay resistenciakunam pilapa voltajenta rakinakunku, aswan hatun kaqmi aswan hatun partenta apan. Hukninku kanchaywan tikrakuptinqa, chay rakinakuymi sensorman tikrakun. Chaywan, huk transistorwanpas, tuta kikillanmanta kanchaq kanchayta ruwanki, mana imatapas programaspa.",
  "Baja la luz con el deslizador y mira cómo sube el voltaje del medio. Luego cambia R1 para elegir cuándo se enciende el LED.":
    "Kuyuchinawan kanchayta uraykachiy, chawpi voltajepa imayna wichasqanta qaway. Chaymanta R1-ta tikray, LED haykap kanchananta akllanaykipaq.",
  "Dos resistencias en serie se reparten el voltaje: la mayor se queda con más":
    "Seriepi iskay resistenciakunam voltajeta rakinakunku: aswan hatun kaqmi aswan achkata hapin",
  "Un LDR baja su resistencia cuando recibe luz":
    "LDR-qa kanchayta chaskispanmi resistencianta uraykachin",
  "Con 0,7 V en la base, el transistor enciende la luz de noche":
    "Basepi 0,7 V kaptinmi, transistorqa tuta kanchayta kanchachin",
  "Haz que anochezca: baja la luz hasta que el LED se encienda de noche.":
    "Tutayachiy: kanchayta uraykachiy, tutapi LED kanchanankama.",
  "Lleva la luz a 15 % o menos.": "Kanchayta 15 %-man utaq aswan pisiman apay.",
  "Reparte la pila por la mitad: deja el voltaje del medio entre 4 y 5 V.":
    "Pilata kuskanpi rakiy: chawpi voltajeta 4 V-manta 5 V-kama saqiy.",
  "Cuando el LDR vale lo mismo que R1, cada uno se queda con la mitad. Mueve la luz hasta que se parezcan.":
    "LDR-pa valornin R1-pawan kikin kaptinqa, sapakamam kuskanta hapin. Kanchayta kuyuchiy, iskayninku yaqa kikin kanankama.",
  "Encuentra el error: consigue que la luz de noche esté encendida con el cielo nublado (luz de 60 % o más).":
    "Pantayta tariy: puyusqa punchawpi (kanchay 60 % utaq aswan) tuta kanchayta kanchachiy.",
  "Una R1 pequeña hace que el LED se encienda con muy poca oscuridad.":
    "Uchuy R1-wanqa LED pisilla tutayaptinpas kanchanmi.",
  "Arréglalo: elige la R1 que deja el LED apagado al atardecer (luz entre 35 y 50 %).":
    "Allichay: inti yaykuy pachapi (kanchay 35 %-manta 50 %-kama) LED-ta wañusqata saqiq R1-ta akllay.",
  "Cuanto más grande es R1, más oscuridad hace falta para encender el LED.":
    "R1 aswan hatun kaptinqa, LED kanchananpaq aswan tutayaymi munakun.",
  "Resistencia fija (R1)": "Mana tikrakuq resistencia (R1)",
  "No cambia nunca. Su tamaño decide con cuánta oscuridad se enciende la luz.":
    "Manam haykapipas tikrakunchu. Hatun kayninmi hayka tutayaywan kanchay kanchananta kamachin.",
  "Sensor de luz (LDR)": "Kanchay sensor (LDR)",
  "Una resistencia que cambia con la luz: mucha resistencia a oscuras, muy poca a pleno sol.":
    "Kanchaywan tikrakuq resistencia: tutayaypi achka resistencia, sinchi intipiñataq ancha pisilla.",
  Transistor: "Transistor",
  "Hace de interruptor: cuando el voltaje del medio pasa de 0,7 V, deja pasar la corriente del LED.":
    "Interruptor hinam llamkan: chawpi voltaje 0,7 V-ta llalliptinmi, LED-pa corriententa pasachin.",
  "LED con su resistencia": "LED, resistenciantin",
  "La luz de noche. Su resistencia de 470 Ω lo protege, como en la lección de la ley de Ohm.":
    "Tuta kanchay. 470 Ω resistencianmi waqaychan, Ohmpa leynin yachanapi hina.",
  "Un reparto según el tamaño": "Hatun kayninman hina rakiy",
  "Cuando dos resistencias están en serie, por las dos pasa la misma corriente. Pero el voltaje de la pila se reparte entre ellas: cada una se queda con una parte según su tamaño.":
    "Iskay resistencia seriepi kaptinqa, iskayninkuntam kikin corriente pasan. Ichaqa pilapa voltajenmi paykunapura rakikun: sapakamam hatun kayninman hina huk parteta hapin.",
  "Si son iguales, cada una se queda con la mitad. Si una es nueve veces más grande que la otra, se queda con nueve de cada diez partes. El punto entre las dos es la salida del divisor.":
    "Kikin kaptinkuqa, sapakamam kuskanta hapin. Huknin huknin kaqmanta isqun kuti aswan hatun kaptinqa, chunka partemanta isqunta hapin. Iskayninkupa chawpinpi kaq puntom rakiqpa lluqsinan.",
  "Un sensor hecho de resistencia": "Resistenciamanta ruwasqa sensor",
  "Un LDR es una resistencia sensible a la luz. A oscuras se resiste muchísimo, cientos de miles de ohmios. Con sol, apenas unos cientos.":
    "LDR-qa kanchayta musyaq resistenciam. Tutayaypiqa anchatam harkan, pachak waranqa ohmiokunata. Intiwanqa, pachak ohmiokunallata.",
  "Ponlo en un divisor y el reparto cambia solo: al oscurecer, el LDR crece, se queda con más voltaje y el punto del medio sube. Has convertido la luz en un voltaje.":
    "Voltaje rakiqpi churay, hinaptinmi rakiyqa kikillanmanta tikrakun: tutayaptinmi LDR-pa resistencian wiñan, aswan voltajeta hapin, chawpi puntopas wichan. Kanchaytam voltajeman tikrarunki.",
  "La luz de noche": "Tuta kanchay",
  "Ese voltaje del medio va a la base de un transistor. Cuando pasa de unos 0,7 V, el transistor se abre y enciende el LED. Nadie aprieta nada: lo decide la luz.":
    "Chay chawpi voltajem transistorpa basenman rin. Yaqa 0,7 V-ta llalliptinmi, transistor kichakun, LED-tapas kanchachin. Manam pipas imatapas ñitinchu: kanchaymi kamachin.",
  "La resistencia fija elige el momento. Si es pequeña, el LED se enciende hasta con el cielo nublado y la pila se gasta. Si es grande, espera a que sea de noche. Con la misma idea funciona la maceta que avisa: allí la tierra húmeda hace de resistencia que cambia.":
    "Mana tikrakuq resistenciam haykap kanchananta akllan. Uchuy kaptinqa, LED puyusqa punchawpipas kanchanmi, pilapas tukukun. Hatun kaptinqa, tuta kananta suyan. Kikin yuyaywanmi willakuq maceta llamkan: chaypiqa nuyu allpam tikrakuq resistencia hina.",
  "Dos resistencias iguales en serie con una pila de 9 V. ¿Qué voltaje hay en el punto del medio?":
    "Seriepi kikin iskay resistencia, 9 V pilawan. ¿Hayka voltajetaq chawpi puntopi kachkan?",
  "9 V": "9 V",
  "4,5 V": "4,5 V",
  "0 V": "0 V",
  "Si son iguales, se reparten la pila por la mitad: 4,5 V para cada una.":
    "Kikin kaptinkuqa, pilata kuskanpi rakinakunku: sapakamapaq 4,5 V.",
  "¿Qué le pasa a un LDR cuando oscurece?": "¿Imataq LDR-ta pasan tutayaptin?",
  "Su resistencia aumenta": "Resistencian yapakun",
  "Su resistencia baja": "Resistencian uraykun",
  "Se apaga": "Wañun",
  "A oscuras el LDR se resiste mucho más. Por eso se queda con más voltaje del divisor.":
    "Tutayaypiqa LDR aswan anchatam harkan. Chayraykum rakiqpa voltajenmanta aswan achkata hapin.",
  "La luz de noche se enciende también de día. ¿Qué cambiarías?":
    "Tuta kanchayqa punchawpipas kanchanmi. ¿Imatataq tikrawaq?",
  "Poner una pila más grande": "Aswan hatun pilata churay",
  "Usar una R1 más grande": "Aswan hatun R1-ta churay",
  "Quitar el LED": "LED-ta hurquy",
  "Con una R1 más grande, el LDR necesita mucha más oscuridad para ganar el reparto y pasar de 0,7 V.":
    "Aswan hatun R1-wanqa, LDR aswan achka tutayaytam munan aswan voltajeta hapinanpaq, 0,7 V-ta llallinanpaqpas.",

  // ── Simulador de luz y distancia ──
  "Luz y distancia": "Kanchay, karu kay",
  Luz: "Kanchay",
  Distancia: "Karu kay",
  Reservorio: "Reservorio",
  "LDR en A0 · puerta del gallinero": "LDR A0-pi · wallpa wasipa punkun",
  "Sensor HC-SR04 · eco": "HC-SR04 sensor · eco",
  "Sensor a 200 cm del fondo": "Sensorqa pampanmanta 200 cm hawapi",
  "Qué mide el Arduino": "Arduino imata tupun",
  "Programa de Arduino": "Arduinopa programan",
  "Luz al {light} por ciento, lectura {reading}, puerta {estado}":
    "Kanchay {light} %-pi, tupusqan {reading}, punku {estado}",
  abierta: "kichasqa",
  cerrada: "wichqasqa",
  LECTURA: "TUPUSQA",
  PUERTA: "PUNKU",
  Abierta: "Kichasqa",
  Cerrada: "Wichqasqa",
  "Objeto a {d} centímetros: el eco tarda {us} microsegundos":
    "Objeto {d} centimetropi: eco {us} microsegundopi kutimun",
  "TIEMPO DEL ECO": "ECOPA TIEMPON",
  DISTANCIA: "KARU KAY",
  "Agua a {d} centímetros del sensor: reservorio al {pct} por ciento":
    "Yaku sensormanta {d} centimetropi: reservorio {pct} %-pi",
  LLENADO: "HUNTASQA",
  "¡POCA AGUA!": "¡PISI YAKU!",
  "TODO BIEN": "ALLINMI",
  "Luz del día": "Punchawpa kanchaynin",
  Amanecer: "Achikyay",
  Día: "Punchaw",
  "Distancia al objeto": "Objetokama karu kay",
  "Agua en el reservorio": "Reservoriopi yaku",
  "La lectura pasó de {limit}: ya es de día y el programa abre la puerta del gallinero.":
    "Tupusqan {limit}-ta llallirun: punchawñam, programañataq wallpa wasipa punkunta kichan.",
  "Con poca luz la lectura no pasa de {limit}: la puerta sigue cerrada y las gallinas duermen a salvo.":
    "Pisi kanchaywanqa tupusqan manam {limit}-ta llallinchu: punkuqa wichqasqallaraqmi, wallpakunapas waqaychasqa puñunku.",
  "El sonido tarda {us} µs en ir y volver. La mitad de ese viaje son {d} cm.":
    "Uyarikuqqa {us} µs-pim rispa kutimun. Chay purisqanpa kuskanmi {d} cm.",
  "Queda {pct} % de agua: el programa enciende el aviso. Toca llenar el reservorio.":
    "{pct} % yakullañam kachkan: programaqa willakuqta kanchachin. Reservoriota huntachinañam.",
  "El agua está a {d} cm del sensor: el reservorio está al {pct} %.":
    "Yakuqa sensormanta {d} cm-pim kachkan: reservorioqa {pct} %-pim.",

  // ── Lección: Luz y distancia ──
  "Ver sin ojos": "Mana ñawiyuq qaway",
  "Un Arduino no tiene ojos, pero puede saber si es de día y a qué distancia está algo. Para la luz usa un LDR. Para la distancia hace lo mismo que un murciélago: lanza un sonido y cuenta cuánto tarda en volver el eco.":
    "Arduinoqa manam ñawiyuqchu, ichaqa punchaw kasqanta, imapas hayka karupi kasqantapas yachanmanmi. Kanchaypaqqa LDR-tam llamkachin. Karu kaypaqñataq masu hinam ruwan: huk uyarikuqta kachan, hinaspa eco (kutimuq uyarikuq) hayka unaypi kutimusqanta yupan.",
  "Empieza en el modo Luz y haz que amanezca. Después cambia a Distancia y mueve el objeto para ver cuánto tarda el eco.":
    "Kanchay nisqapi qallariy, achikyachiy. Chaymanta Karu kay nisqaman tikray, objetotapas kuyuchiy, eco hayka unaypi kutimusqanta qawanaykipaq.",
  "Un LDR en un divisor convierte la luz en un número de 0 a 1023":
    "Voltaje rakiqpi LDR-mi kanchayta 0-manta 1023-kama yupayman tikran",
  "El HC-SR04 mide cuánto tarda el eco de un sonido que no oímos":
    "HC-SR04-mi mana uyarisqanchik uyarikuqpa econ hayka unaypi kutimusqanta tupun",
  "Distancia = tiempo × velocidad del sonido ÷ 2":
    "Karu kay = tiempo × uyarikuqpa utqaynin ÷ 2",
  "En el modo Luz, haz que amanezca hasta que la puerta del gallinero se abra.":
    "Kanchay nisqapi achikyachiy, wallpa wasipa punkun kichakunankama.",
  "El programa abre la puerta cuando la lectura pasa de 300.":
    "Tupusqan 300-ta llalliptinmi programaqa punkuta kichan.",
  "En el modo Distancia, deja el objeto a 30 cm del sensor (entre 28 y 32).":
    "Karu kay nisqapi, objetota sensormanta 30 cm-pi saqiy (28-manta 32-kama).",
  "Aleja el objeto hasta que el eco tarde más de 10 000 µs.":
    "Objetota karunchay, eco 10 000 µs-manta aswan unaypi kutimunankama.",
  "Cada 1000 µs de eco son unos 17 cm de distancia.":
    "Ecopa sapa 1000 µs-ninmi yaqa 17 cm karu kay.",
  "En el modo Reservorio, baja el agua hasta que se encienda el aviso de poca agua.":
    "Reservorio nisqapi yakuta uraykachiy, pisi yaku willakuq kanchanankama.",
  "El aviso se enciende cuando el nivel baja de 20 %.":
    "Yakupa sayaynin 20 %-manta uraykuptinmi willakuq kanchan.",
  "Va en un divisor de voltaje conectado al pin A0. Más luz, número más alto.":
    "A0 pinman tinkisqa voltaje rakiqpim rin. Aswan kanchay, aswan hatun yupay.",
  "Sensor de ultrasonido HC-SR04": "HC-SR04 ultrasonido sensor",
  "Tiene dos «ojos»: uno lanza un sonido muy agudo y el otro escucha el eco. Mide de 2 cm a 4 metros.":
    "Iskay «ñawiyuqmi»: hukninmi ancha llañu uyarikuqta kachan, hukninñataq ecota uyarin. 2 cm-manta 4 metrokamam tupun.",
  "pulseIn(ECHO, HIGH)": "pulseIn(ECHO, HIGH)",
  "Cuenta, en millonésimas de segundo, cuánto tiempo estuvo esperando el eco.":
    "Ecota hayka unay suyasqanta yupan, segundopa millon kaq partenkunapi (µs).",
  "Arduino Uno": "Arduino Uno",
  "Lanza el pulso, mide el tiempo y hace la cuenta para convertirlo en centímetros.":
    "Pulsota kachan, tiempota tupun, hinaspa centimetrokunaman tikranapaq yupan.",
  "Medir la luz": "Kanchayta tupuy",
  "Ya conoces el truco: un LDR y una resistencia fija forman un divisor de voltaje. El punto del medio va al pin A0 y analogRead lo convierte en un número de 0 a 1023.":
    "Ñam yachankiña: huk LDR-wan huk mana tikrakuq resistenciawanmi voltaje rakiqta ruwanku. Chawpi puntom A0 pinman rin, analogRead-ñataqmi 0-manta 1023-kama yupayman tikran.",
  "Con ese número el programa decide. Si pasa de cierto límite, es de día: se abre la puerta del gallinero. Si baja, es de noche: se cierra y las gallinas quedan a salvo del zorro.":
    "Chay yupaywanmi programa akllan. Huk limiteta llalliptinqa, punchawñam: wallpa wasipa punkun kichakun. Uraykuptinqa, tutañam: wichqakun, wallpakunapas atuqmanta waqaychasqa qipanku.",
  "Medir con eco": "Ecowan tupuy",
  "Grita frente a un cerro y cuenta: el eco tarda más cuanto más lejos está el cerro. El sensor HC-SR04 hace eso mismo, pero con un sonido tan agudo que no lo oímos: ultrasonido.":
    "Urqupa chimpanpi qapariy, hinaspa yupay: urqu aswan karupi kaptinmi, eco aswan unaypi kutimun. HC-SR04 sensorpas chaynallatam ruwan, ichaqa mana uyarisqanchik ancha llañu uyarikuqwan: ultrasonidowan.",
  "El Arduino le pide un pulso por el pin TRIG y espera en el pin ECHO. El sonido viaja a unos 343 metros por segundo, o 0,0343 cm cada millonésima de segundo. Como va y vuelve, se divide entre dos.":
    "Arduinom TRIG pinninta huk pulsota mañan, ECHO pinpitaq suyan. Uyarikuqqa sapa segundopi yaqa 343 metrotam purin, utaq segundopa sapa millon kaq partenpi (µs) 0,0343 cm-ta. Rispa kutimusqanraykum iskayman rakikun.",
  "Qué puedes hacer con esto": "Kaywan ima ruwayta atinki",
  "Con la distancia puedes saber si algo se acerca, contar lo que pasa por una puerta o hacer que un carrito frene antes de chocar.":
    "Karu kaywanmi imapas asuykamusqanta yachawaq, punkunta pasaqkunata yupawaq, utaq huk carritota manaraq takakuchkaptin sayachiwaq.",
  "También sirve para medir agua sin mojarse: pon el sensor arriba del reservorio, mirando hacia abajo. Si el agua está cerca del sensor, el reservorio está lleno. Si está lejos, queda poca y toca avisar.":
    "Mana nuyukuspa yakuta tupunapaqpas allinmi: sensorta reservoriopa hawanpi churay, urayman qawachkaqta. Yaku sensorpa hichpanpi kaptinqa, reservorio huntam. Karupi kaptinqa, pisi yakullañam, willakunam.",
  "¿Por qué se divide entre 2 al calcular la distancia?":
    "¿Imanasqataq karu kayta yupaspa 2-man rakikun?",
  "Porque el sonido va y vuelve": "Uyarikuq rispa kutimusqanrayku",
  "Porque hay dos sensores": "Iskay sensor kasqanrayku",
  "Porque el Arduino cuenta doble": "Arduino iskay kutita yupasqanrayku",
  "El tiempo medido incluye la ida hasta el objeto y la vuelta del eco. La distancia es solo la mitad del recorrido.":
    "Tupusqa tiempopim objetokama risqan, ecopa kutimusqanpas kachkan. Karu kayqa purisqanpa kuskallanmi.",
  "El eco tarda más que antes. ¿Qué pasó con el objeto?":
    "Ecoqa ñawpaqmanta aswan unaypim kutimun. ¿Imataq objetowan pasarqa?",
  "Se acercó": "Asuykamurqa",
  "Se alejó": "Karuncharqa",
  "Se hizo más grande": "Aswan hatunman tukurqa",
  "Más tiempo de viaje significa más camino recorrido: el objeto está más lejos.":
    "Aswan unay puriyqa aswan karu ñanmi: objetoqa aswan karupim kachkan.",
  "El sensor está arriba del reservorio y mide una distancia pequeña hasta el agua. ¿Cómo está el reservorio?":
    "Sensorqa reservoriopa hawanpim kachkan, yakukamataq pisi karu kayllata tupun. ¿Imaynataq reservorio kachkan?",
  "Casi vacío": "Yaqa chusaq",
  "Casi lleno": "Yaqa hunta",
  "No se puede saber": "Manam yachakunmanchu",
  "Si el agua está cerca del sensor es porque ha subido mucho: el reservorio está casi lleno.":
    "Yaku sensorpa hichpanpi kaptinqa, anchata wichasqanraykum: reservorioqa yaqa huntam.",
};

export default dict;
