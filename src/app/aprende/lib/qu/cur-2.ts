// Módulo "Componentes": resistencias, condensadores, diodos y LEDs, transistores.
const dict: Record<string, string> = {
  Componentes: "Piezakuna",

  // Resistencias
  Resistencias: "Resistenciakuna",
  "El código de colores": "Llimpikunapa codigon",
  "Las resistencias son tan pequeñas que no cabe un número impreso. Por eso llevan bandas de colores que dicen cuántos ohmios tienen. En esta lección aprendes a leerlas.":
    "Resistenciakunaqa ancha uchuychallam, chaymi yupayqa mana qillqasqachu kan. Chayraykum llimpiyuq siqikunata apan, chaykunam hayka ohmio kasqanta willan. Kay yachanapim chaykunata ñawinchayta yachakunki.",
  "Elige una banda y cámbiale el color. Mira cómo cambia el valor de la resistencia.":
    "Huk siqita akllaspa llimpinta tikray. Resistenciapa chanin imayna tikrakusqanta qaway.",
  "Dos cifras, un multiplicador y una tolerancia":
    "Iskay yupay, huk miraq, huk tolerancia",
  "Diez colores, del negro (0) al blanco (9)":
    "Chunka llimpi, yanamanta (0) yuraqkama (9)",
  "Dorado significa ±5 %: el valor real varía un poco":
    "Quri llimpiqa ±5 % ninanmi: chiqap chaninqa pisillatam tikrakun",
  "Arma una resistencia de 220 Ω: rojo, rojo, marrón.":
    "220 Ω-niyuq resistenciata ruway: puka, puka, chumpi.",
  "Cambia los colores de las bandas.": "Siqikunapa llimpinta tikray.",
  "Ahora arma una de 10 kΩ (10 000 Ω).":
    "Kunanñataq 10 kΩ-niyuqta (10 000 Ω) ruway.",
  "Arma una de 4,7 kΩ con tolerancia del 1 %.":
    "4,7 kΩ-niyuqta ruway, 1 % toleranciayuqta.",
  "Bandas 1 y 2": "1 hinaspa 2 siqikuna",
  "Las dos primeras cifras del valor. Rojo y rojo son 2 y 2: veintidós.":
    "Chaninpa ñawpaq iskay yupayninkuna. Puka hinaspa pukaqa 2 hinaspa 2-mi: iskay chunka iskayniyuq.",
  "Banda 3: multiplicador": "3 siqi: miraq",
  "Cuántos ceros se agregan. Marrón agrega uno: 22 pasa a ser 220 Ω.":
    "Hayka cero yapakusqanta nin. Chumpiqa hukta yapan: 22-qa 220 Ω-man tikrakun.",
  "Banda 4: tolerancia": "4 siqi: tolerancia",
  "Cuánto puede alejarse el valor real del marcado. Va separada de las otras tres.":
    "Chiqap chanin qillqasqa chaninmanta haykata karunchakuyta atisqanta nin. Huk kimsa siqikunamanta rakisqam kachkan.",
  "Cómo se lee": "Imaynatam ñawinchana",
  "Pon la resistencia con la banda separada a la derecha. Las dos primeras bandas son cifras; la tercera dice cuántos ceros agregar.":
    "Resistenciata churay, rakisqa siqi alliq lawman kananpaq. Ñawpaq iskay siqikunaqa yupaykunam; kimsa kaqñataqmi hayka cero yapanata nin.",
  "Ejemplo: marrón (1), negro (0), rojo (dos ceros) = 1000 Ω, que también se escribe 1 kΩ.":
    "Qawarichiy: chumpi (1), yana (0), puka (iskay cero) = 1000 Ω, chaytaqa 1 kΩ nispapas qillqanchikmi.",
  "Los colores": "Llimpikuna",
  "Negro 0, marrón 1, rojo 2, naranja 3, amarillo 4, verde 5, azul 6, violeta 7, gris 8 y blanco 9. Del rojo al violeta siguen el orden del arcoíris, lo que ayuda a recordarlos.":
    "Yana 0, chumpi 1, puka 2, naranja 3, qillu 4, qumir 5, anqas 6, kulli 7, uqi 8, yuraq 9. Pukamanta kullikamaqa chirapapa llimpinkuna hinam qatinakun, chaymi yuyariyta yanapan.",
  "Tolerancia y valores comerciales": "Tolerancia hinaspa rantina chaninkuna",
  "Ninguna resistencia es exacta. La última banda dice cuánto puede variar: dorado ±5 %, marrón ±1 %. Una de 220 Ω con ±5 % puede medir entre 209 y 231 Ω.":
    "Manam mayqin resistenciapas chiqap-chiqapchu. Qipa siqim haykata tikrakuyta atisqanta nin: quri llimpi ±5 %, chumpi ±1 %. 220 Ω-niyuq ±5 %-wanqa 209 Ω-manta 231 Ω-kamam tupukunman.",
  "Por eso no se fabrican todos los valores, sino una serie escalonada: 100, 220, 330, 470, 1 k, 2,2 k, 4,7 k, 10 k… Son los mismos números que ya usaste en los simuladores.":
    "Chayraykum mana llapa chaninkunatachu ruwanku, aswanmi akllasqa yupaykunallata: 100, 220, 330, 470, 1 k, 2,2 k, 4,7 k, 10 k… Chaykunaqa simuladorkunapi ña llamkachisqayki yupaykunallataqmi.",
  "¿Qué valor tiene una resistencia marrón, negro, rojo?":
    "¿Chumpi, yana, puka resistenciaqa ima chaninniyuqtaq?",
  "1000 Ω (1 kΩ)": "1000 Ω (1 kΩ)",
  "Marrón es 1, negro es 0 y rojo agrega dos ceros: 1000 Ω.":
    "Chumpiqa 1-mi, yanaqa 0-mi, pukañataqmi iskay cerota yapan: 1000 Ω.",
  "¿Qué indica la banda dorada?": "¿Quri llimpi siqiqa imatataq willan?",
  "Que la resistencia es de oro": "Resistencia qurimanta kasqanta",
  "Una tolerancia de ±5 %": "±5 % toleranciata",
  "Que soporta más potencia": "Aswan potenciata aguantasqanta",
  "La última banda es la tolerancia. Dorado significa que el valor real puede variar hasta un 5 %.":
    "Qipa siqiqa toleranciam. Quri llimpiqa chiqap chanin 5 %-kama tikrakuyta atisqantam nin.",
  "¿Qué colores tiene una resistencia de 470 Ω?":
    "¿470 Ω-niyuq resistenciaqa ima llimpikunayuqtaq?",
  "Amarillo, violeta, marrón": "Qillu, kulli, chumpi",
  "Amarillo, violeta, negro": "Qillu, kulli, yana",
  "Verde, azul, marrón": "Qumir, anqas, chumpi",
  "Amarillo es 4, violeta es 7 y marrón agrega un cero: 470 Ω.":
    "Qilluqa 4-mi, kulliqa 7-mi, chumpiñataqmi huk cerota yapan: 470 Ω.",

  // Condensadores
  Condensadores: "Condensadorkuna",
  "Pequeños depósitos de energía": "Kallpa waqaychaq uchuy churanakuna",
  "Un condensador guarda un poco de energía eléctrica y la devuelve cuando hace falta. Aquí vas a cargar y descargar uno, y a ver por qué no lo hace de golpe.":
    "Condensadorqa pisi electricidad kallpata waqaychan, hinaspa necesitakuptin kutichin. Kaypim hukta huntachinki, chusaqyachinki, hinaspa imarayku mana qunqayllamantachu chayta ruwasqanta qawanki.",
  "Pulsa Cargar y mira la curva. Luego cambia la resistencia o el condensador y repite.":
    "Huntachiy nisqata ñitispa curvata qaway. Chaymanta resistenciata utaq condensadorta tikraspa kutipay.",
  "Se carga rápido al inicio y cada vez más lento":
    "Qallariypiqa utqayllam huntakun, chaymantañataq aswan allillamanta",
  "τ = R × C: el tiempo que tarda en llegar al 63 %":
    "τ = R × C: 63 %-man chayananpaq tiempo",
  "En la placa madre, suavizan el voltaje del procesador":
    "Placa madrepiqa procesadorpa voltajentam llampuyachinku",
  "Carga el condensador hasta que llegue a 9 V.":
    "Condensadorta huntachiy, 9 V-man chayanankama.",
  "Ahora descárgalo por completo.": "Kunanñataq llapanta chusaqyachiy.",
  "Combina resistencia y condensador para que τ sea exactamente 1 segundo.":
    "Resistenciata condensadortawan akllay, τ chiqap 1 segundo kananpaq.",
  Condensador: "Condensador",
  "Dos placas de metal separadas por un aislante. Su capacidad se mide en faradios (F); lo normal son microfaradios (µF).":
    "Iskay metal placakuna, aislantewan rakisqa. Capacidadnintaqa faradiokunapim (F) tupunchik; yaqa sapa kutim microfaradiokunapi (µF).",
  Resistencia: "Resistencia",
  "Limita la corriente de carga. Mientras más grande, más lento se llena el condensador.":
    "Huntachiq corrientetam harkan. Aswan hatun kaptinqa, condensadorqa aswan allillamantam huntakun.",
  Interruptor: "Interruptor",
  "En Cargar conecta la batería. En Descargar la quita y deja que el condensador se vacíe por la resistencia.":
    "Huntachiy nisqapiqa bateriatam tinkichin. Chusaqyachiy nisqapiñataqmi bateriata hurqun, hinaspa condensadorta resistencianta chusaqyananpaq saqin.",
  "Un balde con una manguera": "Huk balde, huk manguerayuq",
  "Piensa en un balde que se llena con una manguera. El condensador es el balde, la capacidad es su tamaño y la resistencia es qué tan angosta es la manguera.":
    "Manguerawan huntakuq baldepi yuyaymanay. Condensadorqa baldem, capacidadqa sayayninmi, resistenciañataqmi manguerapa kichki kayninmi.",
  "Al principio el balde está vacío y el agua entra con fuerza. A medida que se llena, la diferencia de presión baja y entra cada vez más despacio. Por eso la curva sube rápido y luego se aplana.":
    "Qallariypiqa baldeqa chusaqmi, yakuñataqmi kallpawan yaykun. Huntakusqanman hinam tanqaq kallpa pisiyan, yakupas aswan allillamantañam yaykun. Chayraykum curvaqa utqaylla wichan, chaymantañataq pampayan.",
  "La constante de tiempo": "Tiempo constante",
  "El producto τ = R × C da un tiempo en segundos. En un τ el condensador llega al 63 % de la carga; en unos cinco τ está prácticamente lleno.":
    "τ = R × C mirachisqaqa segundokunapi tiempotam qun. Huk τ-pim condensadorqa 63 %-kama huntakun; yaqa pichqa τ-piñataqmi yaqa llapan huntaña kachkan.",
  "Con 1 kΩ y 1000 µF, τ = 1 segundo. Con 10 kΩ y el mismo condensador, 10 segundos.":
    "1 kΩ-wan 1000 µF-wanqa, τ = 1 segundo. 10 kΩ-wan chay kikin condensadorwanqa, 10 segundo.",
  "¿Para qué sirven?": "¿Imapaqtaq allin?",
  "Suavizan el voltaje: cuando el procesador pide corriente de golpe, los condensadores cercanos se la dan al instante. Son los cilindros que viste junto a los VRM en la placa madre.":
    "Voltajetam llampuyachinku: procesador qunqayllamanta corrienteta mañakuptin, hichpanpi kaq condensadorkunam chaylla qunku. Chaykunaqa placa madrepi VRM-kunapa waqtanpi qawasqayki cilindrokunam.",
  "También sirven para medir tiempos y para filtrar ruido. Ojo: los electrolíticos tienen polaridad, con una pata positiva y otra negativa, y no deben conectarse al revés.":
    "Tiempota tupunapaqpas, ruidota suysunapaqpas allinmi. ¡Paqtataq!: electroliticokunaqa polaridadniyuqmi, huk chakin positivo, hukñataq negativo, chaymi mana tikrasqataqa tinkichinachu.",
  "¿Qué hace un condensador?": "¿Condensadorqa imatataq ruwan?",
  "Guarda energía y la devuelve": "Kallpata waqaychaspa kutichin",
  "Frena la corriente": "Corrienteta harkan",
  "Convierte corriente en luz": "Corrienteta kanchayman tikran",
  "Almacena carga eléctrica entre sus placas y la entrega cuando el circuito la necesita.":
    "Placankunapa chawpinpim electricidad cargata waqaychan, hinaspa circuito necesitaptin qun.",
  "Si aumentas la resistencia, el condensador se carga…":
    "Resistenciata yapaptiykiqa, condensadorqa huntakun…",
  "Más rápido": "Aswan utqaylla",
  "Más lento": "Aswan allillamanta",
  Igual: "Kikillan",
  "τ = R × C. Más resistencia significa menos corriente y, por tanto, más tiempo.":
    "τ = R × C. Aswan resistencia kaptinqa aswan pisi corrientem kan, chaymi aswan tiempota suyana.",
  "Después de un tiempo τ, ¿cuánta carga tiene?":
    "Huk τ tiempo pasaptin, ¿hayka cargayuqtaq?",
  "El 100 %": "100 %",
  "Alrededor del 63 %": "Yaqa 63 %",
  "El 10 %": "10 %",
  "En una constante de tiempo llega al 63 %. Hacen falta unas cinco para considerarlo lleno.":
    "Huk tiempo constantepim 63 %-man chayan. Huntasqaña ninapaqqa yaqa pichqam necesitakun.",

  // Diodos y LEDs
  "Diodos y LEDs": "Diodokuna hinaspa LED-kuna",
  "Calles de un solo sentido": "Huk lawllaman riq ñankuna",
  "Un diodo deja pasar la corriente en un solo sentido. Un LED es un diodo que, además, emite luz. Aquí vas a darle la vuelta a uno y a ver qué voltaje necesita cada color.":
    "Diodoqa corrienteta huk lawllamanmi pasachin. LED-qa huk diodom, chaymantapas kanchantaqmi. Kaypim hukta tikranki, hinaspa sapa llimpi ima voltajeta necesitasqanta qawanki.",
  "Dale la vuelta al diodo, cambia de tipo y sube el voltaje para ver cuándo empieza a conducir.":
    "Diodota tikray, huk clasemanpas tikray, hinaspa voltajeta wichachiy, haykapi corrienteta pasachiyta qallarisqanta qawanaykipaq.",
  "La corriente solo pasa de ánodo a cátodo":
    "Corrienteqa anodomanta catodollamanmi pasan",
  "Un diodo de silicio se queda con unos 0,7 V":
    "Silicio diodoqa yaqa 0,7 V-wanmi qipan",
  "Cada color de LED necesita un voltaje distinto":
    "Sapa llimpi LED-mi huk niraq voltajeta necesitan",
  "Dale la vuelta al diodo con al menos 3 V y comprueba que la corriente se corta.":
    "Diodota tikray, 3 V-wan utaq aswanwan, hinaspa corriente kuchukusqanta qaway.",
  "Ponlo al derecho y enciende un LED rojo.":
    "Allin lawman churaspa puka LED-ta kanchachiy.",
  "Enciende un LED azul. Vas a necesitar más voltaje que con el rojo.":
    "Anqas LED-ta kanchachiy. Pukawan kasqanmantapas aswan voltajetam necesitanki.",
  Diodo: "Diodo",
  "Tiene dos patas: ánodo (+) y cátodo (−). En el símbolo, la flecha apunta hacia donde puede ir la corriente.":
    "Iskay chakiyuqmi: anodo (+) hinaspa catodo (−). Simbolopiqa flecham corriente mayman riyta atisqanta qawachin.",
  LED: "LED",
  "Diodo que emite luz. La pata larga es el ánodo; el lado plano de la cápsula marca el cátodo.":
    "Kanchaq diodo. Suni chakinmi anodo; capsulapa pampa lawninmi catodota qawachin.",
  "Resistencia de 330 Ω": "330 Ω-niyuq resistencia",
  "Limita la corriente para que el diodo no se queme, como viste en la ley de Ohm.":
    "Corrientetam harkan, diodo mana rupananpaq, Ohm leypi qawasqaykiman hina.",
  "Una válvula para la corriente": "Corrientepaq huk valvula",
  "Un diodo se comporta como una válvula antirretorno: en un sentido deja pasar, en el otro bloquea. Por eso importa cómo lo conectas.":
    "Diodoqa mana kutichiq valvula hinam: huk lawmanqa pasachin, huk lawmanñataqmi harkan. Chayraykum imayna tinkichisqaykiqa ancha allin yachana.",
  "Para que conduzca hay que vencer un pequeño umbral, llamado voltaje directo. En un diodo de silicio son unos 0,7 V.":
    "Corrienteta pasachinanpaqqa huk uchuy umbraltam atipana, chaytam voltaje directo ninku. Silicio diodopiqa yaqa 0,7 V-mi.",
  "Los LEDs y sus colores": "LED-kuna llimpinkunapiwan",
  "En un LED, la energía que pierde la corriente al cruzar se convierte en luz. El color depende del material, y cada color tiene su voltaje: rojo unos 1,8 V, verde unos 2,1 V, azul y blanco unos 3 V.":
    "LED-piqa, corriente chimpaspa chinkachisqan kallpam kanchayman tikrakun. Llimpiqa imamanta ruwasqa kasqanmanta hinam, sapa llimpipas voltajeyuqmi: puka yaqa 1,8 V, qumir yaqa 2,1 V, anqaswan yuraqwan yaqa 3 V.",
  "Por eso un LED azul no enciende con dos pilas gastadas, y uno rojo sí.":
    "Chayraykum anqas LED-qa iskay tukusqa pilawan mana kanchanchu, pukañataqmi kanchan.",
  "¿Dónde se usan?": "¿Maypitaq llamkachinku?",
  "Los diodos protegen circuitos contra conexiones al revés y convierten la corriente alterna del enchufe en continua dentro de los cargadores.":
    "Diodokunaqa circuitokunatam tikrasqa tinkichiymanta waqaychanku, hinaspa cargadorkunapa ukunpim enchufepa corriente alternanta corriente continuaman tikranku.",
  "Los LEDs están en todas partes: indicadores, pantallas, focos. En la placa madre, los pequeños LEDs de diagnóstico son exactamente esto.":
    "LED-kunaqa maypipas kachkanmi: willaq kanchaykunapi, pantallakunapi, focokunapi. Placa madrepi uchuy diagnostico LED-kunapas kaykunallataqmi.",
  "¿Qué pasa si conectas un diodo al revés?":
    "¿Diodota tikrasqata tinkichiptiyki imataq pasan?",
  "Conduce el doble": "Iskay kutita pasachin",
  "No deja pasar corriente": "Corrienteta mana pasachinchu",
  "Se convierte en resistencia": "Resistenciaman tikrakun",
  "El diodo solo conduce de ánodo a cátodo. En sentido contrario bloquea.":
    "Diodoqa anodomanta catodollamanmi pasachin. Huk lawmanqa harkanmi.",
  "¿Qué pata de un LED es el positivo (ánodo)?":
    "¿LED-pa mayqin chakintaq positivo (anodo)?",
  "La más larga": "Aswan suni kaq",
  "La más corta": "Aswan taksa kaq",
  Cualquiera: "Mayqinpas",
  "La pata larga es el ánodo. El cátodo es la corta y coincide con el lado plano de la cápsula.":
    "Suni chakinmi anodo. Catodoqa taksa kaqmi, capsulapa pampa lawninpim kachkan.",
  "Con 2,5 V, ¿qué LED puede encender?":
    "2,5 V-wan, ¿mayqin LED-taq kanchayta atin?",
  "El azul (3 V)": "Anqas (3 V)",
  "El rojo (1,8 V)": "Puka (1,8 V)",
  Ninguno: "Manam mayqinpas",
  "El rojo necesita unos 1,8 V, así que 2,5 V alcanzan. El azul necesita unos 3 V.":
    "Pukaqa yaqa 1,8 V-tam necesitan, chaymi 2,5 V-qa aypan. Anqasñataqmi yaqa 3 V-ta necesitan.",

  // Transistores
  Transistores: "Transistorkuna",
  "Interruptores sin manos": "Mana makiwan llamisqa interruptorkuna",
  "Un transistor es un interruptor que se acciona con electricidad en lugar de con el dedo. Con una señal pequeña controla una corriente grande. Es la pieza con la que se construyen todos los chips.":
    "Transistorqa huk interruptormi, manam rukanawanchu aswanmi electricidadwan kuyuchina. Uchuy señalwanmi hatun corrienteta kamachin. Kay piezawanmi llapa chipkunata ruwanku.",
  "Sube la señal de control poco a poco y mira cuánta corriente llega al foco.":
    "Kamachiq señalta pisi-pisimanta wichachiy, hinaspa hayka corriente focoman chayasqanta qaway.",
  "Tres patas: base, colector y emisor": "Kimsa chaki: base, colector, emisor",
  "Una corriente pequeña controla una grande":
    "Uchuy corrientem hatun corrienteta kamachin",
  "Un procesador tiene miles de millones de transistores":
    "Huk procesadorqa waranqa-waranqa millon transistorniyuqmi",
  "Sube la señal hasta encender el foco al máximo.":
    "Señalta wichachiy, foco llapan kallpanwan kanchanankama.",
  "Déjalo a medias: entre 80 y 120 mA por el foco.":
    "Kuskanllapi saqiy: foconta 80 mA-manta 120 mA-kama.",
  "Encuentra una señal mayor que cero que todavía no encienda el foco.":
    "Ceromanta aswan hatun señalta tariy, focota manaraq kanchachiqta.",
  "Base (B)": "Base (B)",
  "La entrada de control. Necesita unos 0,7 V para empezar a abrir el transistor.":
    "Kamachiq yaykuna. Transistorta kichayta qallarinanpaqmi yaqa 0,7 V-ta necesitan.",
  "Colector (C) y emisor (E)": "Colector (C) hinaspa emisor (E)",
  "El camino de la corriente grande. Se abre o se cierra según lo que diga la base.":
    "Hatun corrientepa ñannin. Basepa nisqanman hinam kichakun utaq wichqakun.",
  "Resistencia de base": "Basepa resistencian",
  "Limita la corriente que entra por la base, para proteger el transistor y la señal que lo controla.":
    "Basenta yaykuq corrientetam harkan, transistorta kamachiq señaltawan waqaychananpaq.",
  Foco: "Foco",
  "La carga: pide hasta 200 mA, diez veces más de lo que puede dar un pin de Arduino.":
    "Carga: 200 mA-kamam mañakun, Arduinopa huk pinnin quy atisqanmanta chunka kuti aswanta.",
  "Un grifo eléctrico": "Electricidadpaq huk caño",
  "Imagina un grifo: con poca fuerza en la llave controlas un chorro grande. En el transistor, la llave es la base y el chorro va del colector al emisor.":
    "Huk cañopi yuyaymanay: llavepi pisi kallpallawanmi hatun yaku pawayta kamachinki. Transistorpiqa llaveqa basem, yakuñataqmi colectormanta emisorman rin.",
  "Sin señal en la base, el transistor está en corte: no pasa nada. Con suficiente señal, está en saturación: abierto del todo. En medio, deja pasar una corriente proporcional, unas 100 veces la de la base.":
    "Basepi señal mana kaptinqa, transistorqa cortepim kachkan: manam imapas pasanchu. Aypaq señal kaptinqa, saturacionpim kachkan: llapan kichasqa. Chawpipiñataqmi señalman hina corrienteta pasachin, basepa corrientenmanta yaqa 100 kuti aswanta.",
  "Para qué sirve": "Imapaqmi allin",
  "Un pin de Arduino entrega como mucho unos 20 mA. Un motor o una tira de LEDs piden mucho más. El transistor hace de intermediario: el pin controla la base y la corriente grande viene de la fuente.":
    "Arduinopa huk pinninqa yaqa 20 mA-llatam qun. Motor utaq LED-kunapa tiranqa aswan achkatam mañakun. Transistormi chawpipi yanapan: pinmi baseta kamachin, hatun corrienteñataqmi fuentemanta hamun.",
  "De uno a miles de millones": "Hukmanta waranqa-waranqa millonkama",
  "Si usas el transistor solo en sus dos extremos, apagado o encendido, tienes un 0 y un 1. Eso es la base de todo lo digital.":
    "Transistorta iskay puntallanpi llamkachiptiykiqa, wañusqa utaq hapisqa, huk 0-ta huk 1-ta tarinki. Chaymi llapa digital kaqpa tiqsin.",
  "Los chips usan un tipo llamado MOSFET, que se controla con voltaje en vez de corriente, pero la idea es la misma. El procesador de la primera lección tiene miles de millones.":
    "Chipkunaqa MOSFET sutiyuq clasetam llamkachinku, chaytaqa voltajewanmi kamachina, manam corrientewanchu, ichaqa yuyayqa kikillanmi. Ñawpaq kaq yachanapi procesadorqa waranqa-waranqa millontam hapin.",
  "¿Qué pata controla al transistor?":
    "¿Mayqin chakitaq transistorta kamachin?",
  "El colector": "Colector",
  "La base": "Base",
  "El emisor": "Emisor",
  "Una pequeña corriente en la base decide cuánta corriente pasa del colector al emisor.":
    "Basepi uchuy corrientem colectormanta emisorman hayka corriente pasananta kamachin.",
  "¿Por qué se usa un transistor para mover un motor con Arduino?":
    "¿Imaraykutaq Arduinowan motorta kuyuchinapaq transistorta llamkachinku?",
  "Porque el pin no puede dar tanta corriente":
    "Pin chayna achka corrienteta mana quyta atisqanrayku",
  "Porque el motor necesita más resistencia":
    "Motor aswan resistenciata necesitasqanrayku",
  "Para que el motor gire al revés": "Motor huk lawman muyunanpaq",
  "El pin controla la base con muy poca corriente y el transistor maneja la corriente grande del motor.":
    "Pinmi ancha pisi corrientewan baseta kamachin, transistorñataqmi motorpa hatun corriententa apan.",
  "Un transistor en saturación se comporta como…":
    "Saturacionpi kaq transistorqa kayna hinam…",
  "Un interruptor cerrado": "Wichqasqa interruptor",
  "Un interruptor abierto": "Kichasqa interruptor",
  "Una batería": "Huk bateria",
  "En saturación deja pasar toda la corriente que la carga pida, como un interruptor cerrado.":
    "Saturacionpiqa cargapa mañakusqan llapa corrientetam pasachin, wichqasqa interruptor hina.",
};

export default dict;
