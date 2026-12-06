// Multímetro y osciloscopio virtuales que se ponen sobre cualquier simulador (components/instruments.tsx).
const dict: Record<string, string> = {
  Osciloscopio: "Osciloscopio",
  "Instrumentos de medida": "Tupunakuna",
  "Punto {n}": "Punto {n}",
  "Sin poner": "Mana churasqa",
  "Elige una punta y toca un punto del circuito. El multímetro marca el voltaje entre sus dos puntas; si la señal cambia muy rápido, marca el promedio.":
    "Huk puntata akllay, hinaspa circuitopa huk puntonta llamiy. Multimetroqa iskaynin puntanpa chawpinpi voltajeta rikuchin; señal ancha utqaylla tikrakuptinqa, chawpi chaninta (promediota) rikuchin.",
  "Canal 1": "Canal 1",
  "Canal 2": "Canal 2",
  "Tiempo por cuadro": "Sapa cuadropa tiempon",
  "Voltaje por cuadro": "Sapa cuadropa voltajen",
  "Pantalla del osciloscopio": "Osciloscopiopa pantallan",
  "Pon el canal 1 en un punto del circuito.":
    "Canal 1-ta circuitopa huk puntonpi churay.",
  "máx.": "máx.",
  "mín.": "mín.",
  "Elige un canal y toca un punto del circuito. El osciloscopio dibuja cómo cambia el voltaje de ese punto con el tiempo, medido desde GND.":
    "Huk canalta akllay, hinaspa circuitopa huk puntonta llamiy. Osciloscopioqa chay puntopa voltajen tiempowan imayna tikrakusqanta dibujan, GND-manta tupusqa.",
};

export default dict;
