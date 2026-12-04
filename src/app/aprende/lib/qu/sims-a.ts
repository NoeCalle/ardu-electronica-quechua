// Simuladores: ley de Ohm, serie y paralelo, potencia, resistencias, condensadores y diodos.
const dict: Record<string, string> = {
  Esquema: "Esquema",
  Voltaje: "Voltaje",
  Resistencia: "Resistencia",
  Corriente: "Corriente",
  Potencia: "Potencia",
  Batería: "Bateria",
  "Batería · resistencia · LED": "Bateria · resistencia · LED",
  "Circuito con batería, resistencia y LED":
    "Bateriayuq, resistenciayuq, LED-niyuq circuito",
  "¡Demasiada corriente! El LED se quemaría. Sube la resistencia o baja el voltaje.":
    "¡Llumpay corrientem! LED-qa rupanmanmi. Resistenciata yapay utaq voltajeta uraykachiy.",
  "Por encima de 20 mA: brilla mucho, pero se está forzando.":
    "20 mA-manta aswan: llumpayta kanchan, ichaqa sinchitam ñakarichkan.",
  "El voltaje no alcanza los 2 V que necesita el LED para encender.":
    "Voltajeqa manam aypanchu LED kanchananpaq munasqan 2 V-man.",
  "Dentro del rango seguro del LED.":
    "LED-paq mana manchakuypaq tupu ukupim kachkan.",
  QUEMADO: "RUPASQA",
  "20 mA · límite": "20 mA · limite",
  "Circuito abierto: al quitar un foco en serie, el camino se corta y el otro también se apaga.":
    "Kichasqa circuito: seriepi huk focota hurquptiykiqa ñanmi kuchukun, huknin focopas wañunmi.",
  "En serie la corriente es la misma en los dos focos y el voltaje de la batería se reparte entre ellos.":
    "Seriepiqa iskaynin focopim kikin corriente purin, bateriapa voltajenñataq iskayninkupi rakikun.",
  "El foco 1 sigue encendido: en paralelo cada rama es independiente.":
    "Foco 1-qa kanchachkanraqmi: paralelopiqa sapa rama sapallanmi llamkan.",
  "En paralelo cada foco recibe los 9 V completos y toma su propia corriente.":
    "Paralelopiqa sapa focom 9 V-ta hunta chaskin, kikinpa corriententa hapispa.",
  "Circuito abierto · I = 0\u00a0mA": "Kichasqa circuito · I = 0\u00a0mA",
  "R total = {a}\u00a0Ω + {b}\u00a0Ω = {c}\u00a0Ω":
    "Llapan R = {a}\u00a0Ω + {b}\u00a0Ω = {c}\u00a0Ω",
  "R total = {a}\u00a0Ω (solo queda el foco 1)":
    "Llapan R = {a}\u00a0Ω (foco 1-llañam kachkan)",
  "R total = 1 ÷ (1/{a} + 1/{b}) = {c}\u00a0Ω":
    "Llapan R = 1 ÷ (1/{a} + 1/{b}) = {c}\u00a0Ω",
  "Batería · dos focos · en serie": "Bateria · iskay foco · seriepi",
  "Batería · dos focos · en paralelo": "Bateria · iskay foco · paralelopi",
  "Circuito con una batería y dos focos en serie":
    "Huk bateriayuq, iskay focoyuq circuito, seriepi",
  "Circuito con una batería y dos focos en paralelo":
    "Huk bateriayuq, iskay focoyuq circuito, paralelopi",
  "Foco 1": "Foco 1",
  "Foco 2": "Foco 2",
  "Foco 2 · quitado": "Foco 2 · hurqusqa",
  quitado: "hurqusqa",
  "Lecturas de cada foco": "Sapa focopa tupunkuna",
  "Tipo de conexión": "Tinkiy laya",
  "En serie": "Seriepi",
  "En paralelo": "Paralelopi",
  "Poner foco 2": "Foco 2-ta churay",
  "Quitar foco 2": "Foco 2-ta hurquy",
  "¡Quemada! Estaba disipando más del doble de lo que aguanta. Baja el voltaje o usa una resistencia más grande.":
    "¡Ruparunñam! Atisqanmanta iskay kuti aswantam rupaypi wischuchkarqa. Voltajeta uraykachiy utaq aswan hatun resistenciata churay.",
  "Sobrecargada: disipa más de lo que aguanta. Con el tiempo se quemará.":
    "Llumpay llasaqwanmi kachkan: atisqanmanta aswantam rupaypi wischun. Unaymantaqa rupanqam.",
  "Sin voltaje no hay corriente, y sin corriente no hay calor.":
    "Mana voltaje kaptinqa manam corriente kanchu; mana corriente kaptinñataq manam rupay kanchu.",
  "Caliente, pero dentro de su límite.":
    "Quñim kachkan, ichaqa atisqan ukullapim.",
  "Trabaja fresca: usa menos de la mitad de su potencia máxima.":
    "Chirillam llamkachkan: aswan hatun potencianpa kuskanmanta pisillatam llamkachin.",
  "Batería · resistencia de {w}": "Bateria · {w} resistencia",
  "Circuito con una batería y una resistencia que se calienta":
    "Huk bateriayuq circuito, quñiq resistenciayuq",
  QUEMADA: "RUPASQA",
  "Potencia máxima de la resistencia": "Resistenciapa aswan hatun potencian",
  "Tamaño de la resistencia": "Resistenciapa sayaynin",
  "{w} W · límite": "{w} W · limite",
  "Código de colores": "Llimpikunapa codigon",
  "Resistencia de 4 bandas": "4 bandayuq resistencia",
  "Resistencia de {v}": "{v} resistencia",
  "Banda que quieres cambiar": "Tikray munasqayki banda",
  "Banda {n}: {what}": "Banda {n}: {what}",
  "1.ª cifra": "1 kaq yupay",
  "2.ª cifra": "2 kaq yupay",
  ceros: "chusaqkuna (0)",
  tolerancia: "tolerancia",
  "Color de la banda {n}": "Banda {n}-pa llimpin",
  Negro: "Yana",
  Marrón: "Chumpi",
  Rojo: "Puka",
  Naranja: "Naranja",
  Amarillo: "Qillu",
  Verde: "Qumir",
  Azul: "Anqas",
  Violeta: "Kulli",
  Gris: "Uqi",
  Blanco: "Yuraq",
  Dorado: "Quri",
  Plateado: "Qullqi",
  "Con ±{p} % de tolerancia, el valor real puede estar entre {low} y {high}.":
    "±{p} % toleranciawanqa, chiqap valorqa {low} nisqamanta {high} nisqakamam kanman.",
  "Cargando: al principio sube rápido y luego cada vez más lento. Va por el {p} %.":
    "Huntachkanmi: qallariypi utqaylla wichan, chaymantañataq aswan allillamanta. Kunanqa {p} %-pim kachkan.",
  "Descargando: el condensador devuelve su energía a través de la resistencia. Queda el {p} %.":
    "Chusaqyachkanmi: condensadorqa kallpanta resistencianta kutichin. {p} %-raqmi puchun.",
  "Lleno: ya tiene el mismo voltaje que la batería y deja de pasar corriente.":
    "Huntañam: bateriapa kikin voltajentañam hapin, corrienteñataq manaña pasanchu.",
  "Vacío. Pulsa Cargar para llenarlo desde la batería.":
    "Chusaqmi. Bateriamanta huntachinaykipaq Huntachiy nisqata ñitiy.",
  "Batería · resistencia · condensador": "Bateria · resistencia · condensador",
  "Circuito con batería, resistencia y condensador, y gráfica de su voltaje":
    "Bateriayuq, resistenciayuq, condensadorniyuq circuito, voltajenpa graficonpiwan",
  "hace {n} s": "{n} s ñawpaq",
  ahora: "kunan",
  "{p} % de carga": "{p} % huntasqa",
  "Voltaje del condensador en el tiempo": "Condensadorpa voltajen tiempopi",
  "Posición del interruptor": "Interruptorpa maypi kasqan",
  Cargar: "Huntachiy",
  Descargar: "Chusaqyachiy",
  Interruptor: "Interruptor",
  Condensador: "Condensador",
  "diodo de silicio": "silicio diodo",
  "led rojo": "puka LED",
  "led verde": "qumir LED",
  "led azul": "anqas LED",
  "Sin voltaje no pasa nada, esté como esté el diodo.":
    "Mana voltaje kaptinqa manam imapas pasanchu, diodo imayna churasqa kaptinpas.",
  "Al revés, el diodo bloquea el paso: la corriente es cero aunque haya voltaje.":
    "Tikrasqa kaspanqa diodom ñanta harkan: voltaje kaptinpas corrienteqa chusaqmi (0).",
  "Conduce. El {name} se queda con {v} V y el resto cae en la resistencia.":
    "Pasachinmi. Kay {name}: {v} V-ta hapin; puchuqñataq resistenciapi qipan.",
  "Todavía no conduce: el {name} necesita al menos {v} V para abrirse.":
    "Manaraqmi pasachinchu: kay {name} kichakunanpaq {v} V-ta utaq aswanta munan.",
  "Circuito con batería, resistencia y {name}":
    "Bateriayuq, resistenciayuq circuito, {name} nisqayuq",
  "Al revés": "Tikrasqa",
  "Al derecho": "Allinta",
  BLOQUEADO: "HARKASQA",
  "AÚN CERRADO": "WICHQASQARAQ",
  "Diodo al revés": "Tikrasqa diodo",
  "Tipo de diodo": "Diodo laya",
  Diodo: "Diodo",
  "Ponerlo al derecho": "Allinta churay",
  "Darle la vuelta": "Tikray",
  "Necesita {v} V para conducir": "Pasachinanpaq {v} V-ta munan",
};

export default dict;
