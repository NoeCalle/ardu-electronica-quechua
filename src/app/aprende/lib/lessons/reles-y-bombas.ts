import type { Lesson } from "../curriculum";

const lesson: Lesson = {
  slug: "reles-y-bombas",
  image: "/aprende/models/rele.webp",
  thumb: "transistor",
  title: "Relés y bombas",
  subtitle: "Mandar sobre cosas grandes",
  ready: true,
  intro:
    "Un pin del Arduino apenas tiene fuerza para un LED. Una bomba de agua o un ventilador piden mucha más corriente. Para mandarlos hace falta un ayudante: un interruptor que el Arduino maneja con una señal pequeña.",
  assembly: "rele",
  widget: "relay",
  widgetHint:
    "Prueba primero en Manual. Luego pasa a Auto (automático) y mueve los dos límites para ver cuántos clics hace el relé.",
  highlights: [
    {
      icon: "bolt",
      text: "Un pin da unos 20 mA; una bomba pequeña pide diez veces más",
    },
    {
      icon: "chip",
      text: "El relé es un interruptor que se maneja con una señal",
    },
    {
      icon: "book",
      text: "Dos límites separados evitan que la bomba prenda y apague sin parar",
    },
  ],
  challenges: [
    {
      kind: "flag",
      flag: "pump-on",
      prompt: "En modo Manual, enciende la bomba y mira cómo sube el agua.",
    },
    {
      kind: "flag",
      flag: "auto-cycle",
      prompt:
        "Pasa a Auto y espera a que la bomba se encienda y se apague sola.",
      hint: "No toques nada: cuando el agua baje del primer límite, el programa encenderá la bomba.",
    },
    {
      kind: "flag",
      flag: "chatter",
      prompt:
        "Junta los dos límites (5 puntos o menos de diferencia) y deja que el relé haga 10 clics.",
      hint: "Por ejemplo: «Encender bajo» en 40 % y «Apagar sobre» en 44 %.",
    },
    {
      kind: "flag",
      flag: "calm",
      prompt:
        "Ahora sepáralos 40 puntos o más y espera un ciclo completo: la bomba descansa mucho más.",
      hint: "Por ejemplo 30 % y 80 %. Espera a que la bomba se encienda y se vuelva a apagar.",
    },
  ],
  circuitParts: [
    {
      model: "rele",
      name: "Módulo relé",
      summary:
        "Un interruptor que se cierra cuando el Arduino le manda una señal. Se alimenta con 5 V y GND. Ojo: algunos módulos se activan con LOW en vez de HIGH.",
    },
    {
      model: "motor",
      name: "Bomba de agua de 5 V",
      summary:
        "Un motor pequeño que empuja agua. Pide más de 100 mA: demasiado para un pin del Arduino.",
    },
    {
      name: "Fuente aparte",
      summary:
        "Pilas o una fuente de 5 a 12 V solo para la bomba. Así el motor no le quita energía al Arduino ni lo reinicia.",
    },
    {
      model: "diodo",
      name: "Diodo de protección",
      summary:
        "Al apagarse, un motor o una bobina da una patada de voltaje. El diodo la desvía para que no dañe nada. Los módulos relé ya lo traen puesto.",
    },
  ],
  sections: [
    {
      title: "Por qué el pin no puede solo",
      body: [
        "Un pin del Arduino entrega como máximo unos 20 mA. Alcanza para un LED, pero una bomba pequeña pide 100 mA o más. Si la conectas directo al pin, la bomba no arranca y el pin se puede quemar.",
        "Piensa en la compuerta de una acequia. Tú no empujas el agua: solo levantas la compuerta, y el agua corre con su propia fuerza. El pin hace lo mismo: da la orden, y la energía para la bomba viene de otra fuente.",
      ],
    },
    {
      title: "Relé o transistor",
      body: [
        "Un relé tiene adentro un electroimán y un contacto de metal. Cuando el pin manda HIGH, el electroimán jala el contacto, el circuito de la bomba se cierra y se oye un clic. El lado de la bomba queda separado del Arduino: no se tocan.",
        "Un transistor hace el mismo trabajo sin partes que se mueven, y sirve muy bien para motores pequeños. Con él hay que unir el GND del Arduino con el negativo de las pilas, y poner un diodo junto al motor.",
      ],
    },
    {
      title: "Que no se vuelva loco",
      body: [
        "Si el programa usa un solo límite, por ejemplo 50 %, la bomba prende, el agua sube un poquito, se apaga, baja un poquito y vuelve a prender. El relé hace clic sin parar y se gasta rápido.",
        "La solución es usar dos límites: encender por debajo de 30 % y apagar por encima de 80 %. Entre los dos, el programa no cambia nada. Eso se llama histéresis y sirve igual para el bebedero de los cuyes o para el riego. Y recuerda: aquí trabajamos con pilas o fuentes de 5 a 12 V, nunca con el enchufe de la pared.",
      ],
    },
  ],
  quiz: [
    {
      question:
        "¿Por qué no se conecta una bomba directo a un pin del Arduino?",
      options: [
        "Porque el pin da muy poca corriente y se puede quemar",
        "Porque la bomba giraría al revés",
        "Porque el Arduino no sabe apagarla",
      ],
      answer: 0,
      explanation:
        "Un pin entrega unos 20 mA. La bomba pide mucho más: necesita su propia fuente y un interruptor mandado.",
    },
    {
      question: "¿Qué hace un relé?",
      options: [
        "Mide cuánta agua hay",
        "Cierra o abre otro circuito cuando recibe una señal",
        "Guarda energía como una pila",
      ],
      answer: 1,
      explanation:
        "El relé es un interruptor: una señal pequeña del Arduino mueve el contacto que prende la bomba.",
    },
    {
      question: "¿Para qué sirven dos límites en vez de uno?",
      options: [
        "Para que la bomba gire más rápido",
        "Para gastar más agua",
        "Para que la bomba no prenda y apague a cada rato",
      ],
      answer: 2,
      explanation:
        "Con dos límites separados, la bomba llena de una vez y luego descansa un buen rato. El relé dura más.",
    },
  ],
};

export default lesson;
