// Quechua chanka: proyectos «Luz de noche automática» y «Dado electrónico».
// Traducción hecha por una IA: debe revisarla una persona hablante de quechua ayacuchano.
const dict: Record<string, string> = {
  // ── Comunes con otros proyectos (mismo texto que en proy-1) ──
  "Transistor NPN": "NPN transistor",
  "Protoboard y cables": "Protoboard, cablekuna",
  "Qué vas a construir": "Imatam ruwanki",
  "Cómo funciona": "Imaynam llamkan",
  "Qué necesitas": "Imakunatam munanki",
  "Pasos de armado": "Huñunapaq ruwaykuna",
  "Cómo probarlo": "Imaynatam pruebana",

  // ── Lección: luz de noche automática ──
  "Proyecto: luz de noche automática":
    "Proyecto: kikillanmanta kanchaq tuta kanchay",
  "Una lámpara que se enciende sola al oscurecer":
    "Tutayaptin kikillanmanta kanchaq lampara",
  "Vas a armar una lámpara que nadie tiene que prender. Cuando el sol se va, un sensor de luz lo nota y un transistor enciende el LED. Cuando amanece, se apaga sola. No lleva Arduino ni programa: solo cinco piezas y una pila.":
    "Mana pipapas kanchachinan lamparatam huñunki. Inti yaykuptinmi kanchay sensor musyan, transistorñataq LED-ta kanchachin. Achikyaptinqa kikillanmantam wañun. Manam Arduinoyuqchu, manataqmi programayuqchu: pichqa piezalla, huk pilalla.",
  "Elige dónde pones la lámpara y coloca el LDR en su sitio. Luego gira la perilla y mueve la hora para recorrer el día. Las barras naranjas muestran cuándo alumbra, y arriba ves cuántas noches dura la pila.":
    "Lamparata maypi churanaykita akllay, LDR-tapas sitionpi churay. Chaymantañataq muyuchinata muyuchiy, horatapas kuyuchiy tukuy punchawta purinaykipaq. Naranja barrakunam haykap kanchasqanta qawachin; hanaypitaq qawanki pila hayka tutapaq aypasqanta.",
  "El LDR va abajo en el divisor: al oscurecer, el voltaje del medio sube":
    "LDR-qa rakiqpa urayninpim rin: tutayaptinmi chawpi voltaje wichan",
  "El transistor enciende el LED cuando el divisor pasa de 0,7 V":
    "Rakiq 0,7 V-ta llalliptinmi transistor LED-ta kanchachin",
  "La perilla R1 elige a qué hora del atardecer se enciende la lámpara":
    "R1 muyuchinam akllan inti yaykuypi ima horata lampara kanchananta",
  "Arma bien el divisor: la lámpara debe estar apagada a mediodía y encendida a medianoche.":
    "Rakiqta allinta huñuy: lamparaqa chawpi punchawpi wañusqam kanan, chawpi tutapiñataq hapisqa.",
  "Mira qué pasa con el LDR arriba. Después elige «LDR abajo»: a oscuras el LDR crece y el voltaje del medio sube.":
    "Qaway LDR hanaypi kaptin ima pasasqanta. Chaymanta «LDR uraypi» nisqata akllay: tutayaqpim LDR hatunyan, chawpi voltajepas wichan.",
  "En la ventana, ajusta la perilla para que la lámpara no se encienda antes de las 18:00.":
    "Ventanapi, muyuchinata allichay, lampara 18:00 horamanta ñawpaqta ama kanchananpaq.",
  "Sube la perilla R1 hasta 380 kΩ o más. Las barras naranjas no deben empezar antes de las 18:00.":
    "R1 muyuchinata 380 kΩ-kama utaq aswanman wichachiy. Naranja barrakunaqa manam 18:00 horamanta ñawpaqta qallarinanchu.",
  "Lleva la lámpara al cuarto. Debe apagarse sola cuando prenden el foco, a las 20:00, y volver a alumbrar a las 22:00.":
    "Lamparata cuartoman apay. 20:00 horata focota kanchachiptinkum kikillanmanta wañunan, 22:00 horatañataq musuqmanta kanchanan.",
  "El cuarto es más oscuro que la ventana. Si la lámpara alumbra a mediodía, sube la perilla hasta 310 kΩ o más.":
    "Cuartoqa ventanamanta aswan tutayaqmi. Lampara chawpi punchawpi kanchaptinqa, muyuchinata 310 kΩ-kama utaq aswanman wichachiy.",
  "En el corral no hay enchufe. Consigue que la pila dure 12 noches o más.":
    "Kanchapiqa manam enchufe kanchu. Pilata 12 tutapaq utaq aswanpaq aypachiy.",
  "Menos corriente en el LED, más noches. Prueba la resistencia de 2,2 kΩ o sube la perilla. El LED brilla menos, pero dura más.":
    "LED-pi aswan pisi corriente, aswan achka tuta. 2,2 kΩ resistenciata pruebay utaq muyuchinata wichachiy. LED aswan pisillatam kanchan, ichaqa pila aswan unaytam aypan.",
  "El ojo de la lámpara. Con luz deja pasar la corriente; a oscuras casi no. No tiene lado: va en cualquier sentido.":
    "Lamparapa ñawin. Kanchaywanqa corrienteta pasachin; tutayaqpiqa yaqa manam. Manam lawniyuqchu: mayqin lawmanpas churakunmi.",
  "El interruptor. Sirve un 2N2222 o un BC547. Recibe un poquito de corriente en la base y enciende el LED.":
    "Interruptor. 2N2222 utaq BC547 allinmi. Basenpi pisi corrientellata chaskispam LED-ta kanchachin.",
  "La lámpara. Uno amarillo o rojo gasta poco. Uno blanco alumbra más. La pata larga es el positivo.":
    "Lampara. Qillu utaq puka kaqmi pisillata tukun. Yuraq kaqñataq aswanta kanchan. Suni chakinmi positivo.",
  "Resistencias de 10 kΩ y 470 Ω": "10 kΩ, 470 Ω resistenciakuna",
  "La de 10 kΩ va junto a la perilla y cuida la base del transistor. La de 470 Ω protege al LED. Ten a mano una de 1 kΩ y otra de 2,2 kΩ para ahorrar pila.":
    "10 kΩ kaqmi muyuchinapa waqtanpi rin, transistorpa basentam amachan. 470 Ω kaqñataq LED-ta amachan. 1 kΩ-tapas 2,2 kΩ-tapas makillaykipi hapiy, pilata mana utqaylla tukunaykipaq.",
  "Potenciómetro de 1 MΩ": "1 MΩ potenciometro",
  "La perilla de ajuste. Con la resistencia de 10 kΩ forma R1. Al girarla eliges con cuánta oscuridad se enciende la lámpara.":
    "Allichana muyuchina. 10 kΩ resistenciawan kuskam R1-ta ruwan. Muyuchispam akllanki hayka tutayaqwan lampara kanchananta.",
  "Da la energía. De día casi no se gasta. De noche dura entre 5 y 15 noches, según cuánto brille el LED.":
    "Kallpata qun. Punchawqa yaqa manam tukukunchu. 5 tutamanta 15 tutakamam aypan, LED hayka kanchasqanman hina.",
  "Para armar sin soldar. Los rieles rojo y azul de los bordes reparten el positivo y el negativo de la pila.":
    "Mana soldaspa huñunapaq. Kantukunapi puka riel anqas rielmi pilapa positivonta negativonta rakin.",
  "Una luz de noche automática. De día está apagada y casi no gasta pila. Cuando oscurece se enciende sola, y al amanecer se vuelve a apagar.":
    "Kikillanmanta kanchaq tuta kanchay. Punchawqa wañusqam kachkan, pilatapas yaqa manam tukunchu. Tutayaptinmi kikillanmanta kanchan, achikyaptinñataq musuqmanta wañun.",
  "Sirve junto a la cama, en el pasillo o al lado de la puerta. También en el corral, para ver a los cuyes o a las alpacas sin dejar una linterna prendida todo el día.":
    "Puñunapa waqtanpi, pasillopi utaq punkupa waqtanpi allinmi. Kanchapipas allinmi, quwikunata utaq paquchakunata qawanapaq, linternata tukuy punchaw mana hapisqata saqispa.",
  "No vas a programar nada. Usarás dos ideas que ya conoces: el divisor de voltaje y el transistor.":
    "Manam imatapas programankichu. Ñam yachasqayki iskay yuyaytam llamkachinki: voltaje rakiqta, transistortawan.",
  "En la lección El divisor de voltaje viste que dos resistencias en serie se reparten el voltaje de la pila. Aquí una de las dos es el LDR, que cambia con la luz.":
    "Voltaje rakiq yachanapim qawarqanki: seriepi iskay resistenciam pilapa voltajenta rakinakunku. Kaypiqa iskayninmanta hukninmi LDR, kanchaywan tikrakuq.",
  "Arriba, pegada al positivo, va R1: la resistencia de 10 kΩ más la perilla. Abajo, pegado al negativo, va el LDR. El punto del medio va a la base del transistor.":
    "Hanaypi, positivoman tinkisqa, R1-mi rin: 10 kΩ resistencia muyuchinapiwan. Uraypi, negativoman tinkisqa, LDR-mi rin. Chawpi puntoñataq transistorpa basenman rin.",
  "De día el LDR es pequeño, de unos cientos de ohmios. Casi todo el voltaje se queda en R1 y al medio llegan pocas centésimas de voltio. El transistor no conduce y el LED está apagado.":
    "Punchawqa LDR uchuyllam, pachak ohmiokunalla. Yaqa llapan voltajem R1-pi qipan, chawpimanñataq voltiopa ancha pisi rakillan chayan. Transistor manam corrienteta pasachinchu, LED-pas wañusqam kachkan.",
  "Al oscurecer el LDR crece hasta cientos de miles de ohmios. El voltaje del medio sube. Cuando pasa de 0,7 V, entra corriente a la base y, como viste en Transistores, el transistor enciende el LED.":
    "Tutayaptinmi LDR pachak waranqa ohmiokunakama hatunyan. Chawpi voltajem wichan. 0,7 V-ta llalliptinmi baseman corriente yaykun, hinaspa Transistorkuna yachanapi qawasqaykiman hina, transistor LED-ta kanchachin.",
  "Si pones el LDR arriba y R1 abajo, todo sale al revés: la lámpara alumbra de día y se apaga de noche. Por eso importa quién va arriba y quién va abajo.":
    "LDR-ta hanaypi, R1-ta uraypi churaptiykiqa, llapanmi tikrasqa lluqsin: lampara punchaw kanchan, tutañataq wañun. Chayraykum allinta qawana mayqin hanaypi, mayqin uraypi risqanta.",
  "Un LDR, un transistor NPN, un LED, una resistencia de 10 kΩ, otra de 470 Ω, un potenciómetro de 1 MΩ, una pila de 9 V con su broche, una protoboard y cables.":
    "Huk LDR, huk NPN transistor, huk LED, huk 10 kΩ resistencia, huktaq 470 Ω, huk 1 MΩ potenciometro, 9 V-niyuq pila brochentin, huk protoboard, cablekunapas.",
  "Si no tienes potenciómetro, usa en su lugar una resistencia fija de 470 kΩ. Funciona bien en una ventana, aunque ya no podrás ajustar la hora.":
    "Potenciometro mana kapusuptiykiqa, paypa rantinpi 470 kΩ mana tikrakuq resistenciata churay. Ventanapiqa allintam llamkan, ichaqa manañam horata allichayta atinkichu.",
  "El LDR se puede rescatar de una lámpara solar de jardín malograda. Cuatro pilas AA en un portapilas dan 6 V y también sirven: duran más que la pila de 9 V.":
    "LDR-taqa waqllisqa inti lamparamanta hurquyta atinki. Portapilaspi tawa AA pilam 6 V-ta qun, chaypas allinmi: 9 V-niyuq pilamanta aswan unaytam aypan.",
  "Si no tienes protoboard, une las patas enrollando los cables y cubre cada unión con cinta aislante. En la pestaña Piezas está el detalle de cada cosa.":
    "Protoboard mana kapusuptiykiqa, chakikunata tinkiy cablekunata maytuspa, sapa tinkisqatapas cinta aislantewan qatay. Piezakuna pestañapim sapa imamanta willakuy kachkan.",
  "Trabaja con la pila desconectada. En La protoboard viste que cada tira de cinco huecos está unida por dentro. Aquí las llamamos filas y las contamos con los números impresos en la protoboard. Los rieles largos de los bordes reparten el positivo y el negativo.":
    "Pila mana tinkisqa kachkaptin llamkay. Protoboard yachanapim qawarqanki: pichqa uchkuyuq sapa tiram ukunpi tinkisqa kachkan. Kaypiqa sinru nispam sutichanchik, protoboardpi qillqasqa yupaykunawantaq yupanchik. Kantukunapi suni rielkunam positivota negativota rakin.",
  "1. Pon el transistor con la cara plana hacia ti: una pata en la fila 10, otra en la 11 y otra en la 12. En el 2N2222 quedan así: emisor en la 10, base en la 11 y colector en la 12. En el BC547 el emisor y el colector van al revés.":
    "1. Transistorta churay, pampa uyanta qamman qawachispa: huk chakinta 10 sinrupi, huktataq 11-pi, huktataq 12-pi. 2N2222-piqa kaynam qipan: emisor 10-pi, base 11-pi, colector 12-pi. BC547-piñataq emisorwan colectorwan tikrasqam rinku.",
  "2. Lleva un cable desde la fila del emisor hasta el riel azul, que será el negativo.":
    "2. Emisorpa sinrunmanta anqas rielkama huk cableta apay; chaymi negativo kanqa.",
  "3. Pon la pata corta del LED en la fila del colector y la pata larga en la fila 16. Une la fila 16 con el riel rojo usando la resistencia de 470 Ω.":
    "3. LED-pa uchuy chakinta colectorpa sinrunpi churay, suni chakintañataq 16 sinrupi. 16 sinruta puka rielwan tinkiy, 470 Ω resistenciawan.",
  "4. Pon el LDR con una pata en la fila de la base y la otra en el riel azul. Este es el LDR abajo.":
    "4. LDR-ta churay: huk chakinta basepa sinrunpi, huknintañataq anqas rielpi. Kaymi LDR uraypi.",
  "5. Pon el potenciómetro con sus tres patas en las filas 20, 21 y 22. Une la fila 20 con el riel rojo usando la resistencia de 10 kΩ.":
    "5. Potenciometrota churay, kimsan chakinta 20, 21, 22 sinrukunapi. 20 sinruta puka rielwan tinkiy, 10 kΩ resistenciawan.",
  "6. Lleva un cable desde la fila 21, la pata del medio del potenciómetro, hasta la fila de la base. La pata de la fila 22 queda libre.":
    "6. 21 sinrumanta, potenciometropa chawpi chakinmanta, basepa sinrunkama huk cableta apay. 22 sinrupi chakiqa mana tinkisqam qipan.",
  "7. Revisa todo con calma. Al final conecta el broche de la pila: cable rojo al riel rojo y cable negro al riel azul.":
    "7. Llapanta allillamanta qawapay. Tukuyninpiñam pilapa brochenta tinkiy: puka cableta puka rielman, yana cabletañataq anqas rielman.",
  "Pide ayuda a una persona adulta si hay que cortar o pelar cables.":
    "Cablekunata kuchuna utaq lluchuna kaptinqa, kuraq runata yanapasunaykipaq mañakuy.",
  "Cómo probarlo y ajustarlo": "Imaynatam pruebana, allichana",
  "Con buena luz en la mesa, gira la perilla hasta que el LED quede apagado. Si no se apaga, acércate a una ventana. Ahora tapa el LDR con la mano: el LED debe encender. Destápalo y debe apagarse. Si pasa eso, tu lámpara funciona.":
    "Mesapi allin kanchay kaptin, muyuchinata muyuchiy LED wañunankama. Mana wañuptinqa, ventanaman asuykuy. Kunanñataq LDR-ta makiykiwan llantuy: LED-mi kanchanan. Makiykita hurquptiykiñataq wañunan. Chayna kaptinqa, lamparayki allintam llamkan.",
  "Para ajustar la hora, espera al atardecer. Cuando haya la poca luz con la que quieres que alumbre, gira la perilla despacio hasta que el LED apenas encienda. Listo: mañana se encenderá a esa misma hora.":
    "Horata allichanapaqqa inti yaykuyta suyay. Kanchananta munasqayki pisi kanchay kaptinña, muyuchinata allillamanta muyuchiy LED chayraq kanchariyta qallarinankama. Chaynam: paqarinpas chay kikin horatam kanchanqa.",
  "Más resistencia en la perilla hace que la lámpara espere a que esté más oscuro. Menos resistencia hace que se encienda más temprano.":
    "Muyuchinapi aswan resistencia kaptinqa, lampara aswan tutayananta suyan. Aswan pisi resistencia kaptinñataq aswan ñawpaqta kanchan.",
  "Esta lámpara no se enciende de golpe. Mientras oscurece, el LED va subiendo de brillo poco a poco. Es normal en un circuito tan sencillo.":
    "Kay lamparaqa manam qunqayllamantachu kanchan. Tutayachkaptinmi LED pisi pisillamanta aswanta kanchan. Kayna mana sasa circuitopiqa chaynam kanan.",
  "Dónde ponerla y cuánto dura la pila":
    "Maypim churana, hayka unaytam pila aypan",
  "El LDR debe mirar hacia la luz del día, por ejemplo hacia la ventana. No lo apuntes al LED de la propia lámpara: si su luz le cae encima, el LDR cree que es de día y la lámpara alumbra a medias.":
    "LDR-qa punchaw kanchaytam qawanan, ventanata hina. Ama kikin lamparapa LED-ninman qawachiychu: chay kanchay payman chayaptinqa, LDR punchawmi nispa yuyan, lamparañataq kuskallanta kanchan.",
  "En un cuarto oscuro hay menos luz que afuera, así que necesitas más perilla para que no alumbre de día. Y si alguien prende el foco, la lámpara se apaga sola. Eso es bueno: no gasta cuando no hace falta.":
    "Tutayaq cuartopiqa hawamanta aswan pisi kanchaymi kan, chaymi muyuchinata aswanta wichachinayki punchaw ama kanchananpaq. Pipas focota kanchachiptinqa, lampara kikillanmantam wañun. Chayqa allinmi: mana munakuptinqa manam pilata tukunchu.",
  "La pila de 9 V guarda poca energía. Con el LED a 4 mA durante 12 horas, dura unas 10 noches. Con más corriente brilla más, pero se acaba antes.":
    "9 V-niyuq pilaqa pisi kallpallatam waqaychan. LED 4 mA-wan 12 hora kanchaptinqa, yaqa 10 tutapaqmi aypan. Aswan corrientewanqa aswantam kanchan, ichaqa aswan utqayllam tukukun.",
  "Hay dos formas de ahorrar. Una resistencia más grande para el LED, de 1 kΩ o 2,2 kΩ, le pone un tope a la corriente. Y más perilla manda menos corriente a la base. En el simulador puedes probar las dos.":
    "Pilata mana utqaylla tukunapaqmi iskay ruway kan. LED-paq aswan hatun resistencia, 1 kΩ utaq 2,2 kΩ, corrienteta harkan. Muyuchinata aswanta wichachispañataq baseman aswan pisi corrienteta kachanki. Simuladorpim iskayninta pruebayta atinki.",
  "Si no funciona": "Mana llamkaptinqa",
  "Si el LED nunca enciende, revisa que no esté al revés: la pata larga va hacia la resistencia de 470 Ω. Revisa también las patas del transistor. Prueba con una pila nueva.":
    "LED mana haykapipas kanchaptinqa, qawapay ama tikrasqa kananpaq: suni chakinmi 470 Ω resistenciaman rin. Transistorpa chakinkunatapas qawapay. Musuq pilawan pruebay.",
  "Si el LED nunca se apaga, gira la perilla hacia más resistencia. Si sigue igual, mira que el LDR una la base con el negativo y que no esté suelto.":
    "LED mana haykapipas wañuptinqa, muyuchinata aswan resistenciaman muyuchiy. Chaynallaraq kaptinqa, qaway LDR baseta negativowan tinkinanta, ama kacharisqa kanantapas.",
  "Si alumbra de día y se apaga de noche, cambiaste de sitio el LDR y R1. Desconecta la pila y arma otra vez los pasos 4, 5 y 6.":
    "Punchaw kanchaptin, tuta wañuptinqa, LDR-tawan R1-tawanmi sitionkuta tikrarqanki. Pilata hurquy, hinaspa 4, 5, 6 ruwaykunata musuqmanta huñuy.",
  "Si alumbra muy débil, tienes demasiada resistencia en la perilla. Bájala un poco: la lámpara se encenderá algo más temprano, pero con más brillo.":
    "Ancha pisillata kanchaptinqa, muyuchinapi nisyu resistenciam kachkan. Pisillata uraykachiy: lampara aslla ñawpaqtam kanchanqa, ichaqa aswan kallpawan.",
  "Nunca quites la resistencia de 10 kΩ. Sin ella, con la perilla en cero, la base recibe los 9 V directos y el transistor se malogra.":
    "Amapuni 10 kΩ resistenciata hurquychu. Mana paywan, muyuchina ceropi kaptinqa, basem 9 V-ta chiqanta chaskin, transistorñataq waqllin.",
  "Usa solo pilas. Nunca conectes este circuito al enchufe de la pared.":
    "Pilakunallata llamkachiy. Amapuni kay circuitota pirqapi enchufeman tinkiychu.",
  "¿Por qué la lámpara se enciende cuando oscurece?":
    "¿Imanasqataq lampara tutayaptin kanchan?",
  "Porque la pila tiene más fuerza de noche":
    "Pila tuta aswan kallpayuq kasqanrayku",
  "Porque el LDR crece, el voltaje del medio sube y el transistor conduce":
    "LDR hatunyaptin, chawpi voltaje wichaptin, transistor corrienteta pasachisqanrayku",
  "Porque el LED siente el frío": "LED chirita musyasqanrayku",
  "A oscuras el LDR vale cientos de miles de ohmios y se queda con más voltaje. Cuando el punto del medio pasa de 0,7 V, el transistor enciende el LED.":
    "Tutayaqpim LDR pachak waranqa ohmioyuq, aswan voltajewantaq qipan. Chawpi punto 0,7 V-ta llalliptinmi transistor LED-ta kanchachin.",
  "La lámpara alumbra de día y se apaga de noche. ¿Qué pasó al armarla?":
    "Lampara punchaw kanchan, tutañataq wañun. ¿Imataq pasarqa huñuchkaptiyki?",
  "El LDR quedó arriba y R1 abajo": "LDR hanaypi, R1 uraypi qiparqa",
  "La pila está al revés": "Pila tikrasqam kachkan",
  "Falta la resistencia del LED": "LED-pa resistencianmi pisin",
  "Con el LDR arriba el divisor trabaja al revés: con luz sube el voltaje del medio. El LDR debe ir abajo, entre la base y el negativo.":
    "LDR hanaypi kaptinqa rakiq tikrasqatam llamkan: kanchaywanmi chawpi voltaje wichan. LDR-qa uraypim rinan, basewan negativowan chawpinpi.",
  "Quieres que se encienda más tarde, cuando ya esté bien oscuro. ¿Qué haces?":
    "Aswan qipataña kanchananta munanki, allin tutayaqña kaptin. ¿Imatataq ruwanki?",
  "Cambias el LED por uno más grande": "LED-ta aswan hatunwan tikranki",
  "Giras la perilla hacia menos resistencia":
    "Muyuchinata aswan pisi resistenciaman muyuchinki",
  "Giras la perilla hacia más resistencia":
    "Muyuchinata aswan resistenciaman muyuchinki",
  "Con R1 más grande, el LDR tiene que crecer más para que el medio llegue a 0,7 V. Eso solo pasa cuando hay menos luz.":
    "R1 aswan hatun kaptinqa, LDR aswantam hatunyanan chawpi 0,7 V-man chayananpaq. Chayqa aswan pisi kanchay kaptillanmi pasan.",
  "¿Cómo haces que la pila dure más noches?":
    "¿Imaynatataq pilata aswan achka tutapaq aypachinki?",
  "Dejando pasar menos corriente por el LED":
    "LED-nta aswan pisi corrienteta pasachispa",
  "Poniendo dos LEDs en lugar de uno":
    "Huk LED-pa rantinpi iskay LED-ta churaspa",
  "Quitando el LDR": "LDR-ta hurquspa",
  "La pila guarda una cantidad fija de energía. Si el LED usa menos corriente, brilla un poco menos y la pila alcanza para más noches.":
    "Pilaqa huk tupu kallpallatam waqaychan. LED aswan pisi corrienteta llamkachiptinqa, aslla pisita kanchan, pilañataq aswan achka tutapaq aypan.",

  // ── Lección: dado electrónico ──
  "Proyecto: dado electrónico": "Proyecto: electronico dado",
  "Siete LEDs y un número al azar": "Qanchis LED, yanqamanta huk yupay",
  "Un dado que nunca se pierde debajo de la mesa. Aprietas un botón y siete LEDs dibujan un número del 1 al 6. El Arduino lo elige al azar. O casi: vas a descubrir un truco que tienen todas las computadoras, y también cómo arreglarlo.":
    "Mesa ukupi mana haykapipas chinkaq dado. Botonta ñitiptiykim qanchis LED 1-manta 6-kama huk yupayta siqin. Arduinom yanqamanta akllan. Utaq yaqa chayna: llapa computadorakunapa trucontam tarinki, imayna allichanatapas.",
  "Pulsa «Tirar» y mira qué pines se ponen en HIGH. Después tira 60 veces de golpe y mira las barras. Al final reinicia el Arduino y compara los números de AHORA con los de ANTES.":
    "«Chuqay» nisqata ñitiy, hinaspa qaway mayqin pinkuna HIGH-pi kasqanta. Chaymanta huk kutillapi 60 kutita chuqay, barrakunatapas qaway. Tukuyninpiñataq Arduinota musuqmanta qallarichiy, KUNAN yupaykunatapas ÑAWPAQ yupaykunawan tupachiy.",
  "Siete LEDs dibujan los números del 1 al 6 con solo cuatro pines":
    "Qanchis LED-mi 1-manta 6-kama yupaykunata siqin, tawa pinllawan",
  "random(1, 7) entrega un número del 1 al 6: el 7 no sale nunca":
    "random(1, 7)-qa 1-manta 6-kama huk yupayta qun: 7-qa manam haykapipas lluqsinchu",
  "randomSeed cambia el comienzo de la lista para que no se repita":
    "randomSeed-mi listapa qallariyninta tikran, ama kutipakunanpaq",
  "Tira el dado hasta que salga un 6.": "Dadota chuqay 6 lluqsinankama.",
  "Pulsa «Tirar» varias veces. En un dado justo, el 6 sale más o menos una vez de cada seis.":
    "«Chuqay» nisqata achka kutita ñitiy. Mana trampayuq dadopiqa, 6-qa yaqa sapa suqta chuqaypi huk kutitam lluqsin.",
  "Comprueba que el dado es justo: tira 60 veces o más, hasta que cada número haya salido al menos 5 veces.":
    "Dado mana trampayuq kasqanta qawapay: 60 kutita utaq aswanta chuqay, sapa yupay 5 kutitapas lluqsinankama.",
  "Usa el botón «60 veces». Si una barra queda corta, púlsalo otra vez: con más tiradas las barras se emparejan.":
    "«60 kuti» botonta llamkachiy. Huk barra uchuylla qipaptinqa, huktawan ñitiy: aswan chuqaywanmi barrakuna kuskallaman tukun.",
  "Descubre el truco: con el programa «Sin semilla», tira 3 veces, pulsa «Reiniciar» y tira 3 veces más. ¿Salen los mismos números?":
    "Trucota tariy: «Mana muhuyuq» programawan 3 kutita chuqay, «Reiniciay» nisqata ñitiy, hinaspa 3 kutitawan chuqay. ¿Kikin yupaykunachu lluqsin?",
  "Compara las líneas ANTES y AHORA, debajo de las barras. Sin semilla, el Arduino empieza siempre la misma lista.":
    "Barrakunapa uranpi ÑAWPAQ, KUNAN siqikunata tupachiy. Mana muhuyuq kaspaqa, Arduino sapa kutim kikin listata qallarin.",
  "Arréglalo: elige «Con semilla», tira 3 veces y comprueba que ya no sale la misma lista.":
    "Allichay: «Muhuyuq» nisqata akllay, 3 kutita chuqay, hinaspa qawapay kikin lista manaña lluqsisqanta.",
  "Hace falta una lista anterior para comparar. Si ANTES está vacío, tira 3 veces, pulsa «Reiniciar» y tira 3 veces más.":
    "Tupachinapaqqa ñawpaq listam munakun. ÑAWPAQ chusaq kaptinqa, 3 kutita chuqay, «Reiniciay» nisqata ñitiy, hinaspa 3 kutitawan chuqay.",
  "El cerebro. Lee el pulsador en el pin 2, elige el número y enciende los LEDs por los pines 3, 4, 5 y 6.":
    "Ñutqu. 2 pinpi pulsadorta qawan, yupayta akllan, hinaspa 3, 4, 5, 6 pinkunanta LED-kunata kanchachin.",
  "Los puntos del dado. Mejor todos del mismo color. La pata larga es el positivo.":
    "Dadopa puntonkuna. Aswan allinmi llapan kikin coloryuq kaptin. Suni chakinmi positivo.",
  "Para tirar el dado. Va al pin 2, igual que en la lección Pulsa un botón.":
    "Dadota chuqanapaq. 2 pinmanmi rin, Botonta ñitiy yachanapi hina.",
  "Resistencias: 7 de 330 Ω y 1 de 10 kΩ":
    "Resistenciakuna: 330 Ω-niyuq 7, 10 kΩ-niyuq 1",
  "Cada LED lleva su propia resistencia de 330 Ω. La de 10 kΩ mantiene el pin 2 en LOW mientras nadie aprieta el pulsador.":
    "Sapa LED-mi kikinpa 330 Ω resistenciayuq. 10 kΩ kaqñataq 2 pinta LOW-pi hapin, pulsadorta mana pipas ñitichkaptin.",
  "Para armar sin soldar. Necesitas unos diez cables. El Arduino se alimenta por el cable USB.":
    "Mana soldaspa huñunapaq. Yaqa chunka cabletam munanki. Arduinoqa USB cablentam kallpata chaskin.",
  "Un dado electrónico. Aprietas el pulsador y siete LEDs muestran un número del 1 al 6, con los mismos dibujos de puntos de un dado de verdad.":
    "Electronico dado. Pulsadorta ñitiptiykim qanchis LED 1-manta 6-kama huk yupayta qawachin, chiqap dadopa kikin punto siqinkunawan.",
  "Sirve para jugar ludo o cualquier juego de mesa. También para sortear a quién le toca dar de comer a los cuyes, o para hacer experimentos de azar en la clase de matemática.":
    "Ludota utaq mayqin mesapi pukllaytapas pukllanapaq allinmi. Chaynallataq sorteanapaq pim quwikunata mikuchinqa, utaq matematica clasepi yanqamanta lluqsiq yupaykunawan pruebakunata ruwanapaq.",
  "Vas a usar lo que aprendiste en Parpadea un LED y en Pulsa un botón, y una orden nueva: random.":
    "LED-ta chipipichiy, Botonta ñitiy yachanakunapi yachakusqaykitam llamkachinki, huk musuq kamachiytawan: random.",
  "Cómo se dibujan los números": "Imaynatam yupaykuna siqikun",
  "Un dado tiene siete lugares para los puntos: tres a la izquierda, uno al centro y tres a la derecha. Con esos siete se dibujan los seis números.":
    "Dadoqa puntokunapaq qanchis sitioyuqmi: kimsa lluqipi, huk chawpipi, kimsa pañapi. Chay qanchiswanmi suqta yupay siqikun.",
  "No hacen falta siete pines. Mira un dado: los puntos se encienden casi siempre de dos en dos. Por eso los LEDs van en cuatro grupos.":
    "Manam qanchis pinchu munakun. Huk dadota qaway: puntokunaqa yaqa sapa kutim iskay iskaymanta kanchan. Chayraykum LED-kuna tawa huñupi rin.",
  "El pin 3 enciende el LED del centro. El pin 4 enciende una diagonal: arriba a la izquierda y abajo a la derecha. El pin 5 enciende la otra diagonal. El pin 6 enciende los dos del medio.":
    "3 pinmi chawpi LED-ta kanchachin. 4 pinmi huk diagonalta kanchachin: hanay lluqipi, uray pañapi. 5 pinmi huknin diagonalta kanchachin. 6 pinñataq iskay waqtapi kaq LED-ta kanchachin.",
  "El 1 es solo el centro. El 2 es una diagonal. El 3 es una diagonal y el centro. El 4 son las dos diagonales. El 5 son las dos diagonales y el centro. El 6 son las dos diagonales y los dos del medio.":
    "1-qa chawpillam. 2-qa huk diagonalmi. 3-qa huk diagonal chawpipiwan. 4-qa iskaynin diagonalmi. 5-qa iskaynin diagonal chawpipiwan. 6-qa iskaynin diagonal, iskay waqtapi kaqpiwan.",
  "Un Arduino Uno con su cable USB, 7 LEDs, 7 resistencias de 330 Ω, un pulsador, una resistencia de 10 kΩ, una protoboard y cables.":
    "Huk Arduino Uno USB cablentin, 7 LED, 330 Ω-niyuq 7 resistencia, huk pulsador, huk 10 kΩ resistencia, huk protoboard, cablekunapas.",
  "Si no tienes resistencias de 330 Ω, sirven de 470 Ω: los LEDs brillan un poco menos. No uses resistencias más pequeñas, porque cada pin enciende dos LEDs a la vez y no debe dar más de 20 mA.":
    "330 Ω resistenciakuna mana kapusuptiykiqa, 470 Ω kaqpas allinmi: LED-kuna aslla pisita kanchan. Ama aswan uchuy resistenciakunata churaychu, sapa pin iskay LED-ta kuska kanchachisqanrayku; manam 20 mA-manta aswanta qunanchu.",
  "Si no tienes pulsador, usa dos cables: tocar una punta con la otra hace lo mismo. Para que parezca un dado, puedes hacer siete huecos en una tapa de cartón y asomar por ahí los LEDs.":
    "Pulsador mana kapusuptiykiqa, iskay cableta llamkachiy: huk puntata hukninwan tupachiyqa kikillantam ruwan. Dadoman rikchakunanpaqqa, carton kirpanapi qanchis uchkuta ruwayta atinki, chayninta LED-kunata rikurichinaykipaq.",
  "Para usarlo sin computadora, alimenta el Arduino con un cargador USB o con una pila de 9 V en su conector redondo.":
    "Mana computadorawan llamkachinapaqqa, Arduinoman kallpata quy USB cargadorwan utaq 9 V-niyuq pilawan, muyu conectorninpi.",
  "Arma todo con el Arduino desconectado. En la protoboard los LEDs van en fila, por parejas. Después, si quieres, los pasas a la tapa de cartón.":
    "Llapanta huñuy Arduino mana tinkisqa kachkaptin. Protoboardpiqa LED-kuna sinrupim rin, iskay iskaymanta. Chaymantaña, munaspaqa, carton kirpanaman astanki.",
  "1. Lleva un cable del pin GND del Arduino al riel azul del lado izquierdo de la protoboard. Lleva otro cable del pin 5V al riel rojo de ese mismo lado.":
    "1. Arduinopa GND pinninmanta protoboardpa lluqi lawninpi anqas rielman huk cableta apay. 5V pinmantañataq chay kikin lawpi puka rielman huk cabletawan apay.",
  "2. Pon los 7 LEDs del lado izquierdo, con la pata larga en las filas 3, 5, 9, 11, 15, 17 y 21. La pata corta de cada uno va al riel azul.":
    "2. 7 LED-ta lluqi lawpi churay, suni chakinkuta 3, 5, 9, 11, 15, 17, 21 sinrukunapi. Sapakamapa uchuy chakinmi anqas rielman rin.",
  "3. Primera diagonal: pon una resistencia de 330 Ω desde la fila 3 de la izquierda hasta la fila 4 de la derecha, cruzando el canal del centro. Pon otra desde la fila 5 de la izquierda hasta esa misma fila 4. Lleva un cable de la fila 4 de la derecha al pin 4.":
    "3. Ñawpaq diagonal: huk 330 Ω resistenciata churay lluqipi 3 sinrumanta pañapi 4 sinrukama, chawpi canalta chimpaspa. Huktawan churay lluqipi 5 sinrumanta chay kikin 4 sinrukama. Pañapi 4 sinrumanta 4 pinman huk cableta apay.",
  "4. Segunda diagonal: haz lo mismo con las filas 9 y 11, que se juntan en la fila 10 de la derecha. De ahí sale un cable al pin 5.":
    "4. Iskay kaq diagonal: kikillanta ruway 9, 11 sinrukunawan; paykunam pañapi 10 sinrupi huñunakunku. Chaymantam 5 pinman huk cable lluqsin.",
  "5. Los dos del medio: las filas 15 y 17 se juntan, con sus resistencias, en la fila 16 de la derecha. De ahí sale un cable al pin 6.":
    "5. Iskay waqtapi kaq: 15, 17 sinrukunam resistenciankunawan pañapi 16 sinrupi huñunakunku. Chaymantam 6 pinman huk cable lluqsin.",
  "6. El centro: pon la última resistencia de 330 Ω desde la fila 21 de la izquierda hasta la fila 21 de la derecha. De ahí sale un cable al pin 3.":
    "6. Chawpi: qipa kaq 330 Ω resistenciata churay lluqipi 21 sinrumanta pañapi 21 sinrukama. Chaymantam 3 pinman huk cable lluqsin.",
  "7. Pon el pulsador cruzando el canal del centro, con sus patas en las filas 26 y 28. Une la fila 26 con el riel rojo. Lleva un cable de la fila 28 al pin 2 y pon la resistencia de 10 kΩ entre la fila 28 y el riel azul.":
    "7. Pulsadorta churay chawpi canalta chimpaspa, chakinkunata 26, 28 sinrukunapi. 26 sinruta puka rielwan tinkiy. 28 sinrumanta 2 pinman huk cableta apay, 10 kΩ resistenciatañataq 28 sinruwan anqas rielwan chawpinpi churay.",
  "8. Deja el pin A0 sin nada conectado. Más abajo verás para qué sirve.":
    "8. A0 pinta mana imawanpas tinkisqata saqiy. Aswan uraypim qawanki imapaq allin kasqanta.",
  "El programa, línea por línea": "Programa, siqi-siqimanta",
  "El programa tiene 15 líneas. Aquí van en orden, cada una con su explicación. En el simulador no aparecen las dos líneas de pinMode, para que todo quepa en la pantalla.":
    "Programaqa 15 siqiyuqmi. Kaypim qatinasninpi rin, sapakama willakuyninwan. Simuladorpiqa manam pinMode-pa iskay siqin rikurinchu, llapan pantallapi kananpaq.",
  "void setup() { abre la parte que corre una sola vez, al encender.":
    "void setup() { nisqam huk kutillata llamkaq parteta kichan, kanchachiptiyki.",
  "for (int pin = 3; pin <= 6; pin++) pinMode(pin, OUTPUT); repite la misma orden para los pines 3, 4, 5 y 6: los cuatro son salidas, porque encienden LEDs.":
    "for (int pin = 3; pin <= 6; pin++) pinMode(pin, OUTPUT); nisqam kikin kamachiyta 3, 4, 5, 6 pinkunapaq kutipan: tawantinmi lluqsina, LED-kunata kanchachisqankurayku.",
  "pinMode(2, INPUT); dice que el pin 2 es una entrada. Por ahí el Arduino escucha al pulsador.":
    "pinMode(2, INPUT); nisqam nin 2 pin yaykuna kasqanta. Chayninta Arduino pulsadorta uyarin.",
  "randomSeed(analogRead(A0)); elige en qué parte de la lista de números va a empezar el dado. Es la semilla. Más abajo verás por qué hace falta. Después va una llave } que cierra el setup.":
    "randomSeed(analogRead(A0)); nisqam akllan yupaykunapa listanpi maymanta dado qallarinanta. Chaymi muhu. Aswan uraypim qawanki imanasqa munakusqanta. Chaymantam huk } llave rin, setup-ta wichqaq.",
  "void loop() { abre la parte que se repite sin parar.":
    "void loop() { nisqam mana sayaspa kutipakuq parteta kichan.",
  "if (digitalRead(2) == HIGH) { pregunta si el pulsador está apretado. Solo en ese caso se ejecutan las líneas de adentro.":
    "if (digitalRead(2) == HIGH) { nisqam tapun pulsador ñitisqachu kachkan. Chayna kaptillanmi ukupi kaq siqikuna ruwakun.",
  "int n = random(1, 7); guarda en n un número al azar. El primero, 1, puede salir. El segundo, 7, no sale nunca. Por eso n va del 1 al 6.":
    "int n = random(1, 7); nisqam n-pi yanqamanta huk yupayta waqaychan. Ñawpaq kaq, 1, lluqsinmanmi. Iskay kaq, 7, manam haykapipas lluqsinchu. Chayraykum n 1-manta 6-kama rin.",
  "digitalWrite(3, n % 2); maneja el LED del centro. n % 2 es lo que sobra al dividir n entre 2: sobra 1 si n es impar y 0 si es par. Para el Arduino, 1 es HIGH y 0 es LOW. Así el centro solo enciende con 1, 3 y 5.":
    "digitalWrite(3, n % 2); nisqam chawpi LED-ta kamachin. n % 2-qa n-ta 2-wan rakiptiyki puchuqmi: n impar kaptinqa 1 puchun, par kaptinñataq 0. Arduinopaqqa 1-mi HIGH, 0-ñataq LOW. Chaynapim chawpi 1, 3, 5-llawan kanchan.",
  "digitalWrite(4, n >= 2); enciende la primera diagonal si n es 2 o más. Una comparación vale 1 cuando es cierta y 0 cuando es falsa.":
    "digitalWrite(4, n >= 2); nisqam ñawpaq diagonalta kanchachin, n 2 utaq aswan kaptin. Tupachiyqa chiqap kaspa 1-mi, mana chiqap kaspañataq 0.",
  "digitalWrite(5, n >= 4); enciende la segunda diagonal si n es 4 o más.":
    "digitalWrite(5, n >= 4); nisqam iskay kaq diagonalta kanchachin, n 4 utaq aswan kaptin.",
  "digitalWrite(6, n == 6); enciende los dos del medio solo cuando n es 6.":
    "digitalWrite(6, n == 6); nisqam iskay waqtapi kaqta kanchachin, n 6 kaptillan.",
  "delay(300); espera 300 milisegundos para que te dé tiempo de soltar el pulsador. Si lo mantienes apretado, el dado cambia tres veces por segundo, como si rodara.":
    "delay(300); nisqam 300 milisegundota suyan, pulsadorta kacharinaykipaq tiempo kananpaq. Ñitisqallata hapiptiykiqa, dado sapa segundo kimsa kutita tikrakun, muyuchkanman hina.",
  "Las dos últimas líneas son llaves }: la primera cierra el if y la segunda cierra el loop.":
    "Qipa iskay siqiqa } llavekunam: ñawpaq kaqmi if-ta wichqan, iskay kaqñataq loop-ta wichqan.",
  "El truco del azar y la semilla": "Yanqamanta lluqsiypa trucon, muhupas",
  "Una computadora no sabe inventar números. La orden random los calcula con una fórmula, uno a partir del anterior. Salen tan mezclados que parecen al azar, pero en realidad forman una lista fija.":
    "Computadoraqa manam yupaykunata umanmanta hurquyta yachanchu. random kamachiymi formulawan yupan, sapa hukta ñawpaqninmanta. Ancha chaqrusqa lluqsispankum yanqamanta hina rikchakunku, ichaqa chiqaptaqa mana tikrakuq listam.",
  "Sin semilla, el Arduino empieza esa lista siempre en el mismo lugar. Cada vez que lo enciendes, tu dado saca los mismos números y en el mismo orden. Quien se los aprenda puede hacer trampa.":
    "Mana muhuyuq kaspaqa, Arduino chay listata sapa kutim kikin sitiomanta qallarin. Sapa kuti kanchachiptiykim, dadoyki kikin yupaykunata hurqun, kikin qatinasninpi. Chaykunata yachaqqa trampata ruwanmanmi.",
  "La orden randomSeed le dice a la lista dónde empezar. Pero necesita un número que cambie cada vez. Para eso sirve el pin A0 sin nada conectado: un pin al aire recoge ruido eléctrico, y analogRead(A0) lee un número entre 0 y 1023 difícil de adivinar.":
    "randomSeed kamachiymi listaman nin maymanta qallarinanta. Ichaqa sapa kuti tikrakuq yupaytam munan. Chaypaqmi mana imawanpas tinkisqa A0 pin allin: chayna pinqa electrico ruidota hapin, analogRead(A0)-ñataq 0-manta 1023-kama sasa watuna yupayta qawan.",
  "Con esa semilla, cada vez que enciendes el Arduino el dado empieza en otro lugar de la lista.":
    "Chay muhuwanqa, sapa kuti Arduinota kanchachiptiykim dado listapa huk sitionmanta qallarin.",
  "Conecta el Arduino por USB, copia el programa y pulsa Subir. Al comienzo todos los LEDs están apagados.":
    "Arduinota USB-wan tinkiy, programata copiay, hinaspa Subir nisqata ñitiy. Qallariypiqa llapan LED-kunam wañusqa kachkan.",
  "Aprieta el pulsador y suéltalo. Debe aparecer un número del 1 al 6. Aprieta varias veces y busca los seis dibujos.":
    "Pulsadorta ñitiy, hinaspa kachariy. 1-manta 6-kama huk yupaymi rikurinan. Achka kutita ñitiy, suqtantin siqikunata maskay.",
  "Haz la prueba del dado justo. Tira 60 veces y anota en tu cuaderno cuántas veces sale cada número. Deben salir unas 10 veces cada uno, aunque nunca exactamente igual.":
    "Mana trampayuq dadopa pruebanta ruway. 60 kutita chuqay, cuadernoykipitaq qillqay sapa yupay hayka kuti lluqsisqanta. Sapakamam yaqa 10 kutita lluqsinan, ichaqa manam haykapipas kikinpunichu.",
  "Haz también la prueba de la semilla. Borra la línea de randomSeed, sube el programa y anota los cinco primeros números. Pulsa el botón RESET del Arduino y tira otra vez: salen los mismos. Vuelve a poner la línea y repite la prueba.":
    "Muhupa pruebantapas ruway. randomSeed siqita pichay, programata Arduinoman kachay, hinaspa ñawpaq pichqa yupayta qillqay. Arduinopa RESET botonninta ñitiy, huktawan chuqay: kikinkunam lluqsin. Siqita musuqmanta churay, pruebatapas kutipay.",
  "Si un LED no enciende nunca, revisa que no esté al revés: la pata corta va al riel azul. Mira también que su resistencia toque la misma fila que su pata larga.":
    "Huk LED mana haykapipas kanchaptinqa, qawapay ama tikrasqa kananpaq: uchuy chakinmi anqas rielman rin. Qawaytaq resistencian suni chakinpa kikin sinrunpi kananta.",
  "Si se enciende un dibujo equivocado, hay cables cambiados. Revisa que el centro vaya al pin 3, las diagonales a los pines 4 y 5, y los dos del medio al pin 6.":
    "Pantasqa siqi kanchaptinqa, cablekunam pantasqa tinkisqa kachkan. Qawapay: chawpi 3 pinman, diagonalkuna 4, 5 pinkunaman, iskay waqtapi kaqñataq 6 pinman rinanta.",
  "Si el número cambia solo, sin que toques nada, falta la resistencia de 10 kΩ entre el pin 2 y el riel azul, o está suelta.":
    "Yupay kikillanmanta tikrakuptinqa, mana imatapas llamichkaptiyki, 2 pinwan anqas rielwan chawpinpi 10 kΩ resistenciam pisin, utaq kacharisqam kachkan.",
  "Si no pasa nada al apretar, revisa que el pulsador cruce el canal del centro y que una de sus patas llegue al riel rojo.":
    "Ñitiptiyki mana imapas pasaptinqa, qawapay pulsador chawpi canalta chimpananta, huknin chakinpas puka rielman chayananta.",
  "Si el dado cambia sin parar aunque no aprietes, saca el pulsador, gíralo un cuarto de vuelta y ponlo otra vez.":
    "Dado mana sayaspa tikrakuptinqa, mana ñitichkaptiykipas, pulsadorta hurquy, tawa kaq raki muyuyllata muyuchiy, hinaspa musuqmanta churay.",
  "Si con la semilla salen siempre los mismos números, mira que no haya ningún cable en el pin A0.":
    "Muhuwanpas sapa kuti kikin yupaykuna lluqsiptinqa, qaway A0 pinpi ama ima cablepas kananpaq.",
  "Usa solo el cable USB o pilas. Nunca conectes el circuito al enchufe de la pared. Pide ayuda a una persona adulta si hay que cortar o pelar cables.":
    "USB cablellata utaq pilakunallata llamkachiy. Amapuni circuitota pirqapi enchufeman tinkiychu. Cablekunata kuchuna utaq lluchuna kaptinqa, kuraq runata yanapasunaykipaq mañakuy.",
  "¿Qué números puede entregar random(1, 7)?":
    "¿Ima yupaykunatataq random(1, 7) quyta atin?",
  "Del 1 al 7": "1-manta 7-kama",
  "Del 1 al 6": "1-manta 6-kama",
  "Del 0 al 7": "0-manta 7-kama",
  "El primer número puede salir, pero el segundo no. Por eso para un dado se escribe random(1, 7).":
    "Ñawpaq kaq yupayqa lluqsinmanmi, iskay kaqñataq manam. Chayraykum dadopaq random(1, 7) nispa qillqakun.",
  "Sin randomSeed, ¿qué pasa cada vez que reinicias el Arduino?":
    "Mana randomSeed-niyuq, ¿imataq pasan sapa kuti Arduinota musuqmanta qallarichiptiyki?",
  "El dado saca los mismos números en el mismo orden":
    "Dadom kikin yupaykunata hurqun, kikin qatinasninpi",
  "El dado deja de funcionar": "Dado manaña llamkanchu",
  "Sale siempre el 6": "Sapa kutim 6 lluqsin",
  "random calcula sus números con una fórmula. Sin semilla empieza siempre en el mismo lugar de la lista.":
    "random-mi yupayninkunata formulawan yupan. Mana muhuyuq kaspaqa sapa kutim listapa kikin sitionmanta qallarin.",
  "¿Por qué el pin A0 se deja sin nada conectado?":
    "¿Imanasqataq A0 pin mana imawanpas tinkisqa saqikun?",
  "Para ahorrar cables": "Cablekunata mana tukunapaq",
  "Porque ese pin está malogrado": "Chay pin waqllisqa kasqanrayku",
  "Porque al aire recoge ruido, y ese número distinto sirve de semilla":
    "Mana tinkisqa kaspa ruidota hapisqanrayku; chay hukniraq yupaymi muhupaq allin",
  "Un pin al aire lee un valor que cambia sin orden. randomSeed lo usa para empezar la lista en otro lugar cada vez.":
    "Mana tinkisqa pinqa mana qatinasniyuq tikrakuq valortam qawan. randomSeed-mi chayta llamkachin, sapa kuti listata huk sitiomanta qallarinanpaq.",
  "En el programa, ¿con qué números enciende el LED del centro?":
    "Programapi, ¿ima yupaykunawantaq chawpi LED kanchan?",
  "Con 2, 4 y 6": "2, 4, 6-wan",
  "Solo con el 1": "1-llawan",
  "Con 1, 3 y 5": "1, 3, 5-wan",
  "n % 2 vale 1 cuando n es impar. Por eso el centro enciende con 1, 3 y 5, igual que en un dado de verdad.":
    "n % 2-qa 1-mi, n impar kaptin. Chayraykum chawpi 1, 3, 5-wan kanchan, chiqap dadopi hina.",

  // ── Simulador de la luz de noche ──
  "Con el LDR arriba, la base siempre tiene más de 0,7 V: la lámpara no se apaga nunca. Cambia el LDR de sitio.":
    "LDR hanaypi kaptinqa, baseqa sapa kutim 0,7 V-manta aswanniyuq: lampara manam haykapipas wañunchu. LDR-pa sitionta tikray.",
  "Está al revés: enciende de día y se apaga de noche. Cambia el LDR de sitio.":
    "Tikrasqam kachkan: punchaw kanchan, tutañataq wañun. LDR-pa sitionta tikray.",
  "Aquí la lámpara queda encendida a mediodía y la pila se gasta de día. Gira la perilla hacia más resistencia.":
    "Kaypiqa lampara chawpi punchawpi hapisqam qipan, pilapas punchaw tukukun. Muyuchinata aswan resistenciaman muyuchiy.",
  "El foco del cuarto está prendido: el LDR ve luz y la lámpara se apaga sola.":
    "Cuartopa foconmi hapisqa kachkan: LDR kanchayta qawan, lamparañataq kikillanmanta wañun.",
  "Son las {hora}. Hay luz: el divisor da solo {v} V y la lámpara descansa.":
    "{hora} horam. Kanchaymi kan: rakiq {v} V-llata qun, lamparañataq samachkan.",
  "Son las {hora}. La lámpara alumbra débil, con {ma} mA: llega muy poca corriente a la base.":
    "{hora} horam. Lampara pisillata kanchan, {ma} mA-wan: baseman ancha pisi corrientellam chayan.",
  "Son las {hora}. Llega poca luz: el divisor da {v} V y el LED alumbra con {ma} mA.":
    "{hora} horam. Pisi kanchayllam chayan: rakiq {v} V-ta qun, LED-ñataq {ma} mA-wan kanchan.",
  "Luz de noche": "Tuta kanchay",
  "LDR, transistor y LED con pila de 9 V":
    "LDR, transistor, LED, 9 V-niyuq pilawan",
  "Lámpara en {lugar} a las {hora}: {estado}. Alumbra {h} horas al día.":
    "Lampara, {lugar}, {hora} hora: {estado}. Sapa punchaw {h} horata kanchan.",
  "ALUMBRA {h} H AL DÍA": "PUNCHAWPI {h} H KANCHAN",
  "PILA: MENOS DE 1 NOCHE": "PILA: MANA 1 TUTAPAQPAS",
  "PILA: 1 NOCHE": "PILA: 1 TUTA",
  "PILA: {n} NOCHES": "PILA: {n} TUTA",
  "Dónde pones la lámpara": "Maypim lamparata churanki",
  "Sitio del LDR en el divisor": "LDR-pa sition rakiqpi",
  "LDR arriba": "LDR hanaypi",
  "LDR abajo": "LDR uraypi",
  "Resistencia del LED": "LED-pa resistencian",
  "Perilla R1": "R1 muyuchina",
  "Hora del día": "Hora",
  Ventana: "Ventana",
  Cuarto: "Cuarto",
  Corral: "Kancha",

  // ── Simulador del dado ──
  "Pulsa «Tirar». El Arduino elige un número del 1 al 6 y enciende los LEDs.":
    "«Chuqay» nisqata ñitiy. Arduinom 1-manta 6-kama huk yupayta akllan, LED-kunatapas kanchachin.",
  "Arduino reiniciado. El pin A0 leyó {a}: esa es la nueva semilla.":
    "Arduino musuqmanta qallarirun. A0 pinmi {a}-ta qawarun: chaymi musuq muhu.",
  "Arduino reiniciado. Sin semilla, random() empieza siempre por el mismo número.":
    "Arduino musuqmanta qallarirun. Mana muhuyuq kaspaqa, random() sapa kutim kikin yupaywan qallarin.",
  "¡Los mismos números que antes! Sin semilla, random() repite siempre la misma lista.":
    "¡Ñawpaq hina kikin yupaykuna! Mana muhuyuq kaspaqa, random() sapa kutim kikin listata kutipan.",
  "Ahora salen otros números. La semilla cambió el comienzo de la lista.":
    "Kunanqa huk yupaykunam lluqsin. Muhum listapa qallariyninta tikrarun.",
  "Con {k} tiradas las seis barras se parecen. Ningún número es el favorito.":
    "{k} chuqaywanqa suqtantin barram rikchakunku. Manam mayqin yupaypas aswan lluqsiqchu.",
  "Tirada {k}: ¡salió un 6!": "{k} kaq chuqay: ¡6-mi lluqsirun!",
  "Tirada {k}: salió un {n}.": "{k} kaq chuqay: {n}-mi lluqsirun.",
  "7 LEDs en los pines 3 a 6 · pulsador en el pin 2":
    "7 LED 3-manta 6-kama pinkunapi · pulsador 2 pinpi",
  "Dado electrónico apagado.": "Electronico dado wañusqa.",
  "Dado electrónico: muestra un {n}. Tiradas: {k}.":
    "Electronico dado: {n}-ta qawachin. Chuqaykuna: {k}.",
  PINES: "PIN",
  "TIRADAS: {k}": "CHUQAYKUNA: {k}",
  "CUÁNTAS VECES SALIÓ": "HAYKA KUTIM LLUQSIRQA",
  "PAREJO: {n}": "KUSKALLA: {n}",
  ANTES: "ÑAWPAQ",
  AHORA: "KUNAN",
  Tirar: "Chuqay",
  "{n} veces": "{n} kuti",
  Reiniciar: "Reiniciay",
  "Sin semilla": "Mana muhuyuq",
  "Con semilla": "Muhuyuq",
};

export default dict;
