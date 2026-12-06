"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "../lib/i18n";
import { ResetIcon } from "./icons";
import {
  fmt,
  Segment,
  SimFrame,
  SimProps,
  Slider,
  Status,
  Tone,
  useFlags,
  ProbePoints,
} from "./sim-kit";

// --- modelo
const DT = 0.1; // horas por paso
const STEPS = 240; // un día completo
const COLD = 4; // °C: por debajo, las plantas pasan frío
const HOT = 32; // °C: por encima, pasan calor
const DRY = 25; // % de humedad del suelo: por debajo, tienen sed
const LITRES_PER_STEP = 0.2; // la bomba da 2 litros por hora

type Mode = "auto" | "manual";
type Params = {
  mode: Mode;
  vent: number; // ventilar por encima de (°C)
  warm: number; // abrigar por debajo de (°C)
  water: number; // regar por debajo de (%)
  fan: boolean; // botones del modo manual
  heat: boolean;
  pump: boolean;
};
type Sim = {
  step: number;
  temp: number;
  soil: number;
  fan: boolean;
  heat: boolean;
  pump: boolean;
  pumpSteps: number;
  switches: number;
  cold: number; // pasos con frío
  hot: number; // pasos con calor
  thirst: number; // pasos con sed
  bad: number; // pasos con cualquier problema
};

const fresh = (): Sim => ({
  step: 0,
  temp: 7,
  soil: 55,
  fan: false,
  heat: false,
  pump: false,
  pumpSteps: 0,
  switches: 0,
  cold: 0,
  hot: 0,
  thirst: 0,
  bad: 0,
});

// Afuera: helada de madrugada (−3 °C a las 3:00) y unos 20 °C a las 15:00.
const outside = (hour: number) =>
  8.5 + 11.5 * Math.cos((2 * Math.PI * (hour - 15)) / 24);
const sunlight = (hour: number) =>
  Math.max(0, Math.sin((Math.PI * (hour - 6)) / 12));

function advance(sim: Sim, params: Params): Sim {
  if (sim.step >= STEPS) return sim;
  const hour = sim.step * DT;
  const out = outside(hour);
  const sun = sunlight(hour);

  let { fan, heat, pump } = sim;
  if (params.mode === "auto") {
    // Límites dobles: enciende en un valor y apaga en otro.
    if (sim.temp > params.vent) fan = true;
    else if (sim.temp < params.vent - 2) fan = false;
    if (sim.temp < params.warm) heat = true;
    else if (sim.temp > params.warm + 2) heat = false;
    if (sim.soil < params.water) pump = true;
    else if (sim.soil > params.water + 15) pump = false;
  } else {
    fan = params.fan;
    heat = params.heat;
    pump = params.pump;
  }
  const switches =
    sim.switches +
    Number(fan !== sim.fan) +
    Number(heat !== sim.heat) +
    Number(pump !== sim.pump);

  // El plástico guarda el calor del sol; el ventilador lo saca; la luz de calor suma unos grados.
  const target =
    (fan ? out + 2 + 9 * sun : out + 3 + 16 * sun) + (heat ? 6 : 0);
  const temp = sim.temp + (target - sim.temp) * 0.25;
  let soil = Math.max(
    0,
    sim.soil -
      (0.6 + 2.2 * sun + 0.05 * Math.max(0, temp - 20) + (fan ? 0.6 : 0)) * DT,
  );
  if (pump) soil = Math.min(100, soil + 2.5);

  const cold = temp < COLD;
  const hot = temp > HOT;
  const thirst = soil < DRY;
  return {
    step: sim.step + 1,
    temp,
    soil,
    fan,
    heat,
    pump,
    pumpSteps: sim.pumpSteps + Number(pump),
    switches,
    cold: sim.cold + Number(cold),
    hot: sim.hot + Number(hot),
    thirst: sim.thirst + Number(thirst),
    bad: sim.bad + Number(cold || hot || thirst),
  };
}
// --- fin modelo

type Plant = "ok" | "cold" | "hot" | "thirst";

const PLANT_COLORS: Record<Plant, string> = {
  ok: "#3f9a5a",
  cold: "#7da3b5",
  hot: "#c4a53a",
  thirst: "#a98850",
};
const PLANT_X = [96, 132, 168, 204];

// Un botón del modo manual que está encendido.
const PRESSED = {
  background: "var(--ap-teal-soft)",
  borderColor: "var(--ap-teal)",
};

function PlantShape({ x, state }: { x: number; state: Plant }) {
  const color = PLANT_COLORS[state];
  return (
    <g
      transform={`translate(${x} 138)`}
      fill={color}
      stroke="var(--ap-ink)"
      strokeWidth="1"
      strokeLinejoin="round"
    >
      <path
        d={state === "ok" ? "M0 0 V-20" : "M0 0 V-13 q1 -6 6 -6"}
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {state === "ok" ? (
        <path d="M0 -8 q-11 -8 -15 -1 q7 6 15 1 Z M0 -13 q11 -8 15 -1 q-7 6 -15 1 Z M0 -19 q-6 -8 0 -14 q6 6 0 14 Z" />
      ) : (
        <path d="M0 -9 q-11 0 -13 9 q9 0 13 -9 Z M0 -12 q10 1 12 10 q-9 -1 -12 -10 Z M6 -19 q8 0 9 7 q-7 0 -9 -7 Z" />
      )}
    </g>
  );
}

function clock(step: number) {
  const total = Math.min(step, STEPS) * 6;
  return `${String(Math.floor(total / 60) % 24).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

export default function GreenhouseSimulator({ onFlags }: SimProps) {
  const { t } = useLang();
  const [params, setParams] = useState<Params>({
    mode: "auto",
    vent: 34,
    warm: 2,
    water: 15,
    fan: false,
    heat: false,
    pump: false,
  });
  const [speed, setSpeed] = useState(2);
  const [sim, setSim] = useState<Sim>(fresh);
  const report = useFlags(onFlags);

  const live = useRef(params);
  useEffect(() => {
    live.current = params;
  }, [params]);

  useEffect(() => {
    const timer = setInterval(
      () => setSim((previous) => advance(previous, live.current)),
      100 / speed,
    );
    return () => clearInterval(timer);
  }, [speed]);

  const done = sim.step >= STEPS;

  useEffect(() => {
    const achieved: string[] = [];
    if (sim.step >= 70 && sim.cold === 0) achieved.push("frost-safe");
    if (sim.step >= STEPS) {
      if (sim.bad === 0) achieved.push("perfect-day");
      if (sim.thirst === 0 && sim.pumpSteps * LITRES_PER_STEP < 2)
        achieved.push("low-water");
    }
    report([], achieved);
  }, [sim, report]);

  const update = (patch: Partial<Params>) => setParams({ ...params, ...patch });
  // Al pasar a manual, los botones arrancan como estaban los relés.
  const changeMode = (mode: Mode) =>
    update(
      mode === "manual"
        ? { mode, fan: sim.fan, heat: sim.heat, pump: sim.pump }
        : { mode },
    );

  const hour = Math.min(sim.step, STEPS - 1) * DT;
  const out = Math.round(outside(hour));
  const sun = sunlight(hour);
  const frost = outside(hour) < 0;
  const temp = Math.round(sim.temp);
  const soil = Math.round(sim.soil);
  const air = Math.round(
    Math.min(95, Math.max(25, 90 - 1.8 * (sim.temp - 5) - (sim.fan ? 8 : 0))),
  );
  const litres = fmt(sim.pumpSteps * LITRES_PER_STEP);
  const plant: Plant =
    sim.temp < COLD
      ? "cold"
      : sim.temp > HOT
        ? "hot"
        : sim.soil < DRY
          ? "thirst"
          : "ok";
  const night = (1 - Math.min(1, sun * 3)) * 0.72;
  const isDay = hour >= 6 && hour < 18;
  const moonPhase = hour >= 18 ? (hour - 18) / 12 : (hour + 6) / 12;
  const skyX = 20 + (isDay ? (hour - 6) / 12 : moonPhase) * 300;
  const skyY = isDay ? 52 - sun * 38 : 52 - Math.sin(Math.PI * moonPhase) * 34;
  const time = clock(sim.step);

  let status: { tone: Tone; text: string };
  if (done) {
    const problems = [
      sim.cold > 0 && t("Pasaron frío {h} h.", { h: fmt(sim.cold * DT) }),
      sim.hot > 0 && t("Pasaron calor {h} h.", { h: fmt(sim.hot * DT) }),
      sim.thirst > 0 && t("Pasaron sed {h} h.", { h: fmt(sim.thirst * DT) }),
    ].filter(Boolean);
    const summary = t(
      "Día terminado: {ok} h de 24 en rango ideal · {agua} L de agua · {n} cambios de relé.",
      {
        ok: fmt((STEPS - sim.bad) * DT),
        agua: litres,
        n: sim.switches,
      },
    );
    status =
      problems.length === 0
        ? { tone: "ok", text: `${summary} ${t("¡Ninguna planta sufrió!")}` }
        : {
            tone: "warn",
            text: `${summary} ${problems.join(" ")} ${t("Cambia los límites y reinicia el día.")}`,
          };
  } else if (plant === "cold") {
    status = {
      tone: "danger",
      text: t(
        "Las plantas pasan frío: adentro hay {t} °C. La luz de calor debe encender antes.",
        { t: temp },
      ),
    };
  } else if (plant === "hot") {
    status = {
      tone: "danger",
      text: t(
        "Las plantas pasan calor: adentro hay {t} °C. El ventilador debe encender antes.",
        { t: temp },
      ),
    };
  } else if (plant === "thirst") {
    status = {
      tone: "warn",
      text: t(
        "Las plantas tienen sed: el suelo está en {s} %. Hay que regar antes.",
        { s: soil },
      ),
    };
  } else if (frost) {
    status = {
      tone: "ok",
      text: t(
        "Afuera cae la helada ({o} °C), pero adentro las plantas están abrigadas.",
        { o: out },
      ),
    };
  } else {
    status = {
      tone: "ok",
      text: t("Plantas contentas: ni frío, ni calor, ni sed."),
    };
  }

  const manualButtons: { key: "fan" | "heat" | "pump"; label: string }[] = [
    { key: "fan", label: t("Ventilador") },
    { key: "heat", label: t("Luz de calor") },
    { key: "pump", label: t("Riego") },
  ];
  const chips = [
    { x: 16, label: t("VENTILADOR"), on: sim.fan },
    { x: 120, label: t("LUZ DE CALOR"), on: sim.heat },
    { x: 224, label: t("RIEGO"), on: sim.pump },
  ];

  return (
    <SimFrame
      title={t("Un día en el fitotoldo")}
      caption={t("Sensores · relés · plantas")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 190"
            role="img"
            aria-label={t(
              "Fitotoldo con plantas, ventilador, luz de calor y riego. Adentro hay {t} °C y afuera {o} °C.",
              { t: temp, o: out },
            )}
          >
            <rect x="0" y="0" width="340" height="152" rx="8" fill="#cfe7ee" />
            <circle
              cx={skyX}
              cy={skyY}
              r={isDay ? 10 : 7}
              fill={isDay ? "var(--ap-amber)" : "#f3ead2"}
            />
            <path
              d="M0 140 L34 96 L58 118 L104 70 L150 116 L214 82 L262 120 L302 92 L340 116 V140 Z"
              fill="#aebba6"
            />
            <path d="M104 70 l-10 10 l7 -1 l4 5 l5 -6 l5 3 Z" fill="#f6f3ea" />
            <rect
              x="0"
              y="140"
              width="340"
              height="12"
              fill={frost ? "#e6eef2" : "#b7a47c"}
            />
            <rect
              x="0"
              y="0"
              width="340"
              height="152"
              rx="8"
              fill="#1f2b3d"
              opacity={night}
            />

            {/* Fitotoldo */}
            <path
              d="M62 146 V98 Q170 34 278 98 V146 Z"
              fill="#ffffff"
              fillOpacity="0.38"
              className="ap-symbol"
            />
            <path
              d="M116 146 V76 M170 146 V66 M224 146 V76"
              stroke="var(--ap-ink)"
              strokeWidth="1"
              opacity="0.25"
              fill="none"
            />
            {sim.heat && (
              <circle
                cx="150"
                cy="90"
                r="30"
                fill="var(--ap-orange)"
                opacity="0.28"
              />
            )}
            <path d="M150 67 V82" className="ap-symbol ap-symbol-thin" />
            <circle
              cx="150"
              cy="87"
              r="5.5"
              fill={sim.heat ? "var(--ap-orange)" : "#d9d5cb"}
              className="ap-symbol ap-symbol-thin"
            />

            {/* Suelo: más oscuro cuanto más húmedo */}
            <rect x="70" y="138" width="200" height="8" rx="2" fill="#cdae7d" />
            <rect
              x="70"
              y="138"
              width="200"
              height="8"
              rx="2"
              fill="#5b3d22"
              opacity={Math.min(1, sim.soil / 100)}
            />
            <path
              d="M72 136.500 H232"
              stroke={sim.pump ? "var(--ap-teal)" : "#6f7f8c"}
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
            {sim.pump &&
              [114, 150, 186, 222].map((x) => (
                <path
                  key={x}
                  d={`M${x} 122 q-3.500 5 0 7 q3.500 -2 0 -7 Z`}
                  fill="var(--ap-teal)"
                />
              ))}
            {PLANT_X.map((x) => (
              <PlantShape key={x} x={x} state={plant} />
            ))}

            {/* Ventilador */}
            <circle
              cx="250"
              cy="112"
              r="12"
              fill="var(--ap-card-strong)"
              className="ap-symbol ap-symbol-thin"
            />
            <g transform="translate(250 112) scale(0.4)">
              <g className={sim.fan ? "ap-fan is-on" : "ap-fan"}>
                {[0, 120, 240].map((angle) => (
                  <path
                    key={angle}
                    d="M0 0 C-10 -8 -10 -22 2 -25 C10 -18 8 -8 0 0 Z"
                    transform={`rotate(${angle})`}
                    fill={sim.fan ? "var(--ap-teal)" : "#b9bdc4"}
                    className="ap-symbol ap-symbol-thin"
                  />
                ))}
              </g>
            </g>
            <circle cx="250" cy="112" r="1.800" fill="var(--ap-ink)" />

            <rect
              x="8"
              y="8"
              width="54"
              height="22"
              rx="6"
              fill="var(--ap-card-strong)"
              stroke="var(--ap-line-strong)"
              strokeWidth="1.2"
            />
            <text x="35" y="24" textAnchor="middle" className="ap-sim-value">
              {time}
            </text>
            <rect
              x="232"
              y="8"
              width="100"
              height="22"
              rx="6"
              fill={frost ? "#e3eef6" : "var(--ap-card-strong)"}
              stroke="var(--ap-line-strong)"
              strokeWidth="1.2"
            />
            <text
              x="282"
              y="23"
              textAnchor="middle"
              className="ap-sim-tick"
              fill="var(--ap-ink)"
            >
              {frost ? t("HELADA") : t("AFUERA")} {out} °C
            </text>

            {/* Relés */}
            <rect x="0" y="152" width="340" height="38" fill="var(--ap-card)" />
            <line
              x1="0"
              y1="152"
              x2="340"
              y2="152"
              stroke="var(--ap-line-strong)"
              strokeWidth="1.5"
            />
            {chips.map((chip) => (
              <g key={chip.x}>
                <rect
                  x={chip.x}
                  y="161"
                  width="100"
                  height="20"
                  rx="6"
                  fill={
                    chip.on ? "var(--ap-teal-soft)" : "var(--ap-card-strong)"
                  }
                  stroke={chip.on ? "var(--ap-teal)" : "var(--ap-line-strong)"}
                  strokeWidth="1.2"
                />
                <circle
                  cx={chip.x + 12}
                  cy="171"
                  r="3.500"
                  fill={chip.on ? "var(--ap-teal)" : "#c9c5bb"}
                />
                <text
                  x={chip.x + 56}
                  y="174"
                  textAnchor="middle"
                  className="ap-sim-chip"
                  fill="var(--ap-ink)"
                >
                  {chip.label}
                </text>
              </g>
            ))}
            <ProbePoints
              points={[
                // Pines que mandan los relés del ventilador y de la bomba.
                { id: "fan", x: 250, y: 82, v: sim.fan ? 5 : 0 },
                { id: "pump", x: 80, y: 136, v: sim.pump ? 5 : 0 },
                { id: "gnd", x: 66, y: 146, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            {t("Dentro")}{" "}
            <b
              className={
                plant === "cold" || plant === "hot" ? "is-danger" : "is-ok"
              }
            >
              {temp} °C
            </b>{" "}
            · {t("Aire")} <b>{air} %</b> · {t("Suelo")}{" "}
            <b className={plant === "thirst" ? "is-danger" : "is-ok"}>
              {soil} %
            </b>{" "}
            · {t("Agua")} <b>{litres} L</b>
          </div>
        </>
      }
    >
      <div className="ap-sim-toggles">
        <Segment
          label={t("Modo")}
          value={params.mode}
          onChange={changeMode}
          options={[
            { value: "auto", label: t("Automático") },
            { value: "manual", label: t("Manual") },
          ]}
        />
      </div>
      {params.mode === "auto" ? (
        <div
          className="ap-sim-controls ap-sim-controls-single"
          style={{ gap: 10 }}
        >
          <Slider
            label={t("Ventilar sobre")}
            display={`${params.vent} °C`}
            min={22}
            max={36}
            value={params.vent}
            onChange={(value) => update({ vent: value })}
          />
          <Slider
            label={t("Abrigar bajo")}
            display={`${params.warm} °C`}
            min={0}
            max={12}
            value={params.warm}
            onChange={(value) => update({ warm: value })}
          />
          <Slider
            label={t("Regar bajo")}
            display={`${params.water} %`}
            min={10}
            max={60}
            step={5}
            value={params.water}
            onChange={(value) => update({ water: value })}
          />
        </div>
      ) : (
        <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
          {manualButtons.map((button) => (
            <button
              key={button.key}
              type="button"
              className="ap-button ap-button-ghost ap-button-small"
              aria-pressed={params[button.key]}
              style={params[button.key] ? PRESSED : undefined}
              onClick={() => update({ [button.key]: !params[button.key] })}
            >
              {button.label}
            </button>
          ))}
        </div>
      )}
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <Segment
          label={t("Velocidad")}
          value={speed}
          onChange={setSpeed}
          options={[
            { value: 1, label: "1×" },
            { value: 2, label: "2×" },
            { value: 4, label: "4×" },
          ]}
        />
        <button
          type="button"
          className="ap-button ap-button-ghost ap-button-small"
          onClick={() => setSim(fresh())}
        >
          <ResetIcon width={16} height={16} /> {t("Reiniciar el día")}
        </button>
      </div>
      <Status tone={status.tone}>{status.text}</Status>
    </SimFrame>
  );
}
