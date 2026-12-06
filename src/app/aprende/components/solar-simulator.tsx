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
} from "./sim-kit";

const PEAK = 200; // mA del panel a pleno sol
const CAPACITY = 2000; // mAh de la batería
const START = 400; // mAh con los que amanece
const CLOUD = 0.3; // lo que queda del panel con nubes
const STEP = 0.1; // horas por paso
const TICK = 50; // ms por paso
const DAY = 24;
const DUSK = 12; // horas desde el amanecer hasta que se pone el sol
const SUNRISE = 6;

type Load = "led" | "arduino" | "bomba";

// Las etiquetas se traducen al mostrarlas.
const LOADS: Record<Load, { ma: number; label: string; short: string }> = {
  led: { ma: 20, label: "LED", short: "LED" },
  arduino: { ma: 60, label: "Arduino con sensores", short: "ARDUINO" },
  bomba: { ma: 300, label: "Bomba", short: "BOMBA" },
};

type Params = { load: Load; hours: number; cloudy: boolean };
type Sim = {
  elapsed: number;
  battery: number;
  blackout: number | null;
  panel: number;
  draw: number;
};

const fresh = (): Sim => ({
  elapsed: 0,
  battery: START,
  blackout: null,
  panel: 0,
  draw: 0,
});

function advance(sim: Sim, { load, hours, cloudy }: Params): Sim {
  if (sim.elapsed >= DAY) return sim;
  const elapsed = sim.elapsed;
  const panel =
    elapsed < DUSK
      ? PEAK * Math.sin((Math.PI * elapsed) / DUSK) * (cloudy ? CLOUD : 1)
      : 0;
  let battery = Math.min(CAPACITY, sim.battery + panel * STEP);
  let blackout = sim.blackout;
  let draw = 0;
  if (elapsed >= DUSK && elapsed < DUSK + hours && blackout === null) {
    draw = LOADS[load].ma;
    battery -= draw * STEP;
    if (battery <= 0) {
      battery = 0;
      blackout = elapsed;
      draw = 0;
    }
  }
  return {
    elapsed: Math.round((elapsed + STEP) * 10) / 10,
    battery,
    blackout,
    panel,
    draw,
  };
}

function clock(elapsed: number) {
  const total = Math.round((SUNRISE + elapsed) * 60);
  const hour = Math.floor(total / 60) % 24;
  return `${String(hour).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

export default function SolarSimulator({ onFlags }: SimProps) {
  const { t } = useLang();
  const [params, setParams] = useState<Params>({
    load: "arduino",
    hours: 8,
    cloudy: false,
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

  useEffect(() => {
    const achieved: string[] = [];
    if (sim.blackout !== null) achieved.push("blackout");
    if (sim.elapsed >= DAY && sim.blackout === null) {
      achieved.push("day-ok");
      if (params.load === "bomba" && params.hours >= 4)
        achieved.push("pump-ok");
      if (params.cloudy && params.load === "arduino" && sim.battery >= START)
        achieved.push("cloudy-balance");
    }
    report([], achieved);
  }, [sim, params, report]);

  // Cambiar algo vuelve a empezar el día, para que la cuenta sea limpia.
  const change = (patch: Partial<Params>) => {
    setParams({ ...params, ...patch });
    setSim(fresh());
  };

  const { load, hours, cloudy } = params;
  const device = LOADS[load];
  const expectedIn = Math.round(
    ((PEAK * 2 * DUSK) / Math.PI) * (cloudy ? CLOUD : 1),
  );
  const expectedOut = device.ma * hours;
  const percent = Math.round((sim.battery / CAPACITY) * 100);
  const done = sim.elapsed >= DAY;
  const isDay = sim.elapsed < DUSK;
  const sun = isDay ? Math.sin((Math.PI * sim.elapsed) / DUSK) : 0;
  const night = (1 - Math.min(1, sun * 3)) * 0.82;
  const sunX = 30 + (sim.elapsed / DUSK) * 280;
  const sunY = 112 - sun * 88;
  const moonPhase = (sim.elapsed - DUSK) / (DAY - DUSK);
  const moonX = 30 + moonPhase * 280;
  const moonY = 108 - Math.sin(Math.PI * moonPhase) * 70;
  const charging = sim.panel > 1 && sim.battery < CAPACITY;
  const drawing = sim.draw > 0;
  const full = sim.battery >= CAPACITY;
  const hour = clock(sim.elapsed);
  const panelMa = Math.round(sim.panel);

  let status: { tone: Tone; text: string };
  if (sim.blackout !== null) {
    status = {
      tone: "danger",
      text: t(
        "La batería se agotó a las {hora}. Salió más energía de la que entró: baja el consumo o las horas.",
        { hora: clock(sim.blackout) },
      ),
    };
  } else if (done) {
    status =
      sim.battery >= START
        ? {
            tone: "ok",
            text: t(
              "Día completo: la batería terminó en {b} %, igual o más llena que al empezar. Así puede seguir todos los días.",
              { b: percent },
            ),
          }
        : {
            tone: "warn",
            text: t(
              "Día completo, pero la batería terminó en {b} %, menos que al empezar. Si todos los días son así, se irá vaciando.",
              { b: percent },
            ),
          };
  } else if (isDay) {
    status = full
      ? {
          tone: "ok",
          text: t(
            "Batería llena: el módulo de carga corta el paso para protegerla.",
          ),
        }
      : cloudy
        ? {
            tone: "warn",
            text: t("Son las {hora}. Con nubes, el panel solo da {i} mA.", {
              hora: hour,
              i: panelMa,
            }),
          }
        : {
            tone: "ok",
            text: t("Son las {hora}. El panel carga la batería con {i} mA.", {
              hora: hour,
              i: panelMa,
            }),
          };
  } else if (drawing) {
    status = {
      tone: "warn",
      text: t(
        "Son las {hora}. De noche el panel no da nada: {carga} gasta {i} mA de la batería.",
        { hora: hour, carga: t(device.label), i: device.ma },
      ),
    };
  } else {
    status = {
      tone: "idle",
      text: t(
        "Son las {hora}. Todo apagado: la batería descansa hasta que salga el sol.",
        { hora: hour },
      ),
    };
  }

  return (
    <SimFrame
      title={t("Un día de sol")}
      caption={t("Panel · batería · consumo")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 190"
            role="img"
            aria-label={t(
              "Panel solar que carga una batería de día y un consumo que la gasta de noche. Batería al {p} %.",
              { p: percent },
            )}
          >
            <rect x="0" y="0" width="340" height="132" rx="8" fill="#cfe7ee" />
            {isDay ? (
              <circle cx={sunX} cy={sunY} r="11" fill="var(--ap-amber)" />
            ) : (
              <circle cx={moonX} cy={moonY} r="8" fill="#f3ead2" />
            )}
            <path
              d="M0 132 L48 80 L88 110 L138 62 L198 114 L250 86 L300 112 L340 94 V132 Z"
              fill="#aebba6"
            />
            <path
              d="M138 62 l-11 13 l8 -2 l5 5 l6 -6 l5 3 Z M48 80 l-8 9 l6 -1 l4 4 l5 -5 Z"
              fill="#f6f3ea"
            />
            {cloudy && isDay && (
              <g fill="#f4f2ec" opacity="0.95">
                <path d="M70 46 a12 12 0 0 1 22 -6 a10 10 0 0 1 16 8 a8 8 0 0 1 -4 15 H74 a9 9 0 0 1 -4 -17 Z" />
                <path d="M180 34 a12 12 0 0 1 22 -6 a10 10 0 0 1 16 8 a8 8 0 0 1 -4 15 H184 a9 9 0 0 1 -4 -17 Z" />
                <path d="M254 58 a10 10 0 0 1 18 -5 a8 8 0 0 1 13 7 a7 7 0 0 1 -3 12 H258 a8 8 0 0 1 -4 -14 Z" />
              </g>
            )}
            {cloudy && isDay && (
              <rect
                x="0"
                y="0"
                width="340"
                height="132"
                rx="8"
                fill="#6f7a86"
                opacity="0.22"
              />
            )}
            <rect
              x="0"
              y="0"
              width="340"
              height="132"
              rx="8"
              fill="#1f2b3d"
              opacity={night}
            />
            <rect x="0" y="130" width="340" height="60" fill="var(--ap-card)" />
            <line
              x1="0"
              y1="130"
              x2="340"
              y2="130"
              stroke="var(--ap-line-strong)"
              strokeWidth="1.5"
            />

            <rect
              x="8"
              y="8"
              width="58"
              height="22"
              rx="6"
              fill="var(--ap-card-strong)"
              stroke="var(--ap-line-strong)"
              strokeWidth="1.2"
            />
            <text x="37" y="24" textAnchor="middle" className="ap-sim-value">
              {hour}
            </text>

            {/* Cables */}
            <path
              d="M92 160 H140"
              className="ap-wire"
              stroke={charging ? "var(--ap-orange)" : undefined}
              strokeWidth={charging ? 4 : undefined}
            />
            <path
              d="M200 160 H252"
              className="ap-wire"
              stroke={drawing ? "var(--ap-orange)" : undefined}
              strokeWidth={drawing ? 4 : undefined}
            />

            {/* Panel */}
            <path d="M66 172 V150" className="ap-symbol" />
            <path
              d="M28 158 L46 124 H106 L88 158 Z"
              fill="#27456b"
              className="ap-symbol"
            />
            <path
              d="M48 158 L66 124 M68 158 L86 124 M37 141 H97"
              stroke="#7fa3cf"
              strokeWidth="1.2"
              fill="none"
            />
            <text x="66" y="186" textAnchor="middle" className="ap-sim-tick">
              {isDay ? `+${panelMa} mA` : "0 mA"}
            </text>

            {/* Batería */}
            <rect
              x="200"
              y="152"
              width="5"
              height="14"
              rx="1.5"
              fill="var(--ap-ink)"
            />
            <rect
              x="140"
              y="144"
              width="60"
              height="30"
              rx="5"
              fill="var(--ap-card-strong)"
              className="ap-symbol"
            />
            <rect
              x="143.500"
              y="147.500"
              width={Math.max(0, (sim.battery / CAPACITY) * 53)}
              height="23"
              rx="2.500"
              fill={percent < 15 ? "var(--ap-red)" : "var(--ap-teal)"}
              opacity="0.85"
            />
            <text x="170" y="164" textAnchor="middle" className="ap-sim-value">
              {percent} %
            </text>
            <text x="170" y="186" textAnchor="middle" className="ap-sim-tick">
              {Math.round(sim.battery)} mAh
            </text>

            {/* Consumo */}
            <rect
              x="252"
              y="144"
              width="76"
              height="30"
              rx="6"
              fill={drawing ? "var(--ap-teal-soft)" : "var(--ap-card-strong)"}
              className="ap-symbol"
            />
            <text
              x="290"
              y="164"
              textAnchor="middle"
              className="ap-sim-chip"
              fill="var(--ap-ink)"
            >
              {t(device.short)}
            </text>
            <text
              x="290"
              y="186"
              textAnchor="middle"
              className="ap-sim-tick"
              fill={sim.blackout !== null ? "var(--ap-red)" : undefined}
            >
              {sim.blackout !== null
                ? t("SIN ENERGÍA")
                : drawing
                  ? `−${device.ma} mA`
                  : "0 mA"}
            </text>
            <ProbePoints
              points={[
                // El panel da más voltaje con más sol; de noche, nada.
                { id: "panel", x: 116, y: 160, v: sun > 0 ? Math.min(6, 2 + 4 * sun) * (cloudy ? 0.8 : 1) : 0 },
                // Batería de litio: unos 3 V vacía y 4,2 V llena.
                { id: "battery", x: 226, y: 160, v: 3 + (1.2 * sim.battery) / CAPACITY },
                { id: "gnd", x: 66, y: 168, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            {t("Entra")} ≈ <b className="is-ok">{expectedIn} mAh</b> ·{" "}
            {t("Sale")} = {device.ma} mA × {hours} h ={" "}
            <b className={expectedOut > expectedIn ? "is-warn" : undefined}>
              {expectedOut} mAh
            </b>
          </div>
        </>
      }
    >
      <div className="ap-sim-toggles">
        <Segment
          label={t("Qué alimentas")}
          value={load}
          onChange={(value) => change({ load: value })}
          options={[
            { value: "led", label: t("LED") },
            { value: "arduino", label: t("Arduino") },
            { value: "bomba", label: t("Bomba") },
          ]}
        />
      </div>
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <Segment
          label={t("Cielo")}
          value={cloudy ? "nublado" : "soleado"}
          onChange={(value) => change({ cloudy: value === "nublado" })}
          options={[
            { value: "soleado", label: t("Soleado") },
            { value: "nublado", label: t("Nublado") },
          ]}
        />
        <button
          type="button"
          className="ap-button ap-button-ghost ap-button-small"
          aria-label={t("Repetir el día")}
          onClick={() => setSim(fresh())}
        >
          <ResetIcon width={16} height={16} /> {t("Repetir")}
        </button>
      </div>
      <div className="ap-sim-controls ap-sim-controls-single">
        <Slider
          label={t("Horas de uso de noche")}
          display={`${hours} h`}
          min={1}
          max={12}
          value={hours}
          onChange={(value) => change({ hours: value })}
        />
      </div>
      <Status tone={status.tone}>{status.text}</Status>
    </SimFrame>
  );
}
