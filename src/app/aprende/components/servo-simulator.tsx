"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "../lib/i18n";
import {
  CodeBlock,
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

const TICK = 30; // ms por paso
const THRESHOLD = 500; // lectura de luz que separa la noche del día
const OPEN = 90; // ángulo con la puerta abierta
const CX = 112;
const CY = 132;
const MARKS = [0, 45, 90, 135, 180];

type Mode = "angulo" | "puerta";

export default function ServoSimulator({ onFlags }: SimProps) {
  const { t } = useLang();
  const [mode, setMode] = useState<Mode>("angulo");
  const [target, setTarget] = useState(30);
  const [light, setLight] = useState(20);
  const [angle, setAngle] = useState(30);
  const report = useFlags(onFlags);

  const reading = Math.round((light / 100) * 1023);
  const day = reading > THRESHOLD;
  const goal = mode === "angulo" ? target : day ? OPEN : 0;
  // En modo puerta el programa avanza de a un grado; en modo ángulo el servo salta lo más rápido que puede.
  const step = mode === "angulo" ? 6 : 1;

  const live = useRef({ goal, step });
  useEffect(() => {
    live.current = { goal, step };
  }, [goal, step]);

  useEffect(() => {
    const timer = setInterval(() => {
      setAngle((previous) => {
        const config = live.current;
        const distance = config.goal - previous;
        if (distance === 0) return previous;
        return Math.abs(distance) <= config.step
          ? config.goal
          : previous + Math.sign(distance) * config.step;
      });
    }, TICK);
    return () => clearInterval(timer);
  }, []);

  const seen = useRef({ zero: false, full: false, opened: false });
  useEffect(() => {
    const state = seen.current;
    const current: string[] = [];
    const achieved: string[] = [];
    if (mode === "angulo") {
      if (angle === 90 && target === 90) current.push("angle-90");
      if (angle === 0) state.zero = true;
      if (angle === 180) state.full = true;
      if (state.zero && state.full) achieved.push("full-sweep");
    } else {
      if (day && angle === OPEN) {
        state.opened = true;
        achieved.push("door-open");
      }
      if (!day && angle === 0 && state.opened) achieved.push("door-night");
    }
    report(current, achieved);
  }, [angle, target, mode, day, report]);

  const moving = angle !== goal;
  const lift = (Math.min(angle, OPEN) / OPEN) * 28;

  let status: { tone: Tone; text: string };
  if (mode === "angulo") {
    status = moving
      ? {
          tone: "ok",
          text: t(
            "El servo gira hasta {goal}° y ahí se queda, sujetando la posición.",
            { goal },
          ),
        }
      : {
          tone: "idle",
          text: t(
            "servo.write({goal}) deja el brazo en {goal}°. Un motor común no sabe hacer esto: solo gira y gira.",
            { goal },
          ),
        };
  } else if (day) {
    status = moving
      ? {
          tone: "ok",
          text: t(
            "Amanece: la puerta sube de a pocos, un grado cada vez, para no golpear.",
          ),
        }
      : {
          tone: "ok",
          text: t("Puerta abierta: las gallinas ya pueden salir."),
        };
  } else {
    status = moving
      ? { tone: "warn", text: t("Oscurece: la puerta baja despacio.") }
      : { tone: "idle", text: t("Puerta cerrada: el zorro se queda afuera.") };
  }

  return (
    <SimFrame
      title={t("Servomotor")}
      caption={
        mode === "angulo"
          ? t("Servo en el pin 9")
          : t("Servo en el pin 9 · sensor de luz en A0")
      }
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 190"
            role="img"
            aria-label={t("Servomotor con el brazo en {angle} grados", {
              angle,
            })}
          >
            {/* Transportador */}
            <path
              d={`M${CX - 64} ${CY} A64 64 0 0 1 ${CX + 64} ${CY}`}
              fill="none"
              stroke="var(--ap-line-strong)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {MARKS.map((mark) => {
              const rad = (mark * Math.PI) / 180;
              const cos = Math.cos(rad);
              const sin = Math.sin(rad);
              return (
                <g key={mark}>
                  <line
                    x1={CX + 58 * cos}
                    y1={CY - 58 * sin}
                    x2={CX + 70 * cos}
                    y2={CY - 70 * sin}
                    stroke="var(--ap-ink)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <text
                    x={CX + 82 * cos}
                    y={mark === 0 || mark === 180 ? CY - 8 : CY - 82 * sin + 3}
                    textAnchor={
                      mark < 90 ? "start" : mark > 90 ? "end" : "middle"
                    }
                    className="ap-sim-tick"
                    dx={mark === 0 ? -6 : mark === 180 ? 6 : 0}
                  >
                    {mark}°
                  </text>
                </g>
              );
            })}

            {/* Cables: 5 V, GND y señal */}
            <path d="M140 144 H226" className="ap-wire" stroke="#c4452f" />
            <path d="M140 156 H226" className="ap-wire" stroke="#5b3a1e" />
            <path
              d="M140 168 H226"
              className="ap-wire"
              stroke="var(--ap-orange)"
            />

            {/* Cuerpo del servo y brazo */}
            <rect
              x={CX - 30}
              y="118"
              width="60"
              height="58"
              rx="6"
              fill="#2b5d9b"
              className="ap-symbol"
            />
            <text x={CX} y="168" textAnchor="middle" className="ap-uno-silk">
              SERVO
            </text>
            <circle
              cx={CX}
              cy={CY}
              r="13"
              fill="#e9e2d0"
              className="ap-symbol"
            />
            <g transform={`translate(${CX} ${CY}) rotate(${-angle})`}>
              <rect
                x="-7"
                y="-7"
                width="64"
                height="14"
                rx="7"
                fill="#fffaf1"
                className="ap-symbol"
              />
              <circle cx="22" r="2" fill="var(--ap-ink)" />
              <circle cx="35" r="2" fill="var(--ap-ink)" />
              <circle cx="48" r="2" fill="var(--ap-ink)" />
              <circle r="4.5" fill="var(--ap-ink)" />
            </g>
            <text x="14" y="26" className="ap-sim-current">
              {angle}°
            </text>

            {/* Arduino */}
            <rect
              x="226"
              y="130"
              width="106"
              height="50"
              rx="6"
              fill="#1f7a8c"
              className="ap-symbol"
            />
            <text x="234" y="147" className="ap-uno-silk">
              5 V
            </text>
            <text x="234" y="159" className="ap-uno-silk">
              GND
            </text>
            <text x="234" y="171" className="ap-uno-silk">
              PIN 9
            </text>
            <text x="324" y="159" textAnchor="end" className="ap-uno-silk">
              ARDUINO
            </text>

            {mode === "angulo" ? (
              <g>
                <text
                  x="279"
                  y="40"
                  textAnchor="middle"
                  className="ap-sim-tick"
                >
                  {t("ÁNGULO PEDIDO")}
                </text>
                <rect
                  x="235"
                  y="50"
                  width="88"
                  height="36"
                  rx="5"
                  fill="#11151c"
                />
                <text x="279" y="75" textAnchor="middle" className="ap-sim-lcd">
                  {target}°
                </text>
                <text
                  x="279"
                  y="108"
                  textAnchor="middle"
                  className="ap-sim-value"
                  style={{ fontSize: 11 }}
                >
                  servo.write({target})
                </text>
              </g>
            ) : (
              <g>
                {/* Gallinero: la puerta sube con el ángulo del servo */}
                <rect
                  x="224"
                  y="8"
                  width="110"
                  height="112"
                  fill={day ? "#cfe6f2" : "#1f2b3d"}
                  style={{ transition: "fill 400ms ease" }}
                />
                <circle
                  cx="316"
                  cy="26"
                  r="9"
                  fill={day ? "var(--ap-amber)" : "#f5eedf"}
                />
                {!day && <circle cx="312" cy="23" r="8" fill="#1f2b3d" />}
                <text
                  x="231"
                  y="21"
                  className="ap-sim-tick"
                  style={{ fill: day ? "var(--ap-ink)" : "#f5eedf" }}
                >
                  {day ? t("DÍA") : t("NOCHE")}
                </text>
                <rect x="224" y="104" width="110" height="16" fill="#a98f62" />
                <rect
                  x="244"
                  y="46"
                  width="68"
                  height="58"
                  fill="#c98a5a"
                  className="ap-symbol"
                />
                <path
                  d="M236 48 L278 24 L320 48 Z"
                  fill="#8a4b2a"
                  className="ap-symbol"
                />
                <rect x="264" y="76" width="28" height="28" fill="#2a1d14" />
                <rect
                  x="264"
                  y={76 - lift}
                  width="28"
                  height="28"
                  rx="2"
                  fill="#e9c58f"
                  className="ap-symbol"
                />
                <line
                  x1="278"
                  y1={76 - lift}
                  x2="278"
                  y2="48"
                  stroke="var(--ap-ink)"
                  strokeWidth="1.5"
                />
                <rect
                  x="224"
                  y="8"
                  width="110"
                  height="112"
                  fill="none"
                  className="ap-symbol"
                />
              </g>
            )}
            <ProbePoints
              points={[
                { id: "5v", x: 200, y: 144, v: 5 },
                { id: "gnd", x: 180, y: 156, v: 0, gnd: true },
                // Pulso cada 20 ms: 1 ms pide 0°, 1,5 ms pide 90° y 2 ms pide 180°.
                { id: "pin9", x: 200, y: 168, v: pwmWave((1 + goal / 180) / 20, 50) },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            {mode === "angulo" ? (
              <>
                servo.write(<b>{target}</b>) → <b className="is-ok">{angle}°</b>
              </>
            ) : (
              <>
                {t("Luz")} <b>{reading}</b> {day ? ">" : "≤"} {THRESHOLD} →{" "}
                <b className={day ? "is-ok" : "is-warn"}>
                  {day ? t("abrir") : t("cerrar")}
                </b>
              </>
            )}
          </div>
        </>
      }
    >
      <div className="ap-sim-toggles">
        <Segment
          label={t("Modo")}
          value={mode}
          onChange={setMode}
          options={[
            { value: "angulo", label: t("Ángulo") },
            { value: "puerta", label: t("Puerta") },
          ]}
        />
        <span className="ap-sim-note">
          {mode === "angulo" ? t("Tú eliges el ángulo") : t("La luz decide")}
        </span>
      </div>
      {mode === "angulo" ? (
        <CodeBlock
          label={t("Programa de Arduino")}
          active={4}
          lines={[
            "#include <Servo.h>",
            "Servo servo;",
            "void setup() { servo.attach(9); }",
            "void loop() {",
            `  servo.write(${target});`,
            "}",
          ]}
        />
      ) : (
        <CodeBlock
          label={t("Programa de Arduino")}
          active={angle < goal ? 4 : angle > goal ? 5 : day ? 2 : 3}
          lines={[
            "void loop() {",
            `  luz = analogRead(A0);   // ${reading}`,
            `  if (luz > ${THRESHOLD}) meta = ${OPEN};`,
            "  else meta = 0;",
            "  if (angulo < meta) angulo++;",
            "  if (angulo > meta) angulo--;",
            `  servo.write(angulo);    // ${angle}`,
            "  delay(15);",
            "}",
          ]}
        />
      )}
      <div className="ap-sim-controls ap-sim-controls-single">
        {mode === "angulo" ? (
          <Slider
            label={t("Ángulo")}
            display={`${target}°`}
            min={0}
            max={180}
            step={5}
            value={target}
            onChange={setTarget}
          />
        ) : (
          <Slider
            label={t("Luz del día")}
            display={
              day
                ? t("día · {n}", { n: reading })
                : t("noche · {n}", { n: reading })
            }
            min={0}
            max={100}
            value={light}
            onChange={setLight}
          />
        )}
      </div>
      <Status tone={status.tone}>{status.text}</Status>
    </SimFrame>
  );
}
