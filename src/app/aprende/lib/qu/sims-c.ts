// Simuladores de Arduino: parpadeo, botón, sensor, PWM y semáforo.
const dict: Record<string, string> = {
  Programa: "Programa",
  "LED en el pin 13": "LED-qa 13 pinpi",
  "LED encendido": "LED kanchachkan",
  "LED apagado": "LED wañusqa",
  "SEÑAL DEL PIN 13 EN EL TIEMPO": "13 PINPA SEÑALNIN TIEMPOPI",
  "Un ciclo dura": "Huk muyuy kayna unan:",
  "El Arduino repite loop() sin parar: enciende, espera, apaga, espera… La línea resaltada es donde está ahora.":
    "Arduinoqa loop()-ta mana sayaspa kutipan: kanchachin, suyan, wañuchin, suyan… Sananchasqa siqim kunan maypi kasqanta qawachin.",
  "En pausa. En un Arduino real el programa nunca se detiene mientras tenga energía.":
    "Sayachisqa. Chiqap Arduinopiqa programa manam haykapipas sayanchu kallpayuq kaspaqa.",
  "Programa de Arduino": "Arduinopa programan",
  Encendido: "Hapisqa",
  Apagado: "Wañusqa",
  Pausar: "Sayachiy",
  Continuar: "Qatipay",
  "1000 ms = 1 segundo": "1000 ms = 1 segundo",
  "Directo: el LED copia al botón. Suéltalo y se apaga.":
    "Directo: LED-qa botonta qatipan. Kachariptiyki wañun.",
  "Invertido: mismo circuito, otro programa. Ahora el LED se apaga al pulsar.":
    "Tikrasqa: kikin circuito, huk programa. Kunanqa ñitiptiyki LED wañun.",
  "Interruptor: el programa recuerda el estado. Cada pulsación lo cambia, como el interruptor de una lámpara.":
    "Interruptor: programaqa imayna kasqanta yuyan. Sapa ñitiypi tikran, lamparapa interruptornin hina.",
  "Entrada digital": "Digital yaykuna",
  "Botón en el pin 2 · LED en el pin 13": "Boton 2 pinpi · LED 13 pinpi",
  "Botón pulsado": "Boton ñitisqa",
  "Botón suelto": "Boton kacharisqa",
  BOTÓN: "BOTON",
  LEE: "QAWAN",
  Directo: "Directo",
  Invertido: "Tikrasqa",
  Interruptor: "Interruptor",
  "Mantén pulsado": "Ñitillay",
  "1 pulsación": "1 ñitiy",
  "{n} pulsaciones": "{n} ñitiy",
  "Entrada analógica": "Analogica yaykuna",
  "Perilla en A0 · LED en el pin 9": "Muyuchina A0-pi · LED 9 pinpi",
  "Perilla al {position} por ciento, lectura {reading}":
    "Muyuchina {position} %-pi, tupusqan {reading}",
  PERILLA: "MUYUCHINA",
  "LECTURA: 0 A 1023": "TUPUSQA: 0-MANTA 1023-KAMA",
  "¡Alarma!": "¡Alarma!",
  Tranquilo: "Hawkalla",
  Brillo: "Kanchay",
  Alarma: "Alarma",
  "Qué hace el programa con la lectura": "Programa tupusqanwan imata ruwan",
  "Gira la perilla": "Muyuchinata muyuchiy",
  "El Arduino mide el voltaje de la perilla, lo convierte en un número y lo usa para regular el brillo.":
    "Arduinoqa muyuchinapa voltajenta tupun, yupayman tikran, chaywantaq kanchayta kamachin.",
  "La lectura pasó de {limit}: el programa enciende el LED de alarma.":
    "Tupusqan {limit}-ta llallirun: programaqa alarma LED-ta kanchachin.",
  "Mientras la lectura no pase de {limit}, el LED queda apagado. Así funciona una luz que se enciende sola al oscurecer.":
    "Tupusqan {limit}-ta mana llalliptinqa LED wañusqalla kachkan. Chaynam tutayaptin kikillanmanta kanchaq kanchay llamkan.",
  motor: "motor",
  Motor: "Motor",
  "Señal PWM al {duty} por ciento": "PWM señal {duty} %-pi",
  "SEÑAL DEL PIN: SOLO 0 V O 5 V, MUY RÁPIDO":
    "PINPA SEÑALNIN: 0 V UTAQ 5 V-LLA, ANCHA UTQAYLLA",
  "ENCENDIDO EL": "KANCHACHKAN",
  "equivale a ≈ {v} V": "≈ {v} V hinam",
  "de 255": "255-manta",
  "Qué controla el pin": "Pin imata kamachin",
  "Pieza conectada al pin 9": "9 pinman tinkisqa pieza",
  "de 0 a 255": "0-manta 255-kama",
  "Tiempo encendido": "Kanchasqan tiempo",
  "Siempre en 0 V: apagado.": "Sapa kuti 0 V-pi: wañusqa.",
  "Siempre en 5 V: a toda potencia.": "Sapa kuti 5 V-pi: llapan potenciawan.",
  "El LED se enciende y apaga unas 490 veces por segundo. Tu ojo no lo nota: solo ve un brillo más suave.":
    "LED-qa sapa segundopi yaqa 490 kutita kanchan wañun. Ñawikiqa manam musyanchu: aswan llampu kanchayllata qawan.",
  "El motor recibe empujones cortos de 5 V. Mientras más largos, más rápido gira.":
    "Motorqa 5 V-pa uchuy tanqayninkunata chaskin. Aswan unay kaptinqa aswan utqaylla muyun.",
  Proyecto: "Proyecto",
  "Semáforo con botón de peatón": "Chakipi puriqpa botonniyuq semaforo",
  "Semáforo en {phase}": "Semaforo {phase}-pi",
  verde: "qumir",
  amarillo: "qillu",
  rojo: "puka",
  AUTOS: "CARROKUNA",
  PEATONES: "PURIQKUNA",
  Cruza: "Chimpay",
  Espera: "Suyay",
  PEDIDO: "MAÑASQA",
  "El programa vio el botón mientras esperaba y acorta el verde. Por eso no usa delay(): con delay() no habría visto nada.":
    "Programaqa suyachkaspan botonta qawarun, chaymi qumirta pisiyachin. Chayraykum delay()-ta mana llamkachinchu: delay()-wanqa manam imatapas qawanmanchu karqa.",
  "Tres salidas, una entrada y un programa que repite los mismos pasos. Es todo lo que aprendiste, junto.":
    "Kimsa lluqsina, huk yaykuna, kikin ruwaykunata kutipaq programapiwan. Llapan yachakusqaykim, huñulla.",
  "Programa del semáforo": "Semaforopa programan",
  Verde: "Qumir",
  Rojo: "Puka",
  "Botón del peatón": "Chakipi puriqpa botonnin",
  "Pedido recibido": "Mañakuy chaskisqa",
  "Púlsalo para pedir paso": "Chimpayta mañakunaykipaq ñitiy",
  "Solo actúa en verde": "Qumirpillam llamkan",
};

export default dict;
