// Multímetro y osciloscopio virtuales que se ponen sobre cualquier simulador (components/instruments.tsx).
const dict: Record<string, string> = {
  Osciloscopio: "Osciloscopio",
  "Instrumentos de medida": "Tupunakuna",
  "Punto {n}": "Punto {n}",
  "Sin poner": "Mana churasqa",
  "Arrastra las puntas roja y negra a dos puntos del circuito. El multímetro marca el voltaje entre ellas; si la señal cambia muy rápido, marca el promedio.":
    "Puka yana puntakunata circuitopa iskay puntonman aysay. Multimetroqa chaykunapa chawpinpi voltajeta rikuchin; señal ancha utqaylla tikrakuptinqa, chawpi chaninta (promediota) rikuchin.",
  "Una punta no toca ningún cable: acércala a uno hasta que se pegue.":
    "Huk puntaqa manam ima cabletapas llamichkanchu: huk cableman asuykachiy, hapipakunankama.",
  "Canal 1": "Canal 1",
  "Canal 2": "Canal 2",
  "Tiempo por cuadro": "Sapa cuadropa tiempon",
  "Voltaje por cuadro": "Sapa cuadropa voltajen",
  "Pantalla del osciloscopio": "Osciloscopiopa pantallan",
  "Pon el canal 1 en un punto del circuito.":
    "Canal 1-ta circuitopa huk puntonpi churay.",
  "máx.": "máx.",
  "mín.": "mín.",
  "Arrastra la punta de un canal a un punto del circuito. El osciloscopio dibuja cómo cambia el voltaje de ese punto con el tiempo, medido desde GND.":
    "Huk canalpa puntanta circuitopa huk puntonman aysay. Osciloscopioqa chay puntopa voltajen tiempowan imayna tikrakusqanta dibujan, GND-manta tupusqa.",
};

export default dict;
