"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "../lib/i18n";
import { fmt, fmtOhms, Segment, SimFrame, SimProps, Slider, Status, useFlags,
  ProbePoints,
} from "./sim-kit";

const SUPPLY = 9;
const RESISTORS = [1000, 2200, 4700, 10000];
const CAPACITORS = [100, 470, 1000]; // µF
const STEP = 0.05; // segundos por paso
const WINDOW = 12; // segundos visibles en la gráfica
const MAX_SAMPLES = WINDOW / STEP;

type Mode = "cargar" | "descargar";

export default function CapacitorSimulator({ onFlags }: SimProps) {
  const { t } = useLang();
  const [mode, setMode] = useState<Mode>("descargar");
  const [resistorIndex, setResistorIndex] = useState(0);
  const [capacitorIndex, setCapacitorIndex] = useState(1);
  const [samples, setSamples] = useState<number[]>([0]);
  const report = useFlags(onFlags);

  const resistance = RESISTORS[resistorIndex];
  const microfarads = CAPACITORS[capacitorIndex];
  const tau = (resistance * microfarads) / 1e6;
  const volts = samples[samples.length - 1];
  const percent = Math.round((volts / SUPPLY) * 100);

  const live = useRef({ mode, tau, wasFull: false });
  useEffect(() => {
    live.current.mode = mode;
    live.current.tau = tau;
  }, [mode, tau]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSamples((previous) => {
        const state = live.current;
        const current = previous[previous.length - 1];
        const target = state.mode === "cargar" ? SUPPLY : 0;
        let next = current + (target - current) * (1 - Math.exp(-STEP / state.tau));
        if (Math.abs(target - next) < 0.02) next = target;
        return [...previous.slice(-MAX_SAMPLES + 1), next];
      });
    }, STEP * 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const state = live.current;
    const achieved: string[] = [];
    if (volts >= SUPPLY * 0.99) {
      state.wasFull = true;
      achieved.push("charged");
    }
    if (state.wasFull && volts <= 0.1) achieved.push("discharged");
    report(Math.abs(tau - 1) < 0.01 ? ["tau-1"] : [], achieved);
  }, [volts, tau, report]);

  const charging = mode === "cargar";
  const moving = Math.abs((charging ? SUPPLY : 0) - volts) > 0.02;
  const points = samples.map((value, i) => `${30 + (i / (MAX_SAMPLES - 1)) * 290},${150 - (value / SUPPLY) * 110}`).join(" ");
  const level = volts / SUPPLY;

  const status = moving
    ? charging
      ? { tone: "ok" as const, text: t("Cargando: al principio sube rápido y luego cada vez más lento. Va por el {p} %.", { p: percent }) }
      : { tone: "warn" as const, text: t("Descargando: el condensador devuelve su energía a través de la resistencia. Queda el {p} %.", { p: percent }) }
    : charging
      ? { tone: "ok" as const, text: t("Lleno: ya tiene el mismo voltaje que la batería y deja de pasar corriente.") }
      : { tone: "idle" as const, text: t("Vacío. Pulsa Cargar para llenarlo desde la batería.") };

  return (
    <SimFrame
      title={t("Esquema")}
      caption={t("Batería · resistencia · condensador")}
      view={
        <>
          <svg className="ap-sim-svg" viewBox="0 0 340 190" role="img" aria-label={t("Circuito con batería, resistencia y condensador, y gráfica de su voltaje")}>
            <g className="ap-cap-graph">
              <rect x="30" y="40" width="290" height="110" rx="6" fill="var(--ap-paper)" stroke="var(--ap-line-strong)" strokeWidth="1.5" />
              {[0.63, 1].map((mark) => (
                <g key={mark}>
                  <line x1="30" x2="320" y1={150 - mark * 110} y2={150 - mark * 110} stroke="var(--ap-line-strong)" strokeDasharray="4 5" strokeWidth="1.2" />
                  <text x="314" y={mark === 1 ? 52 : 146 - mark * 110} className="ap-sim-tick" textAnchor="end">
                    {mark === 1 ? "9 V" : "63 %"}
                  </text>
                </g>
              ))}
              <polyline points={points} fill="none" stroke="var(--ap-orange)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
              <text x="30" y="166" className="ap-sim-tick">
                {t("hace {n} s", { n: WINDOW })}
              </text>
              <text x="320" y="166" className="ap-sim-tick" textAnchor="end">
                {t("ahora")}
              </text>
            </g>
            <g transform="translate(60 20)">
              <rect x="-16" y="-14" width="32" height="28" rx="4" fill="var(--ap-card)" className="ap-symbol" />
              <rect x="-13.5" y={11.5 - level * 23} width="27" height={level * 23} rx="2" fill="var(--ap-teal)" opacity="0.85" />
              <text x="26" y="5" className="ap-sim-current">
                {fmt(volts)} V
              </text>
              <text x="118" y="5" className="ap-sim-value">
                {t("{p} % de carga", { p: percent })}
              </text>
            </g>
            <text x="175" y="184" className="ap-sim-value" textAnchor="middle">
              {t("Voltaje del condensador en el tiempo")}
            </text>
            <ProbePoints
              points={[
                { id: "cap", x: 60, y: 6, v: volts },
                { id: "gnd", x: 60, y: 34, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            τ = R × C = <b>{fmtOhms(resistance)}</b> × <b>{microfarads} µF</b> = <b className="is-ok">{fmt(tau, 2)} s</b>
          </div>
        </>
      }
    >
      <div className="ap-sim-toggles">
        <Segment
          label={t("Posición del interruptor")}
          value={mode}
          onChange={setMode}
          options={[
            { value: "cargar", label: t("Cargar") },
            { value: "descargar", label: t("Descargar") },
          ]}
        />
        <span className="ap-sim-note">{t("Interruptor")}</span>
      </div>
      <div className="ap-sim-controls">
        <Slider
          label={t("Resistencia")}
          display={fmtOhms(resistance)}
          min={0}
          max={RESISTORS.length - 1}
          value={resistorIndex}
          onChange={setResistorIndex}
        />
        <Slider
          label={t("Condensador")}
          display={`${microfarads} µF`}
          min={0}
          max={CAPACITORS.length - 1}
          value={capacitorIndex}
          onChange={setCapacitorIndex}
        />
      </div>
      <Status tone={status.tone}>{status.text}</Status>
    </SimFrame>
  );
}
