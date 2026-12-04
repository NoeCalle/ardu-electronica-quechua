"use client";

import { useState } from "react";
import { SimFrame, SimProps, useFlags } from "./sim-kit";
import { useLang } from "../lib/i18n";

type Zone = { id: string; name: string; label: string; summary: string; facts: string[]; box: [number, number, number, number] };

export const UNO_ZONES: Zone[] = [
  {
    id: "usb",
    name: "Puerto USB",
    label: "USB",
    summary: "Por aquí conectas el Arduino a la computadora: le da energía (5 V) y sirve para enviarle tus programas.",
    facts: ["Alimenta la placa con 5 V", "Por él se cargan los programas", "También envía mensajes a la computadora"],
    box: [6, 52, 56, 44],
  },
  {
    id: "jack",
    name: "Conector de energía",
    label: "Energía",
    summary: "Entrada para una fuente externa o un portapilas cuando el Arduino trabaja sin computadora.",
    facts: ["Acepta entre 7 y 12 V", "Un regulador los baja a 5 V", "Ideal para proyectos con pilas"],
    box: [6, 150, 58, 48],
  },
  {
    id: "mcu",
    name: "Microcontrolador ATmega328P",
    label: "Chip",
    summary: "El cerebro de la placa: una computadora completa en un solo chip. Guarda tu programa y lo repite sin parar.",
    facts: ["Trabaja a 16 MHz", "32 KB para guardar el programa", "2 KB de memoria RAM"],
    box: [150, 138, 142, 36],
  },
  {
    id: "digital",
    name: "Pines digitales (0 a 13)",
    label: "Digitales",
    summary: "Catorce pines que pueden leer o escribir un 0 o un 1: 0 V o 5 V. Aquí conectas LEDs, botones y más.",
    facts: ["Cada pin entrega hasta 20 mA", "Los marcados con ~ hacen PWM", "Los pines 0 y 1 se comparten con el USB"],
    box: [128, 24, 184, 16],
  },
  {
    id: "analog",
    name: "Entradas analógicas (A0 a A5)",
    label: "Analógicas",
    summary: "Seis pines que miden voltajes intermedios entre 0 y 5 V y los convierten en un número de 0 a 1023.",
    facts: ["Leen sensores de luz, temperatura, perillas…", "1024 niveles (10 bits)", "También sirven como pines digitales"],
    box: [222, 200, 90, 16],
  },
  {
    id: "power",
    name: "Pines de energía",
    label: "5 V y GND",
    summary: "De aquí sacas energía para tu circuito: 5 V, 3,3 V y GND, que es el punto de 0 V al que todo debe volver.",
    facts: ["5 V y 3,3 V para alimentar piezas", "GND es el negativo común", "Vin da el voltaje del conector de energía"],
    box: [128, 200, 84, 16],
  },
  {
    id: "led",
    name: "LED integrado (pin 13)",
    label: "LED L",
    summary: "Un LED pequeño que ya viene soldado y conectado al pin 13. Sirve para probar programas sin armar nada.",
    facts: ["Marcado con la letra L", "Se enciende al poner el pin 13 en 5 V", "Lo usarás en tu primer programa"],
    box: [146, 62, 22, 14],
  },
  {
    id: "reset",
    name: "Botón de reinicio",
    label: "Reset",
    summary: "Vuelve a arrancar tu programa desde el principio. No borra nada.",
    facts: ["Reinicia el programa", "El programa sigue guardado", "Útil cuando algo se queda colgado"],
    box: [68, 26, 26, 26],
  },
  {
    id: "crystal",
    name: "Cristal de 16 MHz",
    label: "Reloj",
    summary: "Marca el ritmo del chip: 16 millones de pulsos por segundo. Gracias a él, delay(1000) dura un segundo.",
    facts: ["16 000 000 pulsos por segundo", "Da el compás a todo el chip", "Sin reloj, el chip no avanza"],
    box: [92, 104, 38, 18],
  },
];

export default function UnoExplorer({ onFlags }: SimProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const report = useFlags(onFlags);
  const { t } = useLang();
  const zone = UNO_ZONES.find((item) => item.id === selected);

  const pick = (id: string) => {
    setSelected(id);
    report([`uno-${id}`]);
  };

  return (
    <SimFrame
      title="Arduino Uno"
      caption={t("Vista desde arriba")}
      view={
        <svg className="ap-sim-svg ap-uno" viewBox="0 0 340 240" role="group" aria-label={t("Placa Arduino Uno")}>
          <path d="M26 20 H296 L316 36 V212 a8 8 0 0 1 -8 8 H26 a8 8 0 0 1 -8 -8 V28 a8 8 0 0 1 8 -8 Z" fill="#1f7a8c" className="ap-symbol" />
          <g stroke="#3fa3b5" strokeWidth="1.4" fill="none" opacity="0.8">
            <path d="M62 74 H110 V110 M170 76 V120 H200 V138 M220 40 V100 H250 V138 M160 200 V174 M250 200 V174 M64 174 H100 V150" />
          </g>
          {[
            [34, 34],
            [300, 204],
            [34, 206],
            [286, 60],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" fill="var(--ap-paper)" stroke="var(--ap-ink)" strokeWidth="1.5" />
          ))}

          {/* USB y conector de energía */}
          <rect x="6" y="52" width="56" height="44" rx="3" fill="#c9ced6" className="ap-symbol" />
          <path d="M14 62 H52 M14 86 H52" stroke="#8a8f99" strokeWidth="2" />
          <rect x="6" y="150" width="58" height="48" rx="4" fill="#232a36" className="ap-symbol" />
          <circle cx="30" cy="174" r="9" fill="#11151c" />

          {/* Reset */}
          <rect x="68" y="26" width="26" height="26" rx="4" fill="#c9ced6" className="ap-symbol" />
          <circle cx="81" cy="39" r="7" fill="#c4452f" stroke="var(--ap-ink)" strokeWidth="1.5" />

          {/* Cristal, regulador y chip USB */}
          <rect x="92" y="104" width="38" height="18" rx="9" fill="#d8dce2" className="ap-symbol" />
          <rect x="76" y="140" width="22" height="26" rx="2" fill="#232a36" className="ap-symbol ap-symbol-thin" />
          <rect x="100" y="60" width="30" height="30" rx="2" fill="#232a36" className="ap-symbol ap-symbol-thin" />

          {/* LEDs */}
          <rect x="150" y="65" width="14" height="8" rx="2" fill="#f2c14e" className="ap-symbol ap-symbol-thin" />
          <text x="170" y="73" className="ap-uno-silk">
            L
          </text>
          <rect x="150" y="84" width="14" height="8" rx="2" fill="#7fd08a" className="ap-symbol ap-symbol-thin" />
          <text x="170" y="92" className="ap-uno-silk">
            ON
          </text>

          {/* Tiras de pines */}
          <rect x="128" y="24" width="184" height="16" rx="2" fill="#11151c" className="ap-symbol ap-symbol-thin" />
          {Array.from({ length: 14 }, (_, i) => (
            <g key={i}>
              <rect x={134 + i * 12.6} y="29" width="6" height="6" fill="#c9a227" />
              <text x={137 + i * 12.6} y="50" textAnchor="middle" className="ap-uno-silk">
                {[3, 5, 6, 9, 10, 11].includes(13 - i) ? "~" : ""}
                {13 - i}
              </text>
            </g>
          ))}
          <rect x="128" y="200" width="84" height="16" rx="2" fill="#11151c" className="ap-symbol ap-symbol-thin" />
          {["3V", "5V", "GND", "GND", "Vin"].map((name, i) => (
            <g key={i}>
              <rect x={136 + i * 15.5} y="205" width="6" height="6" fill="#c9a227" />
              <text x={139 + i * 15.5} y="196" textAnchor="middle" className="ap-uno-silk">
                {name}
              </text>
            </g>
          ))}
          <rect x="222" y="200" width="90" height="16" rx="2" fill="#11151c" className="ap-symbol ap-symbol-thin" />
          {Array.from({ length: 6 }, (_, i) => (
            <g key={i}>
              <rect x={229 + i * 14} y="205" width="6" height="6" fill="#c9a227" />
              <text x={232 + i * 14} y="196" textAnchor="middle" className="ap-uno-silk">
                A{i}
              </text>
            </g>
          ))}

          {/* Microcontrolador */}
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={`M${157 + i * 9.8} 138 v-5 M${157 + i * 9.8} 174 v5`} stroke="#c9ced6" strokeWidth="3" />
          ))}
          <rect x="150" y="138" width="142" height="36" rx="3" fill="#232a36" className="ap-symbol" />
          <path d="M150 150 a6 6 0 0 1 0 12" fill="#11151c" />
          <text x="256" y="160" textAnchor="middle" className="ap-uno-silk" fill="#aeb6c4">
            ATMEGA328P
          </text>
          <text x="232" y="112" textAnchor="middle" className="ap-uno-brand">
            UNO
          </text>

          {/* Zonas que se pueden tocar */}
          {UNO_ZONES.map((item) => {
            const [x, y, w, h] = item.box;
            const active = item.id === selected;
            return (
              <g
                key={item.id}
                role="button"
                tabIndex={0}
                aria-label={t(item.name)}
                aria-pressed={active}
                className={`ap-uno-zone${active ? " is-active" : ""}`}
                onClick={() => pick(item.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    pick(item.id);
                  }
                }}
              >
                <rect x={x - 4} y={y - 4} width={w + 8} height={h + 8} rx="6" />
                <circle cx={x + w / 2} cy={y + h / 2} r="6" />
              </g>
            );
          })}
        </svg>
      }
    >
      {zone ? (
        <div className="ap-uno-info">
          <span className="ap-eyebrow-strong">{t(zone.label)}</span>
          <h3>{t(zone.name)}</h3>
          <p>{t(zone.summary)}</p>
          <ul>
            {zone.facts.map((fact) => (
              <li key={fact}>{t(fact)}</li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="ap-uno-info">
          <span className="ap-eyebrow-strong">{t("Explora")}</span>
          <h3>{t("Toca un punto de la placa")}</h3>
          <p>{t("Cada punto turquesa es una zona del Arduino Uno. Tócalos para saber qué hace cada una.")}</p>
        </div>
      )}
      <div className="ap-uno-list" role="group" aria-label={t("Zonas de la placa")}>
        {UNO_ZONES.map((item) => (
          <button key={item.id} type="button" className={item.id === selected ? "is-active" : ""} aria-pressed={item.id === selected} onClick={() => pick(item.id)}>
            {t(item.label)}
          </button>
        ))}
      </div>
    </SimFrame>
  );
}
