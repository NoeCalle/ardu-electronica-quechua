"use client";

import { useState } from "react";
import {
  CodeBlock,
  LedLamp,
  Segment,
  SimFrame,
  SimProps,
  Status,
  useFlags,
  ProbePoints,
} from "./sim-kit";
import { useLang } from "../lib/i18n";

type Mode = "directo" | "invertido" | "interruptor";

const CODE: Record<Mode, string[]> = {
  directo: [
    "void loop() {",
    "  if (digitalRead(2) == HIGH) {",
    "    digitalWrite(13, HIGH);",
    "  } else {",
    "    digitalWrite(13, LOW);",
    "  }",
    "}",
  ],
  invertido: [
    "void loop() {",
    "  if (digitalRead(2) == HIGH) {",
    "    digitalWrite(13, LOW);",
    "  } else {",
    "    digitalWrite(13, HIGH);",
    "  }",
    "}",
  ],
  interruptor: [
    "void loop() {",
    "  ahora = digitalRead(2);",
    "  if (ahora == HIGH && antes == LOW) {",
    "    encendido = !encendido;",
    "  }",
    "  digitalWrite(13, encendido);",
    "  antes = ahora;",
    "}",
  ],
};

export default function ButtonSimulator({ onFlags }: SimProps) {
  const [mode, setMode] = useState<Mode>("directo");
  const [pressed, setPressed] = useState(false);
  const [latched, setLatched] = useState(false);
  const [presses, setPresses] = useState(0);
  const report = useFlags(onFlags);
  const { t } = useLang();

  const lit =
    mode === "directo" ? pressed : mode === "invertido" ? !pressed : latched;

  const press = (down: boolean) => {
    if (down === pressed) return;
    setPressed(down);
    const nextLatched = down && mode === "interruptor" ? !latched : latched;
    if (down) {
      setPresses(presses + 1);
      setLatched(nextLatched);
    }
    const achieved: string[] = [];
    if (down && mode === "directo") achieved.push("direct-on");
    if (down && mode === "invertido") achieved.push("inverted-off");
    if (!down && mode === "interruptor" && nextLatched)
      achieved.push("latched-on");
    report([], achieved);
  };

  const changeMode = (value: Mode) => {
    setMode(value);
    setLatched(false);
    setPressed(false);
  };

  const status =
    mode === "directo"
      ? t("Directo: el LED copia al botón. Suéltalo y se apaga.")
      : mode === "invertido"
        ? t(
            "Invertido: mismo circuito, otro programa. Ahora el LED se apaga al pulsar.",
          )
        : t(
            "Interruptor: el programa recuerda el estado. Cada pulsación lo cambia, como el interruptor de una lámpara.",
          );

  return (
    <SimFrame
      title={t("Entrada digital")}
      caption={t("Botón en el pin 2 · LED en el pin 13")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 190"
            role="img"
            aria-label={`${pressed ? t("Botón pulsado") : t("Botón suelto")}, ${lit ? t("LED encendido") : t("LED apagado")}`}
          >
            {/* Botón entre 5 V y el pin 2, con resistencia a tierra */}
            <text x="40" y="22" className="ap-sim-value" textAnchor="middle">
              5 V
            </text>
            <path
              d="M40 30 V62 M40 98 V120 H140"
              className="ap-wire"
              stroke={pressed ? "var(--ap-orange)" : undefined}
            />
            <path d="M40 120 V168" className="ap-wire" />
            <path
              d="M26 168 h28 M31 174 h18 M36 180 h8"
              className="ap-symbol ap-symbol-thin"
            />
            <rect
              x="32"
              y="130"
              width="16"
              height="30"
              rx="2"
              fill="var(--ap-card-strong)"
              className="ap-symbol"
            />
            <text x="56" y="150" className="ap-sim-tick">
              10 kΩ
            </text>
            <circle cx="40" cy="62" r="4" fill="var(--ap-ink)" />
            <circle cx="40" cy="98" r="4" fill="var(--ap-ink)" />
            <path
              d={pressed ? "M40 62 V98" : "M40 98 L58 66"}
              className="ap-symbol"
            />
            <text x="66" y="84" className="ap-sim-tick">
              {t("BOTÓN")}
            </text>

            <rect
              x="140"
              y="60"
              width="96"
              height="96"
              rx="8"
              fill="#1f7a8c"
              className="ap-symbol"
            />
            <text x="188" y="84" textAnchor="middle" className="ap-uno-silk">
              ARDUINO
            </text>
            <text x="150" y="124" className="ap-uno-silk">
              PIN 2
            </text>
            <text x="226" y="104" className="ap-uno-silk" textAnchor="end">
              PIN 13
            </text>
            <text
              x="150"
              y="142"
              className="ap-sim-chip"
              fill={pressed ? "#f2c14e" : "#cfe6ea"}
            >
              {t("LEE")} {pressed ? "HIGH" : "LOW"}
            </text>

            <path
              d="M236 100 H276"
              className="ap-wire"
              stroke={lit ? "var(--ap-orange)" : undefined}
            />
            <LedLamp x={296} y={98} level={lit ? 1 : 0} color="#d1495b" />
            <text x="296" y="140" className="ap-sim-value" textAnchor="middle">
              {lit ? t("Encendido") : t("Apagado")}
            </text>
            <ProbePoints
              points={[
                { id: "5v", x: 40, y: 50, v: 5 },
                // La resistencia de 10 kΩ deja el pin 2 en 0 V mientras el botón está suelto.
                { id: "pin2", x: 100, y: 120, v: pressed ? 5 : 0 },
                { id: "pin13", x: 256, y: 100, v: lit ? 5 : 0 },
                { id: "gnd", x: 40, y: 165, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            Pin 2 ={" "}
            <b className={pressed ? "is-warn" : ""}>
              {pressed ? "HIGH (5 V)" : "LOW (0 V)"}
            </b>{" "}
            → pin 13 ={" "}
            <b className={lit ? "is-ok" : ""}>{lit ? "HIGH" : "LOW"}</b>
          </div>
          <Status tone="ok">{status}</Status>
        </>
      }
    >
      <div className="ap-sim-toggles">
        <Segment
          label={t("Programa")}
          value={mode}
          onChange={changeMode}
          options={[
            { value: "directo", label: t("Directo") },
            { value: "invertido", label: t("Invertido") },
            { value: "interruptor", label: t("Interruptor") },
          ]}
        />
      </div>
      <div className="ap-press-row">
        <button
          type="button"
          className={`ap-press${pressed ? " is-down" : ""}`}
          aria-pressed={pressed}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            press(true);
          }}
          onPointerUp={() => press(false)}
          onPointerCancel={() => press(false)}
          onKeyDown={(event) =>
            (event.key === " " || event.key === "Enter") &&
            !event.repeat &&
            press(true)
          }
          onKeyUp={(event) =>
            (event.key === " " || event.key === "Enter") && press(false)
          }
          onContextMenu={(event) => event.preventDefault()}
        >
          {t("Mantén pulsado")}
        </button>
        <span className="ap-sim-note">
          {presses === 1
            ? t("1 pulsación")
            : t("{n} pulsaciones", { n: presses })}
        </span>
      </div>
      <CodeBlock
        label={t("Programa de Arduino")}
        lines={CODE[mode]}
        active={mode === "interruptor" ? null : pressed ? 2 : 4}
      />
    </SimFrame>
  );
}
