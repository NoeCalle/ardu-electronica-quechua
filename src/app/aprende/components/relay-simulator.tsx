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
} from "./sim-kit";

const TICK = 100; // ms por paso
const DRAIN = 0.8; // lo que baja el nivel en cada paso (los cuyes beben)
const FILL = 2.4; // lo que sube en cada paso con la bomba encendida
const CHATTER_GAP = 5; // límites así de juntos hacen "tartamudear" al relé
const CALM_GAP = 40; // separación que deja descansar a la bomba

type Mode = "manual" | "auto";
type Sim = { level: number; pumpOn: boolean; clicks: number };

const TANK_TOP = 40;
const TANK_BOTTOM = 150;
const yOf = (percent: number) =>
  TANK_BOTTOM - (percent / 100) * (TANK_BOTTOM - TANK_TOP);

export default function RelaySimulator({ onFlags }: SimProps) {
  const { t } = useLang();
  const [mode, setMode] = useState<Mode>("manual");
  const [low, setLow] = useState(40);
  const [high, setHigh] = useState(50);
  const [sim, setSim] = useState<Sim>({ level: 60, pumpOn: false, clicks: 0 });
  const report = useFlags(onFlags);

  const live = useRef({ mode, low, high });
  useEffect(() => {
    live.current = { mode, low, high };
  }, [mode, low, high]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSim((previous) => {
        const config = live.current;
        let pumpOn = previous.pumpOn;
        if (config.mode === "auto") {
          if (previous.level < config.low) pumpOn = true;
          else if (previous.level > config.high) pumpOn = false;
        }
        const level = Math.min(
          100,
          Math.max(0, previous.level + (pumpOn ? FILL : -DRAIN)),
        );
        if (level === previous.level && pumpOn === previous.pumpOn)
          return previous;
        return {
          level,
          pumpOn,
          clicks: previous.clicks + (pumpOn !== previous.pumpOn ? 1 : 0),
        };
      });
    }, TICK);
    return () => clearInterval(timer);
  }, []);

  // Sigue los ciclos del modo automático para los retos.
  const track = useRef({
    wasOn: false,
    cycleGap: null as number | null,
    chatter: 0,
  });
  useEffect(() => {
    const state = track.current;
    const achieved: string[] = [];
    const gap = high - low;
    if (mode === "manual" && sim.pumpOn) achieved.push("pump-on");
    if (mode === "auto" && sim.pumpOn !== state.wasOn) {
      if (gap <= CHATTER_GAP && ++state.chatter >= 10) achieved.push("chatter");
      if (sim.pumpOn) {
        state.cycleGap = gap;
      } else if (state.cycleGap !== null) {
        achieved.push("auto-cycle");
        if (state.cycleGap >= CALM_GAP && gap >= CALM_GAP)
          achieved.push("calm");
      }
    }
    state.wasOn = sim.pumpOn;
    report([], achieved);
  }, [sim.pumpOn, mode, low, high, report]);

  const restart = () => {
    track.current.cycleGap = null;
    track.current.chatter = 0;
    setSim((previous) => ({ ...previous, clicks: 0 }));
  };

  const changeMode = (value: Mode) => {
    setMode(value);
    restart();
  };

  const changeLow = (value: number) => {
    setLow(value);
    if (high < value + 2) setHigh(value + 2);
    restart();
  };

  const changeHigh = (value: number) => {
    setHigh(Math.max(value, low + 2));
    restart();
  };

  const toggle = () =>
    setSim((previous) => ({
      ...previous,
      pumpOn: !previous.pumpOn,
      clicks: previous.clicks + 1,
    }));

  const { pumpOn, clicks } = sim;
  const level = Math.round(sim.level);
  const gap = high - low;
  const waterY = yOf(sim.level);
  const hot = pumpOn ? "var(--ap-orange)" : undefined;

  let status: { tone: Tone; text: string };
  if (mode === "manual") {
    if (pumpOn && level >= 100) {
      status = {
        tone: "danger",
        text: t(
          "¡Se rebalsa! Nadie apagó la bomba a tiempo. Para eso sirve el modo Auto (automático).",
        ),
      };
    } else if (!pumpOn && level <= 0) {
      status = {
        tone: "warn",
        text: t("Bebedero vacío: los cuyes tienen sed. Enciende la bomba."),
      };
    } else if (pumpOn) {
      status = {
        tone: "ok",
        text: t(
          "El pin 7 está en HIGH: el relé cierra el circuito y las pilas mueven la bomba.",
        ),
      };
    } else {
      status = {
        tone: "idle",
        text: t(
          "El pin 7 está en LOW: el relé está abierto y la bomba no recibe energía. El agua baja mientras los cuyes beben.",
        ),
      };
    }
  } else if (gap <= CHATTER_GAP) {
    status = {
      tone: "warn",
      text: t(
        "Límites casi pegados: el relé hace clic sin parar y se gasta. Sepáralos.",
      ),
    };
  } else if (pumpOn) {
    status = {
      tone: "ok",
      text: t(
        "El nivel bajó de {low} %: la bomba llena el bebedero hasta pasar de {high} %.",
        { low, high },
      ),
    };
  } else {
    status = {
      tone: "ok",
      text: t(
        "Entre {low} % y {high} % el programa no cambia nada: la bomba descansa.",
        { low, high },
      ),
    };
  }

  return (
    <SimFrame
      title={t("Relé")}
      caption={t("Pin 7 · relé · bomba con sus pilas")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 190"
            role="img"
            aria-label={t(
              "Arduino que maneja una bomba con un relé. Bomba {estado}, bebedero al {level} por ciento.",
              {
                estado: pumpOn ? t("encendida") : t("apagada"),
                level,
              },
            )}
          >
            {/* Arduino y cable de señal */}
            <rect
              x="6"
              y="62"
              width="70"
              height="56"
              rx="6"
              fill="#1f7a8c"
              className="ap-symbol"
            />
            <text x="41" y="82" textAnchor="middle" className="ap-uno-silk">
              ARDUINO
            </text>
            <text x="70" y="104" textAnchor="end" className="ap-uno-silk">
              PIN 7
            </text>
            <path d="M76 100 H104" className="ap-wire" stroke={hot} />

            {/* Módulo relé: bobina a la izquierda, contacto a la derecha */}
            <text x="130" y="44" textAnchor="middle" className="ap-sim-tick">
              {t("RELÉ")}
            </text>
            <rect
              x="104"
              y="52"
              width="76"
              height="76"
              rx="6"
              fill="#2b3445"
              className="ap-symbol"
            />
            <circle
              cx="116"
              cy="64"
              r="4"
              fill={pumpOn ? "var(--ap-orange)" : "#56627a"}
            />
            <rect
              x="112"
              y="78"
              width="18"
              height="38"
              rx="3"
              fill="#c98a3a"
              className="ap-symbol ap-symbol-thin"
            />
            <path
              d="M112 86h18M112 94h18M112 102h18M112 110h18"
              stroke="#8a5a1e"
              strokeWidth="1.5"
            />
            <line
              x1="160"
              y1="112"
              x2={pumpOn ? 160 : 145}
              y2={pumpOn ? 70 : 76}
              stroke="#f5eedf"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="160" cy="68" r="4" fill="#f5eedf" />
            <circle cx="160" cy="112" r="4" fill="#f5eedf" />
            <text x="120" y="148" textAnchor="middle" className="ap-sim-value">
              {clicks === 1 ? t("1 clic") : t("{n} clics", { n: clicks })}
            </text>

            {/* Circuito de fuerza: pilas y bomba */}
            <path d="M160 64 V26 H252 V58" className="ap-wire" stroke={hot} />
            <path d="M252 98 V160 H160 V116" className="ap-wire" stroke={hot} />
            <rect
              x="174"
              y="149"
              width="64"
              height="22"
              rx="4"
              fill="var(--ap-card-strong)"
              className="ap-symbol"
            />
            <text x="206" y="164" textAnchor="middle" className="ap-sim-tick">
              {t("PILAS 6 V")}
            </text>

            {/* Manguera y bebedero */}
            <path
              d="M270 70 H282 V30 H308 V44"
              fill="none"
              stroke={pumpOn ? "var(--ap-teal)" : "var(--ap-line-strong)"}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect
              x="290"
              y={TANK_TOP}
              width="42"
              height={TANK_BOTTOM - TANK_TOP}
              rx="4"
              fill="var(--ap-card-strong)"
            />
            <rect
              x="291.5"
              y={waterY}
              width="39"
              height={Math.max(0, TANK_BOTTOM - waterY - 1)}
              rx="2"
              fill="var(--ap-teal)"
              opacity="0.6"
            />
            <rect
              x="290"
              y={TANK_TOP}
              width="42"
              height={TANK_BOTTOM - TANK_TOP}
              rx="4"
              fill="none"
              className="ap-symbol"
            />
            {mode === "auto" &&
              [low, high].map((limit, i) => (
                <line
                  key={i}
                  x1="285"
                  x2="337"
                  y1={yOf(limit)}
                  y2={yOf(limit)}
                  stroke="var(--ap-orange)"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
              ))}
            <text
              x="311"
              y="167"
              textAnchor="middle"
              className="ap-sim-current"
            >
              {level} %
            </text>
            <text x="338" y="182" textAnchor="end" className="ap-sim-tick">
              {t("BEBEDERO")}
            </text>

            {/* Bomba */}
            <circle
              cx="252"
              cy="78"
              r="20"
              fill="var(--ap-card-strong)"
              className="ap-symbol"
            />
            <g transform="translate(252 78) scale(0.62)">
              <g className={pumpOn ? "ap-fan is-on" : "ap-fan"}>
                {[0, 120, 240].map((angle) => (
                  <path
                    key={angle}
                    d="M0 0 C-10 -8 -10 -22 2 -25 C10 -18 8 -8 0 0 Z"
                    transform={`rotate(${angle})`}
                    fill={pumpOn ? "var(--ap-teal)" : "#b9bdc4"}
                    className="ap-symbol ap-symbol-thin"
                  />
                ))}
              </g>
            </g>
            <circle cx="252" cy="78" r="3" fill="var(--ap-ink)" />
            <text x="206" y="82" textAnchor="middle" className="ap-sim-tick">
              {t("BOMBA")}
            </text>
            <ProbePoints
              points={[
                // Pin del Arduino que mueve la bobina del relé.
                { id: "pin", x: 90, y: 100, v: pumpOn ? 5 : 0 },
                // Con el contacto cerrado, los 6 V de las pilas llegan a la bomba.
                { id: "pump", x: 206, y: 26, v: pumpOn ? 6 : 0 },
                { id: "gnd", x: 175, y: 160, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            {pumpOn ? (
              <>
                {t("Pin 7 en")} <b>HIGH</b> → {t("relé cerrado")} →{" "}
                <b className="is-ok">{t("bomba encendida")}</b>
              </>
            ) : (
              <>
                {t("Pin 7 en")} <b>LOW</b> → {t("relé abierto")} →{" "}
                <b className="is-warn">{t("bomba apagada")}</b>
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
          onChange={changeMode}
          options={[
            { value: "manual", label: t("Manual") },
            { value: "auto", label: t("Auto") },
          ]}
        />
        {mode === "manual" ? (
          <button
            type="button"
            className="ap-button ap-button-small"
            aria-pressed={pumpOn}
            aria-label={pumpOn ? t("Apagar bomba") : t("Encender bomba")}
            onClick={toggle}
          >
            {pumpOn ? t("Apagar") : t("Encender")}
          </button>
        ) : (
          <span className="ap-sim-note">{t("El programa decide solo")}</span>
        )}
      </div>
      {mode === "manual" ? (
        <CodeBlock
          label={t("Programa de Arduino")}
          active={1}
          lines={[
            "pinMode(7, OUTPUT);",
            `digitalWrite(7, ${pumpOn ? "HIGH" : "LOW"});`,
          ]}
        />
      ) : (
        <>
          <CodeBlock
            label={t("Programa de Arduino")}
            active={level < low ? 2 : level > high ? 3 : null}
            lines={[
              "void loop() {",
              `  nivel = leerNivel();   // ${level}`,
              `  if (nivel < ${low}) digitalWrite(7, HIGH);`,
              `  if (nivel > ${high}) digitalWrite(7, LOW);`,
              "}",
            ]}
          />
          <div className="ap-sim-controls">
            <Slider
              label={t("Encender bajo")}
              display={`${low} %`}
              min={10}
              max={70}
              value={low}
              onChange={changeLow}
            />
            <Slider
              label={t("Apagar sobre")}
              display={`${high} %`}
              min={20}
              max={95}
              value={high}
              onChange={changeHigh}
            />
          </div>
        </>
      )}
      <Status tone={status.tone}>{status.text}</Status>
    </SimFrame>
  );
}
