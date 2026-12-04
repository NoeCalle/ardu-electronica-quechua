// Simuladores: transistor, señales y bits, compuertas, microcontrolador y Arduino Uno.
const dict: Record<string, string> = {
  "Sin señal en la base, el transistor está cerrado: no deja pasar corriente al foco.":
    "Basepi señal mana kaptinqa, transistorqa wichqasqam: manam corrienteta focoman pasachinchu.",
  "Hay señal, pero por debajo de 0,7 V la base no se abre. El transistor sigue en corte.":
    "Señalqa kanmi, ichaqa 0,7 V-manta urapiqa baseqa manam kichakunchu. Transistorqa wichqasqallaraqmi.",
  "Zona activa: cada miliamperio en la base deja pasar unos 100 por el foco. Así amplifica.":
    "Llamkachkanmi: basepi sapa miliamperiom yaqa 100-ta foconta pasachin. Chaynatam corrienteta hatunyachin.",
  "Saturación: el transistor está abierto del todo, como un interruptor cerrado. El foco recibe su máximo.":
    "Saturacion: transistorqa llapanpi kichasqam, wichqasqa interruptor hina. Focoqa aswan achka corrientetam chaskin.",
  "Transistor NPN como interruptor": "NPN transistor, interruptor hina",
  "Transistor NPN que controla un foco": "Focota kamachiq NPN transistor",
  Foco: "Foco",
  SEÑAL: "SEÑAL",
  "POR EL FOCO": "FOCONTA",
  "{ma} mA en la base": "basepi {ma} mA",
  Base: "Base",
  foco: "foco",
  " (tope)": " (aswan achkan)",
  "Lecturas del transistor": "Transistorpa tupunkuna",
  Estado: "Estado",
  corte: "wichqasqa",
  activa: "llamkachkan",
  saturación: "saturacion",
  "Corriente de base": "Basepa corrienten",
  "Corriente del foco": "Focopa corrienten",
  "Señal de control": "Kamachiq señal",
  "Por encima de 3 V, el chip lo lee como un 1 (ALTO), sin importar si son 3,2 V o 5 V.":
    "3 V-manta hawapiqa, chipqa 1 (ALTO) nispam qawan, 3,2 V kaptinpas 5 V kaptinpas.",
  "Por debajo de 1,5 V, el chip lo lee como un 0 (BAJO).":
    "1,5 V-manta urapiqa, chipqa 0 (BAJO) nispam qawan.",
  "Zona indefinida: el chip no puede asegurar si es 0 o 1. Los circuitos digitales la evitan.":
    "Mana yachakuq zona: chipqa manam yachanchu 0 utaq 1 kasqanta. Digital circuitokunaqa kay zonamantam karunchakunku.",
  "Señal y bits": "Señalwan bitkuna",
  "Lógica de 5 V": "5 V-pa logican",
  "Voltaje de {v} voltios leído como {level}":
    "{v} voltio voltaje, {level} hina qawasqa",
  "UN CABLE: ¿0 O 1?": "HUK CABLE: ¿0 UTAQ 1?",
  "CUATRO CABLES: UN NÚMERO": "TAWA CABLE: HUK YUPAY",
  "vale {n}": "chanin {n}",
  NÚMERO: "YUPAY",
  "{bits} en binario =": "binariopi {bits} =",
  "Voltaje del cable": "Cablepa voltajen",
  Bits: "Bitkuna",
  "bit del {n}": "{n}-pa bitnin",
  "Enciende y apaga los bits. Con 4 bits puedes escribir del 0 al 15.":
    "Bitkunata kanchachiy hinaspa wañuchiy. 4 bitwanqa 0-manta 15-kama qillqayta atinki.",
  "Y (AND)": "AND (iskayninku)",
  "O (OR)": "OR (utaq)",
  "NO (NOT)": "NOT (mana)",
  "O exclusiva (XOR)": "XOR (hukllan)",
  "La salida es 1 solo si A y B son 1 a la vez.":
    "Lluqsinaqa 1-mi, A-pas B-pas kuska 1 kaptillan.",
  "La salida es 1 si A, B o las dos son 1.":
    "Lluqsinaqa 1-mi, A, B utaq iskayninku 1 kaptin.",
  "La salida es lo contrario de la entrada.":
    "Lluqsinaqa yaykunapa tikrasqanmi.",
  "La salida es 1 si A y B son distintas.":
    "Lluqsinaqa 1-mi, A-wan B-wan mana kikin kaptin.",
  Compuerta: "Punku",
  "Compuerta {name} con salida {out}": "{name} punku, lluqsinan {out}",
  "Salida {n}": "Lluqsina {n}",
  "TOCA PARA CAMBIAR": "TIKRANAPAQ LLAMIY",
  "Tipo de compuerta": "Punkupa rikchaynin",
  Entradas: "Yaykunakuna",
  "Tabla de verdad": "Chiqap tabla",
  Salida: "Lluqsina",
  "Leer la entrada": "Yaykunata qaway",
  Decidir: "Akllay",
  "Escribir la salida": "Lluqsinaman kachay",
  "Entrada · programa · salida": "Yaykuna · programa · lluqsina",
  "Un termostato": "Huk termostato",
  "Microcontrolador que lee {n} grados y enciende un ventilador":
    "{n} gradota qawaspa ventiladorta hapichiq microcontrolador",
  "Microcontrolador que lee {n} grados y apaga un ventilador":
    "{n} gradota qawaspa ventiladorta wañuchiq microcontrolador",
  SENSOR: "SENSOR",
  MICROCONTROLADOR: "MICROCONTROLADOR",
  VENTILADOR: "VENTILADOR",
  Encendido: "Hapisqa",
  Apagado: "Wañusqa",
  "sí: encender": "arí: hapichiy",
  "no: apagar": "manam: wañuchiy",
  "Programa del termostato": "Termostatopa programan",
  "repetir para siempre:": "sapa kuti kutipay:",
  "  temperatura = leer(sensor)": "  temperatura = qaway(sensor)",
  "  si temperatura > {limit}:": "  temperatura > {limit} kaptin:",
  "    encender(ventilador)": "    hapichiy(ventilador)",
  "  si no:": "  mana chayna kaptin:",
  "    apagar(ventilador)": "    wañuchiy(ventilador)",
  Temperatura: "Temperatura",
  Límite: "Limite",
  "El programa vio que la temperatura pasó el límite y encendió el ventilador.":
    "Programaqa temperatura limiteta pasasqanta qawaspam ventiladorta hapichirqa.",
  "La temperatura no supera el límite, así que el programa mantiene el ventilador apagado.":
    "Temperaturaqa manam limiteta pasanchu, chaymi programaqa ventiladorta wañusqallata hatallin.",
  "Vista desde arriba": "Hawamanta qawasqa",
  "Placa Arduino Uno": "Arduino Uno placa",
  Explora: "Qawapay",
  "Toca un punto de la placa": "Placapi huk puntota llamiy",
  "Cada punto turquesa es una zona del Arduino Uno. Tócalos para saber qué hace cada una.":
    "Sapa turquesa puntoqa Arduino Unopa huk zonanmi. Llamiy, sapakama imata ruwasqanta yachanaykipaq.",
  "Zonas de la placa": "Placapa zonankuna",
  "Puerto USB": "USB puerto",
  USB: "USB",
  "Por aquí conectas el Arduino a la computadora: le da energía (5 V) y sirve para enviarle tus programas.":
    "Kaynintam Arduinota computadoraman tinkinki: kallpata (5 V) qun, programaykikunata apachinapaqpas allinmi.",
  "Alimenta la placa con 5 V": "Placaman 5 V-ta qun",
  "Por él se cargan los programas": "Kaynintam programakuna yaykun",
  "También envía mensajes a la computadora":
    "Computadoramanpas willakuykunata apachin",
  "Conector de energía": "Kallpa conector",
  Energía: "Kallpa",
  "Entrada para una fuente externa o un portapilas cuando el Arduino trabaja sin computadora.":
    "Hawa fuentepaq utaq portapilaspaq yaykuna, Arduino mana computadorawan llamkaptin.",
  "Acepta entre 7 y 12 V": "7 V-manta 12 V-kama chaskin",
  "Un regulador los baja a 5 V": "Huk reguladormi 5 V-man uraykachin",
  "Ideal para proyectos con pilas": "Pilayuq proyectokunapaq allinmi",
  "Microcontrolador ATmega328P": "ATmega328P microcontrolador",
  Chip: "Chip",
  "El cerebro de la placa: una computadora completa en un solo chip. Guarda tu programa y lo repite sin parar.":
    "Placapa ñutqunmi: huk chipllapi hunta computadora. Programaykita waqaychan, mana sayaspataq kutipan.",
  "Trabaja a 16 MHz": "16 MHz-pi llamkan",
  "32 KB para guardar el programa": "32 KB programata waqaychanapaq",
  "2 KB de memoria RAM": "2 KB RAM memoria",
  "Pines digitales (0 a 13)": "Digital pinkuna (0-manta 13-kama)",
  Digitales: "Digital",
  "Catorce pines que pueden leer o escribir un 0 o un 1: 0 V o 5 V. Aquí conectas LEDs, botones y más.":
    "Chunka tawayuq pinkuna, 0-ta utaq 1-ta qawayta utaq kachayta atinku: 0 V utaq 5 V. Kaypim LED-kunata, botonkunata, hukkunatapas tinkinki.",
  "Cada pin entrega hasta 20 mA": "Sapa pin 20 mA-kama qun",
  "Los marcados con ~ hacen PWM": "~ señalniyuqkunaqa PWM-ta ruwanku",
  "Los pines 0 y 1 se comparten con el USB":
    "0 hinaspa 1 pinkunaqa USB-wan kuskam llamkanku",
  "Entradas analógicas (A0 a A5)": "Analogica yaykunakuna (A0-manta A5-kama)",
  Analógicas: "Analogica",
  "Seis pines que miden voltajes intermedios entre 0 y 5 V y los convierten en un número de 0 a 1023.":
    "Suqta pinkuna, 0 V-manta 5 V-kama chawpi voltajekunata tupuspa 0-manta 1023-kama yupayman tikranku.",
  "Leen sensores de luz, temperatura, perillas…":
    "Kanchay, temperatura sensorkunata, muyuchinakunata qawanku…",
  "1024 niveles (10 bits)": "1024 nivel (10 bit)",
  "También sirven como pines digitales": "Digital pin hinapas llamkanku",
  "Pines de energía": "Kallpa pinkuna",
  "5 V y GND": "5 V, GND",
  "De aquí sacas energía para tu circuito: 5 V, 3,3 V y GND, que es el punto de 0 V al que todo debe volver.":
    "Kaymantam circuitoykipaq kallpata hurqunki: 5 V, 3,3 V hinaspa GND. GND-qa 0 V puntom, chaymanmi llapan kutinan.",
  "5 V y 3,3 V para alimentar piezas":
    "5 V, 3,3 V piezakunaman kallpata qunapaq",
  "GND es el negativo común": "GND-qa llapanpa negativonmi",
  "Vin da el voltaje del conector de energía":
    "Vin-qa kallpa conectorpa voltajentam qun",
  "LED integrado (pin 13)": "Placapi kaq LED (pin 13)",
  "LED L": "LED L",
  "Un LED pequeño que ya viene soldado y conectado al pin 13. Sirve para probar programas sin armar nada.":
    "Uchuy LED, ñam soldasqa, pin 13-man tinkisqa hamun. Mana imatapas huñuspa programakunata yananapaqmi allin.",
  "Marcado con la letra L": "L letrawan señalasqa",
  "Se enciende al poner el pin 13 en 5 V":
    "Pin 13-ta 5 V-pi churaptiyki kanchan",
  "Lo usarás en tu primer programa": "Ñawpaq kaq programaykipim llamkachinki",
  "Botón de reinicio": "Musuqmanta qallarina boton",
  Reset: "Reset",
  "Vuelve a arrancar tu programa desde el principio. No borra nada.":
    "Programaykita qallariyninmanta musuqmanta qallarichin. Manam imatapas pichanchu.",
  "Reinicia el programa": "Programata musuqmanta qallarichin",
  "El programa sigue guardado": "Programaqa waqaychasqallam kachkan",
  "Útil cuando algo se queda colgado": "Imapas sayaruptin allinmi",
  "Cristal de 16 MHz": "16 MHz cristal",
  Reloj: "Reloj",
  "Marca el ritmo del chip: 16 millones de pulsos por segundo. Gracias a él, delay(1000) dura un segundo.":
    "Chippa ritmontam churan: sapa segundopi 16 millon pulso. Chayraykum delay(1000) huk segundota suyan.",
  "16 000 000 pulsos por segundo": "Sapa segundopi 16 000 000 pulso",
  "Da el compás a todo el chip": "Llapan chipman compasta qun",
  "Sin reloj, el chip no avanza": "Mana relojwanqa chipqa manam puririnchu",
};

export default dict;
