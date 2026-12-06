"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CodeBlock, Segment, SimFrame, SimProps, Status, useFlags,
  ProbePoints,
  toneWave,
} from "./sim-kit";
import { useLang } from "../lib/i18n";

const NOTES = [
  { name: "Do", hz: 262 },
  { name: "Re", hz: 294 },
  { name: "Mi", hz: 330 },
  { name: "Fa", hz: 349 },
  { name: "Sol", hz: 392 },
  { name: "La", hz: 440 },
  { name: "Si", hz: 494 },
];

const NOTE_MS = 300;
const GAP_MS = 80;
const VOLUME = 0.05;
// Una secuencia propia: sube, salta y vuelve a casa.
const MELODY = [0, 2, 4, 2, 5, 4, 2, 0];
const ALARM = [6, 6, 6];

type Screen = "saludo" | "temperatura" | "alarma";
type Playing = { notes: number[]; index: number; kind: "note" | "melody" | "alarm" };

// Lo que el programa escribe en cada fila de la pantalla (máximo 16 letras).
const SCREENS: Record<Screen, [string, string]> = {
  saludo: ["Hola, Quipu Labs", "Listo para sonar"],
  temperatura: ["Temp: 12.5 C", "Humedad: 60 %"],
  alarma: ["!! HELADA !!", "Temp: -1.0 C"],
};

const WAVE = { left: 112, right: 326, top: 40, bottom: 78 };

/** Onda cuadrada: el pin salta entre 0 V y 5 V más veces cuanto más aguda es la nota. */
function wavePath(hz: number | null) {
  if (hz === null) return `M${WAVE.left} ${WAVE.bottom} H${WAVE.right}`;
  const half = (WAVE.right - WAVE.left) / ((hz / 70) * 2);
  let path = `M${WAVE.left} ${WAVE.bottom}`;
  let x = WAVE.left;
  let high = false;
  while (x < WAVE.right) {
    high = !high;
    x = Math.min(WAVE.right, x + half);
    path += ` V${high ? WAVE.top : WAVE.bottom} H${x.toFixed(1)}`;
  }
  return path;
}

type AudioKit = { ctx: AudioContext; gain: GainNode };

export default function BuzzerSimulator({ onFlags }: SimProps) {
  const [playing, setPlaying] = useState<Playing | null>(null);
  const [shown, setShown] = useState<number | null>(null);
  const [screen, setScreen] = useState<Screen>("saludo");
  const [muted, setMuted] = useState(false);
  const audio = useRef<AudioKit | null>(null);
  const mutedRef = useRef(false);
  const heard = useRef(new Set<number>());
  const report = useFlags(onFlags);
  const { t } = useLang();

  // El sonido real solo arranca después de un toque: así lo exigen los navegadores.
  const beep = useCallback((hz: number) => {
    try {
      if (!audio.current) {
        const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return;
        const ctx = new Ctor();
        const gain = ctx.createGain();
        gain.gain.value = mutedRef.current ? 0 : VOLUME;
        gain.connect(ctx.destination);
        audio.current = { ctx, gain };
      }
      const { ctx, gain } = audio.current;
      if (ctx.state === "suspended") void ctx.resume();
      const oscillator = ctx.createOscillator();
      oscillator.type = "square";
      oscillator.frequency.value = hz;
      oscillator.connect(gain);
      oscillator.start();
      oscillator.stop(ctx.currentTime + NOTE_MS / 1000);
    } catch {
      // Sin audio disponible, el simulador sigue funcionando en silencio.
    }
  }, []);

  useEffect(() => {
    const holder = audio;
    return () => {
      void holder.current?.ctx.close().catch(() => {});
      holder.current = null;
    };
  }, []);

  // Avanza por la lista de notas, una cada NOTE_MS + GAP_MS.
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      const next = playing.index + 1;
      if (next >= playing.notes.length) {
        if (playing.kind === "melody") report([], ["melody"]);
        setPlaying(null);
        return;
      }
      setPlaying({ ...playing, index: next });
      setShown(playing.notes[next]);
      beep(NOTES[playing.notes[next]].hz);
    }, NOTE_MS + GAP_MS);
    return () => clearTimeout(timer);
  }, [playing, report, beep]);

  const start = (notes: number[], kind: Playing["kind"]) => {
    setPlaying({ notes, index: 0, kind });
    setShown(notes[0]);
    beep(NOTES[notes[0]].hz);
  };

  const pressKey = (index: number) => {
    start([index], "note");
    heard.current.add(index);
    const achieved: string[] = [];
    if (heard.current.has(5)) achieved.push("la");
    if (heard.current.has(0) && heard.current.has(6)) achieved.push("extremes");
    report([], achieved);
  };

  const pickScreen = (value: Screen) => {
    setScreen(value);
    if (value !== "alarma") return;
    report([], ["lcd-alarm"]);
    start(ALARM, "alarm");
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    mutedRef.current = next;
    if (audio.current) audio.current.gain.gain.value = next ? 0 : VOLUME;
  };

  const sounding = playing ? playing.notes[playing.index] : null;
  const note = shown === null ? null : NOTES[shown];
  const [line1, line2] = SCREENS[screen];
  const pad = (text: string) => text.padEnd(16, "\u00a0");

  return (
    <SimFrame
      title={t("Avisar")}
      caption={t("Zumbador en el pin 8 · Pantalla LCD")}
      view={
        <svg
          className="ap-sim-svg"
          viewBox="0 0 340 190"
          role="img"
          aria-label={
            note
              ? t("Zumbador con la nota {nota} de {hz} hercios. La pantalla dice: {texto}", { nota: note.name, hz: note.hz, texto: `${line1} / ${line2}` })
              : t("Zumbador en silencio. La pantalla dice: {texto}", { texto: `${line1} / ${line2}` })
          }
        >
          {/* Zumbador */}
          <text x="54" y="18" textAnchor="middle" className="ap-sim-tick">
            {t("ZUMBADOR")}
          </text>
          <path d="M44 78 V96 M64 78 V96" stroke="#8a8f99" strokeWidth="3" strokeLinecap="round" />
          <circle cx="54" cy="56" r="27" fill="#1c2330" className="ap-symbol" />
          <circle cx="54" cy="56" r="6" fill="#4a566d" />
          <text x="38" y="42" fill="#c9d2e0" style={{ fontSize: 11, fontWeight: 700 }}>
            +
          </text>
          {sounding !== null && (
            <g fill="none" stroke="var(--ap-orange)" strokeWidth="3" strokeLinecap="round">
              <path d="M88 46 q7 10 0 20" />
              <path d="M96 39 q11 17 0 34" />
            </g>
          )}
          <text x="54" y="108" textAnchor="middle" className="ap-sim-tick">
            PIN 8
          </text>

          {/* Onda del pin */}
          <text x={WAVE.left} y="28" className="ap-sim-value">
            {note ? note.name : "—"}
          </text>
          <text x={WAVE.right} y="28" textAnchor="end" className="ap-sim-current">
            {note ? `${note.hz} Hz` : "0 Hz"}
          </text>
          <path d={`M${WAVE.left} ${WAVE.bottom} H${WAVE.right}`} stroke="var(--ap-line-strong)" strokeWidth="1.5" strokeDasharray="3 4" />
          <path
            d={wavePath(note ? note.hz : null)}
            fill="none"
            stroke={sounding !== null ? "var(--ap-orange)" : "var(--ap-ink)"}
            strokeWidth="2.5"
            strokeLinejoin="round"
            opacity={sounding !== null || !note ? 1 : 0.35}
          />
          <text x={(WAVE.left + WAVE.right) / 2} y="96" textAnchor="middle" className="ap-sim-tick">
            {t("ASÍ VIBRA EL PIN EN UN INSTANTE")}
          </text>

          {/* Pantalla LCD de 16×2 */}
          <rect x="46" y="110" width="248" height="74" rx="6" fill="#1f6b45" className="ap-symbol" />
          {[
            [54, 118],
            [286, 118],
            [54, 176],
            [286, 176],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.6" fill="#f5eedf" />
          ))}
          <rect x="62" y="118" width="216" height="58" rx="3" fill={screen === "alarma" ? "#e3d36a" : "#c5d86d"} stroke="#12301f" strokeWidth="2" />
          {[line1, line2].map((line, row) => (
            <text
              key={row}
              x="70"
              y={142 + row * 24}
              textLength="200"
              lengthAdjust="spacing"
              fill="#24301a"
              style={{ fontFamily: "var(--ap-font-mono), monospace", fontSize: 15, fontWeight: 600, whiteSpace: "pre" }}
            >
              {pad(line)}
            </text>
          ))}
          <ProbePoints
            points={[
              // El pin sube y baja tantas veces por segundo como la nota que suena.
              { id: "pin", x: 64, y: 90, v: toneWave(sounding === null ? 0 : NOTES[sounding].hz) },
              { id: "gnd", x: 44, y: 90, v: 0, gnd: true },
            ]}
          />
        </svg>
      }
    >
      <div
        className="ap-segment"
        role="group"
        aria-label={t("Teclas de notas")}
        style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", width: "100%", marginTop: 12 }}
      >
        {NOTES.map((item, index) => (
          <button
            key={item.name}
            type="button"
            className={sounding === index ? "is-active" : ""}
            aria-label={t("Nota {nota}, {hz} hercios", { nota: item.name, hz: item.hz })}
            style={{ paddingInline: 0, minWidth: 0 }}
            onClick={() => pressKey(index)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="ap-sim-toggles">
        <button type="button" className="ap-button ap-button-small" onClick={() => start(MELODY, "melody")}>
          {t("Tocar melodía")}
        </button>
        <button type="button" className="ap-button ap-button-ghost ap-button-small" aria-pressed={muted} onClick={toggleMute}>
          {muted ? t("Activar sonido") : t("Silenciar")}
        </button>
      </div>
      <div className="ap-sim-toggles">
        <Segment
          label={t("Qué muestra la pantalla")}
          value={screen}
          onChange={pickScreen}
          options={[
            { value: "saludo", label: t("Saludo") },
            { value: "temperatura", label: t("Temperatura") },
            { value: "alarma", label: t("Alarma") },
          ]}
        />
      </div>
      <CodeBlock
        label={t("Programa de Arduino")}
        active={sounding !== null ? 0 : null}
        lines={[
          note ? `tone(8, ${note.hz}, ${NOTE_MS});   // ${note.name}` : `noTone(8);            // ${t("silencio")}`,
          "lcd.setCursor(0, 0);",
          `lcd.print("${line1}");`,
          "lcd.setCursor(0, 1);",
          `lcd.print("${line2}");`,
        ]}
      />
      <Status tone={sounding !== null ? "ok" : screen === "alarma" ? "warn" : "idle"}>
        {sounding !== null && note
          ? muted
            ? t("{nota}: el pin 8 vibra {hz} veces por segundo. El sonido está silenciado, pero la onda es la misma.", { nota: note.name, hz: note.hz })
            : t("{nota}: el pin 8 vibra {hz} veces por segundo.", { nota: note.name, hz: note.hz })
          : screen === "alarma"
            ? t("Tres pitidos agudos despiertan a cualquiera, y la pantalla explica por qué: hay helada.")
            : t("Toca una tecla. Cada nota es una frecuencia distinta: mira cómo cambia la onda.")}
      </Status>
    </SimFrame>
  );
}
