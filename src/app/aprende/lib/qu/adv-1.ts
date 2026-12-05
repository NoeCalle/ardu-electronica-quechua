// Lecciones «La protoboard» y «El multímetro», con sus dos simuladores.
const dict: Record<string, string> = {
  // ── Simulador de la protoboard ──
  "Toca cualquier agujero para ver cuáles están unidos con él por dentro.":
    "Mayqin uchkutapas llamiy, ukunpi paywan mayqinkuna tinkisqa kasqanta qawanaykipaq.",
  "Riel +: todos los agujeros de esta línea están unidos. Aquí se conecta el positivo de la pila.":
    "+ riel: kay siqipi llapan uchkukunam tinkisqa kachkan. Kaymanmi pilapa positivonta tinkinchik.",
  "Riel −: todos los agujeros de esta línea están unidos. Aquí se conecta el negativo de la pila.":
    "− riel: kay siqipi llapan uchkukunam tinkisqa kachkan. Kaymanmi pilapa negativonta tinkinchik.",
  "Columna {n}, mitad de arriba: estos 5 agujeros están unidos. El canal del medio los separa de los de abajo.":
    "{n} columna, hawa kuskan: kay 5 uchkukunam tinkisqa kachkan. Chawpi canalmi ura kaqkunamanta rakin.",
  "Columna {n}, mitad de abajo: estos 5 agujeros están unidos. El canal del medio los separa de los de arriba.":
    "{n} columna, ura kuskan: kay 5 uchkukunam tinkisqa kachkan. Chawpi canalmi hawa kaqkunamanta rakin.",
  "¡Encendió! El LED cruza el canal: cada pata queda en una tira distinta y el cable cierra el camino.":
    "¡Kancharirunmi! LED-qa canalta chimpan: sapa chakinmi sapaq tirapi kachkan, cableñataqmi ñanta wichqan.",
  "¡Encendió! La corriente va del riel + por la resistencia, pasa por el LED y vuelve por el cable al riel −.":
    "¡Kancharirunmi! Corrienteqa + rielmanta resistencianta rin, LED-nta pasan, hinaspa cablenta − rielman kutin.",
  "Las dos patas del LED están en la misma tira de 5: el metal las une y la corriente no pasa por el LED.":
    "LED-pa iskaynin chakinmi 5 uchkuyuq kikin tirapi kachkan: metalmi tinkin, chaymi corrienteqa mana LED-nta pasanchu.",
  "El camino está cerrado, pero el LED está al revés: la pata larga debe ir del lado de la resistencia.":
    "Ñanqa wichqasqam, ichaqa LED-qa tikrasqam kachkan: suni chakinmi resistenciapa lawninman rinan.",
  "El circuito está abierto: el cable de regreso no sale de la tira donde está la pata corta del LED.":
    "Circuitoqa kichasqam: kutiq cableqa manam LED-pa uchuy chakin kasqan tiramantachu lluqsin.",
  Protoboard: "Protoboard",
  "Qué agujeros están unidos": "Mayqin uchkukunam tinkisqa",
  "Pila · resistencia · LED": "Pila · resistencia · LED",
  "Protoboard con un riel positivo, un riel negativo y dos bloques de tiras de cinco agujeros separados por un canal":
    "Protoboard: huk positivo riel, huk negativo riel, hinaspa pichqa uchkuyuq tirakunapa iskay bloquen, canalwan rakisqa",
  "Riel positivo": "Positivo riel",
  "Riel negativo": "Negativo riel",
  "Columna {n}, arriba": "{n} columna, hawa",
  "Columna {n}, abajo": "{n} columna, ura",
  Modo: "Modo",
  Explorar: "Qawapay",
  Armar: "Huñuy",
  "Toca los agujeros": "Uchkukunata llamiy",
  "Pata larga del LED = +": "LED-pa suni chakin = +",
  "Dónde va el LED": "Maymanmi LED rin",
  "3 y 3": "3-wan 3",
  "3 y 4": "3-wan 4",
  "Al revés": "Tikrasqa",
  "Sobre el canal": "Canal hawanpi",
  LED: "LED",
  "De dónde sale el cable al riel negativo":
    "Maymantam negativo rielman riq cable lluqsin",
  "Col. 7": "7 col.",
  "Col. 4": "4 col.",
  "Col. 3 abajo": "3 col. ura",
  "Cable al −": "− rielman cable",

  // ── Simulador del multímetro ──
  VOLTAJE: "VOLTAJE",
  RESISTENCIA: "RESISTENCIA",
  CONTINUIDAD: "CONTINUIDAD",
  "Primero desconecta la pila: la resistencia y la continuidad se miden siempre con el circuito apagado.":
    "Ñawpaqta pilata hurquy: resistenciatapas continuidadtapas sapa kutim circuito wañusqa kachkaptin tupunchik.",
  "Las dos puntas están en el mismo punto. Pon cada punta a un lado de la pieza que quieres medir.":
    "Iskaynin puntam kikin puntopi kachkan. Tupuyta munasqayki piezapa sapa waqtanman huk puntata churay.",
  "La pila está desconectada: no hay voltaje que medir.":
    "Pilaqa hurqusqam kachkan: manam tupunapaq voltaje kanchu.",
  "El signo menos avisa que las puntas están al revés: la roja va hacia el lado positivo.":
    "Menos signom puntakuna tikrasqa kasqanta willan: puka puntaqa positivo lawmanmi rin.",
  "¡Aquí aparecen los 9 V completos! Cuando un cable está cortado, todo el voltaje queda en el corte.":
    "¡Kaypim llapan 9 V rikurin! Cable pitisqa kaptinqa, llapan voltajem pitisqanpi qipan.",
  "0 V: no circula corriente, así que aquí no se queda nada de voltaje.":
    "0 V: corriente mana puriptinqa, manam kaypi ima voltajepas qipanchu.",
  "0 V: un buen cable casi no gasta voltaje. Entre sus dos extremos no hay diferencia.":
    "0 V: allin cableqa yaqa manam voltajeta gastanchu. Iskaynin puntanpa chawpinpi manam diferencia kanchu.",
  "Entre {a} y {b} hay {v} V. El voltaje siempre se mide entre dos puntos.":
    "{a}-wan {b}-pa chawpinpi {v} V kan. Voltajetaqa sapa kutim iskay puntopa chawpinpi tupunchik.",
  "¡Lo encontraste! Entre D y E no hay paso: ese cable está roto por dentro aunque por fuera se vea bien.":
    "¡Tarirunkim! D-wan E-pa chawpinpi manam pasay kanchu: chay cableqa ukunpi pitisqam, hawanpi allin rikukuptinpas.",
  "¡Bip! Entre {a} y {b} hay un camino de metal sin cortes.":
    "¡Bip! {a}-wan {b}-pa chawpinpi mana pitisqa metal ñanmi kan.",
  "Sin sonido: entre {a} y {b} no hay un camino directo de metal. Puede haber una pieza en medio o un corte.":
    "Manam waqanchu: {a}-wan {b}-pa chawpinpi manam chiqan metal ñan kanchu. Ichapas chawpinpi huk pieza kan, utaq pitisqa kachkan.",
  "Entre {a} y {b} hay {r} Ω.": "{a}-wan {b}-pa chawpinpi {r} Ω kan.",
  "OL significa «fuera de rango»: por ahí la corriente del multímetro no logra pasar.":
    "OL-qa «tupuy atisqanmanta hawapi» ninanmi: chayninta multimetropa corrienten manam pasayta atinchu.",
  Multímetro: "Multimetro",
  "Circuito con pila, resistencia y LED, y un multímetro que marca {lectura}":
    "Pilayuq, resistenciayuq, LED-niyuq circuito, hinaspa {lectura} nisqata rikuchiq multimetro",
  "Qué mide el multímetro": "Imatam multimetro tupun",
  Bip: "Bip",
  "Punta roja": "Puka punta",
  "Punta negra": "Yana punta",
  Pila: "Pila",
  "Pila puesta": "Pila churasqa",
  "Sin pila": "Mana pilayuq",
  "Estado del circuito": "Circuitopa estadon",
  Sano: "Allin",
  "Con falla": "Fallayuq",

  // ── Lección: La protoboard ──
  "La protoboard": "Protoboard",
  "Armar sin soldar": "Mana soldaspa huñuy",
  "Para probar un circuito no hace falta soldar nada. La protoboard es una tabla llena de agujeros donde las piezas se enchufan y se sacan cuantas veces quieras. El secreto está en saber qué agujeros están unidos por dentro.":
    "Circuitota pruebanapaqqa manam imatapas soldanachu. Protoboardqa uchkukunawan hunta tablam; chaypim piezakunata hayka kuti munasqaykita churanki, hurqunki. Secretonqa kaymi: mayqin uchkukuna ukunpi tinkisqa kasqanta yachay.",
  "Primero toca los agujeros para ver cuáles están unidos. Después pasa a Armar y busca dónde poner el LED y el cable para que encienda.":
    "Ñawpaqta uchkukunata llamiy, mayqinkuna tinkisqa kasqanta qawanaykipaq. Chaymanta Huñuyman pasay, hinaspa LED-tawan cabletawan maypi churanaykita maskay, kanchananpaq.",
  "Cada tira de 5 agujeros está unida por dentro con una lámina de metal":
    "5 uchkuyuq sapa tiram ukunpi metal laminawan tinkisqa kachkan",
  "Los rieles + y − reparten la energía de la pila por todo el tablero":
    "+ hinaspa − rielkunam pilapa kallpanta llapan tableroman chayachinku",
  "Una pieza funciona solo si sus patas están en tiras distintas":
    "Piezaqa chakinkuna sapaq tirakunapi kaptillanmi llamkan",
  "Toca un agujero del riel + o del riel − y mira hasta dónde llega.":
    "+ rielpa utaq − rielpa huk uchkunta llamiy, hinaspa maykama chayasqanta qaway.",
  "Los rieles son las líneas de arriba y de abajo del tablero.":
    "Rielkunaqa tableropa hawanpi uranpi kaq siqikunam.",
  "Ahora toca un agujero del centro. ¿Cuántos se marcan con él?":
    "Kunanñataq chawpipi huk uchkuta llamiy. ¿Haykataq paywan kuska kancharin?",
  "Toca cualquier agujero de las columnas numeradas.":
    "Yupayniyuq columnakunapa mayqin uchkuntapas llamiy.",
  "Pasa a Armar y enciende el LED.":
    "Huñuyman pasay, hinaspa LED-ta kanchachiy.",
  "La pata larga va en la tira de la resistencia (columna 3) y el cable debe salir de la tira donde está la pata corta.":
    "Suni chakiqa resistenciapa tiranmanmi rin (3 columna), cableñataqmi uchuy chaki kasqan tiramanta lluqsinan.",
  "Enciende el LED con una pata a cada lado del canal central.":
    "LED-ta kanchachiy, chawpi canalpa sapa waqtanpi huk chakiyuqta.",
  "Elige «Sobre el canal» y saca el cable de la columna 3 de abajo.":
    "«Canal hawanpi» nisqata akllay, hinaspa cableta ura 3 columnamanta lluqsichiy.",
  "Tablero de plástico con agujeros y láminas de metal por dentro. Sirve para armar y desarmar circuitos sin soldar.":
    "Uchkukunayuq plastico tablero, ukunpi metal laminakunayuq. Mana soldaspa circuitokunata huñunapaq paskanapaqmi allin.",
  "Rieles de energía": "Kallpa rielkuna",
  "Las líneas largas marcadas con + y −. Todos los agujeros de un riel están unidos de un extremo al otro.":
    "+ hinaspa − nisqawan señalasqa suni siqikuna. Huk rielpa llapan uchkunkunam huk puntanmanta huknin puntankama tinkisqa kachkan.",
  "Tiras de 5": "5 uchkuyuq tirakuna",
  "En el centro, cada columna tiene 5 agujeros unidos arriba del canal y otros 5 abajo. Una tira no toca a la de al lado.":
    "Chawpipiqa sapa columnam canalpa hawanpi tinkisqa 5 uchkuyuq, uranpiñataq huk 5 uchkuyuq. Huk tiraqa manam waqtanpi kaqta llaminchu.",
  "Cables puente": "Puente cablekuna",
  "Cables cortos con puntas rígidas que unen una tira con otra o con un riel.":
    "Sinchi puntayuq uchuy cablekuna; huk tirata huk tirawan utaq rielwan tinkinku.",
  "Un tablero con secretos": "Secretoyuq tablero",
  "El mapa de las conexiones": "Tinkikunapa mapan",
  "Tres errores de principiante": "Qallariqpa kimsa pantaynin",
  "Por fuera, la protoboard es una tabla de plástico llena de agujeros. Por dentro tiene laminitas de metal que unen algunos agujeros entre sí. Cuando metes la pata de una pieza, la lámina la aprieta y hace contacto.":
    "Hawanpiqa protoboardqa uchkukunawan hunta plastico tablam. Ukunpiñataq uchuy metal laminakunayuq; chaykunam wakin uchkukunata tinkinku. Piezapa chakinta uchkuman churaptiykiqa, laminam ñitin, hinaspa contactota ruwan.",
  "Lo mejor es que nada queda pegado. Si te equivocas, sacas la pieza y pruebas en otro lugar. Por eso se usa para experimentar antes de soldar un circuito definitivo.":
    "Aswan allinqa kaymi: manam imapas ratasqachu qipan. Pantaruspaykiqa piezata hurqunki, hinaspa huk lawpi pruebanki. Chayraykum tukusqa circuitota manaraq soldachkaspa pruebanapaq llamkachinchik.",
  "En el centro, los agujeros se unen en tiras de 5. Dos patas metidas en la misma tira quedan conectadas, igual que si las hubieras amarrado con un alambre. El canal del medio separa las tiras de arriba de las de abajo.":
    "Chawpipiqa uchkukunam 5 uchkuyuq tirakunapi tinkisqa kachkan. Kikin tiraman churasqa iskay chakiqa tinkisqam qipan, alambrewan watasqa hina. Chawpi canalmi hawa tirakunata ura tirakunamanta rakin.",
  "En los bordes están los rieles, marcados con una línea roja (+) y una azul (−). Un riel une todos sus agujeros a lo largo del tablero: conectas la pila una sola vez y tienes energía cerca de cualquier pieza.":
    "Kantunkunapim rielkuna kachkan, puka siqiwan (+) anqas siqiwan (−) señalasqa. Huk rielmi llapan uchkunkunata tableropa suninman tinkin: pilata huk kutillata tinkinki, hinaspa mayqin piezapa hichpanpipas kallpayuq kanki.",
  "El más común es poner las dos patas de una pieza en la misma tira. El metal las une y la corriente pasa de largo sin entrar a la pieza. Cada pata necesita su propia tira.":
    "Aswan sapa kuti pantayqa kaymi: piezapa iskaynin chakinta kikin tiraman churay. Metalmi tinkin, chaymi corrienteqa piezaman mana yaykuspa pasakun. Sapa chakim kikinpa tiranta munan.",
  "Los otros dos: olvidar el cable de regreso al riel −, con lo que el circuito queda abierto, y poner el LED al revés. La pata larga del LED mira hacia el positivo. Y arma siempre con la pila desconectada: conéctala al final.":
    "Wakin iskayñataq: − rielman kutiq cableta qunqay, chaywanmi circuitoqa kichasqa qipan; hinaspa LED-ta tikrasqata churay. LED-pa suni chakinmi positivoman qawan. Sapa kutitaq pila hurqusqa kachkaptin huñuy: tukuyninpiña tinkiy.",
  "¿Cuántos agujeros une cada tira del centro de la protoboard?":
    "¿Hayka uchkutataq protoboardpa chawpinpi sapa tira tinkin?",
  "2": "2",
  "5": "5",
  "Todos los del tablero": "Tableropa llapan uchkunkunata",
  "Cada tira del centro une 5 agujeros. Los únicos que recorren todo el tablero son los rieles + y −.":
    "Chawpipi sapa tiram 5 uchkuta tinkin. + hinaspa − rielkunallam llapan tablerota purinku.",
  "Pones las dos patas de un LED en la misma tira de 5. ¿Qué pasa?":
    "LED-pa iskaynin chakinta 5 uchkuyuq kikin tiraman churanki. ¿Imataq pasan?",
  "Brilla el doble": "Iskay kutitam aswan kanchan",
  "No enciende: el metal une las dos patas":
    "Manam kanchanchu: metalmi iskaynin chakita tinkin",
  "Se gasta la pila al instante": "Pilaqa chayllam tukurun",
  "La corriente toma el camino de metal y no pasa por el LED. Cada pata debe ir en una tira distinta.":
    "Corrienteqa metal ñantam rin, manam LED-nta pasanchu. Sapa chakim sapaq tiraman rinan.",
  "¿Para qué sirve el canal del medio?": "¿Imapaqtaq chawpi canal allin?",
  "Para separar las tiras de arriba de las de abajo":
    "Hawa tirakunata ura tirakunamanta rakinapaq",
  "Para guardar las piezas": "Piezakunata waqaychanapaq",
  "Para que pase el aire": "Wayra pasananpaq",
  "El canal corta la conexión entre las dos mitades. Así una pieza puede tener una pata a cada lado sin que queden unidas.":
    "Canalmi iskaynin kuskanpa tinkiyninta pitin. Chaynapim piezaqa sapa waqtanpi huk chakiyuq kayta atin, mana tinkisqa kaspa.",

  // ── Lección: El multímetro ──
  "El multímetro": "Multimetro",
  "Ver lo invisible": "Mana rikukuqta qaway",
  "La electricidad no se ve. El multímetro es el instrumento que te la muestra en números: cuánto voltaje hay, cuánta resistencia tiene una pieza y si un cable está entero o roto por dentro.":
    "Electricidadqa manam rikukunchu. Multimetroqa chayta yupaykunapi rikuchiq tupunam: hayka voltaje kasqanta, piezapa hayka resistencian kasqanta, cablepas allin utaq ukunpi pitisqa kasqanta.",
  "Elige qué medir y en qué puntos apoyar cada punta. Para medir resistencia o continuidad, quita primero la pila.":
    "Imata tupunaykita akllay, sapa puntata mayqin puntoman churanaykitapas. Resistenciata utaq continuidadta tupunapaqqa, ñawpaqta pilata hurquy.",
  "El voltaje se mide entre dos puntos, con el circuito encendido":
    "Voltajetaqa iskay puntopa chawpinpim tupunchik, circuito hapisqa kachkaptin",
  "La resistencia y la continuidad se miden con el circuito apagado":
    "Resistenciatawan continuidadtawanqa circuito wañusqa kachkaptinmi tupunchik",
  "El «bip» de continuidad encuentra cables rotos en segundos":
    "Continuidadpa «bip» nisqanmi pitisqa cablekunata segundokunallapi tarin",
  "Mide el voltaje de la pila: punta roja en A y punta negra en E.":
    "Pilapa voltajenta tupuy: puka puntata A-pi, yana puntata E-pi.",
  "Usa el modo V con la pila puesta.":
    "V modota llamkachiy, pila churasqa kachkaptin.",
  "Mide cuánto voltaje se queda en el LED.":
    "LED-pi hayka voltaje qipasqanta tupuy.",
  "Punta roja en C y negra en D, con el circuito sano y la pila puesta.":
    "Puka puntata C-pi, yanata D-pi, circuito allin kachkaptin, pila churasqa kachkaptin.",
  "Mide la resistencia de la pieza que está entre B y C: debe dar 330 Ω.":
    "B-wan C-pa chawpinpi kaq piezapa resistencianta tupuy: 330 Ω-tam qunan.",
  "Quita la pila, elige Ω y pon las puntas en B y C.":
    "Pilata hurquy, Ω-ta akllay, hinaspa puntakunata B-pi C-pi churay.",
  "Elige «Con falla» y encuentra el cable roto con el bip.":
    "«Fallayuq» nisqata akllay, hinaspa bipwan pitisqa cableta tariy.",
  "Sin pila, prueba cada cable: de A a B y de D a E. El que no suena está roto.":
    "Mana pilayuqta sapa cableta pruebay: A-manta B-kama, D-manta E-kama. Mana waqaqmi pitisqa kachkan.",
  "Instrumento que mide voltaje, resistencia y continuidad. Tiene una perilla para elegir qué medir y una pantalla que muestra el número.":
    "Voltajeta, resistenciata, continuidadta tupuq tupuna. Imata tupunaykita akllanapaq muyuchinayuqmi, yupayta rikuchiq pantallayuqtaq.",
  "Puntas de prueba": "Tupuna puntakuna",
  "Dos cables con punta de metal. La negra va en el conector COM y la roja en el marcado con V y Ω. Agárralas solo por el mango de plástico.":
    "Metal puntayuq iskay cable. Yana kaqmi COM conectorman rin, pukañataq V hinaspa Ω nisqawan señalasqaman. Plastico hapinallanmanta hapiy.",
  "Resistencia de 330 Ω": "330 Ω-niyuq resistencia",
  "Limita la corriente del LED. En ella se quedan 7 de los 9 V de la pila.":
    "LED-pa corriententa harkan. Pilapa 9 V-manta 7 V-mi paypi qipan.",
  "Puntos de medición": "Tupuna puntokuna",
  "Las letras de la A a la E marcan dónde puedes apoyar las puntas: a cada lado de cada pieza.":
    "A-manta E-kama letrakunam puntakunata maypi churayta atisqaykita rikuchin: sapa piezapa sapa waqtanpi.",
  "Tres medidas para empezar": "Qallarinapaq kimsa tupuy",
  "Leer un circuito con números": "Circuitota yupaykunawan qaway",
  "Detective de fallas": "Fallakuna maskaq detective",
  "Voltaje (V): es la diferencia de empuje entre dos puntos. Se mide con el circuito encendido y una punta a cada lado de la pieza, sin desarmar nada. Si pones las puntas al revés aparece un signo menos: no se daña nada, solo te avisa.":
    "Voltaje (V): iskay puntopa chawpinpi tanqaypa diferencianmi. Circuito hapisqa kachkaptinmi tupunchik, piezapa sapa waqtanpi huk puntata churaspa, mana imatapas paskaspa. Puntakunata tikrasqata churaptiykiqa menos signom rikurin: manam imapas waqllinchu, willasullankim.",
  "Resistencia (Ω) y continuidad (el bip): aquí el multímetro usa su propia pila para mandar una corriente pequeñita. Por eso el circuito tiene que estar apagado. Si no, la lectura sale mal y el instrumento puede dañarse.":
    "Resistencia (Ω) hinaspa continuidad (bip): kaypiqa multimetrom kikinpa pilanta llamkachin, uchuychalla corrienteta kachananpaq. Chayraykum circuitoqa wañusqa kanan. Mana chayna kaptinqa tupuqa mana allintam lluqsin, tupunapas waqllinmanmi.",
  "En el circuito del simulador la pila da 9 V. El LED se queda con unos 2 V y la resistencia con los otros 7 V. Si sumas lo que se queda en cada pieza, siempre te da el voltaje de la pila.":
    "Simuladorpa circuitonpiqa pilam 9 V-ta qun. LED-pim yaqa 2 V qipan, resistenciapiñataq wakin 7 V. Sapa piezapi qipasqanta yapaptiykiqa, sapa kutim pilapa voltajenta qusunki.",
  "Un buen cable marca 0 V entre sus extremos, porque casi no gasta nada. Si en un cable aparece voltaje, algo anda mal en ese cable.":
    "Allin cableqa puntankunapa chawpinpi 0 V-tam rikuchin, yaqa mana imatapas gastasqanrayku. Huk cablepi voltaje rikuriptinqa, chay cablepim imapas mana allinchu kachkan.",
  "Un cable puede romperse por dentro y verse perfecto por fuera. Con la pila quitada, pon una punta en cada extremo: si suena el bip, el camino de metal está entero. Si aparece OL, está cortado.":
    "Cableqa ukunpi pitikunmanmi, hawanpiñataq allinlla rikukunman. Pila hurqusqa kachkaptin, sapa puntanman huk puntata churay: bip waqaptinqa, metal ñanqa mana pitisqam. OL rikuriptinqa, pitisqam kachkan.",
  "Es lo primero que revisa quien repara una radio, un cargador o la bomba de riego de la chacra. Y una regla de seguridad: en este curso medimos solo circuitos de pilas o USB. El enchufe de la pared se deja a las personas adultas que saben.":
    "Radiota, cargadorta utaq chakra parquna bombata allichaqmi chayta ñawpaqta qawan. Mana imanakunapaq huk kamachiytaq: kay yachaypiqa pilawan utaq USB-wan llamkaq circuitokunallatam tupunchik. Pirqapi enchufeqa yachaq kuraq runakunapaqmi.",
  "¿Cómo debe estar el circuito para medir resistencia?":
    "¿Imaynataq circuito kanan resistenciata tupunapaq?",
  Encendido: "Hapisqa",
  "Apagado, sin pila": "Wañusqa, mana pilayuq",
  "Da lo mismo": "Kikillanmi",
  "El multímetro usa su propia pila para medir resistencia. Con el circuito encendido la lectura sale mal y el instrumento puede dañarse.":
    "Multimetroqa resistenciata tupunapaq kikinpa pilantam llamkachin. Circuito hapisqa kaptinqa tupuqa mana allintam lluqsin, tupunapas waqllinmanmi.",
  "Mides voltaje y aparece −9 V. ¿Qué significa?":
    "Voltajeta tupuptiyki −9 V rikurin. ¿Ima ninantaq?",
  "La pila está malograda": "Pilaqa waqllisqam",
  "Las puntas están al revés": "Puntakunam tikrasqa kachkan",
  "El multímetro se rompió": "Multimetroqa waqllirun",
  "El signo menos solo indica que la punta roja está en el lado negativo. Cambia las puntas de lugar y leerás 9 V.":
    "Menos signoqa puka punta negativo lawpi kasqallantam willan. Puntakunata tikray, hinaspa 9 V-ta qawanki.",
  "Pruebas un cable en continuidad y la pantalla muestra OL, sin sonido. ¿Qué pasa?":
    "Huk cableta continuidadpi pruebanki, pantallañataq OL-ta rikuchin, mana waqaspa. ¿Imataq pasan?",
  "El cable está entero": "Cableqa mana pitisqam",
  "El cable está roto por dentro": "Cableqa ukunpi pitisqam",
  "Falta voltaje": "Voltajem pisin",
  "OL quiere decir que no hay camino para la corriente: el cable está cortado en algún punto.":
    "OL-qa corrientepaq ñan mana kasqantam nin: cableqa maypipas pitisqam kachkan.",
};

export default dict;
