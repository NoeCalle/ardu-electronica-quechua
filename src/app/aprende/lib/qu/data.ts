// Piezas de la placa (lib/board.ts), biblioteca 3D (lib/models.ts) y escenas de armado (lib/assembly.ts).
const dict: Record<string, string> = {
  // ── Placa madre: piezas ──────────────────────────────────────────────
  "Procesador (CPU)": "Procesador (CPU)",
  Procesador: "Procesador",
  "El cerebro: ejecuta las instrucciones de cada programa.":
    "Ñutqun hinam: sapa programapa kamachiyninkunata ruwan.",
  "El procesador hace miles de millones de operaciones por segundo. Va encajado en un zócalo con cientos de contactos que lo conectan con el resto de la placa. Encima lleva una tapa metálica que reparte el calor hacia el disipador.":
    "Procesadorqa sapa segundopi achka waranqa hunu yupaykunata ruwan. Zocalopi churasqam kachkan; chay zocalopa pachak-pachak contactonkunam placapa wakin piezankunawan tinkichin. Hawanpiñataq metal kirpanayuq; chaymi rupayta disipadorman chayachin.",
  Voltaje: "Voltaje",
  Velocidad: "Utqay kaynin",
  "3–5 GHz": "3–5 GHz",
  "VRM (reguladores de voltaje)": "VRM (voltaje allichaqkuna)",
  VRM: "VRM",
  "Bajan los 12 V de la fuente al voltaje exacto del procesador.":
    "Fuentepa 12 V-ninta procesadorpa munasqan voltajekama uraykachinku.",
  "Los VRM son un grupo de bobinas, transistores y condensadores que convierten 12 V en poco más de 1 V con mucha corriente. Generan calor, por eso van cubiertos con disipadores de aluminio.":
    "VRM-kunaqa bobinakuna, transistorkuna, condensadorkuna huñusqam; 12 V-ta 1 V-manta aslla aswanman tikranku, achka corrienteyuqta. Rupaytam paqarichinku; chayraykum aluminio disipadorkunawan qatasqa kachkanku.",
  Entrada: "Yaykuna",
  Salida: "Lluqsina",
  "Conector de 8 pines (EPS)": "8 pinniyuq conector (EPS)",
  "8 pines CPU": "CPU-pa 8 pin",
  "Energía extra de 12 V solo para el procesador.":
    "12 V yapa kallpa, procesadorllapaq.",
  "Este conector llega directo desde la fuente y alimenta a los VRM. Existe porque el procesador puede pedir más energía de la que el conector principal puede llevar por sí solo.":
    "Kay conectorqa fuentemanta chiqanta chayamun, VRM-kunamanmi kallpata qun. Procesadorqa hatun conectorpa sapallan apay atisqanmanta aswan kallpata mañakunmanmi; chayraykum kay conector kan.",
  Pines: "Pinkuna",
  "Memoria RAM": "RAM memoria",
  "Memoria rápida de trabajo. Se borra al apagar.":
    "Llamkanapaq utqay memoria. Wañuchiptiyki chinkan.",
  "La RAM guarda los datos que el procesador está usando en este momento: el navegador abierto, el documento que escribes. Es muy rápida, pero volátil: sin energía pierde todo. Se instala en ranuras largas con seguros a los lados.":
    "RAM-qa procesadorpa kunan llamkachisqan willakuykunata waqaychan: kichasqa navegadorta, qillqachkasqayki documentota. Ancha utqaymi, ichaqa mana kallpayuq kaspaqa llapanta chinkachin. Suni ranurakunapim churakun; chay ranurakunaqa iskay waqtanpi seguroyuqmi.",
  Ranuras: "Ranurakuna",
  "Conector ATX de 24 pines": "24 pinniyuq ATX conector",
  "Conector ATX": "ATX conector",
  "Por aquí entra la energía de la fuente de poder.":
    "Kaynintam fuentepa kallpan yaykun.",
  "Es el conector más grande de la placa. Trae varias tensiones desde la fuente: 12 V para las piezas que más consumen, 5 V y 3,3 V para chips y puertos. Todo lo que se enciende en la placa empieza aquí.":
    "Placapi aswan hatun conectormi. Fuentemanta achka voltajekunata apamun: 12 V-ta aswan kallpa mikuq piezakunapaq, 5 V-ta hinaspa 3,3 V-ta chipkunapaq, puertokunapaq. Placapi tukuy hapiqkunaqa kaypim qallarin.",
  Tensiones: "Voltajekuna",
  Chipset: "Chipset",
  "Reparte el tráfico entre el procesador, discos y puertos.":
    "Procesadorman, discokunaman, puertokunaman willakuykunata rakin.",
  "El chipset es como un centro de distribución: conecta al procesador con los puertos USB, los discos SATA, el audio y la red. Suele llevar un pequeño disipador encima.":
    "Chipsetqa rakina wasi hinam: procesadorta USB puertokunawan, SATA discokunawan, audiowan, redwan tinkichin. Yaqa sapa kutim hawanpi uchuy disipadoryuq.",
  Conecta: "Tinkichin",
  "USB · SATA · red": "USB · SATA · red",
  Consumo: "Kallpa mikusqan",
  "Ranuras PCIe": "PCIe ranurakuna",
  "Aquí se conectan la tarjeta de video y otras tarjetas.":
    "Kaypim video tarjeta, huk tarjetakunapas tinkikun.",
  "PCIe es una autopista de datos muy rápida. La ranura larga (x16) se usa para la tarjeta de video; las cortas (x1) para tarjetas de red, sonido o captura. Cada carril envía datos en ambos sentidos al mismo tiempo.":
    "PCIe-qa willakuykunapaq ancha utqay hatun ñanmi. Suni ranuraqa (x16) video tarjetapaqmi; uchuy ranurakunañataq (x1) red, sonido utaq captura tarjetakunapaq. Sapa carrilmi willakuykunata iskaynin laduman huk kutillapi kachan.",
  Carriles: "Carrilkuna",
  Energía: "Kallpa",
  "hasta 75 W": "75 W-kama",
  "Ranura M.2 con SSD": "M.2 ranura, SSD-niyuq",
  "SSD M.2": "SSD M.2",
  "Almacenamiento rápido: guarda tus archivos aunque apagues.":
    "Utqay waqaychana: wañuchiptiykipas archivoykikunata waqaychan.",
  "Un SSD M.2 es una tarjeta del tamaño de un chicle que guarda el sistema operativo y tus archivos. A diferencia de la RAM, no se borra al apagar. Se conecta directamente a carriles PCIe del procesador.":
    "SSD M.2-qa chicle sayay tarjetam; sistema operativota, archivoykikunatapas waqaychan. Manam RAM hinachu: wañuchiptiykipas manam chinkanchu. Procesadorpa PCIe carrilninkunamanmi chiqanta tinkikun.",
  Memoria: "Memoria",
  "no volátil": "mana chinkaq",
  "Puertos SATA": "SATA puertokuna",
  SATA: "SATA",
  "Conectan discos duros, SSD de 2,5″ y lectoras.":
    "Disco durokunata, 2,5″ SSD-kunata, lectorakunata tinkichinku.",
  "Los puertos SATA usan un cable plano para comunicarse con discos. Son más lentos que M.2, pero muy comunes para guardar mucha información a bajo costo.":
    "SATA puertokunaqa palta cablewanmi discokunawan rimanakunku. M.2-manta aswan allillamantam, ichaqa pisi qullqillawan achka willakuyta waqaychanapaqmi anchata llamkachinku.",
  Puertos: "Puertokuna",
  "Pila CMOS": "CMOS pila",
  "Mantiene la hora y la configuración con la PC apagada.":
    "Computadora wañusqa kaptinpas horata, configuraciontapas waqaychan.",
  "Es una pila de reloj (CR2032) de 3 V. Alimenta un pequeño circuito que guarda la fecha, la hora y la configuración del BIOS cuando la computadora está desconectada. Dura varios años.":
    "3 V-niyuq reloj pilam (CR2032). Uchuy circuitomanmi kallpata qun; chay circuitom computadora mana enchufasqa kaptin fechata, horata, BIOS-pa configuracionnintapas waqaychan. Achka watam kawsan.",
  Modelo: "Modelo",
  "Chip del BIOS": "BIOS-pa chipnin",
  BIOS: "BIOS",
  "El primer programa que corre al encender.":
    "Hapichiptiyki ñawpaqta puriq programa.",
  "Este chip de memoria guarda el firmware (BIOS o UEFI). Al encender, revisa que las piezas respondan y luego le pasa el control al sistema operativo. Es como el encargado que abre la tienda cada mañana.":
    "Kay memoria chipmi firmwareta (BIOS utaq UEFI) waqaychan. Hapichiptiykim piezakuna allinchus kachkan chayta qawan; chaymantañataq sistema operativoman kamachiyta qun. Sapa paqarin tiendata kichaq runa hinam.",
  flash: "flash",
  Tamaño: "Sayaynin",
  "Panel de puertos traseros": "Qipa puertokunapa panelnin",
  "Puertos traseros": "Qipa puertokuna",
  "USB, red, video y audio: lo que asoma por detrás del case.":
    "USB, red, video, audio: casepa qipanpi rikurimuqkuna.",
  "Es la parte de la placa que ves por detrás de la computadora. Agrupa puertos USB, el conector de red (Ethernet), salidas de video y audio. Cada puerto está unido por pistas al chipset o al procesador.":
    "Computadorapa qipanpi qawasqayki placapa rakinmi. USB puertokunata, red conectorta (Ethernet), video hinaspa audio lluqsinakunata huñun. Sapa puertom pistakunawan chipsetman utaq procesadorman tinkisqa kachkan.",
  USB: "USB",

  // ── Biblioteca 3D ────────────────────────────────────────────────────
  Componentes: "Piezakuna",
  Arduino: "Arduino",
  "Placa madre": "Placa madre",
  Resistencia: "Resistencia",
  "220 Ω, de 1/4 de vatio. Mide apenas 6 mm de largo.":
    "220 Ω, 1/4 vatioyuq. 6 mm-llam suni.",
  "Bandas de colores": "Llimpi sirakuna",
  "Rojo, rojo, marrón: 2, 2 y un cero. Son 220 Ω.":
    "Puka, puka, chumpi: 2, 2, huk cero. 220 Ω-mi.",
  "Banda dorada": "Quri llimpi sira",
  "Va separada de las demás y marca la tolerancia: ±5 %.":
    "Wakinkunamanta karunchasqam kachkan, toleranciatam rikuchin: ±5 %.",
  "Sin polaridad": "Mana polaridadniyuq",
  "Da igual en qué sentido la conectes: funciona igual hacia los dos lados.":
    "Mayqin ladomanpas tinkichiy: iskaynin ladomanmi kikillanta llamkan.",
  "Condensador electrolítico": "Electrolitico condensador",
  "470 µF. Guarda energía y la devuelve cuando hace falta.":
    "470 µF. Kallpata waqaychan, necesitaptinñataq kutichin.",
  "Franja clara": "Yuraq sira",
  "Marca la pata negativa. Conectarlo al revés puede dañarlo.":
    "Negativo chakita rikuchin. Tikrasqata tinkichiptiykiqa waqllinmanmi.",
  "Pata larga": "Suni chaki",
  "Es la positiva. La corta, del lado de la franja, es la negativa.":
    "Positivom. Uchuy chakiñataq, sirapa ladonpi kaq, negativom.",
  "Tapa con ranuras": "Kuchusqa kirpana",
  "Si falla, la tapa se abre por ahí en lugar de reventar.":
    "Waqlliptinqa, kirpanam chaynintakama kichakun, manam tuqyanchu.",
  "Valores impresos": "Qillqasqa yupaykuna",
  "Capacidad (470 µF) y voltaje máximo que soporta (16 V).":
    "Capacidadnin (470 µF), aguantasqan aswan hatun voltajepas (16 V).",
  Diodo: "Diodo",
  "Deja pasar la corriente en un solo sentido.":
    "Corrienteta huk ladollaman pasachin.",
  "Banda plateada": "Qullqi llimpi sira",
  "Marca el cátodo: el lado por donde sale la corriente.":
    "Catodotam rikuchin: corrientepa lluqsinan ladota.",
  Sentido: "Maymanmi rin",
  "La corriente solo pasa hacia el lado de la banda. Al revés, bloquea.":
    "Corrienteqa sirapa ladollanmanmi pasan. Tikrasqamanqa harkan.",
  "Cuerpo negro": "Yana kurku",
  "Dentro hay un cristal de silicio diminuto. Se queda con unos 0,7 V al conducir.":
    "Ukunpim ancha uchuy silicio cristal kan. Corrienteta pasachispanmi yaqa 0,7 V-ta hapikun.",
  "LED de 5 mm": "5 mm LED",
  "Un diodo que emite luz. El más común para aprender.":
    "Kanchayta quq diodo. Yachakunapaq aswan riqsisqa.",
  "Es el ánodo, el positivo. Por ahí entra la corriente.":
    "Anodom, positivom. Chaynintam corriente yaykun.",
  "Lado plano": "Palta ladon",
  "Gira el LED: el borde de la base tiene un lado plano que marca el cátodo.":
    "LED-ta muyuchiy: sikinpa patanpim palta ladon kan; chaymi catodota rikuchin.",
  "Por dentro": "Ukunpi",
  "Se ven dos piezas de metal. La grande sostiene el chip que emite la luz.":
    "Iskay metal piezam rikukun. Hatun kaqmi kanchayta quq chipta hapin.",
  "Siempre con resistencia": "Sapa kuti resistenciawan",
  "Sin una resistencia en serie, la corriente lo quema en un instante.":
    "Seriepi mana resistenciayuq kaptinqa, corrientem huk ratollapi ruparun.",
  Transistor: "Transistor",
  "2N2222, tipo NPN. Un interruptor que se acciona con electricidad.":
    "2N2222, NPN nisqa. Electricidadwan kuyuchina interruptor.",
  "Cara plana": "Palta uyan",
  "Lleva impreso el modelo y sirve para saber cuál pata es cuál.":
    "Modelonmi qillqasqa kachkan; mayqin chakim mayqin chayta yachanapaqmi.",
  "Tres patas": "Kimsa chaki",
  "Mirando la cara plana: emisor, base y colector, de izquierda a derecha en este modelo.":
    "Palta uyanta qawaspa: emisor, base, colector; kay modelopiqa ichuqmanta alliqman.",
  "Mide menos de 5 mm. Un procesador tiene miles de millones, mucho más pequeños.":
    "5 mm-manta aswan uchuymi. Huk procesadorqa achka waranqa hunutam hapin, aswan uchuychakunata.",
  Pulsador: "Pulsador",
  "Botón de 6 mm. Solo conduce mientras lo mantienes pulsado.":
    "6 mm boton. Ñitichkaptillaykim corrienteta pasachin.",
  "Cuatro patas": "Tawa chaki",
  "Están unidas de dos en dos por dentro. Al pulsar, se unen los dos pares.":
    "Ukunpiqa iskay-iskaymanta tinkisqam kachkanku. Ñitiptiykim iskaynin masakuna tinkikun.",
  "Tapa metálica": "Metal kirpana",
  "Sujeta el mecanismo: una lámina curva que hace el clic.":
    "Ukunpi kaqta hapin: clic niq qiwi laminata.",
  "Para protoboard": "Protoboardpaq",
  "Las patas dobladas encajan justo a cada lado del canal central.":
    "Qiwisqa chakinkunam chawpi canalpa sapa waqtanman allinta yaykun.",
  Potenciómetro: "Potenciometro",
  "Una resistencia que cambia al girar el eje.":
    "Ejenta muyuchiptiyki tikrakuq resistencia.",
  "Las de los extremos van a 5 V y GND. La del centro entrega el voltaje intermedio.":
    "Patankunapi kaqkunam 5 V-man, GND-man rinku. Chawpipi kaqmi chawpi voltajeta qun.",
  Eje: "Eje",
  "Al girarlo, un contacto recorre una pista de carbón por dentro.":
    "Muyuchiptiykim, ukunpi huk contacto carbon pistanta purin.",
  "Rosca y tuerca": "Rosca, tuerca",
  "Sirven para fijarlo al panel de un aparato, como la perilla de volumen.":
    "Huk aparatopa panelninman takyachinapaqmi, volumen muyuchina hina.",
  "Chip de compuertas": "Punkukunayuq chip",
  "74HC08: cuatro compuertas Y dentro de un chip de 14 patas.":
    "74HC08: 14 chakiyuq chippa ukunpi tawa Y punku.",
  "Muesca y punto": "Kuchusqa, chusu",
  "Marcan la pata 1. Las demás se cuentan en sentido contrario al reloj.":
    "1 chakitam rikuchinku. Wakinkunaqa relojpa muyusqanpa contranman yupakun.",
  "Cuatro compuertas": "Tawa punku",
  "Cada una usa tres patas: dos entradas y una salida.":
    "Sapa punkum kimsa chakita llamkachin: iskay yaykunata, huk lluqsinata.",
  Alimentación: "Kallpa quy",
  "Las dos patas que sobran son para energía: una a 5 V y otra a GND.":
    "Puchuq iskay chakiqa kallpapaqmi: hukmi 5 V-man, hukñataq GND-man.",
  "Motor de corriente continua": "Corriente continua motor",
  "Gira al recibir voltaje. Pide más corriente de la que da un pin.":
    "Voltajeta chaskispam muyun. Huk pinpa qusqanmanta aswan corrientetam mañakun.",
  "Dos terminales": "Iskay terminal",
  "Si inviertes la conexión, gira en sentido contrario.":
    "Tinkisqanta tikraptiykiqa, huk ladomanmi muyun.",
  "Eje y piñón": "Eje, piñon",
  "Transmiten el giro a ruedas o engranajes.":
    "Muyuyta ruedakunaman utaq engranajekunaman apanku.",
  "Con transistor": "Transistorwan",
  "Se controla a través de un transistor, y su velocidad se regula con PWM.":
    "Transistorwanmi kamachikun; utqay kayninñataq PWM-wan allichakun.",
  "Batería de 9 V": "9 V bateria",
  "La fuente de energía de los primeros circuitos del curso.":
    "Kay yachaypa ñawpaq circuitonkunapa kallpa qunan.",
  "Dos bornes distintos": "Iskay hukniray borne",
  "El pequeño y redondo es el positivo; el grande, el negativo.":
    "Uchuy muyu kaqmi positivo; hatun kaqñataq negativo.",
  "No se conecta al revés": "Manam tikrasqata tinkikunchu",
  "La forma de los bornes hace que el broche solo entre en una posición.":
    "Bornekunapa rikchayninraykum brocheqa huk hinallata yaykun.",
  "Son seis pilas pequeñas de 1,5 V en serie: 6 × 1,5 = 9 V.":
    "Seriepi 1,5 V-niyuq suqta uchuy pilam: 6 × 1,5 = 9 V.",
  "Arduino Uno": "Arduino Uno",
  "La placa completa, a escala real: 68,6 × 53,4 mm.":
    "Llapan placa, chiqap sayayninpi: 68,6 × 53,4 mm.",
  "Tiras negras": "Yana sirakuna",
  "Son los pines. Arriba los digitales; abajo, los de energía y los analógicos.":
    "Pinkunam. Hanaypi digitalkuna; uraypiñataq kallpapaq kaqkuna, analogicokunapas.",
  "Chip largo": "Suni chip",
  "El microcontrolador ATmega328P, montado en un zócalo para poder cambiarlo.":
    "ATmega328P microcontrolador, zocalopi churasqa, hukwan rantinapaq.",
  "Caja metálica": "Metal caja",
  "El puerto USB: energía y programas desde la computadora.":
    "USB puerto: computadoramanta kallpa, programakunapas.",
  "Conector negro": "Yana conector",
  "Entrada para una fuente o un portapilas de 7 a 12 V.":
    "7 V-manta 12 V-kama fuentepaq utaq portapilaspaq yaykuna.",
  "Botón rojo": "Puka boton",
  "Reinicia el programa desde el principio.":
    "Programata qallariyninmanta musuqmanta qallarichin.",
  "Microcontrolador ATmega328P": "ATmega328P microcontrolador",
  "El cerebro del Arduino Uno: una computadora en 28 patas.":
    "Arduino Unopa ñutqun: 28 chakiyuq computadora.",
  "28 patas": "28 chaki",
  "Veinte son los pines que usas en la placa. El resto son energía, reloj y reinicio.":
    "Iskay chunkam placapi llamkachisqayki pinkuna. Wakinñataq kallpapaq, relojpaq, musuqmanta qallarinapaq.",
  Muesca: "Kuchusqa",
  "Indica dónde está la pata 1, para no colocarlo girado.":
    "1 chaki maypi kasqantam rikuchin, mana tikrasqata churanapaq.",
  "El chip real es un cuadrado de silicio de unos 3 mm. El resto es plástico y conexiones.":
    "Chiqap chipqa yaqa 3 mm silicio cuadradollam. Wakinqa plastico, tinkinakuna ima.",
  "Ejecuta las instrucciones de todos los programas.":
    "Llapan programakunapa kamachiyninkunata ruwan.",
  "Protege el chip y pasa el calor al disipador que va encima.":
    "Chipta amachan, rupaytañataq hawanpi kaq disipadorman pasachin.",
  Contactos: "Contactokuna",
  "Dale la vuelta: cientos de contactos dorados tocan los pines del zócalo.":
    "Tikray: pachak-pachak quri llimpi contactokunam zocalopa pinninkunata llamin.",
  Muescas: "Kuchusqakuna",
  "Las de los bordes y la marca dorada de la esquina impiden colocarlo girado.":
    "Patankunapi kaqkuna, kuchunpi quri llimpi marcapas, manam tikrasqata churachinchu.",
  "Módulo DDR4. Memoria rápida que se borra al apagar.":
    "DDR4 modulo. Wañuchiptiyki chinkaq utqay memoria.",
  "Contactos dorados": "Quri llimpi contactokuna",
  "288 contactos bañados en oro, 144 por cara. Por ahí entran la energía y los datos.":
    "Quriwan qatasqa 288 contacto, sapa uyanpi 144. Chaynintam kallpa, willakuykunapas yaykun.",
  "No está en el centro: así el módulo solo entra en la ranura en una posición.":
    "Manam chawpipichu kachkan: chaynapim moduloqa ranuraman huk hinallata yaykun.",
  "Chips de memoria": "Memoria chipkuna",
  "Los ocho rectángulos negros. Guardan los datos mientras la computadora está encendida.":
    "Pusaq yana rectangulokuna. Computadora hapisqa kanankamam willakuykunata waqaychanku.",
  Etiqueta: "Etiqueta",
  "Dale la vuelta al módulo: indica su capacidad y su velocidad.":
    "Modulota tikray: capacidadninta, utqay kaynintapas rikuchin.",
  "Fase del VRM": "VRM-pa fasen",
  "Una de las etapas que bajan 12 V a lo que pide el procesador.":
    "12 V-ta procesadorpa mañakusqanman uraykachiq etapakunamanta hukmi.",
  Bobina: "Bobina",
  "El cubo gris. Almacena energía un instante y suaviza la corriente.":
    "Uqi cubo. Huk ratolla kallpata waqaychan, corrientetapas llampuyachin.",
  Transistores: "Transistorkuna",
  "Los dos chips planos. Se abren y cierran miles de veces por segundo.":
    "Iskay palta chipkuna. Sapa segundopi waranqa-waranqa kutita kichakunku, wichqakunku.",
  Condensadores: "Condensadorkuna",
  "Los cilindros metálicos. Mantienen estable el voltaje de salida.":
    "Metal cilindrokuna. Lluqsiq voltajeta mana kuyuqta hapinku.",
  "Por aquí entra la energía de la fuente a toda la placa.":
    "Kaynintam fuentepa kallpan llapan placaman yaykun.",
  "24 pines": "24 pin",
  "Llevan 12 V, 5 V, 3,3 V y varios cables de tierra.":
    "12 V-ta, 5 V-ta, 3,3 V-ta, achka tierra cablekunatapas apanku.",
  Pestaña: "Pestaña",
  "Ahí engancha el seguro del cable para que no se suelte.":
    "Chaypim cablepa seguron hapikun, mana kacharikunanpaq.",
  "Formas distintas": "Hukniray rikchaykuna",
  "En el conector real, cada hueco tiene una forma que evita enchufarlo al revés.":
    "Chiqap conectorpiqa sapa uchkum huk rikchayniyuq; chaymi tikrasqata mana enchufachinchu.",
  "Conector EPS de 8 pines": "8 pinniyuq EPS conector",
  "Energía de 12 V exclusiva para el procesador.":
    "12 V kallpa, procesadorllapaq.",
  "8 pines": "8 pin",
  "Cuatro llevan 12 V y cuatro son tierra.":
    "Tawam 12 V-ta apan, tawañataq tierra.",
  "Cerca del procesador": "Procesadorpa hichpanpi",
  "Va junto a los VRM para que la energía recorra poca distancia.":
    "VRM-kunapa waqtanpim kachkan, kallpa pisillata purinanpaq.",
  "Chipset con disipador": "Disipadorniyuq chipset",
  "Reparte el tráfico de datos entre los puertos y el procesador.":
    "Puertokunaman, procesadormanpas willakuykunata rakin.",
  Aletas: "Aletakuna",
  "Aumentan la superficie en contacto con el aire para soltar mejor el calor.":
    "Wayrawan tupaq hawanta hatunyachinku, rupayta aswan allinta kacharinapaq.",
  "Chip debajo": "Uranpi chip",
  "El chipset queda oculto bajo el disipador; se ve su borde verde.":
    "Chipsetqa disipadorpa uranpi pakasqam kachkan; qumir patallanmi rikukun.",
  "Pines de sujeción": "Hapiq pinkuna",
  "Dos pines con resorte lo mantienen presionado contra el chip.":
    "Resorteyuq iskay pinmi chipman ñitisqata hapinku.",
  "Ranura PCIe x16": "PCIe x16 ranura",
  "Aquí se conecta la tarjeta de video.": "Kaypim video tarjeta tinkikun.",
  Tabique: "Rakiq pirqa",
  "Divide la ranura: el tramo corto da energía; el largo lleva los datos.":
    "Ranurata rakin: uchuy rakinmi kallpata qun; suni rakinñataq willakuykunata apan.",
  "82 por lado. Tocan los contactos dorados del borde de la tarjeta.":
    "Sapa ladopi 82. Tarjetapa patanpi quri llimpi contactokunatam llaminku.",
  Seguro: "Seguro",
  "La pieza blanca del extremo sujeta la tarjeta para que no se salga.":
    "Puntanpi yuraq piezam tarjetata hapin, mana lluqsinanpaq.",
  "Almacenamiento rápido del tamaño de un chicle: 22 × 80 mm.":
    "Chicle sayay utqay waqaychana: 22 × 80 mm.",
  "Chips NAND": "NAND chipkuna",
  "Los dos más grandes. Ahí se guardan los archivos, incluso sin energía.":
    "Aswan hatun iskaynin. Chaypim archivokuna waqaychakun, mana kallpayuq kaspapas.",
  Controlador: "Controlador",
  "Decide dónde se escribe cada dato y corrige errores.":
    "Sapa willakuy maypi qillqakunanta akllan, pantaykunatapas allichan.",
  "Muesca del conector": "Conectorpa kuchusqan",
  "Indica el tipo de unidad y evita ponerla en una ranura incompatible.":
    "Ima clase unidad kasqanta rikuchin; mana paypaq kaq ranuramanqa manam churachinchu.",
  "Media luna": "Kuskan killa",
  "En el otro extremo: por ahí pasa el tornillo que la sujeta a la placa.":
    "Huk puntanpi: chaynintam placaman hapichiq tornillo pasan.",
  "Puerto SATA": "SATA puerto",
  "Conexión para discos duros y unidades SSD de 2,5 pulgadas.":
    "Disco durokunapaq, 2,5 pulgada SSD-kunapaq tinkina.",
  "Forma de L": "L rikchay",
  "La lengüeta interior solo deja entrar el cable en una posición.":
    "Ukunpi lengüetam cableta huk hinallata yaykuchin.",
  "Siete contactos": "Qanchis contacto",
  "Dos pares llevan datos, uno en cada sentido; los otros tres son tierra.":
    "Iskay masam willakuykunata apan, sapa ladoman huk; wakin kimsañataq tierra.",
  "CR2032 de 3 V. Mantiene la hora con la computadora apagada.":
    "3 V CR2032. Computadora wañusqa kaptinpas horata waqaychan.",
  "Cara con el +": "+ niyuq uyan",
  "Es el positivo, y va hacia arriba en la placa.":
    "Positivom; placapiqa hanayman qawaspam rin.",
  "La otra cara": "Huk uyan",
  "Dale la vuelta: el círculo más pequeño es el negativo.":
    "Tikray: aswan uchuy muyum negativo.",
  Duración: "Hayka unay",
  "Suele durar varios años. Si la hora se reinicia sola, toca cambiarla.":
    "Achka watam kawsan. Hora sapallan musuqmanta qallariptinqa, rantinañam.",
  "Chip de la BIOS": "BIOS-pa chipnin",
  "Guarda el programa que arranca la computadora.":
    "Computadorata qallarichiq programata waqaychan.",
  "Ocho patas": "Pusaq chaki",
  "Con tan pocas le basta: los datos entran y salen de uno en uno.":
    "Chay pisillawanmi aypan: willakuykunaqa huk-hukllamantam yaykun, lluqsin.",
  Punto: "Chusu",
  "Marca la pata 1.": "1 chakita rikuchin.",
  "Memoria flash": "Flash memoria",
  "Conserva su contenido sin energía y se puede actualizar.":
    "Mana kallpayuq kaspapas waqaychasqanta hapin; musuqyachiytapas atikun.",
  "Panel trasero": "Qipa panel",
  "Los puertos que asoman por detrás de la computadora.":
    "Computadorapa qipanpi rikurimuq puertokuna.",
  "Los dos azules. Datos y hasta 5 V de energía para tus dispositivos.":
    "Iskay anqaskuna. Willakuykuna, aparatoykikunapaq 5 V-kama kallpapas.",
  HDMI: "HDMI",
  "El conector plano: lleva imagen y sonido al monitor.":
    "Palta conector: imagenta, sonidotapas monitorman apan.",
  Red: "Red",
  "El más alto, con dos luces que parpadean cuando pasan datos.":
    "Aswan hatun kaq; iskay kanchayniyuq, willakuykuna pasaptin kanchaq-wañuq.",
  Audio: "Audio",
  "Verde para parlantes o audífonos, rosado para micrófono y azul para entrada de línea.":
    "Qumirmi parlantekunapaq utaq audifonokunapaq, rosadom microfonopaq, anqasñataq linea yaykunapaq.",

  // ── Modo Armar ───────────────────────────────────────────────────────
  "La placa madre, pieza por pieza": "Placa madre, piezan-piezan",
  "Placa madre vacía": "Chusaq placa madre",
  "Así queda una placa completa. Ahora recórrela para ver qué hace cada pieza.":
    "Chaynam huntasqa placa. Kunanqa qawapay, sapa pieza imata ruwasqanta yachanaykipaq.",
  "Un LED en el pin 13": "13 pinpi huk LED",
  "Arduino Uno junto a una protoboard vacía":
    "Arduino Uno, chusaq protoboardpa waqtanpi",
  "El pin 13 alimenta al LED a través de la resistencia, y la corriente vuelve por GND.":
    "13 pinmi resistencianta LED-man kallpata qun; corrienteñataq GND-ninta kutin.",
  "Cable negro": "Yana cable",
  "Une el pin GND del Arduino con la pata corta del LED. Es el camino de vuelta.":
    "Arduinopa GND pinninta LED-pa uchuy chakinwan tinkichin. Kutinan ñanmi.",
  "Cable rojo": "Puka cable",
  "Sale del pin 13 y lleva los 5 V hasta la resistencia.":
    "13 pinmanta lluqsin, 5 V-tañataq resistenciakama apan.",
  "Resistencia de 220 Ω": "220 Ω resistencia",
  "Va entre el cable rojo y el LED, para limitar la corriente.":
    "Puka cablepa, LED-pa chawpinpim rin, corrienteta pisiyachinapaq.",
  LED: "LED",
  "La pata larga queda del lado de la resistencia; la corta, del lado del cable negro.":
    "Suni chakinmi resistenciapa ladonpi qipan; uchuy chakinñataq yana cablepa ladonpi.",
  "Un botón en el pin 2": "2 pinpi huk boton",
  "Al pulsar, los 5 V llegan al pin 2. Con el botón suelto, la resistencia lo mantiene en 0 V.":
    "Ñitiptiykim 5 V 2 pinman chayan. Botonta kachariptiykiñataq, resistenciam 0 V-pi hapin.",
  "Cable amarillo": "Qillu cable",
  "Lleva la señal del botón hasta el pin 2, que es el que la lee.":
    "Botonpa señalninta 2 pinkama apan; chay pinmi señalta qawan.",
  "Va montado sobre el canal central de la protoboard, con dos patas a cada lado.":
    "Protoboardpa chawpi canalninpa hawanpim churakun, sapa waqtanman iskay chakiyuq.",
  "Así queda armado": "Kaynam huñusqa kanqa",
  "Así queda el circuito armado": "Kaynam circuito huñusqa kanqa",
  "Un relé en el pin 7 que prende una bomba": "7 pinpi huk rele, bombata hapichinanpaq",
  "Arduino Uno sobre la mesa": "Arduino Uno mesa hawapi",
  "El Arduino solo manda la orden por el pin 7. La fuerza para la bomba sale de las pilas, y el relé une o separa ese camino.":
    "Arduinoqa 7 pinllawanmi kamachin. Bombapa kallpanqa pilakunamantam lluqsin, releñataq chay ñanta huñun utaq rakin.",
  "Une un pin GND del Arduino con el pin GND del relé.":
    "Arduinopa GND pinninta relepa GND pinninwan huñun.",
  "Lleva la orden del pin 7 hasta el pin IN del relé.":
    "7 pinpa kamachiyninta relepa IN pinninkama apan.",
  "Lleva 5 V del Arduino al pin VCC del relé, para su electroimán.":
    "Arduinomanta 5 V-ta relepa VCC pinninman apan, electroimanninpaq.",
  "Sus tres pines miran al Arduino; la bornera verde, hacia la bomba y las pilas.":
    "Kimsa pinninmi Arduinota qawan; qumir borneranñataq bombata, pilakunatawan qawan.",
  "Portapilas de 6 V": "6 V portapila",
  "Cuatro pilas AA solo para la bomba. Su cable rojo va al borne COM del relé.":
    "Tawa AA pila, bombapaqlla. Puka cablenmi relepa COM bornenman rin.",
  "Bomba en su vaso de agua": "Bomba, unu vasonpi",
  "Su cable rojo va al borne NO del relé; el negro, al negativo de las pilas.":
    "Puka cablenmi relepa NO bornenman rin; yanañataq pilakunapa negativonman.",
  "Resistencia de 10 kΩ": "10 kΩ resistencia",
  "Une la salida del botón con GND: es la resistencia pull-down.":
    "Botonpa lluqsinanta GND-wan tinkichin: pull-down resistenciam.",
  "Trae los 5 V del Arduino hasta una pata del botón.":
    "Arduinopa 5 V-ninta botonpa huk chakinkama apamun.",
  "Conecta el otro extremo de la resistencia con GND.":
    "Resistenciapa huk puntanta GND-wan tinkichin.",
  "Una perilla en A0 y un LED en el pin 9":
    "A0-pi huk muyuchina, 9 pinpi huk LED",
  "La perilla entrega un voltaje a A0 y el programa lo usa para regular el LED del pin 9.":
    "Muyuchinam A0-man voltajeta qun; programañataq chaywan 9 pinpi LED-ta allichan.",
  "Cable verde": "Qumir cable",
  "Sale del pin 9, que puede hacer PWM, y va hacia la resistencia del LED.":
    "PWM ruway atiq 9 pinmanta lluqsin, LED-pa resistencianmanmi rin.",
  "Cable negro del LED": "LED-pa yana cablen",
  "Une GND con la pata corta del LED.":
    "GND-ta LED-pa uchuy chakinwan tinkichin.",
  "Protege al LED: va entre el cable verde y el LED.":
    "LED-ta amachan: qumir cablepa, LED-pa chawpinpim rin.",
  "Su brillo lo decide el programa según la lectura de la perilla.":
    "Hayka kanchanantam programa akllan, muyuchinapa tupusqanman hina.",
  "Sus tres patas entran en tres columnas distintas de la protoboard.":
    "Kimsan chakinmi protoboardpa kimsa hukniray columnankunaman yaykun.",
  "Lleva 5 V a una pata del extremo del potenciómetro.":
    "Potenciometropa patanpi huk chakiman 5 V-ta apan.",
  "Une la pata del centro con la entrada analógica A0.":
    "Chawpi chakita A0 analogico yaykunawan tinkichin.",
  "Cable negro de la perilla": "Muyuchinapa yana cablen",
  "Conecta la otra pata del extremo con GND. Un cable solo une dos puntos: lleva la electricidad de un lado al otro.":
    "Patanpi huk chakita GND-wan tinkichin. Cableqa iskay puntollatam tinkichin: electricidadta huk ladomanta huk ladoman apan.",
};

export default dict;
