"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
  toneWave,
} from "./sim-kit";
import { useLang } from "../lib/i18n";

// La menor pentatónica: una escala de cinco notas, como las de mucha música andina.
const NOTES = [
  { name: "La", hz: 440 },
  { name: "Do", hz: 523 },
  { name: "Re", hz: 587 },
  { name: "Mi", hz: 659 },
  { name: "Sol", hz: 784 },
];
const SCALE = [0, 1, 2, 3, 4];
// Una tonada propia: baja por la escala hasta llegar a casa.
const TUNE = [3, 4, 3, 2, 1, 0];
const STEP_MS = 380;
const VOLUME = 0.05;

type Skin = "humeda" | "normal" | "seca";
// Lectura al tocar: depende de cuánta resistencia pone la piel.
const TOUCH: Record<Skin, number> = { humeda: 300, normal: 620, seca: 880 };
// Una entrada suelta no marca 1023 exacto: baila entre estos dos números.
const IDLE_MIN = 1004;
const IDLE_SPAN = 20;

const X = [40, 100, 160, 220, 280];
const NONE = [false, false, false, false, false];

type AudioKit = {
  ctx: AudioContext;
  master: GainNode;
  note: GainNode;
  osc: OscillatorNode;
};

function readAll(touched: boolean[], skin: Skin, noise: number[]) {
  return touched.map((on, i) =>
    on
      ? TOUCH[skin] + Math.round(noise[i] * 12) - 6
      : IDLE_MIN + Math.floor(noise[i] * IDLE_SPAN),
  );
}

/** Igual que el for del programa: si hay varias, gana la papa de número más bajo. */
function firstBelow(values: number[], umbral: number) {
  const index = values.findIndex((value) => value < umbral);
  return index < 0 ? null : index;
}

const endsWith = (played: number[], goal: number[]) =>
  played.length >= goal.length &&
  goal.every((note, i) => played[played.length - goal.length + i] === note);

/** Cuántas notas de la tonada llevas bien, contando desde la última que tocaste. */
function tuneProgress(played: number[]) {
  for (let k = Math.min(played.length, TUNE.length); k > 0; k--)
    if (endsWith(played, TUNE.slice(0, k))) return k;
  return 0;
}

function isTyping(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable || target.tagName === "TEXTAREA") return true;
  return (
    target instanceof HTMLInputElement &&
    !["range", "checkbox", "radio", "button"].includes(target.type)
  );
}

export default function PianoSimulator({ onFlags }: SimProps) {
  const [touched, setTouched] = useState<boolean[]>(NONE);
  const [skin, setSkin] = useState<Skin>("normal");
  const [umbral, setUmbral] = useState(800);
  const [noise, setNoise] = useState([0.6, 0.85, 0.45, 0.7, 0.55]);
  const [demo, setDemo] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [muted, setMuted] = useState(false);
  const live = useRef({ touched, skin, umbral, noise });
  const played = useRef<number[]>([]);
  const audio = useRef<AudioKit | null>(null);
  const mutedRef = useRef(false);
  const report = useFlags(onFlags);
  const { t } = useLang();

  useEffect(() => {
    live.current = { touched, skin, umbral, noise };
  }, [touched, skin, umbral, noise]);

  // El sonido real solo arranca después de un toque: así lo exigen los navegadores.
  const wake = useCallback(() => {
    try {
      if (!audio.current) {
        const Ctor =
          window.AudioContext ??
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!Ctor) return;
        const ctx = new Ctor();
        const master = ctx.createGain();
        master.gain.value = mutedRef.current ? 0 : VOLUME;
        master.connect(ctx.destination);
        const note = ctx.createGain();
        note.gain.value = 0;
        note.connect(master);
        const osc = ctx.createOscillator();
        osc.type = "square";
        osc.connect(note);
        osc.start();
        audio.current = { ctx, master, note, osc };
      }
      if (audio.current.ctx.state === "suspended")
        void audio.current.ctx.resume();
    } catch {
      // Sin audio disponible, el piano sigue funcionando en silencio.
    }
  }, []);

  useEffect(() => {
    const holder = audio;
    return () => {
      void holder.current?.ctx.close().catch(() => {});
      holder.current = null;
    };
  }, []);

  // Las lecturas sueltas cambian un poco todo el tiempo, como en un Arduino real.
  useEffect(() => {
    const timer = setInterval(
      () => setNoise(NONE.map(() => Math.random())),
      350,
    );
    return () => clearInterval(timer);
  }, []);

  const touch = useCallback(
    (index: number) => {
      wake();
      const now = live.current;
      setDemo(null);
      if (now.touched[index]) return;
      const next = now.touched.map((on, i) => on || i === index);
      live.current = { ...now, touched: next };
      setTouched(next);
      // Solo cuenta como nota si esta papa es la que el programa hace sonar.
      const sounds =
        firstBelow(readAll(next, now.skin, now.noise), now.umbral) === index;
      if (!sounds) return;
      played.current = [...played.current, index].slice(-TUNE.length);
      const done = tuneProgress(played.current);
      setProgress(done);
      const achieved: string[] = [];
      if (endsWith(played.current, SCALE)) achieved.push("scale");
      if (done === TUNE.length) achieved.push("tune");
      if (achieved.length) report([], achieved);
    },
    [wake, report],
  );

  const release = useCallback((index: number) => {
    const now = live.current;
    if (!now.touched[index]) return;
    const next = now.touched.map((on, i) => on && i !== index);
    live.current = { ...now, touched: next };
    setTouched(next);
  }, []);

  // Teclas 1 a 5 del teclado: una por papa.
  useEffect(() => {
    const keyIndex = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return -1;
      const index = Number(event.key) - 1;
      return Number.isInteger(index) && index >= 0 && index < NOTES.length
        ? index
        : -1;
    };
    const onDown = (event: KeyboardEvent) => {
      if (event.repeat || isTyping(event.target)) return;
      const index = keyIndex(event);
      if (index >= 0) touch(index);
    };
    const onUp = (event: KeyboardEvent) => {
      const index = keyIndex(event);
      if (index >= 0) release(index);
    };
    const onBlur = () => {
      live.current = { ...live.current, touched: NONE };
      setTouched(NONE);
    };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", onBlur);
    };
  }, [touch, release]);

  // La demostración avanza sola, una nota cada STEP_MS.
  useEffect(() => {
    if (demo === null) return;
    const timer = setTimeout(
      () => setDemo(demo + 1 < TUNE.length ? demo + 1 : null),
      STEP_MS,
    );
    return () => clearTimeout(timer);
  }, [demo]);

  const values = readAll(touched, skin, noise);
  const detected = firstBelow(values, umbral);
  const sounding = demo !== null ? TUNE[demo] : detected;
  const hz = sounding === null ? null : NOTES[sounding].hz;
  const ghost = demo === null && detected !== null && !touched[detected];
  const quietRest = values.every((value, i) => touched[i] || value >= umbral);
  const dryFixed =
    skin === "seca" && detected !== null && touched[detected] && quietRest;
  const held = touched.findIndex(Boolean);

  // tone(8, nota) y noTone(8): el pin vibra mientras haya una papa detectada.
  useEffect(() => {
    const kit = audio.current;
    if (!kit) return;
    try {
      const now = kit.ctx.currentTime;
      if (hz !== null) {
        kit.osc.frequency.setValueAtTime(hz, now);
        kit.note.gain.setTargetAtTime(1, now, 0.004);
      } else {
        kit.note.gain.setTargetAtTime(0, now, 0.008);
      }
    } catch {
      // Sin audio no pasa nada.
    }
  }, [hz]);

  useEffect(() => {
    const achieved: string[] = [];
    if (ghost) achieved.push("ghost");
    if (dryFixed) achieved.push("dry-fix");
    report([], achieved);
  }, [ghost, dryFixed, report]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    mutedRef.current = next;
    wake();
    if (audio.current) audio.current.master.gain.value = next ? 0 : VOLUME;
  };

  const playDemo = () => {
    wake();
    setDemo(0);
  };

  let tone: Tone = "idle";
  let message = t(
    "Toca una papa. Mientras nadie toca, las lecturas quedan cerca de 1023.",
  );
  if (demo !== null) {
    tone = "ok";
    message = t(
      "Así suena la tonada: papas 4, 5, 4, 3, 2 y 1. Luego repítela tú.",
    );
  } else if (ghost) {
    tone = "danger";
    message = t(
      "¡Suena solo! El umbral ({umbral}) es más alto que una lectura suelta. Bájalo.",
      { umbral },
    );
  } else if (detected !== null) {
    tone = "ok";
    message = t(
      "Papa {n}: la lectura baja a {lectura}, menos que el umbral. Suena {nota}, {hz} Hz.",
      {
        n: detected + 1,
        lectura: values[detected],
        nota: NOTES[detected].name,
        hz: NOTES[detected].hz,
      },
    );
  } else if (held >= 0) {
    tone = "warn";
    message = t(
      "Papa {n}: la lectura ({lectura}) no baja del umbral ({umbral}). Por eso no suena.",
      { n: held + 1, lectura: values[held], umbral },
    );
  }

  return (
    <SimFrame
      title={t("Tocar")}
      caption={t("Papas en A0–A4 · 1 MΩ a 5 V · Zumbador en el pin 8")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 196"
            role="group"
            aria-label={t("Piano de cinco papas conectado a un Arduino")}
          >
            {/* Arduino */}
            <rect
              x="6"
              y="4"
              width="330"
              height="26"
              rx="6"
              fill="#1f7a8c"
              className="ap-symbol"
            />
            <text x="170" y="14" textAnchor="middle" className="ap-uno-silk">
              ARDUINO UNO
            </text>
            {X.map((x, i) => (
              <text
                key={x}
                x={x}
                y="26"
                textAnchor="middle"
                className="ap-uno-silk"
              >
                A{i}
              </text>
            ))}
            <text x="322" y="26" textAnchor="middle" className="ap-uno-silk">
              GND
            </text>

            {/* Cable de tierra: va a la otra mano de quien toca */}
            <path d="M329 30 V134" className="ap-wire" stroke="#5b3a1e" />
            <circle
              cx="329"
              cy="140"
              r="6"
              fill={held >= 0 ? "var(--ap-orange)" : "var(--ap-card)"}
              className="ap-symbol ap-symbol-thin"
            />
            <text x="318" y="152" textAnchor="end" className="ap-sim-tick">
              {t("GND: EN TU OTRA MANO")}
            </text>

            {X.map((x, i) => {
              const on = sounding === i;
              const low = values[i] < umbral;
              return (
                <g key={x}>
                  {/* Entrada con su resistencia de 1 MΩ a 5 V */}
                  <path d={`M${x} 30 V98`} className="ap-wire" />
                  {touched[i] && (
                    <path d={`M${x} 30 V98`} className="ap-wire-flow" />
                  )}
                  <path
                    d={`M${x} 41 H${x + 9} M${x + 23} 41 H${x + 27}`}
                    stroke="var(--ap-ink)"
                    strokeWidth="1.8"
                  />
                  <rect
                    x={x + 9}
                    y="37.5"
                    width="14"
                    height="7"
                    rx="2"
                    fill="#e3cfa5"
                    stroke="var(--ap-ink)"
                    strokeWidth="1.5"
                  />
                  <text x={x + 29} y="44.5" className="ap-sim-tick">
                    5V
                  </text>
                  <text
                    x={x + 6}
                    y="70"
                    className="ap-sim-value"
                    style={low ? { fill: "var(--ap-orange)" } : undefined}
                  >
                    {values[i]}
                  </text>

                  {/* La papa es la tecla */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-pressed={touched[i]}
                    aria-label={t("Papa {n}, nota {nota}", {
                      n: i + 1,
                      nota: NOTES[i].name,
                    })}
                    style={{ cursor: "pointer", touchAction: "none" }}
                    onPointerDown={(event) => {
                      event.currentTarget.setPointerCapture(event.pointerId);
                      touch(i);
                    }}
                    onPointerUp={() => release(i)}
                    onPointerCancel={() => release(i)}
                    onLostPointerCapture={() => release(i)}
                    onKeyDown={(event) => {
                      if (event.key !== " " && event.key !== "Enter") return;
                      event.preventDefault();
                      if (!event.repeat) touch(i);
                    }}
                    onKeyUp={(event) =>
                      (event.key === " " || event.key === "Enter") && release(i)
                    }
                    onBlur={() => release(i)}
                    onContextMenu={(event) => event.preventDefault()}
                  >
                    <rect
                      x={x - 30}
                      y="88"
                      width="60"
                      height="52"
                      fill="transparent"
                    />
                    <ellipse
                      cx={x}
                      cy="114"
                      rx="24"
                      ry="19"
                      fill={on ? "#e8c48a" : "#c9a36c"}
                      stroke={on ? "var(--ap-orange)" : "var(--ap-ink)"}
                      strokeWidth={on ? 4 : 2.5}
                    />
                    <ellipse
                      cx={x - 14}
                      cy="108"
                      rx="2.4"
                      ry="1.4"
                      fill="#8a6a3c"
                    />
                    <ellipse
                      cx={x + 13}
                      cy="124"
                      rx="2.2"
                      ry="1.3"
                      fill="#8a6a3c"
                    />
                    <circle cx={x} cy="98" r="2.6" fill="var(--ap-ink)" />
                    <text
                      x={x}
                      y="112"
                      textAnchor="middle"
                      className="ap-sim-tick"
                      style={{ fill: "#4d3a1c" }}
                    >
                      {i + 1}
                    </text>
                    <text
                      x={x}
                      y="127"
                      textAnchor="middle"
                      className="ap-sim-value"
                    >
                      {NOTES[i].name}
                    </text>
                    {touched[i] && (
                      <circle
                        cx={x + 17}
                        cy="100"
                        r="8"
                        fill="#f0b890"
                        className="ap-symbol ap-symbol-thin"
                      />
                    )}
                  </g>
                </g>
              );
            })}

            {/* La tonada del reto, nota por nota */}
            <text x="14" y="152" className="ap-sim-tick">
              {t("TONADA")}
            </text>
            {TUNE.map((note, i) => {
              const filled = demo !== null ? demo === i : i < progress;
              return (
                <g key={i}>
                  <circle
                    cx={23 + i * 22}
                    cy="172"
                    r="9"
                    fill={
                      !filled
                        ? "var(--ap-card)"
                        : demo !== null
                          ? "var(--ap-orange)"
                          : "var(--ap-teal)"
                    }
                    stroke="var(--ap-ink)"
                    strokeWidth="1.5"
                  />
                  <text
                    x={23 + i * 22}
                    y="176"
                    textAnchor="middle"
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      fill: filled ? "#fff" : "var(--ap-ink)",
                    }}
                  >
                    {note + 1}
                  </text>
                </g>
              );
            })}

            <text
              x="212"
              y="178"
              textAnchor="middle"
              className="ap-sim-current"
            >
              {sounding !== null
                ? `${NOTES[sounding].name} · ${NOTES[sounding].hz} Hz`
                : "—"}
            </text>

            {/* Zumbador */}
            <circle
              cx="308"
              cy="170"
              r="13"
              fill="#1c2330"
              className="ap-symbol"
            />
            <circle cx="308" cy="170" r="3.5" fill="#4a566d" />
            {sounding !== null && (
              <g
                fill="none"
                stroke="var(--ap-orange)"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M289 164 q-5 6 0 12" />
                <path d="M283 160 q-8 10 0 20" />
              </g>
            )}
            <text x="308" y="194" textAnchor="middle" className="ap-sim-tick">
              PIN 8
            </text>
            <ProbePoints
              points={[
                // El zumbador recibe una onda cuadrada: sube y baja tantas veces por segundo como la nota.
                { id: "buzzer", x: 308, y: 156, v: toneWave(hz ?? 0) },
                { id: "gnd", x: 329, y: 120, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div
            className="ap-sim-toggles"
            style={{ flexWrap: "wrap", marginTop: 12 }}
          >
            <button
              type="button"
              className="ap-button ap-button-small"
              onClick={playDemo}
            >
              {t("Escuchar tonada")}
            </button>
            <button
              type="button"
              className="ap-button ap-button-ghost ap-button-small"
              aria-pressed={muted}
              onClick={toggleMute}
            >
              {muted ? t("Activar sonido") : t("Silenciar")}
            </button>
          </div>
          <Status tone={tone}>{message}</Status>
        </>
      }
    >
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <span className="ap-sim-note">{t("Piel:")}</span>
        <Segment
          label={t("Piel de tus dedos")}
          value={skin}
          onChange={(value) => {
            wake();
            setSkin(value);
          }}
          options={[
            { value: "humeda", label: t("Húmeda") },
            { value: "normal", label: t("Normal") },
            { value: "seca", label: t("Seca") },
          ]}
        />
      </div>
      <div style={{ marginTop: 14 }}>
        <Slider
          label={t("Umbral")}
          display={String(umbral)}
          value={umbral}
          min={100}
          max={1020}
          step={10}
          onChange={(value) => {
            wake();
            setUmbral(value);
          }}
        />
      </div>
      <CodeBlock
        label={t("Programa de Arduino")}
        active={sounding !== null ? 7 : 8}
        lines={[
          "int nota[] = {440,523,587,659,784};",
          <>
            int UMBRAL = <span className="ap-code-num">{umbral}</span>;
          </>,
          "void loop() {",
          "  int papa = -1;",
          "  for (int i = 4; i >= 0; i--)",
          "    if (analogRead(A0 + i) < UMBRAL)",
          "      papa = i;",
          "  if (papa >= 0) tone(8, nota[papa]);",
          "  else noTone(8);",
          "}",
        ]}
      />
    </SimFrame>
  );
}
