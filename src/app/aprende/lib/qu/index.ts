// Diccionario español → quechua chanka. Cada archivo cubre una parte del curso.
// La clave es el texto en español tal como aparece en el código.
import adv1 from "./adv-1";
import armar from "./armar";
import adv2 from "./adv-2";
import adv3 from "./adv-3";
import adv4 from "./adv-4";
import adv5 from "./adv-5";
import adv6 from "./adv-6";
import cur1 from "./cur-1";
import cur2 from "./cur-2";
import cur3 from "./cur-3";
import cur4 from "./cur-4";
import cuenta from "./cuenta";
import data from "./data";
import extra from "./extra";
import home from "./home";
import instrumentos from "./instrumentos";
import proy1 from "./proy-1";
import proy2 from "./proy-2";
import proy3 from "./proy-3";
import proy4 from "./proy-4";
import proy5 from "./proy-5";
import proy6 from "./proy-6";
import proy7 from "./proy-7";
import proy8 from "./proy-8";
import simsA from "./sims-a";
import simsB from "./sims-b";
import simsC from "./sims-c";
import ui from "./ui";

const qu: Record<string, string> = {
  ...armar,
  ...proy1,
  ...proy2,
  ...proy3,
  ...proy4,
  ...proy5,
  ...proy6,
  ...proy7,
  ...proy8,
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
  ...cuenta,
  ...data,
  ...extra,
  ...home,
  ...instrumentos,
  ...simsA,
  ...simsB,
  ...simsC,
  ...ui,
};

export default qu;
