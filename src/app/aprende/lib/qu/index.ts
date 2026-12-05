// Diccionario español → quechua chanka. Cada archivo cubre una parte del curso.
// La clave es el texto en español tal como aparece en el código.
import cur1 from "./cur-1";
import cur2 from "./cur-2";
import cur3 from "./cur-3";
import cur4 from "./cur-4";
import data from "./data";
import extra from "./extra";
import home from "./home";
import simsA from "./sims-a";
import simsB from "./sims-b";
import simsC from "./sims-c";
import ui from "./ui";

const qu: Record<string, string> = {
  ...cur1,
  ...cur2,
  ...cur3,
  ...cur4,
  ...data,
  ...extra,
  ...home,
  ...simsA,
  ...simsB,
  ...simsC,
  ...ui,
};

export default qu;
