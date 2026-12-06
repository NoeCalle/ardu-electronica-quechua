// Cuentas: entrar, crear cuenta, perfil, aulas y panel del docente.
// Préstamos sin palabra quechua de uso real: cuenta, contraseña, correo, aula, enlace, codigo, sesion.
// yachakuq = alumno, yachachiq = docente.
const dict: Record<string, string> = {
  // Entrar y crear cuenta
  "Mi cuenta": "Cuentay",
  Entrar: "Yaykuy",
  "Entrar a mi cuenta": "Cuentayman yaykuy",
  "Crear cuenta": "Cuentata kichay",
  "Crear una cuenta": "Musuq cuentata kichay",
  "Con una cuenta, tu progreso se guarda y lo ves en cualquier celular o computadora.":
    "Cuentayuq kaspaqa, ñawpaqman risqaykim waqaychakun, hinaspa mayqan celularpipas utaq computadorapipas qawankim.",
  "Solo pedimos un correo, una contraseña y un apodo. No hace falta tu nombre completo.":
    "Huk correollata, huk contraseñata hinaspa huk sutichaytam mañakuyku. Manam llapan sutiykita churanaykichu.",
  Apodo: "Sutichay",
  "Así te verá tu docente. Puede ser tu primer nombre o un sobrenombre.":
    "Chaynatam yachachiqniyki qawasunki. Ñawpaq sutiyki utaq sutichayniyki kanman.",
  Correo: "Correo",
  Contraseña: "Contraseña",
  "Al menos 8 letras y números.": "Pisimanta pusaq letrakuna hinaspa yupaykuna.",
  "Idioma del curso": "Yachaypa simin",
  "Un momento…": "Huk ratulla…",
  "¿Olvidaste tu contraseña?": "¿Contraseñaykita qunqarqankichu?",
  "Escribe un apodo.": "Huk sutichayta qillqay.",
  "Revisa tu correo": "Correoykita qaway",
  "Te enviamos un enlace a {correo}. Ábrelo para activar tu cuenta y luego entra con tu contraseña.":
    "{correo}-man huk enlaceta kacharimuniku. Kichay cuentayki llamkananpaq, chaymanta contraseñaykiwan yaykuy.",
  "Ya lo abrí, quiero entrar": "Ñam kicharqani, yaykuytam munani",

  // Errores
  "El correo o la contraseña no son correctos.": "Correo utaq contraseña manam allinchu.",
  "Primero confirma tu correo: abre el enlace que te enviamos.":
    "Ñawpaqta correoykita takyachiy: kacharimusqayku enlaceta kichay.",
  "Ese correo ya tiene una cuenta. Entra con tu contraseña.":
    "Chay correoqa ñam cuentayuq. Contraseñaykiwan yaykuy.",
  "La contraseña es muy corta o muy fácil. Usa al menos 8 letras y números.":
    "Contraseñaqa ancha pisim utaq ancha facilmi. Pisimanta pusaq letrakunata hinaspa yupaykunata churay.",
  "La contraseña nueva debe ser distinta de la anterior.":
    "Musuq contraseñaqa ñawpaqninmanta hukniraqmi kanan.",
  "Hubo muchos intentos seguidos. Espera unos minutos y vuelve a probar.":
    "Achka kutitam qatiqninpi pruebarqanki. Huk minutokunata suyay, hinaspa yapamanta pruebay.",
  "Por ahora no se pueden crear cuentas nuevas.": "Kunanqa manam musuq cuentakunata kichayta atikunchu.",
  "Ese correo no es válido. Revisa que esté bien escrito.":
    "Chay correoqa manam allinchu. Allin qillqasqa kasqanta qaway.",
  "Ese código de aula no existe o el aula está cerrada.":
    "Chay aulapa codigonqa manam kanchu, utaq aulaqa wichqasqam.",
  "No hay conexión. Revisa tu internet y vuelve a probar.":
    "Manam internet kanchu. Internetniykita qaway, hinaspa yapamanta pruebay.",
  "Algo salió mal. Vuelve a probar en un momento.": "Imapas mana allintachu lluqsirqa. Huk ratumanta yapamanta pruebay.",

  // Recuperar contraseña
  "Recuperar contraseña": "Contraseñata kutichiy",
  "Escribe el correo de tu cuenta y te enviaremos un enlace para poner una contraseña nueva.":
    "Cuentaykipa correonta qillqay, hinaspa musuq contraseña churanaykipaq huk enlaceta kacharimusaqku.",
  "Enviar enlace": "Enlaceta kachay",
  "Si {correo} tiene una cuenta, te llegará un correo con un enlace para poner una contraseña nueva. Revisa también la carpeta de spam.":
    "{correo} cuentayuq kaptinqa, musuq contraseña churanaykipaq enlaceyuq correom chayamusunki. Spam carpetatapas qaway.",
  "Volver a entrar": "Yaykunaman kutiy",
  "Contraseña nueva": "Musuq contraseña",
  "Repite la contraseña": "Contraseñata yapamanta qillqay",
  "Guardar contraseña": "Contraseñata waqaychay",
  "Las dos contraseñas no son iguales.": "Iskaynin contraseñakunaqa manam kikinchu.",
  "El enlace ya no sirve o venció. Pide otro.": "Enlaceqa manañam servinchu utaq tiemponmi tukurqa. Hukta mañakuy.",
  "Pedir otro enlace": "Huk enlaceta mañakuy",

  // Perfil
  "Hola, {apodo}": "Allillanchu, {apodo}",
  Rol: "Rol",
  Alumno: "Yachakuq",
  Docente: "Yachachiq",
  Administrador: "Kamachiq",
  "En este navegador hay {n} lecciones hechas sin cuenta. ¿Son tuyas?":
    "Kay navegadorpim {n} yachanakuna mana cuentayuq tukusqa kachkan. ¿Qampachu?",
  "Guardarlas en mi cuenta": "Cuentaypi waqaychay",
  "Mis datos": "Willakuyniykuna",
  "Guardar cambios": "Tikrasqakunata waqaychay",
  "Guardado.": "Waqaychasqañam.",
  Sesión: "Sesion",
  "Si usas una computadora de la escuela o de otra persona, cierra la sesión al terminar.":
    "Yachaywasipa utaq huk runapa computadoranta llamkachispaqa, tukuspa sesionta wichqay.",
  "Cerrar sesión": "Sesionta wichqay",
  "Volver al curso": "Yachayman kutiy",
  "Las cuentas todavía no están activas en este sitio. Puedes seguir usando el curso: tu progreso se guarda en este navegador.":
    "Kay sitiopiqa manaraqmi cuentakuna llamkanchu. Yachaywan qatipayta atinkim: ñawpaqman risqaykiqa kay navegadorpim waqaychakun.",
  "Cargando…": "Apamuchkan…",

  // Aulas (alumno)
  "Mis aulas": "Aulaykuna",
  "Todavía no estás en ninguna aula.": "Manaraqmi mayqan aulapipas kachkankichu.",
  "Código del aula": "Aulapa codigon",
  "Tu docente te da un código de 6 letras y números.":
    "Yachachiqniykim suqta letrakunayuq hinaspa yupaykunayuq codigota qusunki.",
  Unirme: "Yaykuy",
  "¡Listo! Ya estás en el aula.": "¡Ñam! Aulapiñam kachkanki.",
  Salir: "Lluqsiy",
  "¿Salir de esta aula? Tu docente ya no verá tu progreso.":
    "¿Kay aulamanta lluqsinkichu? Yachachiqniykiqa manañam ñawpaqman risqaykita qawanqachu.",
  "Tu progreso se guarda en tu cuenta ({apodo}).": "Ñawpaqman risqaykiqa cuentaykipim waqaychakun ({apodo}).",
  "Crea una cuenta o entra para guardarlo.": "Waqaychanaykipaq cuentata kichay utaq yaykuy.",

  // Panel del docente
  "Panel del docente": "Yachachiqpa panelnin",
  "Entra con tu cuenta de docente para ver tus aulas.":
    "Aulaykikunata qawanaykipaq yachachiq cuentaykiwan yaykuy.",
  "Este panel es para docentes. Si enseñas este curso, pide a quien administra el sitio que cambie tu cuenta a docente.":
    "Kay panelqa yachachiqkunapaqmi. Kay yachayta yachachispaqa, sitiota kamachiqta mañakuy cuentaykita yachachiqman tikrananpaq.",
  "Nombre del aula nueva": "Musuq aulapa sutin",
  "Por ejemplo: 5.º grado A": "Qawarichiy: 5 kaq grado A",
  "Crear aula": "Aulata kichay",
  "Todavía no tienes aulas. Crea una y comparte su código con tus alumnos.":
    "Manaraqmi aulayuqchu kanki. Hukta kichay, hinaspa codigonta yachakuqniykikunaman quy.",
  "Comparte este código para que tus alumnos se unan:":
    "Kay codigota quy yachakuqniykikuna yaykunankupaq:",
  "Aula cerrada: nadie más puede unirse con el código.":
    "Aula wichqasqa: codigowanqa manañam pipas yaykuyta atinchu.",
  "Copiar código": "Codigota copiay",
  "Cerrar inscripciones": "Yaykunata wichqay",
  "Abrir inscripciones": "Yaykunata kichay",
  Actualizar: "Musuqyachiy",
  "Todavía no hay alumnos en esta aula.": "Kay aulapiqa manaraqmi yachakuqkuna kanchu.",
  "Última lección": "Qipa kaq yachana",
  Acciones: "Ruwanakuna",
  Quitar: "Hurquy",
  "¿Quitar a {apodo} de esta aula?": "¿{apodo}-ta kay aulamanta hurqunkichu?",
};

export default dict;
