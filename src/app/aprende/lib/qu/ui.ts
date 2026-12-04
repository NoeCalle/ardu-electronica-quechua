// Interfaz general del curso: navegación, pestañas, retos, preguntas, placa, visor 3D y armado.
const dict: Record<string, string> = {
  // Cabecera y navegación
  "Aprende electrónica": "Electronicata yachakuy",
  "Aprende electrónica, inicio": "Electronicata yachakuy, qallariy",
  "Explora · Entiende · Construye": "Qawapay · Hamutay · Ruway",
  "Navegación del curso": "Yachaypa ñankuna",
  "Contraer menú": "Menuta wichqay",
  "Expandir menú": "Menuta kichay",
  "Diseñado por": "Ruwaqnin",
  Inicio: "Qallariy",
  Lecciones: "Yachanakuna",
  Piezas: "Piezakuna",
  Simular: "Simulador",
  Ajustes: "Allichay",
  Cerrar: "Wichqay",
  "Lecciones completadas": "Tukusqa yachanakuna",
  "Módulo {n}": "{n} kaq raki",
  próximamente: "chayllaña",
  Próximamente: "Chayllaña",
  "Lecciones anteriores": "Ñawpaq yachanakuna",
  "Más lecciones": "Aswan yachanakuna",
  "{n}/{total} hechas": "{n}/{total} tukusqa",
  "{n} en 3D": "{n} 3D-pi",
  "Ubícalas en la placa madre": "Placa madrepi tariy",

  // Panel de la lección
  "Contenido de la lección": "Yachanapa willakuynin",
  "Secciones de la lección": "Yachanapa rakinkuna",
  Resumen: "Pisillapi",
  Teoría: "Yachay",
  Comprueba: "Tapukuykuna",
  "Lección {n}": "{n} kaq yachana",
  "Esta lección está en preparación.": "Kay yachanaqa ruwakuchkanraqmi.",
  "Esta lección todavía está en preparación. Mientras tanto, sigue con las que ya están disponibles.":
    "Kay yachanaqa ruwakuchkanraqmi. Chaykama, ñam kachkan chay yachanakunawan qatipay.",
  "Volver al inicio": "Qallariyman kutiy",
  "Explorar la placa": "Placata qawapay",
  "Probar en el simulador": "Simuladorpi pruebay",
  "Armar la placa pieza por pieza": "Placata piezan-piezan huñuy",
  "Armar el circuito pieza por pieza": "Circuitota piezan-piezan huñuy",
  "La teoría de esta lección llegará pronto.":
    "Kay yachanapa yachayninqa chayllañam chayamunqa.",
  "Las piezas de esta lección llegarán pronto.":
    "Kay yachanapa piezankunaqa chayllañam chayamunqa.",
  "Todavía no hay preguntas para esta lección.":
    "Kay yachanapaqqa manaraqmi tapukuykuna kanchu.",
  "Ver en 3D: {nombre}": "3D-pi qaway: {nombre}",

  // Retos
  "Pruébalo tú": "Qam ruway",
  "Reiniciar retos": "Ruwanakunata musuqmanta qallariy",
  "Los retos de esta lección llegarán pronto.":
    "Kay yachanapa ruwanankunaqa chayllañam chayamunqa.",
  "¡Retos completados!": "¡Ruwanakunata tukurunkiñam!",
  "Ahora ve a la pestaña Comprueba y responde las preguntas para cerrar la lección.":
    "Kunanqa Tapukuykuna nisqaman riy, hinaspa tapukuykunata kutichiy yachanata tukunaykipaq.",
  "Ir a Comprueba": "Tapukuykunaman riy",
  "¡Correcto!": "¡Allinmi!",
  "Siguiente reto": "Qatiq ruwana",
  Terminar: "Tukuy",
  "Toca la pieza en la placa.": "Placapi piezata llamiy.",
  "Mueve los controles del simulador.":
    "Simuladorpa controlninkunata kuyuchiy.",

  // Ajustes
  "Idioma del curso: español o quechua chanka (Ayacucho).":
    "Yachaypa simin: castellano utaq Ayacucho chanka qichwa.",
  "Tu progreso se guarda solo en este navegador. Si cambias de dispositivo, empezarás de cero.":
    "Ñawpaqman risqaykiqa kay navegadorllapim waqaychakun. Huk dispositivota tikraspaqa, qallariymantam qallarinki.",
  "¿Borrar el progreso de todas las lecciones?":
    "¿Llapa yachanakunapi ñawpaqman risqaykita pichasunchu?",
  "Reiniciar progreso": "Musuqmanta qallariy",

  // Preguntas
  "{n}/{total} correctas": "{n}/{total} allin",
  "¡Bien!": "¡Allinmi!",
  "Casi.": "Yaqañam.",
  "Lección completada": "Yachana tukusqa",
  "Marcar como completada": "Tukusqata hina señalay",
  "Responde todo bien para completar": "Tukunaykipaq llapanta allinta kutichiy",
  "¡Terminaste el curso! Ya tienes las bases para armar tu primer proyecto con un Arduino de verdad.":
    "¡Yachayta tukurunkiñam! Chiqap Arduinowan ñawpaq kaq proyectoykita huñunaykipaqmi ñam yachankiña.",
  "Siguiente: {titulo}": "Qatiq: {titulo}",

  // Placa madre
  "Minimapa: toca para centrar la vista":
    "Uchuy mapa: chawpichanaykipaq llamiy",
  "Placa madre en vista isométrica": "Placa madre, kinraymanta qawasqa",
  "Controles de la placa": "Placapa controlninkuna",
  "Girar a la izquierda": "Ichuqman muyuchiy",
  "Girar a la derecha": "Alliqman muyuchiy",
  Alejar: "Karunchay",
  Acercar: "Asuykachiy",
  "Restablecer vista": "Qallariy qawayman kutichiy",
  "Mostrar etiquetas": "Sutikunata qawachiy",
  "Mostrar flujo de energía": "Kallpapa purisqanta qawachiy",
  "Cerrar ficha": "Willakuyta wichqay",
  Componente: "Pieza",
  "Ver la pieza en 3D": "Piezata 3D-pi qaway",

  // Visor 3D
  "{nombre} en 3D": "{nombre} 3D-pi",
  "Vista 3D": "3D qaway",
  "Cargando modelo…": "Modelota apamuchkan…",
  "No se pudo cargar el modelo 3D.": "Manam 3D modelota apamuyta atikurqachu.",
  "Gira arrastrando · acerca con pellizco o rueda":
    "Aysaspa muyuchiy · iskay rukanawan utaq ruedawan asuykachiy",

  // Armar
  Armar: "Huñuy",
  "Hueco {n}": "{n} kaq uchku",
  "¡Armado!": "¡Huñusqañam!",
  Desarmar: "Paskay",
  "Ahí no encaja. Prueba en otro hueco.":
    "Manam chaypichu. Huk uchkupi pruebay.",
  "Arrastra cada pieza hasta su lugar. También puedes tocar una pieza y luego su hueco.":
    "Sapa piezata sitionkama aysay. Piezata llamispa chaymanta uchkunta llamiytapas atinkim.",
  "Piezas por colocar": "Churana piezakuna",
  "Empezar de nuevo": "Musuqmanta qallariy",

  // Simuladores (marco común)
  Esquema: "Esquema",
};

export default dict;
