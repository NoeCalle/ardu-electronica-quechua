"use client";

import Link from "next/link";
import { ComponentType, ReactNode, useEffect, useRef, useState } from "react";
import { parts } from "../lib/board";
import { MODEL_GROUPS, getModel, modelThumb, models } from "../lib/models";
import {
  Challenge,
  HighlightIcon,
  Widget,
  getLesson,
  getNextLesson,
  lessonNumberLabel,
  lessons,
  levels,
  modules,
  readyLessons,
} from "../lib/curriculum";
import { useAccount } from "../lib/account";
import { useLang } from "../lib/i18n";
import { useClock, useProgress } from "../lib/progress";
import {
  BoltIcon,
  BookIcon,
  BrandMark,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChipIcon,
  CloseIcon,
  CrosshairIcon,
  CubeIcon,
  FlameIcon,
  GearIcon,
  HomeIcon,
  LedIcon,
  LockIcon,
  PlayIcon,
  ResetIcon,
  ResistorIcon,
  TargetIcon,
  TraceIcon,
} from "./icons";
import IsoBoard from "./iso-board";
import LessonQuiz from "./lesson-quiz";
import LessonThumb from "./lesson-thumb";
import OhmSimulator, { INITIAL_READING, OhmReading } from "./ohm-simulator";
import PartViewer from "./part-viewer";
import PowerSimulator from "./power-simulator";
import PotatoSimulator from "./potato-simulator";
import PlantalertSimulator from "./plantalert-simulator";
import NightlightSimulator from "./nightlight-simulator";
import DiceSimulator from "./dice-simulator";
import ReflexSimulator from "./reflex-simulator";
import PianoSimulator from "./piano-simulator";
import FrostSimulator from "./frost-simulator";
import CounterSimulator from "./counter-simulator";
import IrrigationSimulator from "./irrigation-simulator";
import TroughSimulator from "./trough-simulator";
import CoopSimulator from "./coop-simulator";
import IncubatorSimulator from "./incubator-simulator";
import WeatherSimulator from "./weather-simulator";
import TankSimulator from "./tank-simulator";
import RoverSimulator from "./rover-simulator";
import LampSimulator from "./lamp-simulator";
import ProtoboardSimulator from "./protoboard-simulator";
import MultimeterSimulator from "./multimeter-simulator";
import DividerSimulator from "./divider-simulator";
import DhtSimulator from "./dht-simulator";
import SoilSimulator from "./soil-simulator";
import DistanceSimulator from "./distance-simulator";
import RelaySimulator from "./relay-simulator";
import ServoSimulator from "./servo-simulator";
import BuzzerSimulator from "./buzzer-simulator";
import SolarSimulator from "./solar-simulator";
import LoggerSimulator from "./logger-simulator";
import GreenhouseSimulator from "./greenhouse-simulator";
import SeriesSimulator from "./series-simulator";
import BlinkSimulator from "./blink-simulator";
import ButtonSimulator from "./button-simulator";
import CapacitorSimulator from "./capacitor-simulator";
import DiodeSimulator from "./diode-simulator";
import GatesSimulator from "./gates-simulator";
import McuSimulator from "./mcu-simulator";
import PwmSimulator from "./pwm-simulator";
import ResistorSimulator from "./resistor-simulator";
import SensorSimulator from "./sensor-simulator";
import SignalSimulator from "./signal-simulator";
import TrafficSimulator from "./traffic-simulator";
import TransistorSimulator from "./transistor-simulator";
import UnoExplorer from "./uno-explorer";
import type { SimProps } from "./sim-kit";
import Assembly from "./assembly";
import LangSwitch from "./lang-switch";
import { assemblyScenes } from "../lib/assembly";

type Sheet = "lessons" | "parts" | "settings" | null;
type Tab = "resumen" | "teoria" | "piezas" | "comprueba";

const SIMULATOR_SLUG = "voltaje-corriente-resistencia";
const ENERGY_FOCUS = ["atx", "eps", "vrm", "cpu"];

// Las etiquetas se traducen al mostrarlas.
const TABS: { id: Tab; label: string }[] = [
  { id: "resumen", label: "Resumen" },
  { id: "teoria", label: "Teoría" },
  { id: "piezas", label: "Piezas" },
  { id: "comprueba", label: "Comprueba" },
];

const highlightIcons: Record<HighlightIcon, ReactNode> = {
  chip: <ChipIcon />,
  bolt: <BoltIcon />,
  book: <BookIcon />,
  flame: <FlameIcon />,
  resistor: <ResistorIcon />,
  led: <LedIcon />,
  trace: <TraceIcon />,
};

const dateFormat = new Intl.DateTimeFormat("es-PE", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});
const timeFormat = new Intl.DateTimeFormat("es-PE", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

function Clock() {
  const now = useClock();
  return (
    <div className="ap-clock" aria-hidden>
      <span>
        {now ? dateFormat.format(now).replace(/\./g, "") : "-- --- ----"}
      </span>
      <span>{now ? timeFormat.format(now) : "--:--:--"}</span>
    </div>
  );
}

function ProgressCard({ moduleTitle }: { moduleTitle: string }) {
  const { completed } = useProgress();
  const { t } = useLang();
  const done = readyLessons.filter((lesson) =>
    completed.includes(lesson.slug),
  ).length;

  return (
    <div className="ap-progress-card">
      <BookIcon width={34} height={34} strokeWidth={1.6} />
      <div className="ap-progress-body">
        <span className="ap-progress-title">{moduleTitle}</span>
        <div className="ap-progress-row">
          <div
            className="ap-progress-track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={readyLessons.length}
            aria-valuenow={done}
            aria-label={t("Lecciones completadas")}
          >
            <div
              className="ap-progress-fill"
              style={{
                width: `max(12px, ${(done / readyLessons.length) * 100}%)`,
              }}
            />
          </div>
          <span className="ap-progress-count">
            {done}/{readyLessons.length}
          </span>
        </div>
      </div>
    </div>
  );
}

function LessonList({
  current,
  onNavigate,
}: {
  current: string;
  onNavigate?: () => void;
}) {
  const { completed } = useProgress();
  const { t, loc } = useLang();
  return (
    <div className="ap-lesson-groups">
      {loc(modules).map((module, moduleIndex) => (
        <div key={module.id}>
          {modules[moduleIndex - 1]?.level !== module.level && (
            <p className={`ap-group-level is-${module.level}`}>
              {t("Nivel {nombre}", {
                nombre: loc(levels).find((level) => level.id === module.level)!
                  .title,
              })}
            </p>
          )}
          <p className="ap-group-title">
            <span>{t("Módulo {n}", { n: moduleIndex + 1 })}</span>{" "}
            {module.title}
          </p>
          <ol className="ap-lesson-list">
            {module.lessons.map((lesson) => {
              const meta = lessons.find((item) => item.slug === lesson.slug)!;
              const done = completed.includes(lesson.slug);
              const className = `ap-lesson-row${done ? " is-done" : ""}${lesson.slug === current ? " is-current" : ""}${lesson.ready ? "" : " is-locked"}`;
              return (
                <li key={lesson.slug}>
                  <Link
                    href={`/aprende/leccion/${lesson.slug}`}
                    className={className}
                    onClick={onNavigate}
                  >
                    <span
                      className={`ap-lesson-badge${done ? " is-done" : ""}`}
                    >
                      {done ? (
                        <CheckIcon width={18} height={18} />
                      ) : lesson.ready ? (
                        lessonNumberLabel(meta.number)
                      ) : (
                        <LockIcon width={16} height={16} />
                      )}
                    </span>
                    <span className="ap-lesson-text">
                      <span className="ap-lesson-title">{lesson.title}</span>
                      <span className="ap-lesson-sub">
                        {lesson.ready
                          ? lesson.subtitle
                          : `${lesson.subtitle} · ${t("próximamente")}`}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </div>
  );
}

function SheetFrame({
  title,
  meta,
  onClose,
  children,
}: {
  title: string;
  meta?: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const { t } = useLang();
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="ap-sheet-layer">
      <button
        type="button"
        className="ap-sheet-scrim"
        aria-label={t("Cerrar")}
        onClick={onClose}
      />
      <section
        className="ap-sheet"
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <header className="ap-sheet-head">
          <h2>{title}</h2>
          {meta && <span className="ap-sheet-meta">{meta}</span>}
          <button
            type="button"
            className="ap-icon-button"
            onClick={onClose}
            aria-label={t("Cerrar")}
          >
            <CloseIcon />
          </button>
        </header>
        <div className="ap-sheet-body">{children}</div>
      </section>
    </div>
  );
}

// Trazos de circuito decorativos detrás del espacio de trabajo (solo en pantallas grandes).
function CircuitBackdrop() {
  return (
    <svg
      className="ap-backdrop"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <g className="ap-backdrop-lines">
        <path d="M120 150h620l40-40h260" />
        <path d="M100 210v120M100 210h40" />
        <path d="M1500 130h-110l-40 40h-60" />
        <path d="M1560 120v260l-30 30v140" />
        <path d="M80 380v260l30 30v120" />
        <path d="M1100 830h240l30 30h120" />
        <path d="M60 870h420" />
        <path d="M1480 700l40 40v140" />
        <path d="M700 60l70 70" />
      </g>
      <g className="ap-backdrop-nodes">
        <circle cx="1040" cy="110" r="6" />
        <circle cx="140" cy="210" r="5" />
        <circle cx="1270" cy="170" r="6" />
        <circle cx="1530" cy="550" r="6" />
        <circle cx="110" cy="790" r="6" />
        <circle cx="1490" cy="860" r="6" />
        <circle cx="480" cy="870" r="5" />
        <circle cx="1520" cy="880" r="6" />
      </g>
      <g className="ap-backdrop-pixels">
        <rect x="900" y="80" width="10" height="10" />
        <rect x="1040" y="70" width="10" height="10" />
        <rect x="1050" y="80" width="10" height="10" />
        <rect x="1030" y="90" width="10" height="10" />
        <rect x="1540" y="70" width="12" height="12" />
        <rect x="1556" y="86" width="12" height="12" />
        <rect x="1540" y="102" width="12" height="12" />
        <rect x="1556" y="930" width="12" height="12" />
        <rect x="1540" y="946" width="12" height="12" />
      </g>
    </svg>
  );
}

const FLAG_SIMULATORS: Partial<Record<Widget, ComponentType<SimProps>>> = {
  series: SeriesSimulator,
  power: PowerSimulator,
  resistor: ResistorSimulator,
  capacitor: CapacitorSimulator,
  diode: DiodeSimulator,
  transistor: TransistorSimulator,
  bits: SignalSimulator,
  gates: GatesSimulator,
  mcu: McuSimulator,
  uno: UnoExplorer,
  blink: BlinkSimulator,
  button: ButtonSimulator,
  sensor: SensorSimulator,
  pwm: PwmSimulator,
  traffic: TrafficSimulator,
  potato: PotatoSimulator,
  plantalert: PlantalertSimulator,
  nightlight: NightlightSimulator,
  dice: DiceSimulator,
  reflex: ReflexSimulator,
  piano: PianoSimulator,
  frost: FrostSimulator,
  counter: CounterSimulator,
  irrigation: IrrigationSimulator,
  trough: TroughSimulator,
  coop: CoopSimulator,
  incubator: IncubatorSimulator,
  weather: WeatherSimulator,
  tank: TankSimulator,
  rover: RoverSimulator,
  lamp: LampSimulator,
  protoboard: ProtoboardSimulator,
  multimeter: MultimeterSimulator,
  divider: DividerSimulator,
  dht: DhtSimulator,
  soil: SoilSimulator,
  distance: DistanceSimulator,
  relay: RelaySimulator,
  servo: ServoSimulator,
  buzzer: BuzzerSimulator,
  solar: SolarSimulator,
  logger: LoggerSimulator,
  greenhouse: GreenhouseSimulator,
};

function isSolved(
  challenge: Challenge,
  selected: string | null,
  reading: OhmReading,
  flags: string[],
) {
  if (challenge.kind === "part") return selected === challenge.target;
  if (challenge.kind === "flag") return flags.includes(challenge.flag);
  if (challenge.kind === "burn") return reading.burnt;
  if (reading.burnt) return false;
  if (challenge.max === 0) return reading.milliamps === 0;
  return (
    reading.milliamps >= challenge.min && reading.milliamps <= challenge.max
  );
}

export default function Workspace({
  slug,
  initialPart = null,
}: {
  slug: string;
  initialPart?: string | null;
}) {
  const { t, loc } = useLang();
  const lesson = loc(getLesson(slug)!);
  const next = loc(getNextLesson(slug));
  const allLessons = loc(readyLessons);
  const boardParts = loc(parts);
  const [selected, setSelected] = useState<string | null>(initialPart);
  const [sheet, setSheet] = useState<Sheet>(null);
  const [tab, setTab] = useState<Tab>("resumen");
  const [railOpen, setRailOpen] = useState(false);
  const [reading, setReading] = useState<OhmReading>(INITIAL_READING);
  const [flags, setFlags] = useState<string[]>([]);
  const [viewerId, setViewerId] = useState<string | null>(null);
  const viewerModel = loc(getModel(viewerId));
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [building, setBuilding] = useState(false);
  const buildScene = lesson.assembly
    ? loc(assemblyScenes[lesson.assembly])
    : undefined;
  const stripRef = useRef<HTMLDivElement>(null);
  const { completed, reset } = useProgress();

  const doneCount = readyLessons.filter((item) =>
    completed.includes(item.slug),
  ).length;
  const isBoard = lesson.widget === "board" || lesson.widget === "energy";
  const challenges = lesson.challenges ?? [];
  const challenge = challenges[challengeIndex];
  const solved = challenge
    ? isSolved(challenge, selected, reading, flags)
    : false;
  const allSolved =
    challengeIndex >= challenges.length && challenges.length > 0;
  const close = () => setSheet(null);

  const pickPart = (id: string) => {
    setSelected(id);
    close();
  };

  const toggleSheet = (value: Exclude<Sheet, null>) =>
    setSheet(sheet === value ? null : value);

  const navItems: {
    key: string;
    label: string;
    icon: ReactNode;
    active: boolean;
    href?: string;
    onClick?: () => void;
  }[] = [
    {
      key: "home",
      label: t("Inicio"),
      icon: <HomeIcon />,
      active: false,
      href: "/aprende",
    },
    {
      key: "lessons",
      label: t("Lecciones"),
      icon: <BookIcon />,
      active: sheet === "lessons",
      onClick: () => toggleSheet("lessons"),
    },
    {
      key: "parts",
      label: t("Piezas"),
      icon: <ChipIcon />,
      active: sheet === "parts",
      onClick: () => toggleSheet("parts"),
    },
    {
      key: "sim",
      label: t("Simular"),
      icon: <PlayIcon />,
      active: !sheet && slug === SIMULATOR_SLUG,
      href: `/aprende/leccion/${SIMULATOR_SLUG}`,
    },
    {
      key: "settings",
      label: t("Ajustes"),
      icon: <GearIcon />,
      active: sheet === "settings",
      onClick: () => toggleSheet("settings"),
    },
  ];

  const renderNavItem = (item: (typeof navItems)[number], className: string) =>
    item.href ? (
      <Link
        key={item.key}
        href={item.href}
        className={`${className}${item.active ? " is-active" : ""}`}
        aria-label={item.label}
      >
        {item.icon}
        <span>{item.label}</span>
      </Link>
    ) : (
      <button
        key={item.key}
        type="button"
        className={`${className}${item.active ? " is-active" : ""}`}
        onClick={item.onClick}
        aria-label={item.label}
        aria-expanded={item.active}
      >
        {item.icon}
        <span>{item.label}</span>
      </button>
    );

  const FlagSimulator = lesson.widget
    ? FLAG_SIMULATORS[lesson.widget]
    : undefined;
  let stage: ReactNode;
  if (!lesson.ready) {
    stage = (
      <div className="ap-stage ap-stage-soon">
        <LessonThumb thumb={lesson.thumb} image={lesson.image} />
        <p className="ap-eyebrow-strong">{t("Próximamente")}</p>
        <p>
          {t(
            "Esta lección todavía está en preparación. Mientras tanto, sigue con las que ya están disponibles.",
          )}
        </p>
        <Link href="/aprende" className="ap-button">
          {t("Volver al inicio")}
        </Link>
      </div>
    );
  } else if (lesson.widget === "ohm") {
    stage = <OhmSimulator onReading={setReading} />;
  } else if (FlagSimulator) {
    stage = <FlagSimulator onFlags={setFlags} />;
  } else {
    stage = (
      <IsoBoard
        selected={selected}
        onSelectedChange={setSelected}
        onView3D={setViewerId}
        defaultEnergy={lesson.widget === "energy"}
        focus={lesson.widget === "energy" ? ENERGY_FOCUS : undefined}
      />
    );
  }

  const mainLabel = isBoard
    ? t("Explorar la placa")
    : t("Probar en el simulador");
  if (building && buildScene)
    stage = (
      <Assembly
        scene={buildScene}
        doneLabel={mainLabel}
        onDone={() => setBuilding(false)}
      />
    );

  const partList = isBoard
    ? [...boardParts].sort((a, b) => {
        if (lesson.widget !== "energy") return 0;
        return (
          Number(ENERGY_FOCUS.includes(b.id)) -
          Number(ENERGY_FOCUS.includes(a.id))
        );
      })
    : [];

  return (
    <div className={`ap-app${railOpen ? " is-rail-open" : ""}`}>
      <CircuitBackdrop />

      <aside className="ap-rail" aria-label={t("Navegación del curso")}>
        <button
          type="button"
          className="ap-rail-toggle"
          onClick={() => setRailOpen(!railOpen)}
          aria-label={railOpen ? t("Contraer menú") : t("Expandir menú")}
          aria-expanded={railOpen}
        >
          {railOpen ? <ChevronLeftIcon /> : <ChevronRightIcon />}
        </button>
        <nav className="ap-rail-nav">
          {navItems.map((item) => renderNavItem(item, "ap-rail-item"))}
        </nav>
        <p className="ap-rail-credit">
          <span>{t("Diseñado por")}</span> Quipu Labs
        </p>
      </aside>

      <header className="ap-top">
        <Link
          href="/aprende"
          className="ap-brand"
          aria-label={t("Aprende electrónica, inicio")}
        >
          <BrandMark />
          <span className="ap-brand-text">
            <span className="ap-brand-title">{t("Aprende electrónica")}</span>
            <span className="ap-brand-tagline">
              {t("Explora · Entiende · Construye")}
            </span>
          </span>
        </Link>
        <LangSwitch className="ap-lang-top" />
        <div className="ap-status">
          <ProgressCard moduleTitle={lesson.moduleTitle} />
          <Clock />
        </div>
      </header>

      <main className="ap-stage-area">{stage}</main>

      <aside className="ap-panel" aria-label={t("Contenido de la lección")}>
        <section className="ap-panel-card">
          <div
            className="ap-tabs"
            role="tablist"
            aria-label={t("Secciones de la lección")}
          >
            {TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`ap-tab-${item.id}`}
                aria-selected={tab === item.id}
                aria-controls="ap-tabpanel"
                className={`ap-tab${tab === item.id ? " is-active" : ""}`}
                onClick={() => setTab(item.id)}
              >
                {t(item.label)}
              </button>
            ))}
          </div>

          <div
            className="ap-tabpanel"
            id="ap-tabpanel"
            role="tabpanel"
            aria-labelledby={`ap-tab-${tab}`}
          >
            {tab === "resumen" && (
              <>
                <p className="ap-eyebrow">
                  {t("Lección {n}", { n: lessonNumberLabel(lesson.number) })} ·{" "}
                  {lesson.moduleTitle}
                </p>
                <h1 className="ap-panel-title">{lesson.title}</h1>
                <p className="ap-panel-text">
                  {lesson.intro ??
                    `${lesson.subtitle}. ${t("Esta lección está en preparación.")}`}
                </p>
                {lesson.highlights && (
                  <ul className="ap-highlights">
                    {lesson.highlights.map((item) => (
                      <li key={item.text}>
                        <span className="ap-highlight-icon">
                          {highlightIcons[item.icon]}
                        </span>
                        {item.text}
                      </li>
                    ))}
                  </ul>
                )}
                {lesson.widgetHint && (
                  <p className="ap-hint">{lesson.widgetHint}</p>
                )}
                {buildScene?.final && !building && (
                  <figure className="ap-final">
                    <button
                      type="button"
                      onClick={() => {
                        setBuilding(true);
                        // En el celular el armado queda arriba del resumen: hay que subir a verlo.
                        document
                          .querySelector(".ap-stage-area")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      aria-label={t("Armar el circuito pieza por pieza")}
                    >
                      <img
                        src={buildScene.final}
                        alt={t("Así queda el circuito armado")}
                        loading="lazy"
                      />
                    </button>
                    <figcaption>
                      <b>{t("Así queda armado")}</b>{" "}
                      {buildScene.title}
                    </figcaption>
                  </figure>
                )}
                {buildScene && buildScene.pieces.length > 0 && (
                  <button
                    type="button"
                    className={`ap-button ap-button-small ap-build-toggle${building ? " ap-button-ghost" : ""}`}
                    onClick={() => setBuilding(!building)}
                  >
                    <CubeIcon width={18} height={18} />{" "}
                    {building
                      ? mainLabel
                      : isBoard
                        ? t("Armar la placa pieza por pieza")
                        : t("Armar el circuito pieza por pieza")}
                  </button>
                )}
              </>
            )}

            {tab === "teoria" &&
              (lesson.sections?.length ? (
                lesson.sections.map((section) => (
                  <section key={section.title} className="ap-theory">
                    <h2 className="ap-panel-subtitle">{section.title}</h2>
                    {section.body.map((paragraph) => (
                      <p key={paragraph} className="ap-panel-text">
                        {paragraph}
                      </p>
                    ))}
                  </section>
                ))
              ) : (
                <p className="ap-panel-text">
                  {t("La teoría de esta lección llegará pronto.")}
                </p>
              ))}

            {tab === "piezas" && (
              <ul className="ap-part-list">
                {isBoard &&
                  partList.map((part) => (
                    <li key={part.id}>
                      <button
                        type="button"
                        className={`ap-lesson-row${part.id === selected ? " is-current" : ""}`}
                        onClick={() => setSelected(part.id)}
                      >
                        <span className="ap-part-list-icon">
                          <CrosshairIcon width={18} height={18} />
                        </span>
                        <span className="ap-lesson-text">
                          <span className="ap-lesson-title">{part.name}</span>
                          <span className="ap-lesson-sub">{part.summary}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                {lesson.circuitParts?.map((part) => (
                  <li key={part.name}>
                    <div className="ap-lesson-row">
                      <span className="ap-part-list-icon">
                        <CrosshairIcon width={18} height={18} />
                      </span>
                      <span className="ap-lesson-text">
                        <span className="ap-lesson-title">{part.name}</span>
                        <span className="ap-lesson-sub">{part.summary}</span>
                      </span>
                      {part.model && (
                        <button
                          type="button"
                          className="ap-button ap-button-ghost ap-button-small ap-row-3d"
                          onClick={() => setViewerId(part.model!)}
                          aria-label={t("Ver en 3D: {nombre}", {
                            nombre: part.name,
                          })}
                        >
                          <CubeIcon width={16} height={16} /> 3D
                        </button>
                      )}
                    </div>
                  </li>
                ))}
                {!isBoard && !lesson.circuitParts && (
                  <p className="ap-panel-text">
                    {t("Las piezas de esta lección llegarán pronto.")}
                  </p>
                )}
              </ul>
            )}

            {tab === "comprueba" &&
              (lesson.quiz ? (
                <LessonQuiz
                  slug={lesson.slug}
                  questions={lesson.quiz}
                  next={
                    next && {
                      slug: next.slug,
                      title: next.title,
                      ready: next.ready,
                    }
                  }
                />
              ) : (
                <p className="ap-panel-text">
                  {t("Todavía no hay preguntas para esta lección.")}
                </p>
              ))}
          </div>
        </section>

        <section className="ap-try-card" aria-labelledby="ap-try-title">
          <header className="ap-try-head">
            <h2 id="ap-try-title">{t("Pruébalo tú")}</h2>
            {challenges.length > 0 && (
              <span className="ap-try-count">
                {Math.min(challengeIndex + 1, challenges.length)}/
                {challenges.length}
              </span>
            )}
            <button
              type="button"
              className="ap-icon-button ap-icon-button-boxed"
              onClick={() => {
                setChallengeIndex(0);
                setSelected(null);
              }}
              aria-label={t("Reiniciar retos")}
              disabled={challenges.length === 0}
            >
              <ResetIcon width={18} height={18} />
            </button>
          </header>

          {challenges.length === 0 ? (
            <p className="ap-try-text">
              {t("Los retos de esta lección llegarán pronto.")}
            </p>
          ) : allSolved ? (
            <div className="ap-try-body">
              <p className="ap-try-text">
                <b>{t("¡Retos completados!")}</b>{" "}
                {t(
                  "Ahora ve a la pestaña Comprueba y responde las preguntas para cerrar la lección.",
                )}
              </p>
              <button
                type="button"
                className="ap-button ap-button-small"
                onClick={() => setTab("comprueba")}
              >
                {t("Ir a Comprueba")}
              </button>
            </div>
          ) : (
            <div className="ap-try-body">
              <div className="ap-dots" aria-hidden>
                {challenges.map((_, i) => (
                  <span
                    key={i}
                    className={
                      i < challengeIndex || (i === challengeIndex && solved)
                        ? "is-done"
                        : i === challengeIndex
                          ? "is-current"
                          : ""
                    }
                  />
                ))}
              </div>
              <p className="ap-try-prompt">
                <TargetIcon width={20} height={20} />
                {challenge.prompt}
              </p>
              {solved ? (
                <div className="ap-try-solved" role="status">
                  <span>
                    <CheckIcon width={18} height={18} /> {t("¡Correcto!")}
                  </span>
                  <button
                    type="button"
                    className="ap-button ap-button-small"
                    onClick={() => {
                      setChallengeIndex(challengeIndex + 1);
                      if (challenge.kind === "part") setSelected(null);
                    }}
                  >
                    {challengeIndex + 1 < challenges.length
                      ? t("Siguiente reto")
                      : t("Terminar")}
                  </button>
                </div>
              ) : (
                <p className="ap-try-waiting">
                  {challenge.kind === "part"
                    ? t("Toca la pieza en la placa.")
                    : (challenge.kind === "flag" && challenge.hint) ||
                      t("Mueve los controles del simulador.")}
                </p>
              )}
            </div>
          )}
        </section>
      </aside>

      <section className="ap-strip" aria-labelledby="ap-strip-title">
        <h2 id="ap-strip-title" className="ap-strip-title">
          {t("Lecciones")}
        </h2>
        <div className="ap-strip-wrap">
          <button
            type="button"
            className="ap-strip-arrow is-prev"
            aria-label={t("Lecciones anteriores")}
            onClick={() =>
              stripRef.current?.scrollBy({ left: -320, behavior: "smooth" })
            }
          >
            <ChevronLeftIcon width={18} height={18} />
          </button>
          <div className="ap-strip-scroller" ref={stripRef}>
            {allLessons.map((item) => {
              const done = completed.includes(item.slug);
              return (
                <Link
                  key={item.slug}
                  href={`/aprende/leccion/${item.slug}`}
                  className={`ap-strip-card${item.slug === slug ? " is-current" : ""}${item.ready ? "" : " is-locked"}`}
                  aria-current={item.slug === slug ? "page" : undefined}
                >
                  <LessonThumb thumb={item.thumb} image={item.image} />
                  <span className="ap-strip-label">
                    {item.number}. {item.title}
                  </span>
                  <span className="ap-strip-state">
                    {done ? (
                      <CheckIcon width={18} height={18} />
                    ) : item.ready ? (
                      <ChevronRightIcon width={18} height={18} />
                    ) : (
                      <LockIcon width={16} height={16} />
                    )}
                  </span>
                </Link>
              );
            })}
          </div>
          <button
            type="button"
            className="ap-strip-arrow is-next"
            aria-label={t("Más lecciones")}
            onClick={() =>
              stripRef.current?.scrollBy({ left: 320, behavior: "smooth" })
            }
          >
            <ChevronRightIcon width={18} height={18} />
          </button>
        </div>
      </section>

      <nav className="ap-bottom-nav" aria-label={t("Navegación del curso")}>
        {navItems.map((item) => renderNavItem(item, "ap-nav-item"))}
      </nav>

      {viewerModel && (
        <PartViewer model={viewerModel} onClose={() => setViewerId(null)} />
      )}

      {sheet === "lessons" && (
        <SheetFrame
          title={t("Lecciones")}
          meta={t("{n}/{total} hechas", {
            n: doneCount,
            total: readyLessons.length,
          })}
          onClose={close}
        >
          <LessonList current={slug} onNavigate={close} />
        </SheetFrame>
      )}

      {sheet === "parts" && (
        <SheetFrame
          title={t("Piezas")}
          meta={t("{n} en 3D", { n: models.length })}
          onClose={close}
        >
          {loc(MODEL_GROUPS).map((group) => (
            <section key={group.id} className="ap-library-group">
              <h3 className="ap-eyebrow-strong">{group.title} · 3D</h3>
              <div className="ap-library">
                {loc(models)
                  .filter((model) => model.group === group.id)
                  .map((model) => (
                    <button
                      key={model.id}
                      type="button"
                      onClick={() => {
                        close();
                        setViewerId(model.id);
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={modelThumb(model.id)}
                        alt=""
                        width={480}
                        height={360}
                        loading="lazy"
                      />
                      <span>{model.name}</span>
                    </button>
                  ))}
              </div>
            </section>
          ))}
          <h3 className="ap-eyebrow-strong ap-library-title">
            {t("Ubícalas en la placa madre")}
          </h3>
          <ul className="ap-part-list">
            {boardParts.map((part) => {
              const content = (
                <>
                  <span className="ap-part-list-icon">
                    <CrosshairIcon width={18} height={18} />
                  </span>
                  <span className="ap-lesson-text">
                    <span className="ap-lesson-title">{part.name}</span>
                    <span className="ap-lesson-sub">{part.summary}</span>
                  </span>
                </>
              );
              return (
                <li key={part.id}>
                  {isBoard ? (
                    <button
                      type="button"
                      className="ap-lesson-row"
                      onClick={() => pickPart(part.id)}
                    >
                      {content}
                    </button>
                  ) : (
                    <Link
                      href={`/aprende/placa?pieza=${part.id}`}
                      className="ap-lesson-row"
                      onClick={close}
                    >
                      {content}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </SheetFrame>
      )}

      {sheet === "settings" && (
        <SheetFrame title={t("Ajustes")} onClose={close}>
          <div className="ap-settings">
            <p>{t("Idioma del curso: español o quechua chanka (Ayacucho).")}</p>
            <LangSwitch />
            <ProgressWhere />
            <button
              type="button"
              className="ap-button ap-button-ghost"
              onClick={() => {
                if (
                  window.confirm(
                    t("¿Borrar el progreso de todas las lecciones?"),
                  )
                )
                  reset();
              }}
            >
              {t("Reiniciar progreso")}
            </button>
          </div>
        </SheetFrame>
      )}
    </div>
  );
}

/** Dónde se guarda el progreso: en la cuenta o solo en este navegador. */
function ProgressWhere() {
  const { t } = useLang();
  const { enabled, user, perfil } = useAccount();
  if (user)
    return (
      <p>
        {t("Tu progreso se guarda en tu cuenta ({apodo}).", { apodo: perfil?.apodo ?? "…" })}{" "}
        <Link href="/aprende/cuenta">{t("Mi cuenta")}</Link>
      </p>
    );
  return (
    <p>
      {t("Tu progreso se guarda solo en este navegador. Si cambias de dispositivo, empezarás de cero.")}
      {enabled && (
        <>
          {" "}
          <Link href="/aprende/cuenta">{t("Crea una cuenta o entra para guardarlo.")}</Link>
        </>
      )}
    </p>
  );
}
