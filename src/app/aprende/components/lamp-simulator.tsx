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
} from "./sim-kit";

const PEAK = 100; // mA del panel de 6 V a pleno sol
const SUN_HOURS = 6; // un día de sol junta lo mismo que 6 horas de sol fuerte
const CAPACITY = 2000; // mAh de la batería
const START = 500; // mAh con los que empieza la semana
const READABLE = 60; // mA de LEDs que hacen falta para leer bien
const DAYS = 5;
const DAY = 24;
const DUSK = 12; // horas desde el amanecer hasta que oscurece
const SUNRISE = 6;
const STEP = 0.25; // horas por paso
const TICK = 40; // ms por paso

type Weather = "sol" | "nube" | "lluvia";
type Place = "roof" | "flat" | "window";
type Bright = "high" | "low";

// Las etiquetas se traducen al mostrarlas.
const WEATHER: Record<Weather, { gain: number; label: string; sky: string }> = {
  sol: { gain: 1, label: "Sol", sky: "#cfe7ee" },
  nube: { gain: 0.3, label: "Nublado", sky: "#c5ced4" },
  lluvia: { gain: 0.1, label: "Lluvia", sky: "#aeb8c0" },
};
const NEXT: Record<Weather, Weather> = {
  sol: "nube",
  nube: "lluvia",
  lluvia: "sol",
};
const PLACE: Record<Place, number> = { roof: 1, flat: 0.85, window: 0.4 };
const LED_MA: Record<Bright, number> = { high: 20, low: 10 };

type Params = {
  leds: number;
  bright: Bright;
  hours: number;
  place: Place;
  days: Weather[];
};
type Sim = {
  elapsed: number; // horas desde el primer amanecer
  battery: number;
  panel: number;
  draw: number;
  out: (number | null)[]; // hora en que se apagó cada noche, si se apagó
  line: string; // dibujo de la batería a lo largo de la semana
};

// Gráfico de la semana dentro del dibujo.
const X0 = 38;
const X1 = 334;
const Y0 = 126;
const Y1 = 180;
const DAY_W = (X1 - X0) / DAYS;
const chartX = (elapsed: number) => X0 + (elapsed / DAY) * DAY_W;
const chartY = (battery: number) => Y1 - (battery / CAPACITY) * (Y1 - Y0);

const fresh = (): Sim => ({
  elapsed: 0,
  battery: START,
  panel: 0,
  draw: 0,
  out: Array<number | null>(DAYS).fill(null),
  line: `${chartX(0).toFixed(1)},${chartY(START).toFixed(1)}`,
});

function advance(sim: Sim, { leds, bright, hours, place, days }: Params): Sim {
  if (sim.elapsed >= DAYS * DAY) return sim;
  const day = Math.floor(sim.elapsed / DAY);
  const hour = sim.elapsed - day * DAY;
  const panel =
    hour < DUSK
      ? PEAK *
        Math.sin((Math.PI * hour) / DUSK) ** 2 *
        WEATHER[days[day]].gain *
        PLACE[place]
      : 0;
  let battery = Math.min(CAPACITY, sim.battery + panel * STEP);
  let out = sim.out;
  let draw = 0;
  if (hour >= DUSK && hour < DUSK + hours && out[day] === null) {
    draw = leds * LED_MA[bright];
    battery -= draw * STEP;
    if (battery < 0) {
      battery = 0;
      draw = 0;
      out = out.map((value, i) => (i === day ? hour : value));
    }
  }
  const elapsed = Math.round((sim.elapsed + STEP) * 4) / 4;
  return {
    elapsed,
    battery,
    panel,
    draw,
    out,
    line: `${sim.line} ${chartX(elapsed).toFixed(1)},${chartY(battery).toFixed(1)}`,
  };
}

function clock(hour: number) {
  const total = Math.round((SUNRISE + hour) * 60);
  const h = Math.floor(total / 60) % 24;
  return `${String(h).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

/** Sol, nube o lluvia en un cuadro de 16 × 16 centrado en (0, 0). */
function WeatherMark({ kind }: { kind: Weather }) {
  if (kind === "sol")
    return (
      <g>
        <circle r="3.6" fill="var(--ap-amber)" />
        <path
          d="M0 -7 V-5.400 M0 5.400 V7 M-7 0 H-5.400 M5.400 0 H7 M-5 -5 L-3.900 -3.900 M3.900 3.900 L5 5 M-5 5 L-3.900 3.900 M3.900 -3.900 L5 -5"
          stroke="var(--ap-amber)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>
    );
  return (
    <g>
      <path
        d="M-4.500 3 a3.200 3.200 0 0 1 0.300 -6.300 a4.200 4.200 0 0 1 7.800 0.800 a2.800 2.800 0 0 1 0.400 5.500 Z"
        fill={kind === "lluvia" ? "#7f8b97" : "#aab3bb"}
        stroke="currentColor"
        strokeWidth="0.7"
      />
      {kind === "lluvia" && (
        <path
          d="M-3 4.500 L-4 7 M0.500 4.500 L-0.500 7 M4 4.500 L3 7"
          stroke="#3f7fa6"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

const CLOUDS = [
  "M40 40 a11 11 0 0 1 20 -6 a9 9 0 0 1 15 7 a7 7 0 0 1 -3 14 H44 a8 8 0 0 1 -4 -15 Z",
  "M112 24 a11 11 0 0 1 20 -6 a9 9 0 0 1 15 7 a7 7 0 0 1 -3 14 H116 a8 8 0 0 1 -4 -15 Z",
  "M150 54 a9 9 0 0 1 16 -5 a7 7 0 0 1 12 6 a6 6 0 0 1 -3 11 H154 a7 7 0 0 1 -4 -12 Z",
];

export default function LampSimulator({ onFlags }: SimProps) {
  const { t } = useLang();
  const [params, setParams] = useState<Params>({
    leds: 8,
    bright: "high",
    hours: 4,
    place: "window",
    days: ["sol", "sol", "nube", "lluvia", "sol"],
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
      TICK,
    );
    return () => clearInterval(timer);
  }, []);

  const { leds, bright, hours, place, days } = params;
  const light = leds * LED_MA[bright];
  const readable = light >= READABLE;
  const nightly = light * hours;
  const done = sim.elapsed >= DAYS * DAY;
  const blackouts = sim.out.filter((value) => value !== null).length;

  useEffect(() => {
    const achieved: string[] = [];
    const sunny = days.every((weather) => weather === "sol");
    if (
      blackouts > 0 &&
      sunny &&
      place === "window" &&
      nightly <= PEAK * SUN_HOURS
    )
      achieved.push("shade-fail");
    if (done && blackouts === 0 && readable && hours >= 3) {
      achieved.push("week-ok");
      if (
        sim.battery >= START &&
        days.includes("nube") &&
        days.includes("lluvia")
      )
        achieved.push("balance");
      if (days.slice(0, 3).every((weather) => weather === "lluvia"))
        achieved.push("rain-3");
    }
    report([], achieved);
  }, [sim, days, place, nightly, hours, readable, blackouts, done, report]);

  // Cambiar algo vuelve a empezar la semana, para que la cuenta sea limpia.
  const change = (patch: Partial<Params>) => {
    setParams({ ...params, ...patch });
    setSim(fresh());
  };

  const last = Math.min(sim.elapsed, DAYS * DAY - STEP);
  const day = Math.floor(last / DAY);
  const hour = sim.elapsed - day * DAY;
  const weather = days[day];
  const isDay = !done && hour < DUSK;
  const sun = isDay ? Math.sin((Math.PI * hour) / DUSK) : 0;
  const night = done ? 0.82 : (1 - Math.min(1, sun * 3)) * 0.82;
  const sunX = 20 + (hour / DUSK) * 165;
  const sunY = 86 - sun * 68;
  const moonPhase = Math.min(1, Math.max(0, (hour - DUSK) / (DAY - DUSK)));
  const moonX = 20 + moonPhase * 165;
  const moonY = 80 - Math.sin(Math.PI * moonPhase) * 56;
  const lit = sim.draw > 0;
  const outTonight = sim.out[day];
  const percent = Math.round((sim.battery / CAPACITY) * 100);
  const full = sim.battery >= CAPACITY;
  const panelMa = Math.round(sim.panel);
  const expectedIn = Math.round(
    PEAK * SUN_HOURS * WEATHER[weather].gain * PLACE[place],
  );
  const time = clock(hour);
  const dayNumber = day + 1;
  const glow = lit ? Math.min(1, 0.35 + light / 200) : 0;
  const dotX = chartX(Math.min(sim.elapsed, DAYS * DAY));
  const dotY = chartY(sim.battery);

  let status: { tone: Tone; text: string };
  if (done) {
    if (blackouts > 0)
      status = {
        tone: "danger",
        text: t(
          "Fin de la semana: la lámpara se apagó {n} de 5 noches antes de terminar la tarea. Sale más de lo que entra.",
          { n: blackouts },
        ),
      };
    else if (!readable)
      status = {
        tone: "warn",
        text: t(
          "Aguantó las 5 noches, pero con tan poca luz no se lee bien. Pon más LEDs.",
        ),
      };
    else if (sim.battery < START)
      status = {
        tone: "warn",
        text: t(
          "Aguantó las 5 noches, pero la batería terminó en {b} %, menos que al empezar. Con más días así, se apagará.",
          { b: percent },
        ),
      };
    else
      status = {
        tone: "ok",
        text: t(
          "¡Semana completa! 5 noches de estudio y la batería terminó en {b} %, igual o más llena que al empezar.",
          { b: percent },
        ),
      };
  } else if (isDay) {
    status = full
      ? {
          tone: "ok",
          text: t(
            "Batería llena: el módulo corta la carga para cuidarla. Hoy sobra sol.",
          ),
        }
      : {
          tone: weather === "sol" ? "ok" : "warn",
          text: t("Día {n}, {hora}. {clima}: el panel da {i} mA.", {
            n: dayNumber,
            hora: time,
            clima: t(WEATHER[weather].label),
            i: panelMa,
          }),
        };
  } else if (outTonight !== null) {
    status = {
      tone: "danger",
      text: t(
        "Noche {n}: la batería se acabó a las {hora}. Faltaba tarea por hacer.",
        { n: dayNumber, hora: clock(outTonight) },
      ),
    };
  } else if (lit) {
    status = {
      tone: readable ? "ok" : "warn",
      text: readable
        ? t("Noche {n}, {hora}. La lámpara gasta {i} mA. Queda {b} %.", {
            n: dayNumber,
            hora: time,
            i: light,
            b: percent,
          })
        : t(
            "Noche {n}, {hora}. Gasta solo {i} mA, pero con tan poca luz cuesta leer.",
            { n: dayNumber, hora: time, i: light },
          ),
    };
  } else {
    status = {
      tone: "idle",
      text: t("Noche {n}, {hora}. Tarea terminada: lámpara apagada.", {
        n: dayNumber,
        hora: time,
      }),
    };
  }

  const ink = night > 0.4 ? "#f3ead2" : "var(--ap-ink)";

  return (
    <SimFrame
      title={t("Una semana de estudio")}
      caption={t("Panel · batería · lámpara")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 196"
            role="img"
            aria-label={t(
              "Casa con panel solar y lámpara de estudio, y gráfico de la batería en 5 días. Día {n}, batería al {p} %.",
              { n: dayNumber, p: percent },
            )}
          >
            {/* Cielo */}
            <rect width="340" height="108" rx="8" fill={WEATHER[weather].sky} />
            {isDay && weather !== "lluvia" && (
              <circle cx={sunX} cy={sunY} r="9" fill="var(--ap-amber)" />
            )}
            {!isDay && <circle cx={moonX} cy={moonY} r="7" fill="#f3ead2" />}
            <path
              d="M0 108 V84 L34 62 L62 82 L104 50 L150 86 L186 70 L214 88 V108 Z"
              fill="#aebba6"
            />
            <path d="M104 50 l-10 11 l7 -2 l4 5 l6 -5 l5 2 Z" fill="#f6f3ea" />
            {isDay && weather !== "sol" && (
              <g fill={weather === "lluvia" ? "#8d98a3" : "#f4f2ec"}>
                {CLOUDS.map((d) => (
                  <path key={d} d={d} />
                ))}
              </g>
            )}
            {isDay && weather === "lluvia" && (
              <g stroke="#3f7fa6" strokeWidth="1.3" strokeLinecap="round">
                {Array.from({ length: 11 }, (_, i) => {
                  const x = 24 + i * 16;
                  const y = 62 + ((i * 17 + sim.elapsed * 44) % 34);
                  return <line key={i} x1={x} y1={y} x2={x - 2} y2={y + 6} />;
                })}
              </g>
            )}
            <rect
              width="340"
              height="108"
              rx="8"
              fill="#1f2b3d"
              opacity={night}
            />
            <rect y="100" width="340" height="8" fill="#b9a77c" />

            {/* Casa */}
            <path
              d="M206 100 V50 H322 V100 Z"
              fill="#d7b88c"
              className="ap-symbol"
            />
            <path
              d="M196 52 L264 22 L332 52 Z"
              fill="#a8553a"
              className="ap-symbol"
            />
            <rect
              x="212"
              y="62"
              width="18"
              height="18"
              rx="1.500"
              fill="#9cc3d4"
              stroke="var(--ap-ink)"
              strokeWidth="1.2"
            />
            <rect
              x="240"
              y="58"
              width="76"
              height="42"
              rx="3"
              fill={night > 0.4 ? "#39425a" : "#efe4c9"}
              stroke="var(--ap-ink)"
              strokeWidth="1.2"
            />
            {lit && (
              <>
                <rect
                  x="240.600"
                  y="58.600"
                  width="74.800"
                  height="40.800"
                  rx="2.500"
                  fill="#fbe7a1"
                  opacity={glow}
                />
                <circle
                  cx="262"
                  cy="78"
                  r={10 + leds}
                  fill="#fff6cf"
                  opacity={glow * 0.8}
                />
              </>
            )}
            {/* Mesa, lámpara de botella, cuaderno y estudiante */}
            <path
              d="M246 92 H310 M250 92 V100 M306 92 V100"
              className="ap-symbol"
            />
            <path
              d="M257 92 V78 a5 5 0 0 1 10 0 V92 Z"
              fill={lit ? "#fff3b8" : "#cfdfe2"}
              stroke="var(--ap-ink)"
              strokeWidth="1.2"
            />
            <rect
              x="259"
              y="70"
              width="6"
              height="4"
              rx="1"
              fill="var(--ap-ink)"
            />
            <path
              d="M274 91 l4 -4 h12 l-4 4 Z"
              fill="#fdfbf4"
              stroke="var(--ap-ink)"
              strokeWidth="0.9"
            />
            <circle cx="300" cy="76" r="4.500" fill="#8a5a3c" />
            <path
              d="M292 92 a8 9 0 0 1 16 0 Z"
              fill="var(--ap-teal)"
              stroke="var(--ap-ink)"
              strokeWidth="0.9"
            />

            {/* Panel, según dónde lo pongas */}
            {place === "roof" && (
              <g>
                <path d="M213 42 L245 28" stroke="#27456b" strokeWidth="7" />
                <path
                  d="M213 42 L245 28"
                  stroke="#7fa3cf"
                  strokeWidth="1.2"
                  strokeDasharray="7 1.500"
                />
              </g>
            )}
            {place === "flat" && (
              <g>
                <rect x="170" y="96" width="26" height="5" fill="#8a8478" />
                <path d="M166 94 H200" stroke="#27456b" strokeWidth="5" />
                <path
                  d="M166 94 H200"
                  stroke="#7fa3cf"
                  strokeWidth="1.2"
                  strokeDasharray="7 1.500"
                />
              </g>
            )}
            {place === "window" && (
              <g>
                <path d="M215 78 L227 65" stroke="#27456b" strokeWidth="5" />
                <path
                  d="M215 78 L227 65"
                  stroke="#7fa3cf"
                  strokeWidth="1"
                  strokeDasharray="5 1.500"
                />
              </g>
            )}
            <text
              x="198"
              y="80"
              textAnchor="end"
              className="ap-sim-tick"
              style={{ fill: ink }}
            >
              {isDay ? `+${panelMa} mA` : ""}
            </text>
            <text x="8" y="97" className="ap-sim-tick" style={{ fill: ink }}>
              ← N
            </text>
            {!readable && (
              <text
                x="278"
                y="69"
                textAnchor="middle"
                className="ap-sim-tick"
                style={{ fill: night > 0.4 ? "#ffb4a2" : "var(--ap-red)" }}
              >
                {t("POCA LUZ")}
              </text>
            )}

            <rect
              x="8"
              y="8"
              width="112"
              height="22"
              rx="6"
              fill="var(--ap-card-strong)"
              stroke="var(--ap-line-strong)"
              strokeWidth="1.2"
            />
            <text
              x="64"
              y="23"
              textAnchor="middle"
              className="ap-sim-tick"
              style={{ fill: "var(--ap-ink)" }}
            >
              {t("Día {n}", { n: dayNumber })} · {time}
            </text>

            {/* La batería a lo largo de la semana */}
            <rect
              x={X0}
              y={Y0}
              width={X1 - X0}
              height={Y1 - Y0}
              fill="var(--ap-card-strong)"
            />
            {days.map((kind, i) => {
              const x = X0 + i * DAY_W;
              const failed = sim.out[i] !== null;
              return (
                <g key={i}>
                  <rect
                    x={x + DAY_W / 2}
                    y={Y0}
                    width={DAY_W / 2}
                    height={Y1 - Y0}
                    fill="#1f2b3d"
                    opacity="0.12"
                  />
                  <rect
                    x={x + DAY_W / 2}
                    y={Y0}
                    width={(hours / DAY) * DAY_W}
                    height={Y1 - Y0}
                    fill={failed ? "var(--ap-red)" : "var(--ap-amber)"}
                    opacity={failed ? 0.28 : 0.38}
                  />
                  {i > 0 && (
                    <line
                      x1={x}
                      y1={Y0}
                      x2={x}
                      y2={Y1}
                      stroke="var(--ap-line-strong)"
                      strokeWidth="1"
                    />
                  )}
                  <g transform={`translate(${x + DAY_W / 4} ${Y0 - 9})`}>
                    <WeatherMark kind={kind} />
                  </g>
                  <text
                    x={x + DAY_W / 2}
                    y={Y1 + 12}
                    textAnchor="middle"
                    className="ap-sim-tick"
                    style={
                      failed
                        ? { fill: "var(--ap-red)" }
                        : i === day && !done
                          ? { fill: "var(--ap-ink)", fontWeight: 800 }
                          : undefined
                    }
                  >
                    {failed ? `${i + 1} ✗` : i + 1}
                  </text>
                </g>
              );
            })}
            <rect
              x={X0}
              y={Y0}
              width={X1 - X0}
              height={Y1 - Y0}
              fill="none"
              stroke="var(--ap-ink)"
              strokeWidth="1.2"
            />
            <text
              x="9"
              y={(Y0 + Y1) / 2}
              textAnchor="middle"
              className="ap-sim-tick"
              transform={`rotate(-90 9 ${(Y0 + Y1) / 2})`}
              style={{ fill: "var(--ap-ink)" }}
            >
              {t("Batería")}
            </text>
            <text
              x={X0 - 4}
              y={Y0 + 7}
              textAnchor="end"
              className="ap-sim-tick"
            >
              100
            </text>
            <text x={X0 - 4} y={Y1} textAnchor="end" className="ap-sim-tick">
              0 %
            </text>
            <polyline
              points={sim.line}
              fill="none"
              stroke="var(--ap-teal-strong)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle
              cx={dotX}
              cy={dotY}
              r="3.200"
              fill={percent < 10 ? "var(--ap-red)" : "var(--ap-teal)"}
              stroke="var(--ap-ink)"
              strokeWidth="1"
            />
            <text
              x={dotX > 290 ? dotX - 6 : dotX + 6}
              y={Math.max(Y0 + 9, dotY - 5)}
              textAnchor={dotX > 290 ? "end" : "start"}
              className="ap-sim-chip"
              fill="var(--ap-ink)"
            >
              {percent} %
            </text>
          </svg>
          <div className="ap-sim-formula">
            {t("Entra")} ≈ <b className="is-ok">{expectedIn} mAh</b> ·{" "}
            {t("Sale")} = {leds} × {LED_MA[bright]} mA × {hours} h ={" "}
            <b className={nightly > expectedIn ? "is-warn" : undefined}>
              {nightly} mAh
            </b>
          </div>
        </>
      }
    >
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <div
          className="ap-segment"
          role="group"
          aria-label={t("Clima de cada día")}
        >
          {days.map((kind, i) => (
            <button
              key={i}
              type="button"
              className={i === day && !done ? "is-active" : ""}
              style={{ paddingInline: 7 }}
              aria-label={t("Día {n}: {clima}. Toca para cambiar.", {
                n: i + 1,
                clima: t(WEATHER[kind].label),
              })}
              onClick={() =>
                change({
                  days: days.map((value, k) => (k === i ? NEXT[value] : value)),
                })
              }
            >
              <svg
                width="20"
                height="20"
                viewBox="-8 -8 16 16"
                aria-hidden
                style={{ display: "block" }}
              >
                <WeatherMark kind={kind} />
              </svg>
            </button>
          ))}
        </div>
        <button
          type="button"
          className="ap-button ap-button-ghost ap-button-small"
          aria-label={t("Repetir la semana")}
          onClick={() => setSim(fresh())}
        >
          <ResetIcon width={16} height={16} /> {t("Repetir")}
        </button>
      </div>
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <Segment
          label={t("Dónde va el panel")}
          value={place}
          onChange={(value) => change({ place: value })}
          options={[
            { value: "roof", label: t("Techo") },
            { value: "flat", label: t("Echado") },
            { value: "window", label: t("Ventana") },
          ]}
        />
        <Segment
          label={t("Brillo")}
          value={bright}
          onChange={(value) => change({ bright: value })}
          options={[
            { value: "high", label: t("Fuerte") },
            { value: "low", label: t("Suave") },
          ]}
        />
      </div>
      <div className="ap-sim-controls">
        <Slider
          label={t("LEDs")}
          display={String(leds)}
          min={1}
          max={8}
          value={leds}
          onChange={(value) => change({ leds: value })}
        />
        <Slider
          label={t("Estudio")}
          display={`${hours} h`}
          min={1}
          max={6}
          value={hours}
          onChange={(value) => change({ hours: value })}
        />
      </div>
      <Status tone={status.tone}>{status.text}</Status>
    </SimFrame>
  );
}
