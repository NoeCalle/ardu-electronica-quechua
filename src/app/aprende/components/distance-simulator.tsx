"use client";

import { useEffect, useState } from "react";
import {
  CodeBlock,
  fmt,
  LedLamp,
  Segment,
  SimFrame,
  SimProps,
  Slider,
  Status,
  useFlags,
  ProbePoints,
  pwmWave,
} from "./sim-kit";
import { useLang } from "../lib/i18n";

const LIGHT_LIMIT = 300;
const TANK_DEPTH = 200;
const LOW_LEVEL = 20;
const SOUND_CM_PER_US = 0.0343;
const TICK = 60;

type Mode = "luz" | "distancia" | "reservorio";
type State = { mode: Mode; light: number; distance: number; water: number };

/** LDR arriba (a 5 V) y 10 kΩ abajo: más luz, lectura más alta en A0. */
const lightReadingOf = (light: number) => {
  const ldr = Number((10 ** (6 - 3.523 * (light / 100))).toPrecision(2));
  return Math.round((10000 / (ldr + 10000)) * 1023);
};

const echoOf = (cm: number) => Math.round((cm * 2) / SOUND_CM_PER_US);
const gapOf = (water: number) => TANK_DEPTH - water;
const fillOf = (water: number) =>
  Math.round(((TANK_DEPTH - gapOf(water)) / TANK_DEPTH) * 100);

function flagsOf({ mode, light, distance, water }: State) {
  const flags: string[] = [];
  if (mode === "luz" && lightReadingOf(light) > LIGHT_LIMIT)
    flags.push("door-open");
  if (mode === "distancia" && distance >= 28 && distance <= 32)
    flags.push("d-30");
  if (mode === "distancia" && echoOf(distance) > 10000) flags.push("echo-long");
  if (mode === "reservorio" && fillOf(water) < LOW_LEVEL)
    flags.push("tank-low");
  return flags;
}

const dayOf = (light: number) =>
  light < 20 ? "Noche" : light < 46 ? "Amanecer" : "Día";

const MODES: { value: Mode; label: string }[] = [
  { value: "luz", label: "Luz" },
  { value: "distancia", label: "Distancia" },
  { value: "reservorio", label: "Reservorio" },
];

const CAPTIONS: Record<Mode, string> = {
  luz: "LDR en A0 · puerta del gallinero",
  distancia: "Sensor HC-SR04 · eco",
  reservorio: "Sensor a 200 cm del fondo",
};

/** Tres arcos que avanzan (ida, naranja) o regresan (vuelta, verde azulado). */
function Pulse({
  along,
  going,
  vertical = false,
}: {
  along: number;
  going: boolean;
  vertical?: boolean;
}) {
  const bend = going ? 7 : -7;
  const trail = going ? -6 : 6;
  return (
    <g
      fill="none"
      stroke={going ? "var(--ap-orange)" : "var(--ap-teal)"}
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      {[0, 1, 2].map((i) => {
        const at = along + trail * i;
        return (
          <path
            key={i}
            opacity={1 - i * 0.3}
            d={
              vertical
                ? `M${168 + i * 2} ${at} Q180 ${at + bend} ${192 - i * 2} ${at}`
                : `M${at} ${86 + i * 2} Q${at + bend} 98 ${at} ${110 - i * 2}`
            }
          />
        );
      })}
    </g>
  );
}

export default function DistanceSimulator({ onFlags }: SimProps) {
  const [state, setState] = useState<State>({
    mode: "luz",
    light: 10,
    distance: 80,
    water: 120,
  });
  const [clock, setClock] = useState(0);
  const report = useFlags(onFlags);
  const { t } = useLang();
  const { mode, light, distance, water } = state;

  useEffect(() => {
    if (mode === "luz") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setClock((value) => value + TICK), TICK);
    return () => clearInterval(timer);
  }, [mode]);

  const update = (patch: Partial<State>) => {
    const next = { ...state, ...patch };
    setState(next);
    report(flagsOf(next));
  };

  // Modo luz
  const reading = lightReadingOf(light);
  const volts = (reading / 1023) * 5;
  const open = reading > LIGHT_LIMIT;
  const sun = light / 100;

  // Modos de ultrasonido
  const gap = mode === "reservorio" ? gapOf(water) : distance;
  const echo = echoOf(gap);
  const fill = fillOf(water);
  const low = fill < LOW_LEVEL;

  // Un ciclo de medida: disparo, viaje de ida y vuelta, resultado.
  const cycle = 1400 + gap * 10;
  const progress = (clock % cycle) / cycle;
  const phase =
    progress < 0.12 ? "trigger" : progress < 0.82 ? "travel" : "result";
  const trip = Math.min(1, Math.max(0, (progress - 0.12) / 0.7));
  const going = trip < 0.5;
  const reach = going ? trip * 2 : (1 - trip) * 2;

  const objectX = 52 + (distance / 200) * 262;
  const surfaceY = 172 - water * 0.66;

  return (
    <SimFrame
      title={t("Luz y distancia")}
      caption={t(CAPTIONS[mode])}
      view={
        <>
          {mode === "luz" && (
            <svg
              className="ap-sim-svg"
              viewBox="0 0 340 190"
              role="img"
              aria-label={t(
                "Luz al {light} por ciento, lectura {reading}, puerta {estado}",
                {
                  light,
                  reading,
                  estado: open ? t("abierta") : t("cerrada"),
                },
              )}
            >
              {/* Cielo: sol que sube */}
              <circle
                cx="56"
                cy="46"
                r="16"
                fill="#f2a541"
                fillOpacity={0.1 + sun * 0.9}
                className="ap-symbol ap-symbol-thin"
              />
              <path
                d="M46 70 L46 90 M56 72 L56 94 M66 70 L66 90"
                className="ap-symbol ap-symbol-thin"
                style={{ stroke: "var(--ap-orange)" }}
                strokeDasharray="4 5"
                opacity={0.12 + sun * 0.88}
              />
              {/* LDR visto de frente */}
              <circle
                cx="56"
                cy="116"
                r="16"
                fill="#ead9b4"
                className="ap-symbol"
              />
              <path
                d="M46 108 H66 V113 H46 V118 H66 V123 H46"
                className="ap-symbol ap-symbol-thin"
                style={{ stroke: "#b5532a" }}
              />
              <text x="56" y="150" className="ap-sim-tick" textAnchor="middle">
                LDR
              </text>
              <text
                x="56"
                y="170"
                className="ap-sim-current"
                textAnchor="middle"
              >
                {fmt(volts, 2)} V
              </text>

              <path d="M72 116 H112 V84 H140" className="ap-wire" />
              <rect
                x="140"
                y="40"
                width="104"
                height="96"
                rx="8"
                fill="#1f7a8c"
                className="ap-symbol"
              />
              <text x="192" y="60" textAnchor="middle" className="ap-uno-silk">
                ARDUINO
              </text>
              <text x="150" y="88" className="ap-uno-silk">
                A0
              </text>
              <text x="234" y="88" className="ap-uno-silk" textAnchor="end">
                PIN 9
              </text>
              <rect
                x="152"
                y="98"
                width="80"
                height="28"
                rx="4"
                fill="#11151c"
              />
              <text x="192" y="118" textAnchor="middle" className="ap-sim-lcd">
                {reading}
              </text>
              <text x="192" y="154" textAnchor="middle" className="ap-sim-tick">
                {t("LECTURA")}
              </text>

              {/* Puerta del gallinero */}
              <path
                d="M244 84 H268"
                className="ap-wire"
                style={open ? { stroke: "var(--ap-orange)" } : undefined}
              />
              <rect
                x="268"
                y="26"
                width="60"
                height="124"
                rx="4"
                fill="var(--ap-card-strong)"
                className="ap-symbol"
              />
              <rect x="280" y="92" width="36" height="58" fill="#2b3445" />
              <rect
                x="278"
                y="90"
                width="40"
                height="60"
                rx="2"
                fill="#c98a4b"
                className="ap-symbol"
                style={{
                  transform: `translateY(${open ? -56 : 0}px)`,
                  transition: "transform 0.5s ease",
                }}
              />
              <text x="298" y="16" className="ap-sim-tick" textAnchor="middle">
                {t("PUERTA")}
              </text>
              <text
                x="298"
                y="170"
                className="ap-sim-value"
                textAnchor="middle"
              >
                {open ? t("Abierta") : t("Cerrada")}
              </text>
              <ProbePoints
                points={[
                  { id: "a0", x: 112, y: 100, v: volts },
                  { id: "pin9", x: 256, y: 84, v: open ? 5 : 0 },
                  { id: "gnd", x: 56, y: 130, v: 0, gnd: true },
                ]}
              />
            </svg>
          )}

          {mode === "distancia" && (
            <svg
              className="ap-sim-svg"
              viewBox="0 0 340 190"
              role="img"
              aria-label={t(
                "Objeto a {d} centímetros: el eco tarda {us} microsegundos",
                { d: distance, us: echo },
              )}
            >
              <text x="14" y="20" className="ap-sim-tick">
                {t("TIEMPO DEL ECO")}
              </text>
              <text x="14" y="44" className="ap-sim-current">
                {echo} µs
              </text>
              <text x="326" y="20" className="ap-sim-tick" textAnchor="end">
                {t("DISTANCIA")}
              </text>
              <text x="326" y="44" className="ap-sim-current" textAnchor="end">
                {distance} cm
              </text>

              {/* Regla */}
              <path
                d="M52 160 H314 M52 154 V166 M117.5 156 V164 M183 156 V164 M248.5 156 V164 M314 154 V166"
                className="ap-symbol ap-symbol-thin"
              />
              {[0, 50, 100, 150, 200].map((mark) => (
                <text
                  key={mark}
                  x={52 + (mark / 200) * 262}
                  y="180"
                  className="ap-sim-tick"
                  textAnchor="middle"
                >
                  {mark === 200 ? "200 cm" : mark}
                </text>
              ))}
              <path
                d={`M52 98 H${objectX}`}
                className="ap-symbol ap-symbol-thin"
                strokeDasharray="2 6"
                opacity="0.35"
              />

              {/* Objeto */}
              <rect
                x={objectX}
                y="70"
                width="12"
                height="56"
                rx="2"
                fill="var(--ap-card-strong)"
                className="ap-symbol"
              />

              {phase === "travel" && (
                <Pulse along={52 + reach * (objectX - 52)} going={going} />
              )}

              {/* Sensor HC-SR04 */}
              <rect
                x="12"
                y="66"
                width="36"
                height="64"
                rx="4"
                fill="#2a5db0"
                className="ap-symbol"
              />
              {[84, 112].map((cy, i) => (
                <g key={cy}>
                  <circle
                    cx="30"
                    cy={cy}
                    r="10"
                    fill={
                      (i === 0 && phase === "trigger") ||
                      (i === 1 && phase === "result")
                        ? "#f2c14e"
                        : "#d9dde3"
                    }
                    className="ap-symbol ap-symbol-thin"
                  />
                  <circle cx="30" cy={cy} r="4.5" fill="#2b3445" />
                </g>
              ))}
              <text x="30" y="146" className="ap-sim-tick" textAnchor="middle">
                HC-SR04
              </text>
              <ProbePoints
                points={[
                  // Pin ECHO: un pulso tan largo como el viaje de ida y vuelta del sonido.
                  { id: "echo", x: 30, y: 58, v: pwmWave((echo * 1e-6) / 0.06, 1 / 0.06) },
                  { id: "gnd", x: 30, y: 138, v: 0, gnd: true },
                ]}
              />
            </svg>
          )}

          {mode === "reservorio" && (
            <svg
              className="ap-sim-svg"
              viewBox="0 0 340 190"
              role="img"
              aria-label={t(
                "Agua a {d} centímetros del sensor: reservorio al {pct} por ciento",
                { d: gap, pct: fill },
              )}
            >
              <text x="12" y="62" className="ap-sim-tick">
                {t("TIEMPO DEL ECO")}
              </text>
              <text x="12" y="84" className="ap-sim-current">
                {echo} µs
              </text>
              <text x="12" y="116" className="ap-sim-tick">
                {t("DISTANCIA")}
              </text>
              <text x="12" y="138" className="ap-sim-current">
                {gap} cm
              </text>

              {/* Agua y paredes del reservorio */}
              <rect
                x="130"
                y={surfaceY}
                width="100"
                height={172 - surfaceY}
                fill="#4aa3c7"
                fillOpacity="0.75"
              />
              <path d="M130 44 V172 H230 V44" className="ap-symbol" />
              <path
                d={`M132 ${surfaceY} H228`}
                className="ap-symbol ap-symbol-thin"
                style={{ stroke: "#2a6f97" }}
              />

              {phase === "travel" && (
                <Pulse
                  vertical
                  along={46 + reach * (surfaceY - 46)}
                  going={going}
                />
              )}

              {/* Sensor mirando hacia abajo */}
              <path d="M118 28 H242" className="ap-symbol" />
              <rect
                x="158"
                y="18"
                width="44"
                height="18"
                rx="3"
                fill="#2a5db0"
                className="ap-symbol"
              />
              {[169, 191].map((cx, i) => (
                <circle
                  key={cx}
                  cx={cx}
                  cy="38"
                  r="5"
                  fill={
                    (i === 0 && phase === "trigger") ||
                    (i === 1 && phase === "result")
                      ? "#f2c14e"
                      : "#d9dde3"
                  }
                  className="ap-symbol ap-symbol-thin"
                />
              ))}

              <text x="288" y="62" className="ap-sim-tick" textAnchor="middle">
                {t("LLENADO")}
              </text>
              <text x="288" y="96" className="ap-sim-big" textAnchor="middle">
                {fill} %
              </text>
              <LedLamp x={288} y={128} level={low ? 0.4 : 0} />
              <text
                x="288"
                y="166"
                className={low ? "ap-sim-alert" : "ap-sim-tick"}
                textAnchor="middle"
              >
                {low ? t("¡POCA AGUA!") : t("TODO BIEN")}
              </text>
              <ProbePoints
                points={[
                  { id: "echo", x: 180, y: 12, v: pwmWave((echo * 1e-6) / 0.06, 1 / 0.06) },
                  { id: "led", x: 288, y: 147, v: low ? 5 : 0 },
                  { id: "gnd", x: 236, y: 28, v: 0, gnd: true },
                ]}
              />
            </svg>
          )}

          <div className="ap-sim-formula">
            {mode === "luz" && (
              <>
                <b>{fmt(volts, 2)} V</b> ÷ 5 V × 1023 ={" "}
                <b className="is-ok">{reading}</b>
              </>
            )}
            {mode === "distancia" && (
              <>
                <b>{echo} µs</b> × 0,0343 ÷ 2 ={" "}
                <b className="is-ok">{distance} cm</b>
              </>
            )}
            {mode === "reservorio" && (
              <>
                ({TANK_DEPTH} − <b>{gap}</b>) ÷ {TANK_DEPTH} × 100 ={" "}
                <b className={low ? "is-warn" : "is-ok"}>{fill} %</b>
              </>
            )}
          </div>
        </>
      }
    >
      <div className="ap-sim-toggles">
        <Segment
          label={t("Qué mide el Arduino")}
          value={mode}
          onChange={(value) => update({ mode: value })}
          options={MODES.map((option) => ({
            value: option.value,
            label: t(option.label),
          }))}
        />
      </div>
      {mode === "luz" && (
        <CodeBlock
          label={t("Programa de Arduino")}
          active={open ? 3 : 5}
          lines={[
            "void loop() {",
            `  luz = analogRead(A0);    // ${reading}`,
            `  if (luz > ${LIGHT_LIMIT}) {`,
            "    abrirPuerta();",
            "  } else {",
            "    cerrarPuerta();",
            "  }",
            "}",
          ]}
        />
      )}
      {mode === "distancia" && (
        <CodeBlock
          label={t("Programa de Arduino")}
          active={phase === "trigger" ? 1 : phase === "travel" ? 4 : 5}
          lines={[
            "long medir() {",
            "  digitalWrite(TRIG, HIGH);",
            "  delayMicroseconds(10);",
            "  digitalWrite(TRIG, LOW);",
            `  tiempo = pulseIn(ECHO, HIGH);  // ${echo}`,
            `  return tiempo * 0.0343 / 2;    // ${distance} cm`,
            "}",
          ]}
        />
      )}
      {mode === "reservorio" && (
        <CodeBlock
          label={t("Programa de Arduino")}
          active={phase === "result" ? (low ? 3 : 5) : 1}
          lines={[
            "void loop() {",
            `  nivel = (${TANK_DEPTH} - medir()) * 100 / ${TANK_DEPTH};`,
            `  if (nivel < ${LOW_LEVEL}) {`,
            "    digitalWrite(13, HIGH);",
            "  } else {",
            "    digitalWrite(13, LOW);",
            "  }",
            "}",
          ]}
        />
      )}
      <div className="ap-sim-controls ap-sim-controls-single">
        {mode === "luz" && (
          <Slider
            label={t("Luz del día")}
            display={`${light} % · ${t(dayOf(light))}`}
            min={0}
            max={100}
            value={light}
            onChange={(value) => update({ light: value })}
          />
        )}
        {mode === "distancia" && (
          <Slider
            label={t("Distancia al objeto")}
            display={`${distance} cm`}
            min={2}
            max={200}
            value={distance}
            onChange={(value) => update({ distance: value })}
          />
        )}
        {mode === "reservorio" && (
          <Slider
            label={t("Agua en el reservorio")}
            display={`${water} cm`}
            min={0}
            max={190}
            step={5}
            value={water}
            onChange={(value) => update({ water: value })}
          />
        )}
      </div>
      {mode === "luz" && (
        <Status tone={open ? "ok" : "idle"}>
          {open
            ? t(
                "La lectura pasó de {limit}: ya es de día y el programa abre la puerta del gallinero.",
                { limit: LIGHT_LIMIT },
              )
            : t(
                "Con poca luz la lectura no pasa de {limit}: la puerta sigue cerrada y las gallinas duermen a salvo.",
                { limit: LIGHT_LIMIT },
              )}
        </Status>
      )}
      {mode === "distancia" && (
        <Status tone="ok">
          {t(
            "El sonido tarda {us} µs en ir y volver. La mitad de ese viaje son {d} cm.",
            { us: echo, d: distance },
          )}
        </Status>
      )}
      {mode === "reservorio" && (
        <Status tone={low ? "warn" : "ok"}>
          {low
            ? t(
                "Queda {pct} % de agua: el programa enciende el aviso. Toca llenar el reservorio.",
                { pct: fill },
              )
            : t(
                "El agua está a {d} cm del sensor: el reservorio está al {pct} %.",
                { d: gap, pct: fill },
              )}
        </Status>
      )}
    </SimFrame>
  );
}
