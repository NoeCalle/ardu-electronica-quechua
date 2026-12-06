"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "../lib/i18n";
import { ResetIcon } from "./icons";
import {
  Segment,
  SimFrame,
  SimProps,
  Slider,
  Status,
  Tone,
  useFlags,
  ProbePoints,
  pwmWave,
} from "./sim-kit";

// --- modelo
const DAYS = 21;
const STEPS = DAYS * 24; // un paso = una hora
const EGGS = 12;
const GOAL = 37.5; // °C
const SENSOR_ERROR = 0.5; // este DHT22 marca 0,5 °C de más (cada uno tiene su error)
const STOP_DAY = 18; // desde aquí ya no se voltea
const COLD_NIGHTS = [7, 14]; // las noches del día 8 y del día 15 son muy frías
const NIGHT_END = 192; // fin del día 8
// Cuánto calienta el foco sobre el cuarto y qué tan lento cambia la caja (minutos).
const BOX = {
  carton: { rise: 27, tau: 120 },
  tecnopor: { rise: 46, tau: 240 },
};

type Box = keyof typeof BOX;
type Turn = "no" | "always" | "stop";
type Params = {
  box: Box;
  band: number; // ancho de la banda (°C)
  turn: Turn;
  adjust: number; // corrección que se suma a la lectura del DHT22
};
type Sim = {
  step: number;
  temp: number; // temperatura real dentro de la caja
  heat: boolean;
  clicks: number;
  damage: number;
  coldHours: number;
  hotHours: number;
  swingHours: number;
  maxed: number; // horas con el foco siempre encendido y la caja enfriándose
  nightLow: number; // mínima y máxima hasta el fin del día 8
  nightHigh: number;
  lo: number;
  hi: number;
  avg: number;
  los: number[];
  his: number[];
};

const dayOf = (step: number) => Math.floor(step / 24);
const hourOf = (step: number) => ((step % 24) + 8) % 24; // el día 1 empieza a las 08:00

/** Temperatura del cuarto donde está la caja. */
function room(step: number) {
  const hour = hourOf(step);
  const base = 11 + 6 * Math.cos((2 * Math.PI * (hour - 15)) / 24);
  const cold =
    COLD_NIGHTS.includes(dayOf(step)) && (hour >= 20 || hour < 8)
      ? 4 * Math.sin((Math.PI * ((hour + 4) % 24)) / 12)
      : 0;
  return base - Math.max(0, cold);
}

function fresh(): Sim {
  return {
    step: 0,
    temp: GOAL,
    heat: false,
    clicks: 0,
    damage: 0,
    coldHours: 0,
    hotHours: 0,
    swingHours: 0,
    maxed: 0,
    nightLow: 99,
    nightHigh: 0,
    lo: GOAL,
    hi: GOAL,
    avg: GOAL,
    los: [],
    his: [],
  };
}

function advance(sim: Sim, params: Params): Sim {
  if (sim.step >= STEPS) return sim;
  const box = BOX[params.box];
  const outside = room(sim.step);
  const k = 1 - Math.exp(-1 / box.tau);
  let { temp, heat, clicks } = sim;
  let lo = 99;
  let hi = -99;
  let sum = 0;
  let on = 0;
  // Minuto a minuto: el programa lee, compara con la banda y mueve el relé.
  for (let minute = 0; minute < 60; minute++) {
    const reading = temp + SENSOR_ERROR + params.adjust;
    const was = heat;
    if (reading < GOAL - params.band / 2) heat = true;
    else if (reading > GOAL + params.band / 2) heat = false;
    if (heat !== was) clicks++;
    temp += (outside + (heat ? box.rise : 0) - temp) * k;
    lo = Math.min(lo, temp);
    hi = Math.max(hi, temp);
    sum += temp;
    if (heat) on++;
  }
  const avg = sum / 60;
  let damage = sim.damage;
  if (avg < 37.2) damage += (37.2 - avg) * 0.0016; // medio grado de menos ya atrasa al embrión
  if (hi > 38.5) damage += (hi - 38.5) * 0.0012;
  if (hi - lo > 1.5) damage += (hi - lo - 1.5) * 0.0008;
  const early = sim.step >= 2 && sim.step < NIGHT_END;
  return {
    step: sim.step + 1,
    temp,
    heat,
    clicks,
    damage,
    coldHours: sim.coldHours + (avg < 36.8 ? 1 : 0),
    hotHours: sim.hotHours + (hi > 38.8 ? 1 : 0),
    swingHours: sim.swingHours + (hi - lo > 1.5 ? 1 : 0),
    maxed: sim.maxed + (on === 60 && temp < sim.temp && avg < 36 ? 1 : 0),
    nightLow: early ? Math.min(sim.nightLow, lo) : sim.nightLow,
    nightHigh: early ? Math.max(sim.nightHigh, hi) : sim.nightHigh,
    lo,
    hi,
    avg,
    los: [...sim.los, lo],
    his: [...sim.his, hi],
  };
}

const TURN_FACTOR: Record<Turn, number> = { no: 0.4, always: 0.75, stop: 1 };

/** Pollitos que nacen: ni la mejor incubadora saca los 12. */
function chicks(sim: Sim, params: Params) {
  return Math.round(
    EGGS * 0.85 * Math.exp(-sim.damage) * TURN_FACTOR[params.turn],
  );
}
// --- fin modelo

const CHART = { x: 214, y: 46, w: 116, h: 92, min: 30, max: 41 };
const chartY = (temp: number) =>
  CHART.y +
  CHART.h *
    (1 -
      (Math.min(CHART.max, Math.max(CHART.min, temp)) - CHART.min) /
        (CHART.max - CHART.min));
const point = (temp: number, index: number) =>
  `${(CHART.x + (index / STEPS) * CHART.w).toFixed(1)},${chartY(temp).toFixed(1)}`;
const EGG_X = [-36, -22, -8, 8, 22, 36];
const ROW = { flexWrap: "wrap", marginTop: 10 } as const;
const one = (value: number) => value.toFixed(1).replace(".", ",");

export default function IncubatorSimulator({ onFlags }: SimProps) {
  const { t } = useLang();
  const [params, setParams] = useState<Params>({
    box: "carton",
    band: 4,
    turn: "no",
    adjust: 0,
  });
  const [sim, setSim] = useState<Sim>(fresh);
  const report = useFlags(onFlags);

  const live = useRef(params);
  useEffect(() => {
    live.current = params;
  }, [params]);

  useEffect(() => {
    const timer = setInterval(
      () => setSim((previous) => advance(previous, live.current)),
      40,
    );
    return () => clearInterval(timer);
  }, []);

  const done = sim.step >= STEPS;
  const born = chicks(sim, params);

  useEffect(() => {
    const achieved: string[] = [];
    if (sim.maxed >= 3) achieved.push("cold-box");
    if (params.adjust === -SENSOR_ERROR && sim.step >= 24)
      achieved.push("calibrated");
    if (sim.step >= NIGHT_END && sim.nightLow >= 36.5 && sim.nightHigh <= 38.6)
      achieved.push("cold-night");
    if (done && born >= 10) achieved.push("hatch");
    report([], achieved);
  }, [sim, params, done, born, report]);

  // Cambiar la caja o el programa empieza una incubación nueva.
  const update = (patch: Partial<Params>) => {
    setParams({ ...params, ...patch });
    setSim(fresh());
  };

  const step = Math.min(sim.step, STEPS - 1);
  const day = dayOf(step);
  const hour = hourOf(step);
  const outside = Math.round(room(step));
  const coldNight = room(step) < 3;
  const reading = sim.temp + SENSOR_ERROR; // lo que marca el DHT22
  const calibrated = params.adjust === -SENSOR_ERROR;
  const used = reading + params.adjust; // lo que usa el programa
  const turning =
    params.turn === "always" || (params.turn === "stop" && day < STOP_DAY);
  const tilt = turning ? (Math.floor(step / 8) % 2 ? 16 : -16) : 0;
  const swing = sim.hi - sim.lo;
  const perDay = Math.round((sim.clicks / Math.max(1, sim.step)) * 24);
  const thick = params.box === "tecnopor" ? 9 : 3;
  const dark = hour >= 19 || hour < 6 ? 0.5 : hour < 7 || hour >= 18 ? 0.25 : 0;
  const tempClass =
    sim.avg < 36.8 || sim.hi > 38.8
      ? "is-danger"
      : swing > 1.5
        ? "is-warn"
        : "is-ok";

  let status: { tone: Tone; text: string };
  if (done) {
    const reasons = [
      sim.coldHours > 24 && t("Pasaron frío {h} horas.", { h: sim.coldHours }),
      sim.hotHours > 24 && t("Pasaron calor {h} horas.", { h: sim.hotHours }),
      sim.swingHours > 24 && t("La temperatura subió y bajó demasiado."),
      params.turn === "no" && t("Nadie volteó los huevos."),
      params.turn === "always" && t("Los voltearon hasta el último día."),
    ].filter(Boolean);
    const summary = t("Día 21: nacieron {n} de 12 pollitos.", { n: born });
    status =
      born >= 10
        ? {
            tone: "ok",
            text: `${summary} ${t("¡Buena nacida! Ni la mejor incubadora saca todos.")}`,
          }
        : {
            tone: born >= 5 ? "warn" : "danger",
            text: `${summary} ${reasons.join(" ")}`,
          };
  } else if (sim.heat && sim.avg < 36 && params.box === "carton") {
    status = {
      tone: "danger",
      text: t(
        "El foco no se apaga y la caja igual se enfría: {r} °C. El cartón deja escapar el calor.",
        { r: one(sim.temp) },
      ),
    };
  } else if (sim.hi > 38.8) {
    status = {
      tone: "danger",
      text: t(
        "Demasiado calor: llega a {r} °C. Sobre 38,5 °C los embriones sufren.",
        {
          r: one(sim.hi),
        },
      ),
    };
  } else if (sim.avg < 36.8 || (!calibrated && sim.avg < 37.2)) {
    status = {
      tone: "warn",
      text: t(
        "El DHT22 marca {s} °C, pero el termómetro bueno marca {r} °C. Corrige con el ajuste.",
        { s: one(reading), r: one(sim.temp) },
      ),
    };
  } else if (swing > 1.5) {
    status = {
      tone: "warn",
      text: t("La temperatura sube y baja {d} °C. Estrecha la banda.", {
        d: one(swing),
      }),
    };
  } else if (params.turn === "no") {
    status = {
      tone: "warn",
      text: t("Nadie voltea los huevos: el embrión se pega a la cáscara."),
    };
  } else if (params.turn === "always" && day >= STOP_DAY) {
    status = {
      tone: "warn",
      text: t(
        "Últimos 3 días: el pollito se acomoda para nacer. Ya no hay que voltear.",
      ),
    };
  } else if (coldNight) {
    status = {
      tone: "ok",
      text: t(
        "Noche muy fría ({o} °C en el cuarto) y la caja sigue en {r} °C.",
        {
          o: outside,
          r: one(sim.temp),
        },
      ),
    };
  } else if (day >= STOP_DAY) {
    status = {
      tone: "ok",
      text: t("Últimos 3 días: bandeja quieta y un poco más de humedad."),
    };
  } else {
    status = {
      tone: "ok",
      text: t("Calor parejo: {r} °C. Así empolla la gallina clueca.", {
        r: one(sim.temp),
      }),
    };
  }

  const area =
    sim.his.length > 1
      ? [...sim.his.map(point), ...sim.los.map(point).reverse()].join(" ")
      : "";
  const chips = [
    { x: 16, label: t("FOCO"), on: sim.heat && !done },
    { x: 120, label: `${perDay} ${t("CLICS/DÍA")}`, on: false },
    {
      x: 224,
      label: done
        ? `${t("POLLITOS")} ${born}/${EGGS}`
        : `${t("HUEVOS")} ${EGGS}`,
      on: done && born >= 10,
    },
  ];

  return (
    <SimFrame
      title={t("21 días en la incubadora")}
      caption={t("DHT22 · relé · servo")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 190"
            role="img"
            aria-label={t(
              "Incubadora en el día {d} de 21. El termómetro bueno marca {r} °C y el cuarto está a {o} °C.",
              { d: day + 1, r: one(sim.temp), o: outside },
            )}
          >
            <rect x="0" y="0" width="340" height="152" rx="8" fill="#e9dfc8" />
            <rect x="0" y="138" width="340" height="14" fill="#b7a47c" />
            <rect
              x="0"
              y="0"
              width="340"
              height="152"
              rx="8"
              fill="#1f2b3d"
              opacity={dark}
            />

            {/* Caja en corte */}
            <rect
              x="20"
              y="42"
              width="176"
              height="96"
              rx="3"
              fill={params.box === "tecnopor" ? "#fdfdfb" : "#b98a55"}
              className="ap-symbol"
            />
            <rect
              x={20 + thick}
              y={42 + thick}
              width={176 - 2 * thick}
              height={96 - 2 * thick}
              rx="2"
              fill="#fff6e2"
              className="ap-symbol ap-symbol-thin"
            />
            {sim.heat && !done && (
              <circle
                cx="52"
                cy="70"
                r="26"
                fill="var(--ap-orange)"
                opacity="0.28"
              />
            )}
            {/* Foco de 12 V */}
            <rect x="48" y="52" width="8" height="8" fill="#6f7f8c" />
            <circle
              cx="52"
              cy="67"
              r="7"
              fill={sim.heat && !done ? "var(--ap-amber)" : "#e4e0d6"}
              className="ap-symbol ap-symbol-thin"
            />
            {/* DHT22 */}
            <rect
              x="162"
              y="56"
              width="13"
              height="16"
              rx="1.500"
              fill="#f6f4ee"
              className="ap-symbol ap-symbol-thin"
            />
            <path
              d="M165 60 h7 M165 63 h7 M165 66 h7"
              stroke="var(--ap-ink)"
              strokeWidth="0.800"
              opacity="0.5"
            />
            {/* Termómetro bueno */}
            <rect
              x="140"
              y="58"
              width="5"
              height="38"
              rx="2.500"
              fill="#ffffff"
              className="ap-symbol ap-symbol-thin"
            />
            <rect
              x="141.500"
              y={94 - Math.max(4, Math.min(34, (sim.temp - 28) * 3))}
              width="2"
              height={Math.max(4, Math.min(34, (sim.temp - 28) * 3))}
              fill="var(--ap-red)"
            />
            <circle cx="142.500" cy="97" r="3.500" fill="var(--ap-red)" />
            {/* Plato de agua */}
            <path
              d="M128 122 h28 l-3 6 h-22 Z"
              fill="var(--ap-teal)"
              opacity="0.75"
              className="ap-symbol ap-symbol-thin"
            />
            {/* Servo y bandeja que se inclina */}
            <rect
              x="34"
              y="108"
              width="14"
              height="10"
              rx="1.500"
              fill="#3f6fb5"
              className="ap-symbol ap-symbol-thin"
            />
            <path d="M82 114 V128" className="ap-symbol ap-symbol-thin" />
            <path d="M76 128 h12" className="ap-symbol" />
            <g transform={`rotate(${tilt} 82 112)`}>
              <path d="M36 112 H128" className="ap-symbol ap-symbol-thick" />
              {EGG_X.map((x, index) =>
                done && index < Math.ceil(born / 2) ? (
                  <g key={x}>
                    <circle
                      cx={82 + x}
                      cy="105"
                      r="5"
                      fill="var(--ap-amber)"
                      className="ap-symbol ap-symbol-thin"
                    />
                    <path
                      d={`M${86 + x} 105 l3.500 1 l-3.500 1 Z`}
                      fill="var(--ap-orange)"
                    />
                    <circle cx={83.5 + x} cy="103.500" r="0.800" />
                  </g>
                ) : (
                  <ellipse
                    key={x}
                    cx={82 + x}
                    cy="104.500"
                    rx="5"
                    ry="6.500"
                    fill="#f4e3c4"
                    className="ap-symbol ap-symbol-thin"
                  />
                ),
              )}
            </g>

            {/* Gráfico de la temperatura real */}
            <rect
              x={CHART.x}
              y={CHART.y}
              width={CHART.w}
              height={CHART.h}
              rx="3"
              fill="var(--ap-card-strong)"
              stroke="var(--ap-line-strong)"
              strokeWidth="1.2"
            />
            <rect
              x={CHART.x}
              y={chartY(38)}
              width={CHART.w}
              height={chartY(37) - chartY(38)}
              fill="var(--ap-teal)"
              opacity="0.28"
            />
            {area && (
              <polygon
                points={area}
                fill="var(--ap-ink)"
                stroke="var(--ap-ink)"
                strokeWidth="1"
                strokeLinejoin="round"
                opacity="0.8"
              />
            )}
            <text
              x={CHART.x + 4}
              y={chartY(38) - 3}
              className="ap-sim-tick"
              fill="var(--ap-ink)"
            >
              37,5 °C
            </text>
            <text
              x={CHART.x + CHART.w - 4}
              y={CHART.y + CHART.h - 5}
              textAnchor="end"
              className="ap-sim-tick"
              fill="var(--ap-ink)"
            >
              {t("día")} 21
            </text>

            <rect
              x="8"
              y="8"
              width="132"
              height="22"
              rx="6"
              fill="var(--ap-card-strong)"
              stroke="var(--ap-line-strong)"
              strokeWidth="1.2"
            />
            <text
              x="74"
              y="23"
              textAnchor="middle"
              className="ap-sim-tick"
              fill="var(--ap-ink)"
            >
              {t("DÍA")} {day + 1}/21 · {String(hour).padStart(2, "0")}:00
            </text>
            <rect
              x="222"
              y="8"
              width="110"
              height="22"
              rx="6"
              fill={coldNight ? "#e3eef6" : "var(--ap-card-strong)"}
              stroke="var(--ap-line-strong)"
              strokeWidth="1.2"
            />
            <text
              x="277"
              y="23"
              textAnchor="middle"
              className="ap-sim-tick"
              fill="var(--ap-ink)"
            >
              {t("CUARTO")} {outside} °C
            </text>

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
                // El relé conecta el foco a 12 V cuando el Arduino pide calor.
                { id: "foco", x: 52, y: 67, v: sim.heat && !done ? 12 : 0 },
                // Pulso del servo: 1 ms a un lado, 2 ms al otro, cada 20 ms.
                { id: "servo", x: 41, y: 104, v: pwmWave((1 + (tilt + 16) / 32) / 20, 50) },
                { id: "gnd", x: 41, y: 124, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            DHT22 <b>{one(reading)}</b>
            {params.adjust !== 0 && (
              <>
                {" "}
                {params.adjust > 0 ? "+" : "−"} {one(Math.abs(params.adjust))} ={" "}
                <b>{one(used)}</b>
              </>
            )}{" "}
            °C · {t("Termómetro")}{" "}
            <b className={tempClass}>{one(sim.temp)} °C</b>
          </div>
        </>
      }
    >
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <Segment
          label={t("Caja")}
          value={params.box}
          onChange={(value) => update({ box: value })}
          options={[
            { value: "carton", label: t("Cartón") },
            { value: "tecnopor", label: t("Tecnopor") },
          ]}
        />
        <button
          type="button"
          className="ap-button ap-button-ghost ap-button-small"
          aria-label={t("Reiniciar")}
          title={t("Reiniciar")}
          onClick={() => setSim(fresh())}
        >
          <ResetIcon width={16} height={16} />
        </button>
      </div>
      <div className="ap-sim-toggles" style={ROW}>
        <span className="ap-sim-note">{t("Banda")}</span>
        <Segment
          label={t("Banda")}
          value={params.band}
          onChange={(value) => update({ band: value })}
          options={[
            { value: 4, label: "4 °C" },
            { value: 2, label: "2 °C" },
            { value: 0.5, label: "0,5 °C" },
          ]}
        />
      </div>
      <div className="ap-sim-toggles" style={ROW}>
        <span className="ap-sim-note">{t("Volteo")}</span>
        <Segment
          label={t("Volteo")}
          value={params.turn}
          onChange={(value) => update({ turn: value })}
          options={[
            { value: "no", label: t("No") },
            { value: "always", label: t("Siempre") },
            { value: "stop", label: t("Hasta día 18") },
          ]}
        />
      </div>
      <div
        className="ap-sim-controls ap-sim-controls-single"
        style={{ gap: 10, marginTop: 10 }}
      >
        <Slider
          label={t("Ajuste del sensor")}
          display={`${params.adjust > 0 ? "+" : params.adjust < 0 ? "−" : ""}${one(Math.abs(params.adjust))} °C`}
          min={-2}
          max={2}
          step={0.5}
          value={params.adjust}
          onChange={(value) => update({ adjust: value })}
        />
      </div>
      <Status tone={status.tone}>{status.text}</Status>
    </SimFrame>
  );
}
