"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  CodeBlock,
  LedLamp,
  Segment,
  SimFrame,
  SimProps,
  Status,
  Tone,
  useFlags,
  ProbePoints,
} from "./sim-kit";
import { useLang } from "../lib/i18n";

type Phase = "idle" | "waiting" | "go" | "won" | "false";
type Player = "A" | "B";
type Mode = "duo" | "solo";
type AudioKit = { ctx: AudioContext; gain: GainNode };

const VOLUME = 0.05;
// La espera sorpresa, igual que random(1500, 4000) en el programa.
const WAIT_MIN = 1500;
const WAIT_MAX = 4000;
const FAST_MS = 400;
const BEEP_MS = 300;
const LED_COLOR = { go: "#f2c14e", A: "#3aa655", B: "#d1495b" };
const KEY_COLOR = { A: "#23804a", B: "var(--ap-red)" };

const other = (player: Player): Player => (player === "A" ? "B" : "A");

// Lo que va dentro de loop(). setup() y gana() se explican en la lección.
const CODE = [
  "int espera = random(1500, 4000);",
  "long ya = millis() + espera;",
  "while (millis() < ya) {",
  "  if (digitalRead(2)) return gana(7);",
  "  if (digitalRead(3)) return gana(6);",
  "}",
  "digitalWrite(5, HIGH);",
  "int a = 0, b = 0;",
  "while (!a && !b) {",
  "  a = digitalRead(2);",
  "  b = digitalRead(3);",
  "}",
  "Serial.println(millis() - ya);",
  "gana(a ? 6 : 7);",
];

/** No robar las teclas A y L a quien está escribiendo en un campo de texto. */
function isTyping(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable || target.tagName === "TEXTAREA") return true;
  return (
    target instanceof HTMLInputElement &&
    !["range", "checkbox", "radio", "button"].includes(target.type)
  );
}

export default function ReflexSimulator({ onFlags }: SimProps) {
  const [mode, setMode] = useState<Mode>("duo");
  const [phase, setPhase] = useState<Phase>("idle");
  const [actor, setActor] = useState<Player | null>(null);
  const [ms, setMs] = useState<number | null>(null);
  const [score, setScore] = useState({ A: 0, B: 0 });
  const [streak, setStreak] = useState<number[]>([]);
  const [beeping, setBeeping] = useState(false);
  const [muted, setMuted] = useState(false);
  // Lo que deciden los botones se guarda aquí al instante: dos pulsaciones
  // casi juntas no pueden esperar al siguiente dibujo de la pantalla.
  const game = useRef({
    phase: "idle" as Phase,
    mode: "duo" as Mode,
    startAt: 0,
    streak: [] as number[],
  });
  const timers = useRef<{
    wait?: ReturnType<typeof setTimeout>;
    beep?: ReturnType<typeof setTimeout>;
    frame?: number;
  }>({});
  const audio = useRef<AudioKit | null>(null);
  const mutedRef = useRef(false);
  const report = useFlags(onFlags);
  const { t } = useLang();

  // El sonido real solo arranca después de un toque: así lo exigen los navegadores.
  const beep = useCallback((hz: number, duration: number) => {
    try {
      if (!audio.current) {
        const Ctor =
          window.AudioContext ??
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!Ctor) return;
        const ctx = new Ctor();
        const gain = ctx.createGain();
        gain.gain.value = mutedRef.current ? 0 : VOLUME;
        gain.connect(ctx.destination);
        audio.current = { ctx, gain };
      }
      const { ctx, gain } = audio.current;
      if (ctx.state === "suspended") void ctx.resume();
      if (hz <= 0) return;
      const oscillator = ctx.createOscillator();
      oscillator.type = "square";
      oscillator.frequency.value = hz;
      oscillator.connect(gain);
      oscillator.start();
      oscillator.stop(ctx.currentTime + duration / 1000);
    } catch {
      // Sin audio disponible, el juego sigue funcionando en silencio.
    }
  }, []);

  useEffect(() => {
    const pending = timers.current;
    const holder = audio;
    return () => {
      clearTimeout(pending.wait);
      clearTimeout(pending.beep);
      if (pending.frame) cancelAnimationFrame(pending.frame);
      void holder.current?.ctx.close().catch(() => {});
      holder.current = null;
    };
  }, []);

  const press = useCallback(
    (player: Player) => {
      const now = performance.now();
      const state = game.current;
      if (state.mode === "solo" && player === "B") return;
      if (state.phase !== "waiting" && state.phase !== "go") return;
      const clean = state.phase === "go";
      clearTimeout(timers.current.wait);
      if (timers.current.frame) cancelAnimationFrame(timers.current.frame);
      const time = Math.max(1, Math.round(now - state.startAt));
      const winner = clean ? player : other(player);
      state.phase = clean ? "won" : "false";
      state.streak = clean ? [...state.streak, time] : [];
      setPhase(state.phase);
      setActor(player);
      setMs(clean ? time : null);
      setStreak(state.streak);
      setScore((points) => ({ ...points, [winner]: points[winner] + 1 }));

      // gana(led) hace sonar el zumbador: tone(8, 880, 300).
      beep(880, BEEP_MS);
      setBeeping(true);
      clearTimeout(timers.current.beep);
      timers.current.beep = setTimeout(() => setBeeping(false), BEEP_MS);

      const achieved = [clean ? "round-done" : "false-start"];
      if (clean && time < FAST_MS) achieved.push("fast");
      if (state.streak.length >= 3) achieved.push("three-rounds");
      report([], achieved);
    },
    [beep, report],
  );

  // Dos personas en un mismo teclado: A para un jugador, L para el otro.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey)
        return;
      if (isTyping(event.target)) return;
      const key = event.key.toLowerCase();
      if (key === "a") press("A");
      else if (key === "l") press("B");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [press]);

  const startRound = () => {
    const state = game.current;
    beep(0, 0);
    clearTimeout(timers.current.wait);
    state.phase = "waiting";
    setPhase("waiting");
    setActor(null);
    setMs(null);
    timers.current.wait = setTimeout(
      () => {
        state.phase = "go";
        state.startAt = performance.now();
        setPhase("go");
        // El reloj empieza cuando la luz ya se ve en la pantalla.
        timers.current.frame = requestAnimationFrame(() => {
          state.startAt = performance.now();
        });
      },
      WAIT_MIN + Math.random() * (WAIT_MAX - WAIT_MIN),
    );
  };

  const changeMode = (next: Mode) => {
    const state = game.current;
    clearTimeout(timers.current.wait);
    if (timers.current.frame) cancelAnimationFrame(timers.current.frame);
    state.phase = "idle";
    state.mode = next;
    state.streak = [];
    setMode(next);
    setPhase("idle");
    setActor(null);
    setMs(null);
    setStreak([]);
    setScore({ A: 0, B: 0 });
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    mutedRef.current = next;
    if (audio.current) audio.current.gain.gain.value = next ? 0 : VOLUME;
  };

  const winner =
    phase === "won" ? actor : phase === "false" && actor ? other(actor) : null;
  const running = phase === "waiting" || phase === "go";
  const average =
    streak.length >= 3
      ? Math.round(streak.slice(-3).reduce((sum, time) => sum + time, 0) / 3)
      : null;
  const activeLine =
    phase === "waiting"
      ? 2
      : phase === "go"
        ? 8
        : phase === "won"
          ? 13
          : phase === "false"
            ? actor === "A"
              ? 3
              : 4
            : null;

  let tone: Tone = "idle";
  let message = t(
    "Pulsa «Empezar ronda» y espera la luz amarilla. Gana quien presiona primero.",
  );
  if (phase === "waiting") {
    tone = "warn";
    message = t(
      "Todavía no… La luz amarilla saldrá por sorpresa. Quien presiona antes, pierde.",
    );
  } else if (phase === "go") {
    tone = "ok";
    message = t("¡YA! ¡Presiona!");
  } else if (phase === "won" && actor && ms !== null) {
    tone = "ok";
    message =
      mode === "duo"
        ? t("¡Ganó {jugador}! Reaccionó en {ms} ms.", { jugador: actor, ms })
        : t("Reaccionaste en {ms} ms. Eso son {ms} milésimas de segundo.", {
            ms,
          });
  } else if (phase === "false" && actor) {
    tone = "danger";
    message =
      mode === "duo"
        ? t(
            "¡Salida en falso! {jugador} presionó antes de la luz: gana {otro}.",
            { jugador: actor, otro: other(actor) },
          )
        : t(
            "¡Salida en falso! Presionaste antes de la luz, y el programa lo notó.",
          );
  }

  const pressButton = (player: Player) => (
    <button
      type="button"
      className="ap-press"
      style={{
        flex: "1 1 0",
        minWidth: 0,
        paddingInline: 8,
        fontSize: "1.35rem",
        background: KEY_COLOR[player],
      }}
      aria-label={
        player === "A"
          ? t("Botón del jugador A. También sirve la tecla A.")
          : t("Botón del jugador B. También sirve la tecla L.")
      }
      onPointerDown={() => press(player)}
      onClick={(event) => event.detail === 0 && press(player)}
      onContextMenu={(event) => event.preventDefault()}
    >
      {player}
    </button>
  );

  return (
    <SimFrame
      title={t("Jugar")}
      caption={t("Botones en los pines 2 y 3 · LEDs en 5, 6 y 7")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 162"
            role="img"
            aria-label={t(
              "Tres LEDs y un zumbador. Puntos: A tiene {a} y B tiene {b}.",
              { a: score.A, b: score.B },
            )}
          >
            <LedLamp
              x={56}
              y={46}
              level={winner === "A" ? 0.7 : 0}
              color={LED_COLOR.A}
              label={t("Puntos: {n}", { n: score.A })}
            />
            <LedLamp
              x={170}
              y={46}
              level={phase === "go" ? 0.8 : 0}
              color={LED_COLOR.go}
            />
            <LedLamp
              x={284}
              y={46}
              level={winner === "B" ? 0.7 : 0}
              color={LED_COLOR.B}
              label={t("Puntos: {n}", { n: score.B })}
            />
            <text x="56" y="12" textAnchor="middle" className="ap-sim-tick">
              A · PIN 6
            </text>
            <text x="170" y="12" textAnchor="middle" className="ap-sim-tick">
              {t("SALIDA · PIN 5")}
            </text>
            <text x="284" y="12" textAnchor="middle" className="ap-sim-tick">
              B · PIN 7
            </text>
            <path
              d="M14 92 H326"
              stroke="var(--ap-line-strong)"
              strokeWidth="1.5"
              strokeDasharray="3 4"
            />

            {/* Zumbador */}
            <path
              d="M31 140 V150 M45 140 V150"
              stroke="#8a8f99"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle
              cx="38"
              cy="124"
              r="16"
              fill="#1c2330"
              className="ap-symbol"
            />
            <circle cx="38" cy="124" r="4" fill="#4a566d" />
            {beeping && (
              <g
                fill="none"
                stroke="var(--ap-orange)"
                strokeWidth="3"
                strokeLinecap="round"
              >
                <path d="M61 116 q6 8 0 16" />
                <path d="M68 110 q9 14 0 28" />
              </g>
            )}
            <text x="38" y="160" textAnchor="middle" className="ap-sim-tick">
              PIN 8
            </text>

            {/* Lo que el programa escribe con Serial.println */}
            <text x="160" y="108" textAnchor="middle" className="ap-sim-tick">
              {t("TIEMPO DE REACCIÓN")}
            </text>
            <text x="160" y="142" textAnchor="middle" className="ap-sim-big">
              {ms !== null ? `${ms} ms` : "— ms"}
            </text>

            <text x="286" y="108" textAnchor="middle" className="ap-sim-tick">
              {t("PROMEDIO DE 3")}
            </text>
            <text
              x="286"
              y="130"
              textAnchor="middle"
              className="ap-sim-current"
            >
              {average !== null ? `${average} ms` : "—"}
            </text>
            {[0, 1, 2].map((dot) => (
              <circle
                key={dot}
                cx={272 + dot * 14}
                cy="146"
                r="4.5"
                fill={
                  dot < Math.min(streak.length, 3)
                    ? "var(--ap-teal)"
                    : "var(--ap-card)"
                }
                stroke="var(--ap-ink)"
                strokeWidth="1.5"
              />
            ))}
            <ProbePoints
              points={[
                { id: "led-a", x: 78, y: 50, v: winner === "A" ? 5 : 0 },
                { id: "pin5", x: 192, y: 50, v: phase === "go" ? 5 : 0 },
                { id: "led-b", x: 306, y: 50, v: winner === "B" ? 5 : 0 },
                { id: "gnd", x: 230, y: 92, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-press-row" style={{ flexWrap: "nowrap" }}>
            {pressButton("A")}
            <button
              type="button"
              className="ap-button ap-button-small"
              style={{ flex: "none" }}
              disabled={running}
              onClick={startRound}
            >
              {phase === "won" || phase === "false"
                ? t("Otra ronda")
                : t("Empezar ronda")}
            </button>
            {mode === "duo" && pressButton("B")}
          </div>
          <Status tone={tone}>{message}</Status>
        </>
      }
    >
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <Segment
          label={t("Cuántos juegan")}
          value={mode}
          onChange={changeMode}
          options={[
            { value: "duo", label: t("2 jugadores") },
            { value: "solo", label: t("1 jugador") },
          ]}
        />
        <button
          type="button"
          className="ap-button ap-button-ghost ap-button-small"
          aria-pressed={muted}
          onClick={toggleMute}
        >
          {muted ? t("Activar sonido") : t("Silenciar")}
        </button>
      </div>
      <CodeBlock
        label={t("Programa de Arduino: dentro de loop()")}
        active={activeLine}
        lines={CODE}
      />
    </SimFrame>
  );
}
