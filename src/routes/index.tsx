import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LiquidField, type FieldMode } from "@/components/liquid-field";

export const Route = createFileRoute("/")({ component: Home });

type Work = {
  name: string;
  href: string;
  note: string;
  field: FieldMode;
};

const FINISHED: Work[] = [
  { name: "Beat Mob", href: "https://beat-mob-store-ruby.vercel.app/", note: "Beats for lease", field: "fluid" },
  { name: "reTUNE[432]", href: "https://czs0pi-se.myshopify.com", note: "440 to 432 Hz retune", field: "fluid" },
  { name: "Lacquer", href: "https://myaiplug.github.io/coproducer-web/index.html", note: "Mix desk and journal", field: "fluid" },
  { name: "CoProducer PRO", href: "https://myaiplug.github.io/coproducer-web/index.html", note: "LUFS, repair, reports", field: "fluid" },
  { name: "Liminal StemSplit", href: "https://github.com/myaiplug/liminal-stemsplit", note: "Local stem separation", field: "synthesis" },
  { name: "ScrewAI", href: "https://myaiplug.github.io/ScrewAI-App/", note: "Chopped and screwed library", field: "synthesis" },
  { name: "HalfScrew", href: "https://myaiplug.github.io/halfscrew/", note: "Slow-motion Web Audio", field: "fluid" },
  { name: "AI Creator Toolkit", href: "https://czs0pi-se.myshopify.com", note: "Local AI automations", field: "synthesis" },
  { name: "WaveTrim", href: "https://github.com/myaiplug/wavetrim", note: "Waveform trimmer", field: "fluid" },
  { name: "FanTune", href: "https://github.com/myaiplug/fantune-skin", note: "Spectral fan modulator", field: "domain" },
  { name: "Harmonic Reality Warp", href: "https://github.com/myaiplug/ssd-browser-vst", note: "Browser space recipes", field: "domain" },
  { name: "NEXUS-AV", href: "https://github.com/myaiplug/nexus-av", note: "Client-side chain designer", field: "domain" },
  { name: "NoDAW 5-in-1", href: "https://github.com/myaiplug/nodaw", note: "Convert, trim, FX, A/B", field: "domain" },
  { name: "NoDAW Labs Hub", href: "https://nodaw-labs-hub.vercel.app/", note: "Live directory", field: "domain" },
  { name: "NoDAW Shop", href: "https://czs0pi-se.myshopify.com", note: "One-time product checkout", field: "domain" },
];

const MINDS: { id: FieldMode; label: string; line: string }[] = [
  {
    id: "fluid",
    label: "Fluid",
    line: "How fast a new pattern yields. Untested until a timed battery exists. The field bends like a waveform.",
  },
  {
    id: "synthesis",
    label: "Synthesis",
    line: "Audio, interface, and AI pulled into one instrument. The field becomes a particle lattice.",
  },
  {
    id: "domain",
    label: "Domain",
    line: "Loudness, stems, local tools. Deep craft. The field locks into crystal.",
  },
];

function Home() {
  const [mind, setMind] = useState<FieldMode>("synthesis");
  const [path, setPath] = useState<"fifty" | "five">("five");
  const [hover, setHover] = useState<FieldMode | null>(null);
  const field = hover ?? mind;

  return (
    <>
      <LiquidField mode={field} />
      <div className="grain" />
      <div className="veil" />
      <main className="stage">
        <section className="hero">
          <header className="rail">
            <a href="#works">BZ / JUTZ</a>
            <p className="hidden md:block">Louisville</p>
            <a href="#fork">The fork</a>
          </header>
          <div>
            <p className="kicker enter">Independent creative technologist</p>
            <h1 className="display enter d1">
              <em>Creative</em>
              <span>TECHNOLOGIST.</span>
            </h1>
            <p className="lede enter d2">
              A willingness to experiment with emerging technology. That combination can be commercially valuable. The threat is staying a perpetual inventor.
            </p>
            <p className="kicker enter d3" style={{ marginTop: "1.75rem" }}>
              Audio / AI / Software
            </p>
          </div>
        </section>

        <section className="section" id="minds">
          <p className="kicker">Where the mind sits</p>
          <h2 className="display" style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", marginTop: "0.6rem" }}>
            <em>Three abilities.</em>
            <span style={{ fontSize: "0.46em" }}>Not a score.</span>
          </h2>
          <div className="mind-grid">
            {MINDS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={mind === item.id ? "mind is-on" : "mind"}
                onClick={() => setMind(item.id)}
                onMouseEnter={() => setHover(item.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(item.id)}
                onBlur={() => setHover(null)}
              >
                <strong>{item.label}</strong>
                <span>{item.line}</span>
              </button>
            ))}
          </div>
          <p className="note">
            A 25-question battery was proposed to test a 120 to 130 hypothesis. It was not given. No number is claimed.
          </p>
        </section>

        <section className="section" id="fork">
          <p className="kicker">The fork</p>
          <h2 className="display" style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", marginTop: "0.6rem" }}>
            <em>Already shipped.</em>
            <span style={{ fontSize: "0.42em" }}>Next is discipline.</span>
          </h2>
          <p className="lede">
            The catalog is long. The note was not an inventory. It was a warning about the next three years: keep spawning tools, or put the finished ones through finish, validate, position, and sell.
          </p>
          <div className="fork-switch">
            <button type="button" className={path === "fifty" ? "pill is-warn" : "pill"} onClick={() => setPath("fifty")}>
              Fifty more
            </button>
            <button type="button" className={path === "five" ? "pill is-aqua" : "pill"} onClick={() => setPath("five")}>
              Five to sell
            </button>
          </div>
          {path === "fifty" ? (
            <div>
              <p className="lede">Volume without a sales motion. The shelf is not empty. It just keeps growing sideways.</p>
              <div className="spark-field" aria-hidden="true">
                {Array.from({ length: 50 }, (_, i) => (
                  <span key={i} className="spark" style={{ opacity: 0.12 + (i % 6) * 0.08 }} />
                ))}
              </div>
            </div>
          ) : (
            <ol className="steps">
              {["Finish", "Validate", "Position", "Sell", "Keep"].map((step, i) => (
                <li key={step} className="step">
                  <b>0{i + 1}</b>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          )}
          <p className="note">The second outcome is considerably more valuable.</p>
        </section>

        <section className="section-wide" id="works">
          <p className="kicker">Finished work</p>
          <h2 className="display" style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", marginTop: "0.6rem" }}>
            <em>On the record.</em>
          </h2>
          <div className="works">
            {FINISHED.map((item, index) => (
              <a
                key={item.name}
                className="work"
                href={item.href}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => setHover(item.field)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(item.field)}
                onBlur={() => setHover(null)}
              >
                <i>{String(index + 1).padStart(2, "0")}</i>
                <strong>{item.name}</strong>
                <em>{item.note}</em>
              </a>
            ))}
          </div>
        </section>

        <p className="colophon">Reading of an outside assessment. Not a clinical result. Louisville.</p>
      </main>
    </>
  );
}
