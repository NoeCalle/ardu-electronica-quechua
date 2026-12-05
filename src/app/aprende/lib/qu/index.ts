// Diccionario español → quechua chanka. Cada archivo cubre una parte del curso.
// La clave es el texto en español tal como aparece en el código.
import adv1 from "./adv-1";
import adv2 from "./adv-2";
import adv3 from "./adv-3";
import adv4 from "./adv-4";
import adv5 from "./adv-5";
import adv6 from "./adv-6";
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
  ...adv1,
  ...adv2,
  ...adv3,
  ...adv4,
  ...adv5,
  ...adv6,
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
