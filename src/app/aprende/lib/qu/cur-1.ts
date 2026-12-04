// Módulos "La placa por dentro" y "Electricidad básica" (lecciones 1 a 5).
const dict: Record<string, string> = {
  // ── Módulo: La placa por dentro ──
  "La placa por dentro": "Placapa ukun",

  // Lección 1
  "12 piezas para explorar, del procesador a la pila CMOS":
    "12 piezakuna qawapanapaq, procesadormanta CMOS pilakama",
  "Pistas de cobre: las calles que unen todo":
    "Anta pistakuna: llapanta tinkiq ñankuna",
  "3 preguntas para comprobar lo aprendido":
    "3 tapukuykuna, yachakusqaykita qawanapaq",
  "Toca la pieza que guarda la hora cuando la computadora está apagada.":
    "Computadora wañusqa kaptin horata waqaychaq piezata llamiy.",
  "Encuentra la memoria que se borra al apagar.":
    "Wañuchiptinchik chinkaq memoriata tariy.",
  "¿Por dónde entra la energía de la fuente de poder?":
    "¿Maynintataq fuente de poderpa kallpan yaykun?",
  "¿Dónde conectarías una tarjeta de video?":
    "¿Maypitaq tarjeta de videota tinkiwaq?",
  "Conoce la placa madre": "Placa madreta riqsiy",
  "El mapa de una computadora": "Computadorapa mapan",
  "Toda computadora tiene una placa principal donde se conectan las demás piezas. Antes de hablar de voltios o resistencias, vamos a recorrerla y entender qué hace cada zona.":
    "Llapa computadorapim huk hatun placa kan, chaypim wakin piezakuna tinkikun. Voltiokunamanta, resistenciakunamanta manaraq rimachkaspa, chay placata purisun, sapa lawninpa ima ruwasqantapas hamutasun.",
  "Toca los puntos turquesa para ver qué es cada pieza. Usa las flechas para girar la placa.":
    "Turquesa puntokunata llamiy, sapa pieza ima kasqanta qawanaykipaq. Flechakunawan placata muyuchiy.",
  "Una ciudad en miniatura": "Uchuychalla llaqta",
  "La placa madre es una lámina de fibra de vidrio con caminos de cobre muy finos, llamados pistas. Esos caminos llevan energía y datos de un componente a otro, como las calles de una ciudad.":
    "Placa madreqa fibra de vidriomanta ruwasqa llapsa tablam. Chaypim ancha ñañu anta ñankuna kan, pista sutiyuq. Chay ñankunam kallpata, willakuykunatapas huk piezamanta hukman apan, llaqtapa callenkuna hina.",
  "Cada pieza tiene un trabajo: el procesador calcula, la memoria RAM recuerda por un rato, el chipset reparte el tráfico y los conectores dejan entrar la energía.":
    "Sapa piezam llamkayniyuq: procesadorqa yupan, RAM memoriaqa huk ratulla yuyan, chipsetqa willakuykunapa purinanta rakin, conectorkunañataqmi kallpata yaykuchin.",
  "Lo que vas a reconocer siempre": "Sapa kuti riqsinayki",
  "Aunque cambie la marca o el modelo, casi todas las placas tienen las mismas zonas: el zócalo del procesador, las ranuras de memoria, el conector de energía, las ranuras PCIe y los puertos de almacenamiento.":
    "Marcan utaq modelon huk kaptinpas, yaqa llapa placakunam kikin lawkunayuq: procesadorpa zocalon, memoriapa ranurankuna, kallpapa conectornin, PCIe ranurakuna, waqaychana puertokuna.",
  "Aprender a ubicarlas es el primer paso para entender cualquier circuito, incluso uno tan pequeño como un Arduino.":
    "Maypi kasqankuta yachaymi ñawpaq kaq ruway, ima circuitotapas hamutanapaq, Arduino hina uchuychatapas.",
  "¿Qué pieza hace los cálculos de la computadora?":
    "¿Mayqin piezataq computadorapa yupayninkunata ruwan?",
  "La memoria RAM": "RAM memoria",
  "El procesador (CPU)": "Procesador (CPU)",
  "La pila CMOS": "CMOS pila",
  "El procesador ejecuta las instrucciones de los programas. La RAM solo guarda datos mientras trabajas.":
    "Procesadormi programakunapa kamachiyninkunata ruwan. RAM-qa llamkanaykikamallam willakuykunata waqaychan.",
  "¿Qué son las pistas de una placa?": "¿Imataq placapa pistankuna?",
  "Caminos de cobre que conectan componentes":
    "Piezakunata tinkiq anta ñankuna",
  "Etiquetas para identificar piezas": "Piezakunata riqsinapaq etiquetakuna",
  "Ranuras para tarjetas de video": "Tarjeta de videopaq ranurakuna",
  "Las pistas son líneas de cobre impresas en la placa que llevan energía y señales.":
    "Pistakunaqa placapi churasqa anta siqikunam, kallpata señalkunatapas apanku.",
  "¿Qué pasa con los datos de la RAM al apagar la computadora?":
    "Computadorata wañuchiptinchik, ¿imataq RAM-pa willakuyninkunawan pasan?",
  "Se guardan para siempre": "Wiñaypaq waqaychasqa qipan",
  "Se borran": "Chinkanku",
  "Pasan a la pila CMOS": "CMOS pilaman pasanku",
  "La RAM es memoria volátil: necesita energía para mantener los datos. Por eso guardamos los archivos en un disco.":
    "RAM-qa chinkaq memoriam: willakuykunata hatallinanpaqmi kallpata munan. Chayraykum archivokunata discopi waqaychanchik.",

  // Lección 2
  "12 V entran por el conector ATX y el de 8 pines":
    "12 V-mi ATX conectornintapas, 8 pinniyuq conectornintapas yaykun",
  "Los VRM los bajan a ≈ 1,2 V para el procesador":
    "VRM-kunam procesadorpaq ≈ 1,2 V-man uraykachin",
  "Convertir energía siempre genera calor":
    "Kallpata tikraspaqa sapa kutim rupay lluqsin",
  "Encuentra el conector que alimenta solo al procesador.":
    "Procesadorllaman kallpata quq conectorta tariy.",
  "Toca las piezas que bajan el voltaje para la CPU.":
    "CPU-paq voltajeta uraykachiq piezakunata llamiy.",
  "¿Qué pieza trabaja con apenas ≈ 1,2 V?":
    "¿Mayqin piezataq ≈ 1,2 V-llawan llamkan?",
  "El camino de la energía": "Kallpapa ñannin",
  "De la fuente al procesador": "Fuentemanta procesadorkama",
  "La fuente de poder entrega 12 V, pero el procesador trabaja con poco más de 1 V. En esta lección seguimos la energía desde que entra a la placa hasta que llega a cada pieza.":
    "Fuente de podermi 12 V-ta qun, procesadorñataqmi 1 V-manta aswan pisillawan llamkan. Kay yachanapim kallpata qatisun, placaman yaykusqanmanta sapa piezaman chayanankama.",
  "Las líneas naranjas muestran por dónde viaja la energía. Toca el conector ATX, los VRM y el procesador para ver cada etapa.":
    "Naranja siqikunam kallpapa maynin purisqanta qawachin. ATX conectorta, VRM-kunata, procesadortapas llamiy, sapa tramota qawanaykipaq.",
  "Entra por el conector ATX": "ATX conectornintam yaykun",
  "La fuente de poder se conecta a la placa con un conector grande de 24 pines. Por ahí llegan varias tensiones: 12 V, 5 V y 3,3 V. También hay un conector extra de 8 pines, cerca del procesador, solo para él.":
    "Fuente de poderqa 24 pinniyuq hatun conectorwanmi placaman tinkikun. Chaynintam achka voltajekuna chayamun: 12 V, 5 V, 3,3 V. Procesadorpa waqtanpipas 8 pinniyuq huk conectormi kan, payllapaq.",
  "Los VRM bajan el voltaje": "VRM-kunam voltajeta uraykachin",
  "El procesador es delicado: si le llegaran 12 V se dañaría al instante. Los VRM (módulos reguladores de voltaje) convierten esos 12 V en alrededor de 1,2 V, justo lo que necesita.":
    "Procesadorqa ancha delicadom: 12 V chayaptinqa chaypachallam dañakunman. VRM-kunam (voltajeta allichaq modulokuna) chay 12 V-ta yaqa 1,2 V-man tikran, munasqallanman.",
  "Mientras más trabaja el procesador, más corriente piden los VRM. Por eso suelen tener disipadores de metal encima: convertir energía genera calor.":
    "Procesador aswan llamkaptinmi, VRM-kunapas aswan corrienteta mañan. Chayraykum hawanpi metal disipadorniyuq kanku: kallpata tikraspaqa rupaymi lluqsin.",
  "Voltaje y corriente, en una frase":
    "Voltajewan corrientewan, pisi rimayllapi",
  "El voltaje es el empuje que mueve la electricidad; la corriente es cuánta electricidad pasa realmente. En la siguiente unidad vamos a medirlos y jugar con ellos.":
    "Voltajeqa electricidadta kuyuchiq tanqaymi; corrienteñataqmi hayka electricidad chiqaptapuni pasasqan. Qatiq unidadpim tupusunchik, paykunawan pukllasunchik.",
  "¿Por qué el procesador no recibe directamente 12 V?":
    "¿Imanasqataq procesador mana chiqallanta 12 V-ta chaskinchu?",
  "Porque trabaja con un voltaje mucho menor y se dañaría":
    "Ancha pisi voltajewan llamkasqanrayku, dañakunmanmi",
  "Porque 12 V es muy poco para él": "12 V paypaq ancha pisi kasqanrayku",
  "Porque solo funciona con pilas": "Pilakunallawan llamkasqanrayku",
  "Los procesadores modernos usan alrededor de 1 a 1,4 V. Los VRM se encargan de bajar el voltaje.":
    "Kunan procesadorkunaqa yaqa 1 V-manta 1,4 V-kamam llamkanku. VRM-kunam voltajeta uraykachinku.",
  "¿Para qué tienen disipadores los VRM?":
    "¿Imapaqtaq VRM-kuna disipadorniyuq?",
  "Para verse mejor": "Aswan sumaq rikurinanpaq",
  "Para eliminar el calor que generan al convertir energía":
    "Kallpata tikraspa lluqsiq rupayta hurqunanpaq",
  "Para guardar energía": "Kallpata waqaychananpaq",
  "Ninguna conversión es perfecta: parte de la energía se pierde como calor y hay que sacarlo.":
    "Manam ima tikraypas perfectochu: kallpapa huk rakinmi rupayman tukuspa chinkan, chaytam hurquna.",

  // ── Módulo: Electricidad básica ──
  "Electricidad básica": "Electricidadpa qallariynin",

  // Lección 3
  "V = I × R: la ley de Ohm en una línea":
    "V = I × R: Ohmpa leynin huk siqillapi",
  "La resistencia limita cuánta corriente pasa":
    "Resistenciam hayka corriente pasananta harkan",
  "Un LED común aguanta unos 20 mA": "Riqsisqa LED-qa yaqa 20 mA-tam aguantan",
  "Haz que pasen entre 15 y 20 mA: brillo máximo sin forzar el LED.":
    "15 mA-manta 20 mA-kama pasachiy: LED-ta mana ñakarichispa aswan kanchananpaq.",
  "Ahora quema el LED. En la simulación no cuesta nada.":
    "Kunanqa LED-ta rupachiy. Simuladorpiqa manam imapas chaninchu.",
  "Deja el LED apagado bajando el voltaje por debajo de 2 V.":
    "Voltajeta 2 V-manta urayman uraykachispa LED-ta wañusqata saqiy.",
  Batería: "Bateria",
  "Da el empuje: el voltaje. En el simulador va de 0 a 12 V.":
    "Tanqayta qun: voltajeta. Simuladorpim 0 V-manta 12 V-kama rin.",
  Resistencia: "Resistencia",
  "Frena la corriente. Usamos valores comerciales de 47 Ω a 2,2 kΩ.":
    "Corrienteta harkan. 47 Ω-manta 2,2 kΩ-kama rantina valorkunatam llamkachinchik.",
  LED: "LED",
  "Un diodo que emite luz. Necesita ≈ 2 V para encender y aguanta ≈ 20 mA.":
    "Kanchayta quq diodom. Kanchananpaqmi ≈ 2 V-ta munan, ≈ 20 mA-tataqmi aguantan.",
  Cables: "Cablekuna",
  "Cierran el circuito: si el camino se corta, no pasa corriente.":
    "Circuitota wichqanku: ñan kuchukuptinqa manam corriente pasanchu.",
  "Voltaje, corriente y resistencia": "Voltaje, corriente, resistencia",
  "La ley de Ohm": "Ohmpa leynin",
  "Tres palabras explican casi toda la electrónica. Aquí las vas a ver en acción con tu primer circuito simulado: una batería, una resistencia y un LED.":
    "Kimsa simikunam yaqa llapa electronicata willan. Kaypim llamkachkaqta qawanki, ñawpaq kaq simulasqa circuitoykiwan: huk bateria, huk resistencia, huk LED.",
  "Mueve los controles. Mira cómo cambia la corriente y el brillo del LED, y qué pasa si quitas demasiada resistencia.":
    "Controlkunata kuyuchiy. Qaway imaynam corriente, LED-pa kanchayninpas tikrakun, resistenciata nisyuta qichuptiykipas ima pasasqanta.",
  "La analogía del agua": "Yakuwan tupachiy",
  "Imagina una tubería. El voltaje (V) es la presión que empuja el agua. La corriente (I) es cuánta agua pasa por segundo. La resistencia (R) es qué tan angosta es la tubería.":
    "Huk tuberiapi yuyaymanay. Voltajeqa (V) yakuta tanqaq kallpam. Corrienteqa (I) sapa segundopi hayka yaku pasasqanmi. Resistenciañataqmi (R) tuberiapa hayka kichki kasqan.",
  "Más presión, más agua. Tubería más angosta, menos agua. Eso es todo lo que dice la ley de Ohm.":
    "Aswan tanqay kaptin, aswan yaku. Tuberia aswan kichki kaptin, aswan pisi yaku. Chayllatam Ohmpa leynin nin.",
  "La fórmula": "Formula",
  "V = I × R. Si despejas la corriente, I = V ÷ R. El voltaje se mide en voltios (V), la corriente en amperios (A) y la resistencia en ohmios (Ω).":
    "V = I × R. Corrienteta sapaqchaptiykiqa, I = V ÷ R. Voltajeqa voltiokunapim (V) tupukun, corrienteqa amperiokunapim (A), resistenciañataqmi ohmiokunapi (Ω).",
  "Un LED se come unos 2 V para encenderse, así que la corriente del circuito es I = (V − 2 V) ÷ R. Un LED común aguanta unos 20 mA (0,020 A); más que eso y se quema.":
    "Huk LED-mi kanchananpaq yaqa 2 V-ta mikun, chaymi circuitopa corrienten I = (V − 2 V) ÷ R. Riqsisqa LED-qa yaqa 20 mA-tam (0,020 A) aguantan; chaymanta aswan kaptinqa rupanmi.",
  "Si subes la resistencia y el voltaje queda igual, la corriente…":
    "Resistenciata wichachiptiyki, voltaje kikillan kaptin, corrienteqa…",
  Sube: "Wichan",
  Baja: "Uraykun",
  "No cambia": "Manam tikrakunchu",
  "I = V ÷ R: si R crece, I se hace más pequeña.":
    "I = V ÷ R: R wiñaptinqa, I aswan uchuymanmi tukun.",
  "Con 5 V, un LED (2 V) y una resistencia de 150 Ω, ¿cuánta corriente pasa?":
    "5 V-wan, huk LED-wan (2 V), 150 Ω resistenciawan, ¿hayka corrientetaq pasan?",
  "Unos 20 mA": "Yaqa 20 mA",
  "Unos 33 mA": "Yaqa 33 mA",
  "Unos 2 mA": "Yaqa 2 mA",
  "(5 − 2) ÷ 150 = 0,020 A, es decir 20 mA: justo el límite del LED.":
    "(5 − 2) ÷ 150 = 0,020 A, chayqa 20 mA: LED-pa aguantasqan patallanpi.",
  "¿Para qué sirve la resistencia junto al LED?":
    "¿Imapaqtaq LED-pa waqtanpi resistencia allin?",
  "Para que brille de otro color": "Huk colorwan kanchananpaq",
  "Para limitar la corriente y que no se queme":
    "Corrienteta harkananpaq, LED mana rupananpaq",
  "Sin resistencia, la corriente solo estaría limitada por la batería y el LED se dañaría.":
    "Mana resistenciayuq kaptinqa, baterialla corrienteta harkanman, LED-ñataqmi dañakunman.",

  // Lección 4
  "Serie y paralelo": "Serie, paralelo",
  "Cómo se conectan las piezas": "Imaynam piezakuna tinkikun",
  "Hay dos maneras básicas de conectar piezas: una detrás de otra (en serie) o cada una en su propio camino (en paralelo). Con dos focos y una batería de 9 V vas a ver por qué las luces de tu casa no se apagan todas cuando se quema una.":
    "Piezakunata tinkinapaqmi iskay ruway kan: huk hukpa qipanpi (seriepi) utaq sapakama kikinpa ñanninpi (paralelopi). Iskay focowan, 9 V bateriawan qawanki, imanasqam wasiykipi huk foco rupaptin mana llapanchu wañun.",
  "Cambia entre serie y paralelo, mueve la resistencia de cada foco y prueba a quitar uno.":
    "Seriemanta paraleloman tikray, sapa focopa resistencianta kuyuchiy, hukninta hurquytapas pruebay.",
  "En serie hay un solo camino: la corriente es la misma":
    "Seriepiqa huk ñanllam kan: corrienteqa kikillanmi",
  "En paralelo cada rama recibe el voltaje completo":
    "Paralelopiqa sapa ramam llapan voltajeta chaskin",
  "En serie las resistencias se suman; en paralelo, el total baja":
    "Seriepiqa resistenciakuna yapakun; paralelopiqa llapanmi uraykun",
  "Conecta los dos focos en paralelo.": "Iskaynin focota paralelopi tinkiy.",
  "En paralelo, quita el foco 2. ¿El foco 1 sigue encendido?":
    "Paralelopi, 2 focota hurquy. ¿1 foco kanchachkanraqchu?",
  "Ahora pasa a serie con el foco 2 quitado y mira qué le pasa al foco 1.":
    "Kunanqa 2 foco hurqusqa kachkaptin serieman pasay, 1 focota ima pasasqanta qaway.",
  "En serie y con los dos focos puestos, haz que el foco 1 brille más que el foco 2.":
    "Seriepi, iskaynin foco churasqa kaptin, 1 focota 2 focomanta aswanta kanchachiy.",
  "Batería de 9 V": "9 V bateria",
  "Mantiene el mismo voltaje en los dos tipos de conexión.":
    "Iskaynin tinkiypim kikin voltajeta hatallin.",
  "Foco 1 y foco 2": "1 foco, 2 foco",
  "Cada foco se comporta como una resistencia: mientras más potencia recibe, más brilla.":
    "Sapa focom resistencia hina: aswan potenciata chaskispaqa aswantam kanchan.",
  Rama: "Rama",
  "Cada camino separado por donde puede ir la corriente. En serie hay una sola; en paralelo, una por foco.":
    "Corrientepa rinan sapa rakisqa ñanmi. Seriepiqa hukllam kan; paralelopiqa sapa focopaq huk.",
  "En serie: un solo camino": "Seriepi: huk ñanlla",
  "En serie, la corriente tiene un único camino y pasa por todas las piezas, una tras otra. Por eso la corriente es la misma en todo el circuito.":
    "Seriepiqa corriente huk ñanllayuqmi, llapa piezakunantam pasan, huk hukpa qipanta. Chayraykum corrienteqa llapan circuitopi kikillan.",
  "Las resistencias se suman: R total = R1 + R2. El voltaje de la batería se reparte, y a la pieza con más resistencia le toca más voltaje. Si una pieza se desconecta, el camino se corta y todo se apaga.":
    "Resistenciakunam yapakun: R total = R1 + R2. Bateriapa voltajenmi rakikun, aswan resistenciayuq piezamanmi aswan voltaje tupan. Huk pieza paskakuptinqa ñanmi kuchukun, llapanmi wañun.",
  "En paralelo: un camino para cada una": "Paralelopi: sapakamapaq huk ñan",
  "En paralelo, cada pieza tiene su propia rama conectada directamente a la batería. Todas reciben el mismo voltaje y cada una toma la corriente que necesita.":
    "Paralelopiqa sapa piezam kikinpa ramanniyuq, chiqallanta bateriaman tinkisqa. Llapankum kikin voltajeta chaskinku, sapakamataqmi munasqan corrienteta hapin.",
  "Agregar ramas hace que la resistencia total baje, porque la corriente tiene más caminos por donde pasar. Y si una rama se desconecta, las demás siguen funcionando.":
    "Ramakunata yapaptinchikqa llapan resistenciam uraykun, corriente aswan achka ñanniyuq kasqanrayku. Huk rama paskakuptinpas, wakinkunaqa llamkachkankuraqmi.",
  "¿Dónde lo ves?": "¿Maypitaq qawanki?",
  "Los enchufes y focos de una casa están en paralelo: por eso puedes apagar una lámpara sin apagar la refrigeradora. En la placa madre pasa lo mismo: cada pieza se conecta en paralelo a las líneas de energía que seguimos en la lección 2.":
    "Wasipa enchufenkuna, foconkunapas paralelopim kachkan: chayraykum huk lamparata wañuchiyta atinki, refrigeradorata mana wañuchispa. Placa madrepipas kikillanmi: sapa piezam paralelopi tinkikun, 2 yachanapi qatisqanchik kallpa siqikunaman.",
  "La serie también se usa a propósito. La resistencia que protege a un LED va en serie con él, para que toda la corriente tenga que pasar por ella.":
    "Serietapas yachaspam llamkachinchik. LED-ta waqaychaq resistenciaqa paywan seriepim rin, llapan corriente paynintapuni pasananpaq.",
  "En un circuito en serie, si quitas un foco, el otro…":
    "Seriepi circuitopi, huk focota hurquptiyki, huknin focoqa…",
  "Brilla más": "Aswanta kanchan",
  "Se apaga": "Wañun",
  "Sigue igual": "Kikillan qipan",
  "En serie hay un solo camino. Si se corta en cualquier punto, deja de pasar corriente por todo el circuito.":
    "Seriepiqa huk ñanllam kan. Maypipas kuchukuptinqa, llapan circuitopim corriente manaña pasanchu.",
  "Dos resistencias de 100 Ω en serie equivalen a…":
    "100 Ω iskay resistencia seriepiqa kaymanmi tupan…",
  "50 Ω": "50 Ω",
  "100 Ω": "100 Ω",
  "200 Ω": "200 Ω",
  "En serie las resistencias se suman: 100 Ω + 100 Ω = 200 Ω. En paralelo, esas mismas dos darían 50 Ω.":
    "Seriepiqa resistenciakunam yapakun: 100 Ω + 100 Ω = 200 Ω. Paralelopiqa chay iskayllataq 50 Ω-ta qunman.",
  "En paralelo, cada foco recibe…": "Paralelopiqa sapa focom chaskin…",
  "El voltaje completo de la batería": "Bateriapa llapan voltajenta",
  "La mitad del voltaje": "Voltajepa kuskanninta",
  "Un voltaje distinto según su resistencia":
    "Resistencianman hina huk rikchaq voltajeta",
  "Cada rama va conectada directamente a la batería, así que todas reciben el mismo voltaje.":
    "Sapa ramam chiqallanta bateriaman tinkisqa, chaymi llapanku kikin voltajeta chaskinku.",

  // Lección 5
  "Potencia y calor": "Potencia, rupay",
  "Por qué se calientan las cosas": "Imanasqam imakunapas quñin",
  "Toda pieza por la que pasa corriente convierte parte de la energía en calor. La potencia nos dice cuánta. Aquí vas a calentar una resistencia, y hasta quemarla, sin ningún riesgo.":
    "Corriente pasasqan llapa piezam kallpapa huk rakinta rupayman tikran. Potenciam haykata chayta willawanchik. Kaypim huk resistenciata quñichinki, rupachinkipas, mana imapas manchakuypaq kaptin.",
  "Sube el voltaje o baja los ohmios y mira cómo cambia el color. Luego prueba con una resistencia más grande.":
    "Voltajeta wichachiy utaq ohmiokunata uraykachiy, colorpa imayna tikrakusqanta qaway. Chaymanta aswan hatun resistenciawan pruebay.",
  "P = V × I: la potencia se mide en vatios (W)":
    "P = V × I: potenciaqa vatiokunapim (W) tupukun",
  "En una resistencia, toda la potencia se vuelve calor":
    "Resistenciapiqa llapan potenciam rupayman tukun",
  "Cada pieza tiene una potencia máxima que aguanta":
    "Sapa piezam aguantasqan aswan hatun potenciayuq",
  "Haz que la resistencia disipe entre 0,1 y 0,25 W.":
    "Resistenciata 0,1 W-manta 0,25 W-kama rupayman tikrachiy.",
  "Ahora sobrecárgala: pásate de su potencia máxima.":
    "Kunanqa nisyuta qupay: aguantasqan potenciamanta pasachiy.",
  "Disipa más de 0,5 W sin sobrecargarla. Vas a necesitar una resistencia más grande.":
    "0,5 W-manta aswanta rupayman tikrachiy, mana nisyuta quspa. Aswan hatun resistenciatam munanki.",
  "En el simulador va de 0 a 12 V. Más voltaje empuja más corriente.":
    "Simuladorpim 0 V-manta 12 V-kama rin. Aswan voltajem aswan corrienteta tanqan.",
  "Convierte la energía eléctrica en calor. Su valor en ohmios decide cuánta corriente pasa.":
    "Electricidadpa kallpanta rupayman tikran. Ohmiokunapi valorninmi hayka corriente pasananta kamachin.",
  "Potencia máxima": "Aswan hatun potencia",
  "Lo que la resistencia puede disipar sin dañarse: 1/4 W, 1/2 W, 1 W o 2 W. A más potencia, más grande es.":
    "Resistenciapa mana dañakuspa rupayman tikray atisqan: 1/4 W, 1/2 W, 1 W utaq 2 W. Aswan potenciayuq kaspaqa aswan hatunmi.",
  "Potencia: energía por segundo": "Potencia: sapa segundopi kallpa",
  "La potencia (P) mide cuánta energía usa una pieza cada segundo. Se mide en vatios (W) y se calcula multiplicando voltaje por corriente: P = V × I.":
    "Potenciam (P) tupun huk piezapa sapa segundopi hayka kallpata llamkachisqanta. Vatiokunapim (W) tupukun, voltajeta corrientewan miraspam yupakun: P = V × I.",
  "Para tener una idea: un foco LED de casa usa unos 9 W, un cargador de celular entrega entre 5 y 20 W, y una hervidora eléctrica ronda los 2000 W.":
    "Yachanaykipaq: wasipi LED focoqa yaqa 9 W-tam llamkachin, celularpa cargadorninmi 5 W-manta 20 W-kama qun, electrica hervidorañataqmi yaqa 2000 W-ta.",
  "Todo termina en calor": "Llapanmi rupaypi tukun",
  "En una resistencia, toda esa potencia se convierte en calor. Si duplicas el voltaje, la corriente también se duplica, así que la potencia se multiplica por cuatro.":
    "Resistenciapiqa chay llapan potenciam rupayman tikrakun. Voltajeta iskay kutita ruwaptiykiqa, corrientepas iskay kutim tukun, chaymi potenciaqa tawa kutita mirakun.",
  "Cada pieza tiene una potencia máxima. Las resistencias pequeñas más comunes aguantan 1/4 de vatio. Si necesitas disipar más, usas una más grande, que tiene más superficie para soltar el calor.":
    "Sapa piezam aswan hatun potenciayuq. Aswan riqsisqa uchuy resistenciakunaqa 1/4 vatiotam aguantanku. Aswan rupayta hurquyta munaspaqa, aswan hatunta llamkachinki, rupayta kacharinanpaq aswan hatun hawayuq kasqanrayku.",
  "De vuelta a la placa": "Placaman kutispa",
  "Ahora se entiende por qué el procesador lleva un disipador con ventilador: uno potente puede pedir unos 100 A a 1,2 V, es decir, 120 W concentrados en un chip más pequeño que una galleta.":
    "Kunanmi hamutanchik imanasqam procesador ventiladorniyuq disipadorta apan: huk kallpasapa procesadormi 1,2 V-wan yaqa 100 A-ta mañanman, chayqa 120 W, galletamanta aswan uchuy chipllapi huñusqa.",
  "Y por qué los VRM llevan disipadores: al convertir 12 V en 1,2 V, pierden una parte de la energía en forma de calor.":
    "Imanasqam VRM-kuna disipadorniyuq kasqantapas: 12 V-ta 1,2 V-man tikraspam, kallpapa huk rakinta rupay hinata chinkachinku.",
  "¿Cómo se calcula la potencia?": "¿Imaynataq potencia yupakun?",
  "P = V × I": "P = V × I",
  "P = V ÷ I": "P = V ÷ I",
  "P = V + I": "P = V + I",
  "La potencia es el voltaje multiplicado por la corriente. V ÷ I es la resistencia.":
    "Potenciaqa voltaje corrientewan mirasqam. V ÷ I-qa resistenciam.",
  "Una pieza trabaja con 5 V y por ella pasan 0,5 A. ¿Cuánta potencia usa?":
    "Huk piezam 5 V-wan llamkan, paynintam 0,5 A pasan. ¿Hayka potenciatataq llamkachin?",
  "2,5 W": "2,5 W",
  "10 W": "10 W",
  "5,5 W": "5,5 W",
  "5 V × 0,5 A = 2,5 W.": "5 V × 0,5 A = 2,5 W.",
  "Si a la misma resistencia le duplicas el voltaje, la potencia…":
    "Kikin resistenciaman voltajeta iskay kutita ruwaptiyki, potenciaqa…",
  "Se duplica": "Iskay kutim tukun",
  "Se multiplica por cuatro": "Tawa kutitam mirakun",
  "Al duplicar el voltaje también se duplica la corriente, y 2 × 2 = 4.":
    "Voltajeta iskay kutita ruwaptinchikqa corrientepas iskay kutim tukun, 2 × 2 = 4.",
};

export default dict;
