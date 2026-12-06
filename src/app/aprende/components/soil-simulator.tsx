"use client";

import { useEffect, useState } from "react";
import { useLang } from "../lib/i18n";
import {
  CodeBlock,
  SimFrame,
  SimProps,
  Slider,
  Status,
  Tone,
  useFlags,
  ProbePoints,
} from "./sim-kit";

const TICK_MS = 250;
const DRY_PER_TICK = 0.25; // la maceta pierde 1 % de agua por segundo
const WATER = 15; // cada chorrito
const SUN = 40; // un día de sol
const TOO_WET = 80;
const BUTTON = {
  justifyContent: "center",
  textAlign: "center",
  padding: "8px 10px",
} as const;

type Calibration = {
  dry: number;
  wet: number;
  drySaved: boolean;
  wetSaved: boolean;
  dryOk: boolean;
  wetOk: boolean;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/** Lectura del pin A0: tierra seca ≈ 1000, tierra empapada ≈ 380. */
const rawOf = (moisture: number) => Math.round(1000 - moisture * 6.2);

/** Igual que map() + constrain() de Arduino (división entera). */
const percentOf = (raw: number, dry: number, wet: number) =>
  dry === wet
    ? 0
    : clamp(Math.trunc(((raw - dry) * 100) / (wet - dry)), 0, 100);

const mix = (from: number, to: number, amount: number) =>
  Math.round(from + (to - from) * amount);

export default function SoilSimulator({ onFlags }: SimProps) {
  const { t } = useLang();
  const [moisture, setMoisture] = useState(55);
  const [cal, setCal] = useState<Calibration>({
    dry: 1023,
    wet: 0,
    drySaved: false,
    wetSaved: false,
    dryOk: false,
    wetOk: false,
  });
  const [limit, setLimit] = useState(30);
  const report = useFlags(onFlags);

  useEffect(() => {
    const timer = setInterval(() => {
      setMoisture((previous) => Math.max(0, previous - DRY_PER_TICK));
    }, TICK_MS);
    return () => clearInterval(timer);
  }, []);

  const raw = rawOf(moisture);
  const percent = percentOf(raw, cal.dry, cal.wet);
  const calibrated = cal.dryOk && cal.wetOk;
  const thirsty = percent < limit;

  useEffect(() => {
    if (calibrated && thirsty) report([], ["thirsty"]);
  }, [calibrated, thirsty, report]);

  const water = () => {
    const next = Math.min(100, moisture + WATER);
    setMoisture(next);
    const nextPercent = percentOf(rawOf(next), cal.dry, cal.wet);
    if (calibrated && nextPercent >= 50 && nextPercent <= 70)
      report([], ["just-right"]);
  };

  const saveDry = () => {
    const dryOk = moisture <= 10;
    setCal({ ...cal, dry: raw, drySaved: true, dryOk });
    if (dryOk) report([], ["cal-dry"]);
  };

  const saveWet = () => {
    const wetOk = moisture >= 90;
    setCal({ ...cal, wet: raw, wetSaved: true, wetOk });
    if (wetOk) report([], ["cal-wet"]);
  };

  const wetness = moisture / 100;
  const soil = `rgb(${mix(201, 84, wetness)}, ${mix(163, 54, wetness)}, ${mix(107, 28, wetness)})`;
  const droop = moisture < 30 ? ((30 - moisture) / 30) * 55 : 0;
  const leaf = moisture < 15 ? "#b5a642" : "#4f9d69";
  const gaugeColor = thirsty
    ? "var(--ap-orange)"
    : percent > TOO_WET
      ? "#3a7ca5"
      : "var(--ap-teal)";

  let status: { tone: Tone; text: string };
  if (cal.drySaved && !cal.dryOk) {
    status = {
      tone: "warn",
      text: t(
        "Guardaste SECO con la tierra todavía húmeda. Déjala secar bien y guarda otra vez.",
      ),
    };
  } else if (cal.wetSaved && !cal.wetOk) {
    status = {
      tone: "warn",
      text: t(
        "Guardaste MOJADO sin empapar la tierra. Riega hasta que quede oscura y guarda enseguida.",
      ),
    };
  } else if (!calibrated) {
    status = {
      tone: "idle",
      text: t(
        "Sin calibrar, el porcentaje engaña. Guarda una lectura con la tierra bien seca y otra con la tierra empapada.",
      ),
    };
  } else if (thirsty) {
    status = {
      tone: "warn",
      text: t(
        "Humedad de {p} %: bajó del límite de {l} %. La planta tiene sed: toca regar.",
        { p: percent, l: limit },
      ),
    };
  } else if (percent > TOO_WET) {
    status = {
      tone: "warn",
      text: t(
        "Humedad de {p} %: hay agua de sobra. Si riegas más, la raíz se puede pudrir.",
        { p: percent },
      ),
    };
  } else {
    status = {
      tone: "ok",
      text: t(
        "Humedad de {p} %: la planta está contenta. No hace falta regar.",
        { p: percent },
      ),
    };
  }

  return (
    <SimFrame
      title={t("Sensor en la maceta")}
      caption={t("Sensor de suelo en A0")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 176"
            role="img"
            aria-label={t(
              "Maceta con un sensor de humedad. Lectura {raw}, humedad {p} por ciento.",
              { raw, p: percent },
            )}
          >
            {/* Sol */}
            <g
              transform="translate(22 26)"
              stroke="var(--ap-amber)"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <circle r="8" fill="var(--ap-amber)" stroke="none" />
              <path
                d="M0 -15V-12M0 12V15M-15 0H-12M12 0H15M-10.6 -10.6L-8.5 -8.5M8.5 8.5L10.6 10.6M-10.6 10.6L-8.5 8.5M8.5 -8.5L10.6 -10.6"
                fill="none"
              />
            </g>

            {/* Planta */}
            <path
              d="M64 110V68"
              fill="none"
              stroke="#3f7d54"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <g transform="translate(64 70)">
              <path
                d="M0 0C8 -14 24 -16 30 -6C22 2 8 4 0 0Z"
                fill={leaf}
                className="ap-symbol"
                transform={`rotate(${droop})`}
              />
              <path
                d="M0 0C8 -14 24 -16 30 -6C22 2 8 4 0 0Z"
                fill={leaf}
                className="ap-symbol"
                transform={`scale(-1 1) rotate(${droop})`}
              />
            </g>
            <g transform="translate(64 90)">
              <path
                d="M0 0C6 -10 18 -11 22 -4C16 2 6 3 0 0Z"
                fill={leaf}
                className="ap-symbol"
                transform={`rotate(${droop})`}
              />
            </g>

            {/* Maceta en corte */}
            <path
              d="M32 104H124L114 168H42Z"
              fill="#c96f4a"
              className="ap-symbol"
            />
            <path d="M40 111H116L108 162H48Z" fill={soil} />

            {/* Sensor: dos puntas clavadas en la tierra */}
            <rect
              x="93"
              y="94"
              width="4"
              height="56"
              rx="1.5"
              fill="#c9ccd1"
              stroke="#1f2b3d"
              strokeWidth="1.2"
            />
            <rect
              x="105"
              y="94"
              width="4"
              height="56"
              rx="1.5"
              fill="#c9ccd1"
              stroke="#1f2b3d"
              strokeWidth="1.2"
            />
            <path d="M112 84H172" className="ap-wire" />
            <rect
              x="89"
              y="74"
              width="24"
              height="22"
              rx="3"
              fill="#2b3445"
              className="ap-symbol"
            />

            {/* Arduino */}
            <rect
              x="172"
              y="40"
              width="92"
              height="92"
              rx="8"
              fill="#1f7a8c"
              className="ap-symbol"
            />
            <text x="218" y="58" textAnchor="middle" className="ap-uno-silk">
              ARDUINO
            </text>
            <text x="180" y="87" className="ap-uno-silk">
              A0
            </text>
            <rect x="186" y="96" width="64" height="28" rx="4" fill="#11151c" />
            <text x="218" y="116" textAnchor="middle" className="ap-sim-lcd">
              {raw}
            </text>
            <text x="218" y="150" textAnchor="middle" className="ap-sim-tick">
              {t("LECTURA")}
            </text>

            {/* Medidor de porcentaje */}
            <text x="302" y="30" className="ap-sim-tick" textAnchor="middle">
              {t("HUMEDAD")}
            </text>
            <rect
              x="292"
              y="40"
              width="20"
              height="100"
              rx="4"
              fill="var(--ap-paper)"
              className="ap-symbol"
            />
            <rect
              x="294.5"
              y={140 - percent}
              width="15"
              height={percent}
              rx="2"
              fill={gaugeColor}
              opacity="0.9"
            />
            <path
              d={`M284 ${140 - limit}H320`}
              fill="none"
              stroke="var(--ap-red)"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <text
              x="302"
              y="162"
              className="ap-sim-current"
              textAnchor="middle"
            >
              {percent} %
            </text>
            <ProbePoints
              points={[
                // El sensor da más voltaje cuanto más seca está la tierra.
                { id: "a0", x: 150, y: 84, v: (raw / 1023) * 5 },
                { id: "gnd", x: 78, y: 168, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            map(<b>{raw}</b>, {cal.dry}, {cal.wet}, 0, 100) ={" "}
            <b className={thirsty ? "is-warn" : "is-ok"}>{percent} %</b>
          </div>
        </>
      }
    >
      <div
        className="ap-sim-toggles"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}
      >
        <button
          type="button"
          className="ap-button ap-button-small"
          style={BUTTON}
          onClick={water}
        >
          {t("Regar un poco")}
        </button>
        <button
          type="button"
          className="ap-button ap-button-ghost ap-button-small"
          style={BUTTON}
          onClick={() => setMoisture(Math.max(0, moisture - SUN))}
        >
          {t("Día de sol")}
        </button>
        <button
          type="button"
          className="ap-button ap-button-ghost ap-button-small"
          style={BUTTON}
          onClick={saveDry}
        >
          {t("Guardar SECO")}
        </button>
        <button
          type="button"
          className="ap-button ap-button-ghost ap-button-small"
          style={BUTTON}
          onClick={saveWet}
        >
          {t("Guardar MOJADO")}
        </button>
      </div>
      <CodeBlock
        label={t("Programa de Arduino")}
        active={thirsty ? 5 : null}
        lines={[
          `int SECO = ${cal.dry}, MOJADO = ${cal.wet};`,
          "void loop() {",
          `  lectura = analogRead(A0);  // ${raw}`,
          "  h = map(lectura, SECO, MOJADO, 0, 100);",
          `  h = constrain(h, 0, 100);  // ${percent}`,
          `  if (h < ${limit}) avisar();`,
          "}",
        ]}
      />
      <div className="ap-sim-controls ap-sim-controls-single">
        <Slider
          label={t("Límite de sed")}
          display={`${limit} %`}
          min={10}
          max={60}
          step={5}
          value={limit}
          onChange={setLimit}
        />
      </div>
      <Status tone={status.tone}>{status.text}</Status>
    </SimFrame>
  );
}
