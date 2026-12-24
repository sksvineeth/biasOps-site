import React, { useEffect, useMemo, useState } from "react";
import { ChevronRight, Github, Menu, Moon, Sun, X } from "lucide-react";

const GITHUB_URL = "https://github.com/sksvineeth/biasops-policy-marketplace";
const SIGN_IN_URL = "https://app.biasops.ai/sign-in";
const CONTACT_URL = "/contact.html";

/* ─── Pixel wordmark (6×5 bitmap with tall cells, drawn solid or as a dot matrix) ─── */
const GLYPHS = {
  B: ["111110", "110011", "111110", "110011", "111110"],
  I: ["111111", "001100", "001100", "001100", "111111"],
  A: ["011110", "110011", "111111", "110011", "110011"],
  S: ["011111", "110000", "011110", "000011", "111110"],
  O: ["011110", "110011", "110011", "110011", "011110"],
  P: ["111110", "110011", "111110", "110000", "110000"],
};
const WORD = "BIASOPS";
const CELL_H = 1.5;
const WORD_W = WORD.length * 7 - 1;
const WORD_H = 5 * CELL_H;

const CELLS = [];
WORD.split("").forEach((ch, li) => {
  GLYPHS[ch].forEach((row, y) => {
    row.split("").forEach((bit, x) => {
      if (bit === "1") CELLS.push({ x: li * 7 + x, y });
    });
  });
});

function PixelWordmark({ className }) {
  return (
    <svg className={className} viewBox={`0 0 ${WORD_W} ${WORD_H}`} role="img" aria-label="BiasOps" shapeRendering="crispEdges">
      {CELLS.map((c, i) => (
        <rect key={i} x={c.x} y={c.y * CELL_H} width="1.03" height={CELL_H + 0.03} fill="currentColor" />
      ))}
    </svg>
  );
}

function DotWordmark() {
  const dots = useMemo(() => {
    const out = [];
    CELLS.forEach((c, i) => {
      for (let dy = 0; dy < 3; dy++) {
        for (let dx = 0; dx < 2; dx++) {
          const n = ((i * 6 + dy * 2 + dx + 1) * 2654435761) % 4294967296;
          out.push({
            x: c.x * 2 + dx,
            y: c.y * 3 + dy,
            lit: n % 13 === 0,
            delay: (n % 6000) / 1000,
          });
        }
      }
    });
    return out;
  }, []);
  return (
    <svg className="dotmark" viewBox={`0 0 ${WORD_W * 2} 15`} role="img" aria-label="BiasOps">
      {dots.map((d, i) => (
        <rect
          key={i}
          x={d.x + 0.12}
          y={d.y + 0.12}
          width="0.76"
          height="0.76"
          className={d.lit ? "dot dot-lit" : "dot"}
          style={d.lit ? { animationDelay: `${d.delay}s` } : undefined}
        />
      ))}
    </svg>
  );
}

function Mark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="mark">
      <rect width="40" height="40" fill="currentColor" />
      <g className="mark-ink" shapeRendering="crispEdges">
        <rect x="18" y="8" width="4" height="4" />
        <rect x="8" y="13" width="24" height="3" />
        <rect x="18" y="16" width="4" height="14" />
        <rect x="8" y="18" width="3" height="5" />
        <rect x="29" y="18" width="3" height="5" />
        <rect x="6" y="23" width="7" height="3" />
        <rect x="27" y="23" width="7" height="3" />
        <rect x="13" y="30" width="14" height="3" />
      </g>
    </svg>
  );
}

function Btn({ href, kind = "dark", children, external, icon }) {
  return (
    <a
      className={`btn btn-${kind}`}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {icon}
      <span>{children}</span>
      <ChevronRight size={15} strokeWidth={2.5} aria-hidden="true" />
    </a>
  );
}

/* ─── Hero collage cards ─── */
function YamlCard() {
  return (
    <div className="hc hc-yaml float-a" aria-hidden="true">
      <div><span className="y-k">threshold:</span> 0.80</div>
      <div><span className="y-k">metric:</span> <span className="y-s">"adverse_impact_ratio"</span></div>
      <div><span className="y-k">severity:</span> <span className="y-s">"critical"</span><span className="caret" /></div>
    </div>
  );
}

function ChecksCard() {
  const checks = [
    ["ECOA adverse impact ≥ 0.80", "pass"],
    ["HMDA denial disparity ≤ 1.50", "fail"],
    ["CFPB proxy detection < 0.10", "pass"],
    ["SR 11-7 explainability ≥ 0.90", "pass"],
  ];
  return (
    <div className="hc hc-checks float-b" aria-hidden="true">
      <div className="hc-top">
        <span>lending-v3.pkl</span>
        <span className="pill">Deploy</span>
      </div>
      {checks.map(([name, status], i) => (
        <div className="check" key={name} style={{ animationDelay: `${0.4 + i * 0.25}s` }}>
          <span className={`tick tick-${status}`}>{status === "pass" ? "✓" : "✕"}</span>
          <span>{name}</span>
        </div>
      ))}
    </div>
  );
}

function HeatmapCard() {
  const rows = ["Race", "Sex", "Age", "Origin", "Disability", "ZIP proxy", "Marital", "Religion"];
  const cols = 12;
  const tone = (r, c) => {
    const n = ((r * 31 + c * 17 + r * c * 7) % 10) / 10;
    const score = Math.min(1, c / cols + n * 0.55);
    if (score > 0.85) return "h4";
    if (score > 0.65) return "h3";
    if (score > 0.45) return "h2";
    if (score > 0.3) return "h1";
    return "h0";
  };
  return (
    <div className="hc hc-heat float-c" aria-hidden="true">
      <div className="hc-title">Fairness by group</div>
      <div className="hc-sub">8 protected attributes · 12 model versions</div>
      <div className="heat">
        {rows.map((label, r) => (
          <React.Fragment key={label}>
            <span className="heat-label">{label}</span>
            {Array.from({ length: cols }).map((_, c) => (
              <i key={c} className={tone(r, c)} />
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function ChartCard() {
  const pts = [0.58, 0.62, 0.66, 0.69, 0.71, 0.76, 0.79, 0.83, 0.82, 0.87, 0.89, 0.91];
  const x = (i) => 22 + i * 20;
  const y = (v) => 108 - (v - 0.5) * 180;
  const line = pts.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join(" ");
  return (
    <div className="hc hc-chart float-d" aria-hidden="true">
      <div className="hc-title">Adverse impact ratio</div>
      <div className="chart-num">0.91 <span>↗ passing</span></div>
      <svg viewBox="0 0 264 120">
        <line x1="14" x2="256" y1={y(0.8)} y2={y(0.8)} className="thr" />
        <text x="256" y={y(0.8) - 5} textAnchor="end" className="thr-t">threshold 0.80</text>
        <path d={`${line} L${x(11)},116 L${x(0)},116 Z`} className="area" />
        <path d={line} className="ln" />
        {pts.map((v, i) => (
          <circle key={i} cx={x(i)} cy={y(v)} r="2.2" className="pt" />
        ))}
      </svg>
    </div>
  );
}

function ReportCard() {
  return (
    <div className="hc hc-report float-b" aria-hidden="true">
      <div className="rep-page">
        <div className="rep-h">Audit report</div>
        <div className="rep-meta">Fair lending · Q4</div>
        {Array.from({ length: 13 }).map((_, i) => (
          <span key={i} className="rep-line" style={{ width: `${62 + ((i * 37) % 38)}%` }} />
        ))}
      </div>
      <div className="rep-cover">
        <span>BiasOps</span>
        <strong>Evidence<br />for every<br />prediction</strong>
      </div>
    </div>
  );
}

function SealCard() {
  return (
    <svg className="hc hc-seal float-c" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <path id="seal-arc" d="M100,100 m-66,0 a66,66 0 1,1 132,0 a66,66 0 1,1 -132,0" />
      </defs>
      <circle cx="100" cy="100" r="96" className="seal-rim" />
      <circle cx="100" cy="100" r="86" className="seal-body" />
      <circle cx="100" cy="100" r="48" className="seal-ring" />
      <text className="seal-text">
        <textPath href="#seal-arc" startOffset="0" textLength="408">POLICY AS CODE ✦ AUDIT READY ✦ EVERY PREDICTION ✦</textPath>
      </text>
      <g className="seal-ink" transform="translate(70 70) scale(1.5)" shapeRendering="crispEdges">
        <rect x="18" y="8" width="4" height="4" />
        <rect x="8" y="13" width="24" height="3" />
        <rect x="18" y="16" width="4" height="14" />
        <rect x="8" y="18" width="3" height="5" />
        <rect x="29" y="18" width="3" height="5" />
        <rect x="6" y="23" width="7" height="3" />
        <rect x="27" y="23" width="7" height="3" />
        <rect x="13" y="30" width="14" height="3" />
      </g>
    </svg>
  );
}

/* ─── Content ─── */
const NAV = [
  { text: "Product", href: "#product" },
  { text: "Policy packs", href: "#packs" },
  { text: "Fair lending", href: "/fair-lending.html" },
  { text: "LLM observability", href: "/llm-observability.html" },
  { text: "GitHub", href: GITHUB_URL, external: true },
  { text: "Sign in", href: SIGN_IN_URL, external: true },
];

const PRODUCTS = [
  { name: "Policy Engine", kind: "Policy as code", tag: "YAML · Git", desc: "Define compliance rules as versioned code that ships with your models.", href: GITHUB_URL, external: true, action: "Policies" },
  { name: "Data Compliance", kind: "Pre-training", tag: "Before training", desc: "Fairness checks on your data before your model trains.", href: "/fair-lending.html", action: "Details" },
  { name: "Model Compliance", kind: "Runtime", tag: "Every prediction", desc: "Real-time bias detection across protected groups.", href: "/fair-lending.html", action: "Details" },
  { name: "LLM Compliance", kind: "Observability", tag: "Six layers", desc: "Regulatory observability for LLM systems.", href: "/llm-observability.html", action: "Details" },
  { name: "Agent Governance", kind: "Agents", tag: "Decision chains", desc: "Govern multi-step AI agent chains and log every action.", href: CONTACT_URL, action: "Talk to us" },
  { name: "Audit & Reporting", kind: "Evidence", tag: "Auto-generated", desc: "Proof for regulators, generated from your pipeline.", href: CONTACT_URL, action: "Talk to us" },
];

const PACKS = [
  { title: "Fair Lending Compliance", meta: "ECOA · HMDA · CFPB", art: "lending", big: "23", small: "bias checks", href: "/fair-lending.html" },
  { title: "Hiring Bias Detection", meta: "NYC LL144 · EEOC", art: "hiring", big: "LL144", small: "hiring audits" },
  { title: "EU AI Act Starter", meta: "EU AI Act · ISO 42001", art: "euai", big: "EU", small: "high-risk systems" },
];

const STATS = [
  ["10+", "policy packs"],
  ["23", "bias checks"],
  ["5", "federal regulations"],
  ["< 4 min", "code to audit report"],
];

const FOOTER = [
  { title: "Product", links: [
    { text: "Policy Engine", href: "#product" },
    { text: "Model Compliance", href: "#product" },
    { text: "LLM Compliance", href: "/llm-observability.html" },
    { text: "Policy packs", href: "#packs" },
  ] },
  { title: "Use cases", links: [
    { text: "Fair lending", href: "/fair-lending.html" },
    { text: "LLM observability", href: "/llm-observability.html" },
  ] },
  { title: "Resources", links: [
    { text: "Blog", href: "/blogs.html" },
    { text: "Why we build", href: "/why-we-build.html" },
    { text: "GitHub", href: GITHUB_URL, external: true },
  ] },
  { title: "Company", links: [
    { text: "Contact", href: CONTACT_URL },
    { text: "LinkedIn", href: "https://www.linkedin.com/company/biasops", external: true },
    { text: "Sign in", href: SIGN_IN_URL, external: true },
  ] },
];

function PackArt({ art, big, small }) {
  return (
    <div className={`art art-${art}`} aria-hidden="true">
      <span className="art-brand">BiasOps</span>
      <span className="art-shape" />
      <div className="art-copy">
        <strong>{big}</strong>
        <span>{small}</span>
      </div>
    </div>
  );
}

function ScanStrip() {
  return (
    <div className="scan" aria-hidden="true">
      <div className="scan-row">
        {Array.from({ length: 28 }).map((_, i) => (
          <i key={i} className={i === 17 ? "bad" : ""} style={{ animationDelay: `${i * 0.12}s` }} />
        ))}
      </div>
      <div className="scan-base" />
    </div>
  );
}

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="mono">{now.toISOString().slice(11, 19)}</span>;
}

function getInitialTheme() {
  try {
    return window.localStorage.getItem("biasops-theme") === "dark" ? "dark" : "light";
  } catch (e) {
    return "light";
  }
}

export default function BiasOpsLanding() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem("biasops-theme", theme);
    } catch (e) {
      /* storage unavailable */
    }
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="shell">
      {/* ══════ SIDEBAR ══════ */}
      <aside className={`side${menuOpen ? " side-open" : ""}`}>
        <div className="side-head">
          <a href="#top" className="side-logo" aria-label="BiasOps home" onClick={closeMenu}>
            <PixelWordmark className="wordmark" />
          </a>
          <div className="side-tools">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              type="button"
              className="icon-btn menu-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <nav className="side-nav">
          {NAV.map((l) => (
            <a
              key={l.text}
              href={l.href}
              onClick={closeMenu}
              target={l.external ? "_blank" : undefined}
              rel={l.external ? "noopener noreferrer" : undefined}
            >
              {l.text}
            </a>
          ))}
          <Btn href={CONTACT_URL} kind="light">Book a demo</Btn>
        </nav>
      </aside>

      <main className="main" id="top">
        {/* ══════ HERO ══════ */}
        <section className="hero">
          <div className="collage">
            <YamlCard />
            <ChecksCard />
            <HeatmapCard />
            <ChartCard />
            <ReportCard />
            <SealCard />
          </div>
          <div className="hero-copy">
            <a className="eyebrow" href="/fair-lending.html">
              <span className="live" />
              EU AI Act &amp; NYC LL144 ready
              <ChevronRight size={16} strokeWidth={2.5} aria-hidden="true" />
            </a>
            <h1>Deploy models you can defend</h1>
            <p>
              BiasOps embeds compliance policies directly into your ML pipelines, so regulated
              industries can adopt AI at scale without bolting on governance afterwards.
            </p>
            <div className="btn-row">
              <Btn href={CONTACT_URL}>Book a demo</Btn>
              <Btn href={GITHUB_URL} kind="ghost" external icon={<Github size={15} aria-hidden="true" />}>
                View on GitHub
              </Btn>
            </div>
          </div>
        </section>

        {/* ══════ STATEMENT ══════ */}
        <section className="split">
          <div>
            <h2>Compliance that runs with every prediction</h2>
            <Btn href={CONTACT_URL}>Book a demo</Btn>
          </div>
          <div>
            <p>
              Every prediction is checked against your policy thresholds in real time, across
              protected groups like race, gender, and age. Not a quarterly audit. Policies live
              in your repo as YAML, and the audit trail writes itself.
            </p>
            <dl className="stats">
              {STATS.map(([value, label]) => (
                <div key={label}>
                  <dt>{value}</dt>
                  <dd>{label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ══════ PRODUCT TABLE ══════ */}
        <section id="product" className="block">
          <div className="block-head">
            <h2>
              One platform,
              <br />
              every layer of compliance
            </h2>
            <a className="head-link" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              <Github size={20} aria-hidden="true" />
              View on GitHub
              <ChevronRight size={16} strokeWidth={2.5} aria-hidden="true" />
            </a>
          </div>
          <div className="ptable" role="table" aria-label="BiasOps products">
            <div className="tr th" role="row">
              <span role="columnheader">Product</span>
              <span role="columnheader">What it does</span>
              <span role="columnheader">Actions</span>
            </div>
            {PRODUCTS.map((p) => (
              <div className="tr" role="row" key={p.name}>
                <div role="rowheader">
                  <div className="p-name">{p.name}</div>
                  <div className="p-kind">{p.kind}</div>
                </div>
                <div role="cell">
                  <span className="tag">{p.tag}</span>
                  <p>{p.desc}</p>
                </div>
                <div role="cell">
                  <Btn href={p.href} kind="ghost" external={p.external}>{p.action}</Btn>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ══════ POLICY PACKS ══════ */}
        <section id="packs" className="block">
          <div className="block-head">
            <h3>Policy packs</h3>
            <a className="head-link" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              Browse the marketplace
              <ChevronRight size={16} strokeWidth={2.5} aria-hidden="true" />
            </a>
          </div>
          <div className="packs">
            {PACKS.map((p) => {
              const Tag = p.href ? "a" : "div";
              return (
                <Tag className="pack" key={p.title} href={p.href}>
                  <PackArt art={p.art} big={p.big} small={p.small} />
                  <h4>{p.title}</h4>
                  <span>{p.meta}</span>
                </Tag>
              );
            })}
          </div>

          {/* ══════ CTA ══════ */}
          <div className="cta" id="cta">
            <div className="cta-inner">
              <ScanStrip />
              <h2>Compliance is not a patch. It is the architecture.</h2>
              <p>Policies in your pipeline. Every prediction enforced. Audit trails generated automatically.</p>
              <Btn href={CONTACT_URL}>Book a demo</Btn>
              <code>$ biasops init --template fair-lending</code>
            </div>
          </div>
        </section>

        {/* ══════ FOOTER ══════ */}
        <footer className="foot">
          <div className="foot-top">
            <a href="#top" aria-label="Back to top"><Mark /></a>
            <div className="foot-cols">
              {FOOTER.map((col) => (
                <nav key={col.title} aria-label={col.title}>
                  <p>{col.title}</p>
                  {col.links.map((l) => (
                    <a
                      key={l.text}
                      href={l.href}
                      target={l.external ? "_blank" : undefined}
                      rel={l.external ? "noopener noreferrer" : undefined}
                    >
                      {l.text}
                    </a>
                  ))}
                </nav>
              ))}
            </div>
          </div>
          <DotWordmark />
          <div className="foot-base">
            <a href="mailto:Vineeth@biasops.ai">Vineeth@biasops.ai</a>
            <span><Clock /> UTC</span>
            <span>© 2026 BiasOps · Apache 2.0 Licensed</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
