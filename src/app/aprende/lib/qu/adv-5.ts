// Nivel avanzado: lecciones «Sonidos y pantallas» y «Guardar y enviar datos», con sus simuladores.
const dict: Record<string, string> = {
  // —— Lección: sonidos-y-pantallas ——
  "Sonidos y pantallas": "Uyarikuqkuna, pantallakuna",
  "Zumbador y pantalla LCD": "Zumbador, LCD pantalla",
  "Un LED avisa solo si lo estás mirando. Un sonido te despierta aunque duermas, y una pantalla te dice exactamente qué pasa. Con un zumbador y una pantalla LCD, tu Arduino aprende a avisar.":
    "LED-qa qawachkaptillaykim willan. Waqayñataqmi puñuchkaptikipas rikchachisunki, pantallañataqmi ima pasasqanta sutillanta willasunki. Zumbadorwan LCD pantallawanmi Arduinoyki willayta yachan.",
  "Toca las teclas y mira cómo cambia la onda. Luego elige qué muestra la pantalla.":
    "Teclakunata llamiy, hinaspa onda imayna tikrakusqanta qaway. Chaymanta pantalla ima qawachinanta akllay.",
  "El sonido es una vibración: más vibraciones por segundo, nota más aguda":
    "Waqayqa katatataymi: sapa segundopi aswan katatatay kaptin, nota aswan llañu",
  "tone(pin, frecuencia, duración) hace sonar una nota": "tone(pin, frecuencia, duración)-qa huk notata waqachin",
  "La pantalla LCD muestra 2 filas de 16 letras": "LCD pantallaqa 16 letrayuq 2 sinruta qawachin",
  "Haz sonar la nota La: 440 Hz.": "La notata waqachiy: 440 Hz.",
  "Toca la nota más grave y la más aguda. Compara sus ondas.":
    "Aswan rakta notata, aswan llañu notatawan waqachiy. Ondankuta tupanachiy.",
  "La más grave es Do y la más aguda es Si.": "Aswan raktaqa Do-m, aswan llañuñataq Si-m.",
  "Toca la melodía completa: una lista de notas, una tras otra.": "Llapan melodiata waqachiy: notakunapa listan, huk-hukmanta.",
  "Pulsa «Tocar melodía» y espera a que termine.": "«Melodiata waqachiy» nisqata ñitiy, hinaspa tukunankama suyay.",
  "Haz que la pantalla avise de una helada.": "Pantalla qasamanta willananpaq ruway.",
  "Elige «Alarma» en los botones de la pantalla.": "Pantallapa botonninkunapi «Alarma» nisqata akllay.",
  "Zumbador pasivo": "Pasivo zumbador",
  "Un parlante diminuto. Suena cuando el pin lo hace vibrar cientos de veces por segundo. El zumbador activo, en cambio, solo sabe dar un pitido.":
    "Ancha uchuy parlante. Pin sapa segundopi pachak-pachak kutita katatatachiptinmi waqan. Activo zumbadorñataqmi huk pitidollata quyta yachan.",
  "tone(8, 440, 300)": "tone(8, 440, 300)",
  "Hace vibrar el pin 8 a 440 Hz durante 300 milisegundos. Con noTone(8) el zumbador se calla antes.":
    "Pin 8-ta 440 Hz-pi katatatachin, 300 milisegundokama. noTone(8)-wanmi zumbador ñawpaqtaraq upallan.",
  "Pantalla LCD 16×2": "16×2 LCD pantalla",
  "Dos filas de 16 letras. lcd.setCursor elige dónde escribir y lcd.print escribe el texto o la medida.":
    "16 letrayuq iskay sinru. lcd.setCursor-mi maypi qillqanata akllan, lcd.print-ñataqmi textota utaq tuputa qillqan.",
  Frecuencia: "Frecuencia",
  "Cuántas veces vibra algo en un segundo. Se mide en hercios (Hz).":
    "Imapas huk segundopi hayka kuti katatatasqanmi. Herciokunapim (Hz) tupukun.",
  "El sonido es una vibración": "Waqayqa katatataymi",
  "Cuando golpeas un bombo, el cuero vibra y empuja el aire: eso es el sonido. Un zumbador hace lo mismo con una lámina muy pequeña, que se mueve cada vez que el pin pasa de 0 V a 5 V.":
    "Bombota takaptikim qaran katatatan, wayratapas tanqan: chaymi waqayqa. Zumbadorpas kikillantam ruwan ancha uchuy laminawan: chay laminaqa kuyun sapa kuti pin 0 V-manta 5 V-man pasaptin.",
  "Si el pin cambia 262 veces por segundo, oyes un Do. Si cambia 440 veces, oyes un La. Ese número es la frecuencia y se mide en hercios (Hz): más hercios, sonido más agudo.":
    "Pin sapa segundopi 262 kutita tikrakuptinqa, Do notatam uyarinki. 440 kutita tikrakuptinqa, La notatam uyarinki. Chay yupaymi frecuencia, herciokunapim (Hz) tupukun: aswan hercio kaptin, waqay aswan llañu.",
  "De notas a melodías": "Notakunamanta melodiakunaman",
  "La orden tone(8, 440, 300) hace sonar un La en el pin 8 durante 300 milisegundos. Con noTone(8) el zumbador se calla.":
    "tone(8, 440, 300) kamachiyqa pin 8-pi La notata waqachin, 300 milisegundokama. noTone(8)-wanmi zumbador upallan.",
  "Una melodía es solo una lista de notas con su duración. El programa las toca una por una, igual que tú lees una fila de números. Así se hace una alarma, un timbre o la música de un juego.":
    "Melodiaqa notakunapa listallanmi, sapa nota hayka unay waqananwan. Programam huk-hukmanta waqachin, qam yupaykunapa sinrunta ñawinchasqaykita hina. Chaynatam alarmata, timbreta utaq pukllanapa musicanta ruwanchik.",
  "Una pantalla para explicar": "Sutinchanapaq pantalla",
  "Un pitido dice que algo pasa, pero no dice qué. La pantalla LCD de 16×2 tiene dos filas de 16 letras: alcanza para una medida, un aviso o un saludo.":
    "Pitidoqa imapas pasasqantam willan, ichaqa manam imachus kasqantachu. 16×2 LCD pantallaqa 16 letrayuq iskay sinruyuqmi: huk tupupaq, huk willakuypaq utaq huk napaykuypaq aypan.",
  "Primero eliges el lugar con lcd.setCursor(columna, fila) y luego escribes con lcd.print. Juntos hacen una buena alarma de helada: el zumbador te despierta y la pantalla te dice cuánto frío hace.":
    "Ñawpaqtam lcd.setCursor(columna, fila)-wan maypi qillqanata akllanki, chaymantañataq lcd.print-wan qillqanki. Iskayninku kuskam qasapaq allin alarmata ruwanku: zumbadormi rikchachisunki, pantallañataqmi hayka chiri kasqanta willasunki.",
  "¿Qué cambia cuando una nota es más aguda?": "¿Imataq tikrakun huk nota aswan llañu kaptin?",
  "El pin entrega más voltaje": "Pin aswan voltajeta qun",
  "El pin vibra más veces por segundo": "Pin sapa segundopi aswan kutita katatatan",
  "El zumbador gasta menos energía": "Zumbador aswan pisi kallpata llamkachin",
  "La nota depende de la frecuencia: más vibraciones por segundo, sonido más agudo. El voltaje sigue siendo 0 V o 5 V.":
    "Notaqa frecuenciamantam kan: sapa segundopi aswan katatatay kaptin, waqay aswan llañu. Voltajeqa 0 V utaq 5 V-llam kachkan.",
  "¿Qué hace tone(8, 262, 500)?": "¿Imatataq tone(8, 262, 500) ruwan?",
  "Enciende 262 LEDs": "262 LED-kunata kanchachin",
  "Hace sonar un Do en el pin 8 durante medio segundo": "Pin 8-pi Do notata waqachin, kuskan segundokama",
  "Espera 500 segundos": "500 segundota suyan",
  "El primer número es el pin, el segundo la frecuencia en Hz y el tercero la duración en milisegundos.":
    "Ñawpaq yupaymi pin, iskay kaqmi Hz-pi frecuencia, kimsa kaqñataqmi milisegundokunapi hayka unay kasqan.",
  "¿Cuántas letras caben en una pantalla LCD de 16×2?": "¿Hayka letrataq 16×2 LCD pantallapi kan?",
  "Son 2 filas de 16 letras: 32 en total. Por eso los mensajes deben ser cortos.":
    "16 letrayuq 2 sinrum: llapanpi 32. Chayraykum willakuykunaqa pisilla kanan.",

  // —— Simulador: zumbador y pantalla ——
  Avisar: "Willay",
  "Zumbador en el pin 8 · Pantalla LCD": "Zumbador 8 pinpi · LCD pantalla",
  "Zumbador con la nota {nota} de {hz} hercios. La pantalla dice: {texto}": "Zumbador {nota} notawan, {hz} hercio. Pantallam nin: {texto}",
  "Zumbador en silencio. La pantalla dice: {texto}": "Zumbador upallalla. Pantallam nin: {texto}",
  ZUMBADOR: "ZUMBADOR",
  "ASÍ VIBRA EL PIN EN UN INSTANTE": "CHAYNATAM PIN HUK RATULLAPI KATATATAN",
  "Teclas de notas": "Notakunapa teclankuna",
  "Nota {nota}, {hz} hercios": "{nota} nota, {hz} hercio",
  "Tocar melodía": "Melodiata waqachiy",
  "Activar sonido": "Waqayta kutichiy",
  Silenciar: "Upallachiy",
  "Qué muestra la pantalla": "Pantallapa qawachisqan",
  Saludo: "Napaykuy",
  Temperatura: "Temperatura",
  Alarma: "Alarma",
  "Programa de Arduino": "Arduinopa programan",
  silencio: "upallay",
  "{nota}: el pin 8 vibra {hz} veces por segundo. El sonido está silenciado, pero la onda es la misma.":
    "{nota}: pin 8 sapa segundopi {hz} kutita katatatan. Waqayqa upallachisqam, ichaqa ondaqa kikillanmi.",
  "{nota}: el pin 8 vibra {hz} veces por segundo.": "{nota}: pin 8 sapa segundopi {hz} kutita katatatan.",
  "Tres pitidos agudos despiertan a cualquiera, y la pantalla explica por qué: hay helada.":
    "Kimsa llañu pitidom pitapas rikchachin, pantallañataqmi imarayku kasqanta willan: qasachkanmi.",
  "Toca una tecla. Cada nota es una frecuencia distinta: mira cómo cambia la onda.":
    "Huk teclata llamiy. Sapa notam huk rikchaq frecuencia: onda imayna tikrakusqanta qaway.",

  // —— Lección: guardar-datos ——
  "Guardar y enviar datos": "Willakuykunata waqaychay, kachay",
  "Que el Arduino lleve la cuenta": "Arduino yupachun",
  "Un sensor mide lo que pasa ahora, pero no recuerda lo que pasó anoche. Si el Arduino anota cada medida, puedes saber a qué hora heló, cuánto calor hizo o cuándo conviene regar.":
    "Sensorqa kunan pasasqallantam tupun, ichaqa manam chisi tuta pasasqanta yuyanchu. Arduino sapa tuputa qillqaptinqa, yachankimanmi ima horata qasasqanta, hayka rupay kasqanta utaq haykap parquy allin kasqanta.",
  "Deja correr el día y mira el monitor serie. Luego cambia cada cuánto tiempo mide el programa.":
    "Punchawta purichiy, hinaspa monitor serieta qaway. Chaymanta programa hayka tiempomanta tupunanta tikray.",
  "Serial.println envía cada medida a la computadora": "Serial.println-mi sapa tuputa computadoraman kachan",
  "Medir cada cierto tiempo cuenta la historia del día": "Sapa tiempomanta tupuyqa punchawpa pasasqantam willakun",
  "Mínimo, máximo y promedio resumen cientos de medidas": "Minimo, maximo, promediopas pachak-pachak tupukunatam pisillapi willanku",
  "Deja que el programa registre un día completo.": "Programa huk punchawnintinta qillqachun.",
  "Espera hasta las 24:00. Puedes pausar y seguir cuando quieras.": "24:00-kama suyay. Munasqayki horam sayachiyta, qatipaytapas atinki.",
  "De madrugada hubo una helada corta, pero el registro no la muestra. Atrápala.":
    "Achikyaqtam pisi unaylla qasarqa, ichaqa registroqa manam qawachinchu. Hapiy.",
  "Mide cada 10 minutos y espera a que pasen las 5:30.": "Sapa 10 minutomanta tupuy, hinaspa 5:30 pasanankama suyay.",
  "Ahora mide cada 3 horas y completa el día. ¿Qué se perdió?": "Kunanqa sapa 3 horamanta tupuy, hinaspa punchawta tukuy. ¿Imataq chinkarqa?",
  "Elige «3 h» y espera hasta las 24:00.": "«3 h» nisqata akllay, hinaspa 24:00-kama suyay.",
  "Arduino Uno": "Arduino Uno",
  "Toma las medidas y las envía a la computadora por el mismo cable USB con el que lo programas.":
    "Tupukunata hurqun, hinaspa computadoraman kachan, programanaykipaq kikin USB cablenta.",
  "Sensor DHT11": "DHT11 sensor",
  "Mide la temperatura del aire. El programa le pide un valor cada cierto tiempo.":
    "Wayrapa temperaturantam tupun. Programam sapa tiempomanta huk valorta mañan.",
  "Serial.println(t)": "Serial.println(t)",
  "Escribe el valor de t en una línea nueva. En la computadora lo ves en el monitor serie.":
    "t-pa valorninta musuq siqipi qillqan. Computadorapim monitor seriepi qawanki.",
  Intervalo: "Intervalo",
  "El tiempo entre una medida y la siguiente. Corto da más detalle; largo ocupa menos memoria.":
    "Huk tupumanta qatiq tupukama tiempo. Pisi kaptinqa aswan sutillatam qawachin; unay kaptinqa aswan pisi memoriatam huntachin.",
  "El monitor serie": "Monitor serie",
  "El Arduino no tiene pantalla, pero puede escribirle a la computadora por el cable USB. Serial.begin(9600) abre esa conversación y Serial.println envía una línea.":
    "Arduinoqa manam pantallayuqchu, ichaqa USB cablentam computadoraman qillqayta atin. Serial.begin(9600)-mi chay rimanakuyta kichan, Serial.println-ñataqmi huk siqita kachan.",
  "En el programa de Arduino, el monitor serie muestra todo lo que llega. Es la mejor manera de ver qué mide tu sensor y de encontrar errores.":
    "Arduinopa programanpim monitor serie llapa chayamuqta qawachin. Chaymi aswan allin sensorniyki ima tupusqanta qawanapaq, pantaykunata tarinapaqpas.",
  "Medir cada cierto tiempo": "Sapa tiempomanta tupuy",
  "Una sola medida es una foto. Muchas medidas seguidas son una película: muestran cómo sube la temperatura al mediodía y cómo cae de madrugada.":
    "Huk tupullaqa huk fotom. Achka qatinasqa tupukunañataqmi huk pelicula: chawpi punchawta temperatura imayna wichasqanta, achikyaqta imayna urmasqanta qawachinku.",
  "El intervalo importa. Una helada puede durar menos de media hora: si mides cada 3 horas, pasa sin que el registro se entere. Si mides cada 10 minutos, la ves llegar.":
    "Intervaloqa ancha chaniyuqmi. Qasaqa kuskan horamanta aswan pisillatam unanman: sapa 3 horamanta tupuptikiqa, registro mana yachachkaptinmi pasan. Sapa 10 minutomanta tupuptikiqa, chayamusqantam qawanki.",
  "De muchos números a una decisión": "Achka yupaykunamanta huk akllayman",
  "Nadie quiere leer cientos de líneas. Por eso el programa guarda tres resúmenes: el mínimo (el valor más bajo), el máximo (el más alto) y el promedio (la suma de todos dividida entre cuántos son).":
    "Manam pipas pachak-pachak siqikunata ñawinchayta munanchu. Chayraykum programa kimsa pisillapi willakuyta waqaychan: minimo (aswan uray valor), maximo (aswan hatun valor), promedio (llapanta yapaspa, hayka kasqanman rakisqa).",
  "Con esos datos se decide mejor: si el mínimo bajó de 0 °C, hubo helada y hay que proteger los cultivos. Para guardar las medidas de muchos días se añade un módulo de tarjeta SD.":
    "Chay willakuykunawanmi aswan allinta akllanchik: minimo 0 °C-manta uraykuptinqa, qasarqam, tarpusqakunatam amachana. Achka punchawpa tupunkunata waqaychanapaqmi SD tarjetapaq modulota yapanchik.",
  "¿Qué hace Serial.println(t)?": "¿Imatataq Serial.println(t) ruwan?",
  "Borra el valor de t": "t-pa valorninta pichan",
  "Envía el valor de t a la computadora": "t-pa valorninta computadoraman kachan",
  "Apaga el sensor": "Sensorta wañuchin",
  "Escribe el valor en una línea nueva del monitor serie.": "Valorta monitor seriepa musuq siqinpi qillqan.",
  "Una helada dura 20 minutos. ¿Con qué intervalo es seguro que queda registrada?":
    "Huk qasa 20 minutota unan. ¿Ima intervalowantaq chiqaptapuni qillqasqa qipan?",
  "Cada 10 minutos": "Sapa 10 minutomanta",
  "Cada hora": "Sapa horamanta",
  "Cada 3 horas": "Sapa 3 horamanta",
  "Midiendo cada 10 minutos, al menos una medida cae dentro de la helada. Con intervalos más largos, la helada puede pasar entre dos medidas.":
    "Sapa 10 minutomanta tupuspaqa, huk tupullapas qasa ukupim urman. Aswan unay intervalokunawanqa, qasa iskay tupupa chawpinta pasanmanmi.",
  "Tres medidas: 2 °C, 10 °C y 18 °C. ¿Cuál es el promedio?": "Kimsa tupu: 2 °C, 10 °C, 18 °C. ¿Mayqantaq promedio?",
  "Se suman (2 + 10 + 18 = 30) y el resultado se divide entre 3: da 10 °C.":
    "Yapakunku (2 + 10 + 18 = 30), chaymanta lluqsisqanta 3-man rakinchik: 10 °C lluqsin.",

  // —— Simulador: registro de un día ——
  Registro: "Registro",
  "Un día de temperatura en la chacra": "Chakrapi huk punchaw temperatura",
  "Gráfica de temperatura. Hora {hora}, {n} medidas, mínimo {min} grados y máximo {max} grados":
    "Temperaturapa graficon. Hora {hora}, {n} tupu, minimo {min} grado, maximo {max} grado",
  MÍN: "MIN",
  MÁX: "MAX",
  PROM: "PROM",
  HELADA: "QASA",
  "LO QUE PASÓ": "PASASQAN",
  "LO QUE SE ANOTÓ": "QILLQASQAN",
  "Monitor serie": "Monitor serie",
  "Medir cada": "Hayka tiempomanta tupuy",
  "Cada cuánto mide. Al cambiarlo, el día empieza de nuevo.": "Hayka tiempomanta tupusqan. Tikraptikiqa, punchaw musuqmanta qallarin.",
  Pausar: "Sayachiy",
  Seguir: "Qatipay",
  "Nuevo día": "Musuq punchaw",
  "10 minutos": "10 minuto",
  "1 hora": "1 hora",
  "3 horas": "3 hora",
  "El programa mide cada {intervalo} y anota cada valor en el monitor serie.":
    "Programam sapa {intervalo}manta tupun, sapa valortapas monitor seriepi qillqan.",
  "¡Helada registrada! A las {hora} el sensor midió {temp} °C. Con este dato sabes que hay que proteger los cultivos.":
    "¡Qasa qillqasqaña! {hora} horatam sensor {temp} °C-ta tupurqa. Kay willakuywanmi yachanki tarpusqakunata amachana kasqanta.",
  "De madrugada heló unos minutos, pero ninguna medida cayó en ese momento. Según el registro, no pasó nada.":
    "Achikyaqtam pisi minutokunalla qasarqa, ichaqa manam mayqin tupupas chay ratupi urmarqachu. Registroman hinaqa, manam imapas pasarqachu.",
  "Día completo con {n} medidas. La helada quedó anotada: mínimo {min} °C.":
    "Punchaw tukusqa, {n} tupuwan. Qasaqa qillqasqam qiparqa: minimo {min} °C.",
  "Día completo con {n} medidas. El registro dice que el mínimo fue {min} °C, pero a las 5:30 heló: faltaron medidas.":
    "Punchaw tukusqa, {n} tupuwan. Registrom nin minimo {min} °C kasqanta, ichaqa 5:30-tam qasarqa: tupukunam pisirqa.",
};

export default dict;
