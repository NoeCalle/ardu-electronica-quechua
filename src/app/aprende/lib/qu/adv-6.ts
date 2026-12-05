// Nivel avanzado: lecciones "Energía solar y baterías" y "Proyecto: fitotoldo inteligente", con sus simuladores.
const dict: Record<string, string> = {
  // --- Lección: energía solar
  "Energía solar y baterías": "Intipa kallpan, bateriakuna",
  "Electrónica lejos del enchufe": "Enchufemanta karupi electronica",
  "En la chacra, en el corral o junto al reservorio no hay enchufes. Pero en la sierra sobra otra cosa: sol. Con un panel pequeño y una batería, tu proyecto puede trabajar solo, de día y de noche.":
    "Chakrapi, kanchapi, reservoriopa waqtanpipas manam enchufe kanchu. Ichaqa sallqapiqa huk kaqmi puchun: inti. Uchuy panelwan bateriawan proyectoykiqa sapallanmi llamkanman, punchawpas tutapas.",
  "Elige qué vas a alimentar y cuántas horas de noche. Mira si el sol del día alcanza para pagar el consumo.":
    "Imaman kallpata qunaykita, tuta hayka hora llamkananta akllay. Qaway: ¿punchawpa intin gastopaq aypanchu?",
  "El panel solo da energía con sol; la batería la guarda para la noche":
    "Panelqa intiwanllam kallpata qun; bateriañataq tutapaq waqaychan",
  "La cuenta clave: mAh = mA × horas": "Hatun yupay: mAh = mA × hora",
  "Una batería dura más años si nunca la vacías del todo":
    "Bateriaqa aswan achka watam kawsan, mana haykapipas llapanta chusaqyachiptiyki",
  "Deja pasar un día soleado completo sin que la batería se agote.":
    "Huk inti punchaw tukuyninta pasachun, bateria mana tukukuspa.",
  "Con el Arduino y 8 horas de noche alcanza. Solo espera a que el día termine.":
    "Arduinowan, tuta 8 horawan aypanmi. Punchaw tukunallanta suyay.",
  "Ahora agota la batería: elige un consumo y unas horas que el panel no pueda pagar.":
    "Kunanqa bateriata tukuchiy: panelpa mana aypasqan gastota horakunatapas akllay.",
  "La bomba gasta 300 mA. Ponla a trabajar muchas horas.":
    "Bombaqa 300 mA-tam gastan. Achka horata llamkachiy.",
  "Haz trabajar la bomba 4 horas o más de noche sin que se apague.":
    "Bombata tuta 4 horata utaq aswanta llamkachiy, mana wañuspa.",
  "Haz la cuenta antes: 300 mA × horas no debe pasar de lo que hay en la batería al anochecer.":
    "Ñawpaqta yupay: 300 mA × horaqa tutayaypi bateriapi kaqmanta manam aswanchu kanan.",
  "Día nublado con el Arduino: termina el día con la batería igual o más llena que al empezar.":
    "Puyu punchaw, Arduinowan: punchawta tukuy, bateria qallariypi hina utaq aswan huntasqa kachkaptin.",
  "Con nubes entra más o menos la tercera parte. Baja las horas hasta que lo que sale sea menos que lo que entra.":
    "Puyuwanqa yaqa kimsa kaq rakillanmi yaykun. Horakunata pisiyachiy, lluqsiq yaykuqmanta aswan pisi kanankama.",
  "Panel solar pequeño": "Uchuy inti panel",
  "Convierte la luz del sol en electricidad. Uno de 6 V y cerca de 1 W entrega hasta unos 200 mA a pleno sol, y nada de noche.":
    "Intipa kanchayninta electricidadman tikran. 6 V-niyuq, yaqa 1 W-niyuq panelqa sinchi intipi yaqa 200 mA-kama qun, tutañataq mana imatapas.",
  "Módulo de carga": "Huntachina modulo",
  "Una plaquita que va entre el panel y la batería. Deja de cargar cuando la batería está llena y la protege para que no se vacíe del todo.":
    "Uchuy placacha, panelwan bateriawan chawpinpi rin. Bateria huntasqa kaptin manaña huntachinchu. Llapan mana chusaqyananpaqpas waqaychan.",
  "Batería recargable": "Musuqmanta huntachina bateria",
  "El depósito de energía. Su tamaño se mide en mAh: una de 2000 mAh puede dar 100 mA durante 20 horas.":
    "Kallpa waqaychana. Sayayninqa mAh-pim tupukun: 2000 mAh-niyuq bateriaqa 100 mA-ta 20 horata quyta atin.",
  "El consumo": "Gasto",
  "Todo lo que gasta energía: el Arduino, los sensores, un LED, una bomba. Se mide en mA. Cuanto más gasta, más rápido vacía la batería.":
    "Kallpata gastaq llapan: Arduino, sensorkuna, LED, bomba. mA-pim tupukun. Aswanta gastaspaqa, bateriata aswan utqayllam chusaqyachin.",
  "El sol como enchufe": "Inti, enchufe hina",
  "Un panel solar convierte la luz en electricidad. No tiene piezas que se muevan ni hace ruido. Mientras le dé el sol, entrega corriente: mucha al mediodía, poca al amanecer y nada de noche.":
    "Inti panelqa kanchayta electricidadman tikran. Manam kuyuq piezayuqchu, manataqmi chaqwanchu. Inti chayaptinqa corrienteta qun: chawpi punchawpi achkata, achikyaypi pisita, tutañataq mana imatapas.",
  "En la sierra el sol rinde más que en la costa. El aire es más delgado y limpio, hay menos neblina y el cielo pasa muchos meses despejado. Por eso un panel pequeño, bien orientado hacia el sol del mediodía, da bastante energía.":
    "Sallqapiqa intim costapimanta aswanta qun. Wayraqa aswan llañum, aswan chuyam; puyupas pisillam, cieloñataq achka killa chuya kachkan. Chayraykum uchuy panelpas, chawpi punchaw intiman allinta qawachisqa, achka kallpata qun.",
  "La batería es el depósito": "Bateriam waqaychana",
  "Como el sol se va cada tarde, hace falta guardar energía. La batería recargable es como un reservorio de agua: de día se llena y de noche se gasta.":
    "Intiqa sapa tardem ripun, chayraykum kallpata waqaychana. Musuqmanta huntachina bateriaqa yaku reservorio hinam: punchaw huntakun, tutañataq gastakun.",
  "El tamaño de ese reservorio se mide en miliamperios hora, mAh. Una batería de 2000 mAh puede dar 2000 mA durante 1 hora, 200 mA durante 10 horas o 20 mA durante 100 horas.":
    "Chay reservoriopa sayayninqa miliamperio horapim tupukun, mAh. 2000 mAh-niyuq bateriaqa 2000 mA-ta 1 horata qunman, 200 mA-ta 10 horata, utaq 20 mA-ta 100 horata.",
  "La cuenta que hay que hacer": "Ruwana yupay",
  "Lo que sale: multiplica el consumo por las horas de uso. Un Arduino con sensores gasta unos 60 mA. En 8 horas de noche son 60 × 8 = 480 mAh. Lo que entra: un panel de 200 mA no da 200 mA todo el día. En un día soleado junta unos 1500 mAh, y en uno nublado apenas la tercera parte.":
    "Lluqsiq: gastota llamkasqan horakunawan miray. Sensorniyuq Arduinoqa yaqa 60 mA-tam gastan. Tuta 8 horapiqa 60 × 8 = 480 mAh. Yaykuq: 200 mA-niyuq panelqa manam tukuy punchawchu 200 mA-ta qun. Inti punchawpiqa yaqa 1500 mAh-tam huñun, puyu punchawpiñataq kimsa kaq rakillanta.",
  "Si entra más de lo que sale, el proyecto puede funcionar todos los días. Si sale más de lo que entra, tarde o temprano se apaga. En la vida real siempre se pierde un poco en el camino, así que deja margen: que entre bastante más de lo que sale.":
    "Lluqsiqmanta aswan yaykuptinqa, proyectoqa sapa punchawmi llamkanman. Yaykuqmanta aswan lluqsiptinqa, haykapipas wañunqam. Chiqap kawsaypiqa ñanpi pisi kallpa sapa kuti chinkan. Chayrayku puchuqta saqiy: lluqsiqmanta aswan achkaraq yaykuchun.",
  "Cuida tu batería": "Bateriaykita cuiday",
  "A las baterías no les gusta quedarse vacías ni cargarse de más: se malogran y duran pocos años. Por eso nunca se conecta el panel directo a la batería. En medio va un módulo de carga, que corta cuando está llena y apaga el consumo antes de que se vacíe.":
    "Bateriakunaqa chusaq kayta, nisyu huntachisqa kaytapas manam munankuchu: waqllikunku, pisi watallatam kawsanku. Chayraykum panelqa manam haykapipas bateriaman chiqanta tinkikunchu. Chawpinpim huntachina modulo rin: huntasqa kaptin harkan, manaraq chusaqyachkaptintaq gastota wañuchin.",
  "Todo esto trabaja con voltajes bajos, de 4 a 6 V, que no dan descarga. Pero una batería maltratada puede calentarse mucho: no la golpees, no la perfores y nunca juntes sus dos polos con un cable. Pide a un adulto que te ayude a conectarla.":
    "Kay llapanmi uchuy voltajewan llamkan, 4 V-manta 6 V-kama; chayqa manam runata hapinchu. Ichaqa mana allin cuidasqa bateriaqa anchatam quñinman: ama takaychu, ama uchkuychu, iskaynin polontapas ama haykapipas cablewan tinkiychu. Kuraq runata mañakuy tinkiyta yanapasunaykipaq.",
  "Una batería de 2000 mAh alimenta un circuito que gasta 100 mA. ¿Cuánto dura, más o menos?":
    "2000 mAh-niyuq bateriam 100 mA gastaq circuitoman kallpata qun. ¿Yaqa hayka unaytaq kawsan?",
  "2 horas": "2 hora",
  "20 horas": "20 hora",
  "200 horas": "200 hora",
  "2000 mAh ÷ 100 mA = 20 horas. Los mAh se dividen entre el consumo en mA.":
    "2000 mAh ÷ 100 mA = 20 hora. mAh-tam mA-pi gastowan rakina.",
  "¿Qué pasa con el panel en un día muy nublado?":
    "¿Imataq panelwan pasan ancha puyu punchawpi?",
  "Da la misma energía que con sol": "Intiwan hina kikin kallpata qun",
  "Da mucha menos energía": "Aswan pisi kallpallata qun",
  "Se malogra": "Waqllikun",
  "Con nubes llega menos luz, así que el panel entrega mucha menos corriente. Por eso se calcula con margen.":
    "Puyuwanqa aswan pisi kanchaymi chayamun, chaymi panelqa aswan pisi corrientellata qun. Chayraykum puchuqniyuqta yupana.",
  "¿Para qué sirve el módulo de carga?": "¿Imapaqtaq huntachina modulo?",
  "Para que el panel dé más voltaje": "Panel aswan voltajeta qunanpaq",
  "Para proteger la batería: corta cuando está llena y antes de que se vacíe":
    "Bateriata waqaychanapaq: huntasqa kaptin, manaraq chusaqyachkaptinpas harkan",
  "Para que la batería pese menos": "Bateria aswan pisita llasananpaq",
  "El módulo cuida la batería. Sin él puede cargarse de más o vaciarse del todo, y se malogra.":
    "Moduloqa bateriata cuidan. Mana chaywanqa nisyuta huntakunman utaq llapan chusaqyanman, hinaspa waqllikunman.",

  // --- Simulador: energía solar
  "La batería se agotó a las {hora}. Salió más energía de la que entró: baja el consumo o las horas.":
    "Bateriaqa {hora} horatam tukukurqun. Yaykuqmanta aswan kallpam lluqsirqa: gastota utaq horakunata pisiyachiy.",
  "Día completo: la batería terminó en {b} %, igual o más llena que al empezar. Así puede seguir todos los días.":
    "Punchaw tukukun: bateriaqa {b} %-pim tukurqa, qallariypi hina utaq aswan huntasqa. Chaynaqa sapa punchawmi qatipanman.",
  "Día completo, pero la batería terminó en {b} %, menos que al empezar. Si todos los días son así, se irá vaciando.":
    "Punchaw tukukun, ichaqa bateriaqa {b} %-pim tukurqa, qallariypimanta aswan pisi. Sapa punchaw chayna kaptinqa, chusaqyaspam rinqa.",
  "Batería llena: el módulo de carga corta el paso para protegerla.":
    "Bateria huntasqa: huntachina modulom harkan, waqaychananpaq.",
  "Son las {hora}. Con nubes, el panel solo da {i} mA.":
    "{hora} horam. Puyuwanqa panel {i} mA-llatam qun.",
  "Son las {hora}. El panel carga la batería con {i} mA.":
    "{hora} horam. Panelmi bateriata {i} mA-wan huntachin.",
  "Son las {hora}. De noche el panel no da nada: {carga} gasta {i} mA de la batería.":
    "{hora} horam. Tutaqa panel manam imatapas qunchu: {carga} bateriamanta {i} mA-ta gastan.",
  "Son las {hora}. Todo apagado: la batería descansa hasta que salga el sol.":
    "{hora} horam. Llapan wañusqa: bateriaqa inti lluqsimunankama samachkan.",
  "Un día de sol": "Huk inti punchaw",
  "Panel · batería · consumo": "Panel · bateria · gasto",
  "Panel solar que carga una batería de día y un consumo que la gasta de noche. Batería al {p} %.":
    "Inti panelmi punchaw bateriata huntachin, tutañataq huk gasto chusaqyachin. Bateria {p} %-pi.",
  "SIN ENERGÍA": "MANA KALLPAYUQ",
  Entra: "Yaykun",
  Sale: "Lluqsin",
  "Qué alimentas": "Imamanmi kallpata qunki",
  LED: "LED",
  Arduino: "Arduino",
  Bomba: "Bomba",
  Cielo: "Cielo",
  Soleado: "Intiyuq",
  Nublado: "Puyusqa",
  "Repetir el día": "Punchawta kutipay",
  Repetir: "Kutipay",
  "Horas de uso de noche": "Tuta llamkasqan horakuna",
  "Arduino con sensores": "Sensorniyuq Arduino",
  ARDUINO: "ARDUINO",
  BOMBA: "BOMBA",

  // --- Lección: proyecto fitotoldo
  "Proyecto: fitotoldo inteligente": "Proyecto: yachaysapa fitotoldo",
  "Cuida las plantas día y noche": "Yurakunata punchawpas tutapas cuiday",
  "Un fitotoldo es un invernadero de plástico. Adentro crecen verduras aunque afuera caiga helada. Pero alguien tiene que cuidarlo: abrir cuando hace calor, abrigar cuando hiela y regar a tiempo. En este proyecto ese cuidador será un Arduino, con todo lo que ya aprendiste.":
    "Fitotoldoqa plasticomanta invernaderom. Ukunpim verdurakuna wiñan, hawapi qasaptinpas. Ichaqa pipas cuidananmi: rupaptin kichanan, qasaptin quñichinan, tiempollanpi parqunan. Kay proyectopiqa chay cuidaqqa Arduinom kanqa, ña yachakusqayki llapanwan.",
  "Deja correr el día y mira cómo están las plantas. Ajusta los tres límites y reinicia el día para probar de nuevo.":
    "Punchawta purichiy, yurakuna imayna kasqanta qaway. Kimsa limiteta allichay, hinaspa punchawta musuqmanta qallariy, huktawan pruebanaykipaq.",
  "Dos sensores: el DHT11 mide el aire y otro mide la tierra":
    "Iskay sensor: DHT11-mi wayrata tupun, huknintaq allpata",
  "Tres relés: ventilador, luz de calor y bomba de riego":
    "Kimsa rele: ventilador, quñi kanchay, parquna bomba",
  "Límites dobles para que los relés no cambien a cada rato":
    "Iskay limite, relekuna mana sapa ratu tikrakunanpaq",
  "Protege de la helada: que adentro no baje de 4 °C en toda la madrugada.":
    "Qasamanta waqaychay: ukupi tukuy achikyaqta 4 °C-manta ama uraykachunchu.",
  "Sube el límite «Abrigar bajo» a 5 °C o más y reinicia el día. La luz debe encender antes de que haga demasiado frío.":
    "«Quñichiy, aswan pisi kaptin» limiteta 5 °C-man utaq aswanman wichachiy, hinaspa punchawta musuqmanta qallariy. Kanchayqa manaraq nisyu chiri kachkaptinmi hapinan.",
  "Logra un día completo sin que las plantas pasen frío, calor ni sed.":
    "Huk punchawta tukuyninta aypay, yurakuna mana chiriwan, mana rupaywan, mana yakunayaywan ñakarispa.",
  "El resumen del final dice qué falló. Cambia ese límite y reinicia el día.":
    "Tukuypi pisillapi willakuymi ima pantasqanta nin. Chay limiteta tikray, hinaspa punchawta musuqmanta qallariy.",
  "Cuida el agua: termina un día sin sed usando menos de 2 litros.":
    "Yakuta cuiday: huk punchawta mana yakunayaywan tukuy, 2 litromanta aswan pisita gastaspa.",
  "Regar cuando la tierra todavía está húmeda gasta agua. Baja el límite de riego, pero no tanto que las plantas pasen sed.":
    "Allpa nuyuraq kachkaptin parquyqa yakutam usuchin. Parquy limiteta uraykachiy, ichaqa ama nisyutachu, yurakuna ama yakunayananpaq.",
  "Arduino Uno": "Arduino Uno",
  "El cerebro. Lee los sensores una y otra vez, compara con los límites y decide qué encender.":
    "Ñutqu. Sensorkunata kutin kutin qawan, limitekunawan tupachin, hinaspa imata hapichinanta akllan.",
  "Sensor DHT11": "DHT11 sensor",
  "Mide la temperatura y la humedad del aire dentro del fitotoldo.":
    "Fitotoldo ukupi wayrapa temperaturanta humedadnintapas tupun.",
  "Sensor de humedad del suelo": "Allpapa humedadnin sensor",
  "Clavado en la tierra, avisa cuando las plantas tienen sed.":
    "Allpaman takyachisqa, yurakuna yakunayaptin willan.",
  "Tres relés": "Kimsa rele",
  "Los interruptores que maneja el Arduino. Cada uno enciende una cosa: el ventilador, la luz de calor o la bomba.":
    "Arduinopa kamachisqan interruptorkuna. Sapakamam huk kaqta hapichin: ventiladorta, quñi kanchayta utaq bombata.",
  "Ventilador, luz de calor y bomba": "Ventilador, quñi kanchay, bomba",
  "Los que hacen el trabajo. Todos son de bajo voltaje, de 5 a 12 V, y tienen su propia fuente de energía.":
    "Llamkayta ruwaqkuna. Llapankum uchuy voltajeyuq, 5 V-manta 12 V-kama, kikinkupa kallpa fuenteyuqtaq.",
  "Qué pieza hace qué": "Mayqin pieza imata ruwan",
  "Los sensores son los sentidos. El DHT11 mide la temperatura y la humedad del aire. El sensor de suelo dice cuánta agua queda en la tierra. El Arduino es el cerebro: lee, compara y decide.":
    "Sensorkunaqa ñawi rinri hinam. DHT11-mi wayrapa temperaturanta humedadnintapas tupun. Allpa sensormi allpapi hayka yaku puchusqanta nin. Arduinom ñutqu: qawan, tupachin, akllan.",
  "Los relés son las manos. Un pin del Arduino no tiene fuerza para mover un ventilador o una bomba. Por eso cada pin maneja un relé, y el relé enciende la pieza grande con otra fuente de energía.":
    "Relekunam makikuna. Arduinopa pinninqa manam kallpayuqchu ventiladorta utaq bombata kuyuchinanpaq. Chayraykum sapa pin huk releta kamachin, releñataq hatun piezata huk kallpa fuentewan hapichin.",
  "Tres decisiones": "Kimsa akllay",
  "El programa repite tres preguntas sin descansar. ¿Hace mucho calor adentro? Enciende el ventilador. ¿Hace mucho frío? Enciende la luz de calor. ¿La tierra está seca? Enciende la bomba.":
    "Programaqa kimsa tapukuyta mana samaspa kutipan. ¿Ukupi anchachu rupan? Ventiladorta hapichin. ¿Anchachu chiri? Quñi kanchayta hapichin. ¿Allpa chakichu? Bombata hapichin.",
  "Cada pregunta es un if con un límite, igual que cuando leíste tu primer sensor. Lo nuevo es que ahora son tres a la vez, y que tú eliges los límites pensando en lo que la planta necesita.":
    "Sapa tapukuymi huk if, limiteyuq, ñawpaq kaq sensorniykita qawasqaykipi hina. Musuq kaqqa: kunanqa kimsam kuska kan, qamtaqmi limitekunata akllanki, yurapa munasqanta yuyaymanaspa.",
  "Límites dobles": "Iskay limite",
  "Con un solo límite hay un problema. Si el ventilador enciende a 30 °C y apaga a 29,9 °C, se pasará la tarde encendiendo y apagando. Los relés se gastan con cada cambio.":
    "Huk limitellawanqa sasachakuymi kan. Ventilador 30 °C-pi hapiptin, 29,9 °C-pi wañuptinqa, tukuy tardem hapispa wañuspa kanqa. Relekunaqa sapa tikraypim tukukun.",
  "La solución es usar dos límites: encender por encima de 30 °C y apagar recién por debajo de 28 °C. Ese espacio entre los dos se llama histéresis. Lo mismo vale para la luz de calor y para el riego.":
    "Allichanapaqqa iskay limitetam churana: 30 °C-manta hawapi hapichiy, 28 °C-manta urapiraq wañuchiy. Iskayninpa chawpinpi kaqmi histeresis sutiyuq. Kikillantaqmi quñi kanchaypaqpas parquypaqpas.",
  "Del simulador a la chacra": "Simuladormanta chakraman",
  "En un fitotoldo de verdad usa solo bajo voltaje: ventiladores de 12 V, una bomba pequeña de 5 a 12 V y una luz o calentador de 12 V. Nunca conectes nada al enchufe de la pared. Todo puede funcionar con una batería y un panel solar.":
    "Chiqap fitotoldopiqa uchuy voltajellata llamkachiy: 12 V-niyuq ventiladorkuna, 5 V-manta 12 V-kama uchuy bomba, 12 V-niyuq kanchay utaq quñichiq. Pirqapi enchufemanqa ama haykapipas imatapas tinkiychu. Llapanmi bateriawan inti panelwan llamkanman.",
  "Guarda también los datos, como aprendiste antes: la temperatura de cada hora te dirá si tus límites fueron buenos. Empieza con una sola parte, por ejemplo el riego. Cuando funcione bien, suma las otras.":
    "Willakuykunatapas waqaychay, ñawpaqta yachakusqaykiman hina: sapa horapa temperaturanmi limiteykikuna allin kasqanta willasunki. Huk partellawan qallariy, parquywan hina. Allinta llamkaptin, hukkunata yapay.",
  "¿Por qué el Arduino usa un relé para encender la bomba?":
    "¿Imanasqataq Arduino releta llamkachin bombata hapichinanpaq?",
  "Porque la bomba necesita más corriente de la que puede dar un pin":
    "Bombaqa huk pinpa quy atisqanmanta aswan corrienteta munasqanrayku",
  "Porque el relé mide la humedad": "Rele humedadta tupusqanrayku",
  "Porque así la bomba gasta menos agua":
    "Chaynapi bomba aswan pisi yakuta gastasqanrayku",
  "Un pin da muy poca corriente. El relé es un interruptor que el pin maneja, y deja pasar la energía de otra fuente.":
    "Pinqa ancha pisi corrientellatam qun. Releqa pinpa kamachisqan interruptormi, huk fuentepa kallpantataq pasachin.",
  "¿Para qué sirven los límites dobles?": "¿Imapaqtaq iskay limite?",
  "Para que el sensor mida más rápido": "Sensor aswan utqaylla tupunanpaq",
  "Para que el relé no encienda y apague a cada rato":
    "Rele mana sapa ratu hapinanpaq wañunanpaq",
  "Para gastar más energía": "Aswan kallpata gastanapaq",
  "Con dos límites, el relé enciende en un valor y apaga en otro. Así cambia pocas veces y dura más.":
    "Iskay limitewanqa, releqa huk valorpi hapin, huk valorpitaq wañun. Chaynapim pisi kutillata tikrakun, aswan unaytataq kawsan.",
  "Esta noche caerá helada. ¿Qué debe hacer el fitotoldo inteligente?":
    "Kunan tutam qasanqa. ¿Imatataq yachaysapa fitotoldo ruwanan?",
  "Encender el ventilador": "Ventiladorta hapichiy",
  "Regar más": "Aswanta parquy",
  "Encender la luz de calor antes de que adentro haga demasiado frío":
    "Quñi kanchayta hapichiy, ukupi manaraq nisyu chiri kachkaptin",
  "La luz de calor sube unos grados la temperatura. Debe encender antes de llegar al frío que daña a las plantas.":
    "Quñi kanchayqa temperaturata huk iskay gradota wichachin. Yurakunata waqllichiq chiriman manaraq chayachkaspam hapinan.",

  // --- Simulador: fitotoldo
  "Pasaron frío {h} h.": "{h} h chiriwan ñakarirqaku.",
  "Pasaron calor {h} h.": "{h} h rupaywan ñakarirqaku.",
  "Pasaron sed {h} h.": "{h} h yakunayarqaku.",
  "Día terminado: {ok} h de 24 en rango ideal · {agua} L de agua · {n} cambios de relé.":
    "Punchaw tukukun: 24 horamanta {ok} h allinlla · {agua} L yaku · {n} rele tikray.",
  "¡Ninguna planta sufrió!": "¡Manam mayqin yurapas ñakarirqachu!",
  "Cambia los límites y reinicia el día.":
    "Limitekunata tikray, hinaspa punchawta musuqmanta qallariy.",
  "Las plantas pasan frío: adentro hay {t} °C. La luz de calor debe encender antes.":
    "Yurakuna chiriwan ñakarichkan: ukupi {t} °C kachkan. Quñi kanchaymi aswan ñawpaqta hapinan.",
  "Las plantas pasan calor: adentro hay {t} °C. El ventilador debe encender antes.":
    "Yurakuna rupaywan ñakarichkan: ukupi {t} °C kachkan. Ventiladormi aswan ñawpaqta hapinan.",
  "Las plantas tienen sed: el suelo está en {s} %. Hay que regar antes.":
    "Yurakuna yakunayachkan: allpaqa {s} %-pim kachkan. Aswan ñawpaqtam parquna.",
  "Afuera cae la helada ({o} °C), pero adentro las plantas están abrigadas.":
    "Hawapi qasachkan ({o} °C), ichaqa ukupi yurakunaqa quñillapim kachkan.",
  "Plantas contentas: ni frío, ni calor, ni sed.":
    "Yurakuna kusisqa: mana chiri, mana rupay, mana yakunayay.",
  VENTILADOR: "VENTILADOR",
  "LUZ DE CALOR": "QUÑI KANCHAY",
  RIEGO: "PARQUY",
  "Un día en el fitotoldo": "Fitotoldopi huk punchaw",
  "Sensores · relés · plantas": "Sensorkuna · relekuna · yurakuna",
  "Fitotoldo con plantas, ventilador, luz de calor y riego. Adentro hay {t} °C y afuera {o} °C.":
    "Fitotoldo: yurakunayuq, ventiladorniyuq, quñi kanchayniyuq, parquyniyuq. Ukupi {t} °C, hawapi {o} °C.",
  HELADA: "QASA",
  AFUERA: "HAWAPI",
  Dentro: "Ukupi",
  Aire: "Wayra",
  Suelo: "Allpa",
  Agua: "Yaku",
  Modo: "Modo",
  Automático: "Automatico",
  Manual: "Manual",
  "Reiniciar el día": "Musuqmanta qallariy",
  "Ventilar sobre": "Wayrachiy, aswan kaptin",
  "Abrigar bajo": "Quñichiy, aswan pisi kaptin",
  "Regar bajo": "Parquy, aswan pisi kaptin",
  Ventilador: "Ventilador",
  "Luz de calor": "Quñi kanchay",
  Riego: "Parquy",
  Velocidad: "Utqay kaynin",
};

export default dict;
