"use client";

import { useEffect, useState } from "react";
import { CodeBlock, SimFrame, SimProps, Slider, Status, useFlags,
  ProbePoints,
} from "./sim-kit";
import { useLang } from "../lib/i18n";

type State = { temperature: number; limit: number };

const STEPS = ["Leer la entrada", "Decidir", "Escribir la salida"];

function flagsOf({ temperature, limit }: State) {
  const on = temperature > limit;
  const flags: string[] = [];
  if (on) flags.push("fan-on");
  if (on && limit >= 35) flags.push("limit-35-on");
  if (!on && temperature > 30) flags.push("off-above-30");
  return flags;
}

export default function McuSimulator({ onFlags }: SimProps) {
  const [state, setState] = useState<State>({ temperature: 24, limit: 28 });
  const [step, setStep] = useState(0);
  const report = useFlags(onFlags);
  const { t } = useLang();
  const { temperature, limit } = state;
  const fanOn = temperature > limit;

  useEffect(() => {
    const timer = setInterval(() => setStep((value) => (value + 1) % STEPS.length), 900);
    return () => clearInterval(timer);
  }, []);

  const update = (patch: Partial<State>) => {
    const next = { ...state, ...patch };
    setState(next);
    report(flagsOf(next));
  };

  const mercury = ((temperature - 15) / 25) * 44;

  return (
    <SimFrame
      title={t("Entrada · programa · salida")}
      caption={t("Un termostato")}
      view={
        <>
          <svg className="ap-sim-svg" viewBox="0 0 340 190" role="img" aria-label={t(fanOn ? "Microcontrolador que lee {n} grados y enciende un ventilador" : "Microcontrolador que lee {n} grados y apaga un ventilador", { n: temperature })}>
            <path d="M74 95 H124" className="ap-wire" stroke={step === 0 ? "var(--ap-orange)" : undefined} strokeWidth={step === 0 ? 4 : undefined} />
            <path d="M216 95 H262" className="ap-wire" stroke={step === 2 ? "var(--ap-orange)" : undefined} strokeWidth={step === 2 ? 4 : undefined} />

            {/* Sensor: termómetro */}
            <g transform="translate(50 92)">
              <rect x="-7" y="-52" width="14" height="62" rx="7" fill="var(--ap-card-strong)" className="ap-symbol" />
              <rect x="-3" y={6 - mercury} width="6" height={mercury + 4} fill="var(--ap-red)" />
              <circle cy="16" r="12" fill="var(--ap-red)" className="ap-symbol" />
              <text y="50" textAnchor="middle" className="ap-sim-current">
                {temperature} °C
              </text>
              <text y="-62" textAnchor="middle" className="ap-sim-tick">
                {t("SENSOR")}
              </text>
            </g>

            {/* Chip */}
            <g transform="translate(170 95)">
              {[-30, -15, 0, 15, 30].map((x) => (
                <path key={x} d={`M${x} -38 v-9 M${x} 38 v9`} stroke="#8a8f99" strokeWidth="4" strokeLinecap="round" />
              ))}
              <rect x="-46" y="-38" width="92" height="76" rx="6" fill="#2b3445" className="ap-symbol" />
              <circle cx="-36" cy="-28" r="3" fill="#56627a" />
              {STEPS.map((label, i) => (
                <g key={label} transform={`translate(0 ${-18 + i * 18})`}>
                  <rect x="-38" y="-8" width="76" height="16" rx="4" fill={step === i ? "var(--ap-orange)" : "#3a465c"} />
                  <text y="4" textAnchor="middle" className="ap-sim-chip" fill={step === i ? "#1f2b3d" : "#c9d2e0"}>
                    {i + 1}. {t(label).toUpperCase()}
                  </text>
                </g>
              ))}
              <text y="66" textAnchor="middle" className="ap-sim-tick">
                {t("MICROCONTROLADOR")}
              </text>
            </g>

            {/* Ventilador */}
            <g transform="translate(292 95)">
              <circle r="30" fill="var(--ap-card-strong)" className="ap-symbol" />
              <g className={fanOn ? "ap-fan is-on" : "ap-fan"}>
                {[0, 120, 240].map((angle) => (
                  <path key={angle} d="M0 0 C-10 -8 -10 -22 2 -25 C10 -18 8 -8 0 0 Z" transform={`rotate(${angle})`} fill={fanOn ? "var(--ap-teal)" : "#b9bdc4"} className="ap-symbol ap-symbol-thin" />
                ))}
              </g>
              <circle r="4.5" fill="var(--ap-ink)" />
              <text y="50" textAnchor="middle" className="ap-sim-value">
                {t(fanOn ? "Encendido" : "Apagado")}
              </text>
              <text y="-40" textAnchor="middle" className="ap-sim-tick">
                {t("VENTILADOR")}
              </text>
            </g>
            <ProbePoints
              points={[
                // Un sensor como el LM35 da 10 mV por cada grado.
                { id: "sensor", x: 100, y: 95, v: temperature * 0.01 },
                { id: "out", x: 240, y: 95, v: fanOn ? 5 : 0 },
                { id: "gnd", x: 200, y: 142, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            ¿<b>{temperature}</b> &gt; <b>{limit}</b>? → <b className={fanOn ? "is-ok" : "is-warn"}>{t(fanOn ? "sí: encender" : "no: apagar")}</b>
          </div>
        </>
      }
    >
      <CodeBlock
        label={t("Programa del termostato")}
        active={step === 0 ? 1 : step === 1 ? 2 : fanOn ? 3 : 5}
        lines={[
          t("repetir para siempre:"),
          t("  temperatura = leer(sensor)"),
          t("  si temperatura > {limit}:", { limit }),
          t("    encender(ventilador)"),
          t("  si no:"),
          t("    apagar(ventilador)"),
        ]}
      />
      <div className="ap-sim-controls">
        <Slider label={t("Temperatura")} display={`${temperature} °C`} min={15} max={40} value={temperature} onChange={(value) => update({ temperature: value })} />
        <Slider label={t("Límite")} display={`${limit} °C`} min={20} max={38} value={limit} onChange={(value) => update({ limit: value })} />
      </div>
      <Status tone={fanOn ? "ok" : "idle"}>
        {fanOn
          ? t("El programa vio que la temperatura pasó el límite y encendió el ventilador.")
          : t("La temperatura no supera el límite, así que el programa mantiene el ventilador apagado.")}
      </Status>
    </SimFrame>
  );
}
