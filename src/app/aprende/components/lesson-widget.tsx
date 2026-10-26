"use client";

import type { Widget } from "../lib/curriculum";
import IsoBoard from "./iso-board";
import OhmSimulator from "./ohm-simulator";

export default function LessonWidget({ widget }: { widget: Widget }) {
  if (widget === "ohm") return <OhmSimulator />;
  if (widget === "energy") return <IsoBoard defaultEnergy focus={["atx", "eps", "vrm", "cpu"]} />;
  return <IsoBoard />;
}
