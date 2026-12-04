// Módulo "Lo digital": señales digitales, compuertas lógicas y el microcontrolador.
const dict: Record<string, string> = {
  "Lo digital": "Digital nisqa",

  // Señales digitales
  "Señales digitales": "Digital señalkuna",
  "Ceros y unos": "0-kunawan 1-kuna",
  "Dentro de un chip no importa el voltaje exacto: solo si es bajo o alto, 0 o 1. Con muchos ceros y unos se escribe cualquier número, texto o imagen.":
    "Chip ukupiqa manam voltajepa chiqap tupunchu qawakun: uraychu icha hanaychu, 0 utaq 1, chayllam. Achka 0-kunawan 1-kunawanmi ima yupaypas, qillqapas, rikchaypas qillqakun.",
  "Mueve el voltaje para ver cuándo se lee 0 o 1. Luego toca los bits para formar números.":
    "Voltajeta kuyuchiy, haykapi 0 utaq 1 qawakusqanta rikunaykipaq. Chaymanta bitkunata llamiy, yupaykunata ruwanaykipaq.",
  "Bajo es 0, alto es 1: solo dos estados":
    "Uray 0-mi, hanay 1-mi: iskay kayllam kan",
  "Un bit es un 0 o un 1; ocho bits forman un byte":
    "Huk bitqa 0 utaq 1-mi; pusaq bitmi huk byte-ta ruwan",
  "Con 4 bits se cuentan 16 valores: del 0 al 15":
    "4 bitwanmi 16 chanin yupakun: 0-manta 15-kama",
  "Sube el voltaje hasta que el chip lea un 1.":
    "Voltajeta wichachiy, chip 1-ta qawanankama.",
  "Ahora déjalo en la zona indefinida, donde no es ni 0 ni 1.":
    "Kunanqa mana riqsisqa chawpipi saqiy, mana 0 mana 1 kasqanpi.",
  "Escribe el número 5 con los cuatro bits.": "Tawa bitwan 5 yupayta qillqay.",
  "Toca los bits para encenderlos.": "Bitkunata llamiy kanchachinaykipaq.",
  "Escribe el número 10.": "10 yupayta qillqay.",
  "Nivel bajo (0)": "Uray nivel (0)",
  "En un sistema de 5 V, cualquier voltaje por debajo de 1,5 V se lee como 0.":
    "5 V-wan llamkaq sistemapiqa, 1,5 V-manta uray voltajeqa 0 hinam qawakun.",
  "Nivel alto (1)": "Hanay nivel (1)",
  "Cualquier voltaje por encima de 3 V se lee como 1.":
    "3 V-manta hanay voltajeqa 1 hinam qawakun.",
  Bit: "Bit",
  "La unidad mínima de información: un solo 0 o 1. Cada bit vale el doble que el de su derecha.":
    "Willakuypa aswan uchuy tupunmi: huk 0 utaq huk 1 sapallan. Sapa bitmi alliq lawninpi kaqpa iskay kutinta chanin.",
  "Analógico y digital": "Analogicowan digitalwan",
  "Una señal analógica puede tomar cualquier valor, como el volumen de una perilla. Una señal digital solo tiene dos: bajo o alto.":
    "Analogico señalqa ima chanintapas hapinmanmi, muyuchinapa volumennin hina. Digital señalñataqmi iskayllata hapin: uray utaq hanay.",
  "La ventaja es la resistencia al ruido. Si un cable de 5 V llega con 4,6 V por una interferencia, sigue siendo un 1 sin ninguna duda.":
    "Allinninqa ruidowan mana pantasqanmi. 5 V-niyuq cable interferenciarayku 4,6 V-wan chayaptinpas, mana iskayrayaspam 1 kachkallan.",
  "Contar con dos dedos": "Iskay rukanallawan yupay",
  "Nosotros contamos en decimal: cada posición vale diez veces la anterior (1, 10, 100…). En binario, cada posición vale el doble: 1, 2, 4, 8…":
    "Ñuqanchikqa decimalpim yupanchik: sapa kitim ñawpaqninpa chunka kutinta chanin (1, 10, 100…). Binariopiñataqmi sapa kiti iskay kutita chanin: 1, 2, 4, 8…",
  "El número 0101 es 4 + 1 = 5. El 1010 es 8 + 2 = 10. Con 4 bits llegas hasta 15; con 8 bits, hasta 255.":
    "0101 yupayqa 4 + 1 = 5-mi. 1010-ñataqmi 8 + 2 = 10. 4 bitwanmi 15-kama chayanki; 8 bitwanñataq 255-kama.",
  "De vuelta a la placa": "Placaman kutispa",
  "Las pistas de la placa madre llevan justamente esto: millones de ceros y unos por segundo entre el procesador, la memoria y los demás chips.":
    "Placa madrepa pistankunam kaytapuni apanku: sapa segundopi millonnintin 0-kunata 1-kunata, procesadorman, memoriaman, huk chipkunamanpas.",
  "Y cada bit que guarda la RAM es, en el fondo, un condensador diminuto cargado o descargado.":
    "RAM-pa waqaychasqan sapa bitpas, chiqaptaqa, huk uchuychalla condensadormi, cargasqa utaq mana cargasqa.",
  "¿Cuántos valores puede tener un bit?":
    "¿Hayka chanintataq huk bit hapinman?",
  Dos: "Iskay",
  Ocho: "Pusaq",
  Diez: "Chunka",
  "Un bit solo puede ser 0 o 1.": "Huk bitqa 0 utaq 1-llam kanman.",
  "¿Qué número decimal es 0110 en binario?":
    "¿Binariopi 0110-qa ima decimal yupaytaq?",
  "Los bits encendidos valen 4 y 2: 4 + 2 = 6.":
    "Kanchachkaq bitkunam 4-ta 2-ta chaninku: 4 + 2 = 6.",
  "¿Por qué las señales digitales resisten mejor el ruido?":
    "¿Imaraykutaq digital señalkuna ruidowan mana pantankuchu?",
  "Porque usan más voltaje": "Aswan voltajeta llamkachisqankurayku",
  "Porque solo importa si el nivel es alto o bajo, no el valor exacto":
    "Nivel hanaychu uraychu kasqallan qawakusqanrayku, manam chiqap chaninchu",
  "Porque viajan más lento": "Aswan allillamanta purisqankurayku",
  "Una pequeña variación no cambia la lectura: 4,6 V sigue siendo un 1.":
    "Uchuy tikraymi qawasqata mana tikranchu: 4,6 V-qa 1-llam kachkan.",

  // Compuertas lógicas
  "Compuertas lógicas": "Logica punkukuna",
  "Y, O, NO": "Y, O, NO",
  "Una compuerta lógica toma uno o dos bits y entrega otro, según una regla simple. Combinando millones de ellas, un chip puede sumar, comparar y decidir.":
    "Logica punkuqa huk utaq iskay bitta chaskispam huk bitta qun, mana sasa kamachiyman hina. Millonnintin punkukunata huñuspam chipqa yapayta, tupachiyta, akllaytapas atin.",
  "Elige una compuerta y cambia las entradas A y B. La tabla muestra todas las combinaciones.":
    "Huk punkuta akllay, A hinaspa B yaykunakunata tikray. Tablam llapan huñunakuykunata qawachin.",
  "Y: las dos entradas deben ser 1": "AND: iskaynin yaykunam 1 kanan",
  "O: basta con que una sea 1": "OR: huklla 1 kaptinpas allinmi",
  "NO: invierte la entrada": "NOT: yaykunata tikran",
  "Con la compuerta Y, consigue un 1 en la salida.":
    "AND punkuwan, lluqsinapi 1-ta tariy.",
  "Con la compuerta O, enciende la salida usando una sola entrada.":
    "OR punkuwan, huk yaykunallawan lluqsinata kanchachiy.",
  "Con la compuerta NO, consigue un 1 en la salida.":
    "NOT punkuwan, lluqsinapi 1-ta tariy.",
  "Con XOR, pon las dos entradas en 1 y mira qué pasa con la salida.":
    "XOR-wan, iskaynin yaykunata 1-pi churay, lluqsinawan ima pasasqanta qaway.",
  "Salida 1 solo si todas las entradas son 1. Como dos interruptores en serie.":
    "Lluqsinaqa 1-mi, llapan yaykuna 1 kaptillan. Seriepi iskay interruptor hinam.",
  "Salida 1 si al menos una entrada es 1. Como dos interruptores en paralelo.":
    "Lluqsinaqa 1-mi, huk yaykunallapas 1 kaptin. Paralelopi iskay interruptor hinam.",
  "Una sola entrada. La salida es siempre lo contrario.":
    "Huk yaykunallam. Lluqsinaqa sapa kutim tikrasqa.",
  "Salida 1 cuando las entradas son distintas. Es la base de los circuitos que suman.":
    "Lluqsinaqa 1-mi, yaykunakuna mana kikin kaptin. Yapaq circuitokunapa sapinmi.",
  "Decisiones simples": "Mana sasa akllaykuna",
  "Una alarma que suena si la puerta está abierta Y el sistema está activado es una compuerta Y. Una luz que se enciende con el interruptor de arriba O el de abajo es una compuerta O.":
    "Punku kichasqa kaptin, sistemapas hapisqa kaptin (iskaynin) waqaq alarmaqa AND punkum. Hanay interruptorwan utaq uray interruptorwan kanchaq kanchayqa OR punkum.",
  "Cada compuerta se describe con una tabla de verdad: la lista de todas las combinaciones de entradas y la salida de cada una.":
    "Sapa punkum chiqap tablawan willakun: yaykunakunapa llapan huñunakuyninpa listan, sapakamapa lluqsinantin.",
  "Hechas con transistores": "Transistorkunawan ruwasqa",
  "Una compuerta no es magia: son unos pocos transistores usados como interruptores. Dos en serie hacen una Y; dos en paralelo, una O.":
    "Punkuqa manam magiachu: interruptor hina llamkaq pisi transistorkunallam. Seriepi iskaymi huk Y-ta ruwan; paralelopi iskayñataq huk O-ta.",
  "Ya conoces esas dos palabras: son las mismas conexiones que viste con los focos.":
    "Chay iskay simitaqa riqsinkiñam: focokunawan qawasqayki kikin tinkiykunam.",
  "De compuertas a computadoras": "Punkukunamanta computadorakunaman",
  "Con una XOR y una Y se puede sumar dos bits. Encadenando sumadores se suman números grandes; con más compuertas se compara, se guarda y se decide.":
    "Huk XOR-wan huk Y-wanmi iskay bitta yapayta atikun. Yapaqkunata qatinachispam hatun yupaykuna yapakun; aswan punkukunawanñataqmi tupachikun, waqaychakun, akllakun.",
  "Un procesador es eso: miles de millones de compuertas organizadas para seguir instrucciones.":
    "Procesadorqa chaymi: kamachiykunata ruwanapaq allichasqa waranqa millonnintin punkukuna.",
  "En una compuerta Y, la salida es 1 cuando…":
    "AND punkupi lluqsinaqa 1-mi kan…",
  "Alguna entrada es 1": "Mayqin yaykunapas 1 kaptin",
  "Todas las entradas son 1": "Llapan yaykuna 1 kaptin",
  "Ninguna entrada es 1": "Mana mayqin yaykunapas 1 kaptin",
  "La Y necesita que las dos entradas sean 1 al mismo tiempo.":
    "AND punkuqa iskaynin yaykuna kuska 1 kanantam munan.",
  "Si a una compuerta NO le entra un 1, sale…":
    "NOT punkuman 1 yaykuptinqa, lluqsin…",
  Depende: "Imayna kasqanman hina",
  "La NO siempre invierte: 1 se vuelve 0 y 0 se vuelve 1.":
    "NOT punkuqa sapa kutim tikran: 1-mi 0-man tikrakun, 0-ñataq 1-man.",
  "¿Qué diferencia a la XOR de la O?": "¿Imapitaq XOR-qa O-manta hukniray?",
  "La XOR da 0 cuando las dos entradas son 1":
    "Iskaynin yaykuna 1 kaptinmi XOR-qa 0-ta qun",
  "La XOR tiene una sola entrada": "XOR-qa huk yaykunallayuqmi",
  "No hay diferencia": "Kikillanmi",
  "La O da 1 con las dos entradas en 1. La XOR solo da 1 si son distintas.":
    "Iskaynin yaykuna 1 kaptinmi O-qa 1-ta qun. XOR-ñataqmi mana kikin kaptillanku 1-ta qun.",

  // El microcontrolador
  "El microcontrolador": "Microcontrolador",
  "Una computadora en un chip": "Huk chipllapi computadora",
  "Un microcontrolador junta procesador, memoria y conexiones en un solo chip barato. No sirve para navegar por internet, pero es perfecto para repetir una tarea: leer, decidir y actuar.":
    "Microcontroladorqa procesadorta, memoriata, tinkinakunatapas huk barato chipllapi huñun. Internetpi purinapaqqa manam allinchu, ichaqa huk llamkayta kutipanapaqmi ancha allin: qaway, akllay, ruway.",
  "Cambia la temperatura y el límite del programa. Mira cómo el chip repite sus tres pasos.":
    "Temperaturata hinaspa programapa limitenta tikray. Qaway imaynatam chip kimsa ruwayninta kutipan.",
  "Procesador, memoria y pines en un solo chip":
    "Procesador, memoria, pinkunapas huk chipllapi",
  "Entradas para sentir, salidas para actuar":
    "Yaykunakuna musyanapaq, lluqsinakuna ruwanapaq",
  "Un programa que se repite sin parar": "Mana sayaspa kutipakuq programa",
  "Sube la temperatura hasta que el ventilador arranque.":
    "Temperaturata wichachiy, ventilador qallarinankama.",
  "Consigue que el ventilador esté apagado con más de 30 °C. Tendrás que cambiar el programa.":
    "30 °C-manta aswanwan ventilador wañusqa kananta ruway. Programatam tikranayki kanqa.",
  "Pon el límite en 35 °C o más y haz que arranque igual.":
    "Limiteta 35 °C-pi utaq aswanpi churay, hinaspa chaywanpas qallarichiy.",
  Entrada: "Yaykuna",
  "Un sensor, un botón, una perilla: todo lo que le da información al chip.":
    "Huk sensor, huk boton, huk muyuchina: chipman willakuyta quq llapanmi.",
  Programa: "Programa",
  "Las instrucciones guardadas en la memoria del chip. Decide qué hacer con lo que lee.":
    "Chippa memorianpi waqaychasqa kamachiykuna. Qawasqanwan ima ruwanantam akllan.",
  Salida: "Lluqsina",
  "Un LED, un motor, un zumbador: todo lo que el chip puede encender o mover.":
    "Huk LED, huk motor, huk zumbador: chippa kanchachiy utaq kuyuchiy atisqan llapanmi.",
  "La placa madre, en miniatura": "Placa madre, uchuychallapi",
  "En la primera lección viste procesador, memoria y conectores repartidos por una placa grande. Un microcontrolador mete versiones pequeñas de todo eso dentro de un solo chip.":
    "Ñawpaq kaq yachanapim procesadorta, memoriata, conectorkunatapas hatun placapi chiqisqata qawarqanki. Microcontroladorqa chay llapanpa uchuychankunatam huk chiplla ukuman churan.",
  "Es mucho menos potente: el de un Arduino Uno tiene 2 KB de memoria RAM, millones de veces menos que una computadora. Pero cuesta muy poco y gasta poquísima energía.":
    "Aswan pisi kallpayuqmi: Arduino Unopa microcontroladorninqa 2 KB RAM memoriallayuqmi, computadoramanta millonnintin kuti aswan pisi. Ichaqa ancha pisillatam chanin, ancha pisi kallpallatataqmi gastan.",
  "Leer, decidir, actuar": "Qaway, akllay, ruway",
  "Casi todos los programas de un microcontrolador hacen lo mismo en bucle: leen sus entradas, deciden según las reglas del programa y escriben sus salidas. Y lo repiten miles de veces por segundo.":
    "Microcontroladorpa yaqa llapan programankunam kikillanta muyupi ruwanku: yaykunankuta qawanku, programapa kamachiyninman hina akllanku, lluqsinankuman kachanku. Chaytam sapa segundopi waranqa-waranqa kutita kutipanku.",
  "Lo importante: el comportamiento está en el programa, no en los cables. Cambias un número y el mismo circuito se comporta distinto.":
    "Aswan allin yachanaqa: imayna ruwasqanqa programapim kachkan, manam cablekunapichu. Huk yupayta tikranki, hinaptinmi kikin circuito huk hinata ruwan.",
  "Están en todas partes": "Maypipas kachkankum",
  "Un microondas, un control remoto, una lavadora, el teclado de la computadora: todos llevan un microcontrolador. Un auto moderno tiene decenas.":
    "Microondas, control remoto, lavadora, computadorapa teclado: llapankum huk microcontroladoryuq. Kunan tiempo carroqa chunka-chunkantinyuqmi.",
  "Arduino es una placa que hace fácil usar uno. Es lo que viene en el siguiente módulo.":
    "Arduinoqa microcontroladorta mana sasallata llamkachinapaq placam. Chaymi qatiq modulopi hamun.",
  "¿Qué tiene un microcontrolador dentro de un solo chip?":
    "¿Imatataq microcontrolador huk chiplla ukupi hapin?",
  "Solo un procesador": "Huk procesadorllata",
  "Procesador, memoria y pines de entrada y salida":
    "Procesadorta, memoriata, yaykuna lluqsina pinkunatapas",
  "Solo memoria": "Memoriallata",
  "Esa es su gracia: todo lo necesario para funcionar está en un único chip.":
    "Chaymi allin kaynin: llamkananpaq llapan necesitasqanmi huk chipllapi kachkan.",
  "¿Qué hace normalmente el programa de un microcontrolador?":
    "¿Imatataq microcontroladorpa programan yaqa sapa kuti ruwan?",
  "Se ejecuta una vez y se apaga": "Huk kutillata ruwaspa wañun",
  "Repite sin parar: leer, decidir, actuar":
    "Mana sayaspa kutipan: qaway, akllay, ruway",
  "Espera a que lo conecten a internet": "Internetman tinkinankuta suyan",
  "El programa corre en un bucle infinito mientras el chip tenga energía.":
    "Programaqa mana tukukuq muyupim purin, chip kallpayuq kanankama.",
  "Si quieres que el ventilador arranque a otra temperatura, cambias…":
    "Ventilador huk temperaturapi qallarinanta munaspaqa, tikranki…",
  "El ventilador": "Ventiladorta",
  "El sensor": "Sensorta",
  "Un número en el programa": "Programapi huk yupayta",
  "El comportamiento vive en el programa. El circuito queda igual.":
    "Imayna ruwasqanqa programapim kawsan. Circuitoqa kikillanmi qipan.",
};

export default dict;
