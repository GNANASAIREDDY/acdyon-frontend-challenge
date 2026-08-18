import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowRight, BarChart3, BrainCircuit, Check, Database, Menu, Play, Sparkles, X } from "lucide-react";
import "./styles.css";

const metrics = [
  { label: "Revenue", value: "$284.3K", change: "+18.4%" },
  { label: "Orders", value: "8,492", change: "+12.8%" },
  { label: "Customers", value: "24.8K", change: "+9.2%" },
];

const features = [
  {
    icon: BarChart3,
    title: "Clear analytics",
    text: "See the metrics that matter without digging through spreadsheets."
  },
  {
    icon: BrainCircuit,
    title: "AI insights",
    text: "Surface patterns and opportunities from the data you already have."
  },
  {
    icon: Database,
    title: "One data layer",
    text: "Bring business information together in a workspace built for decisions."
  }
];

function DashboardPreview() {
  const [active, setActive] = useState("Revenue");
  const points = active === "Revenue"
    ? "0,142 42,131 84,137 126,111 168,119 210,91 252,100 294,68 336,78 378,49 420,58"
    : "0,130 42,122 84,126 126,104 168,111 210,83 252,94 294,73 336,80 378,61 420,68";

  return (
    <div className="dashboard-wrap">
      <div className="dashboard-glow" />
      <div className="dashboard">
        <div className="dash-top">
          <div>
            <span className="eyebrow">Overview</span>
            <h3>Business performance</h3>
          </div>
          <div className="period">Last 30 days <span>⌄</span></div>
        </div>

        <div className="metric-grid">
          {metrics.map((m) => (
            <div className="metric" key={m.label}>
              <span>{m.label}</span>
              <strong>{m.value}</strong>
              <small><span className="up">↗</span> {m.change}</small>
            </div>
          ))}
        </div>

        <div className="chart-card">
          <div className="chart-head">
            <div>
              <span className="chart-label">{active}</span>
              <strong>{active === "Revenue" ? "$284,320" : "8,492"}</strong>
            </div>
            <div className="tabs">
              <button className={active === "Revenue" ? "active" : ""} onClick={() => setActive("Revenue")}>Revenue</button>
              <button className={active === "Orders" ? "active" : ""} onClick={() => setActive("Orders")}>Orders</button>
            </div>
          </div>
          <svg viewBox="0 0 420 170" className="chart" role="img" aria-label={`${active} trend chart`}>
            <defs>
              <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="currentColor" stopOpacity=".22" />
                <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={`M ${points} L420,170 L0,170 Z`} fill="url(#area)" className="chart-area" />
            <polyline points={points} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="chart-line" />
          </svg>
          <div className="chart-axis"><span>01 Aug</span><span>08 Aug</span><span>15 Aug</span><span>22 Aug</span><span>30 Aug</span></div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 120);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="app">
      <header className={visible ? "nav scrolled" : "nav"}>
        <div className="nav-inner">
          <button className="brand" onClick={() => scrollTo("top")} aria-label="DataFlow home">
            <span className="brand-mark"><Sparkles size={17} /></span>
            DataFlow<span className="brand-ai">AI</span>
          </button>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            <button onClick={() => scrollTo("product")}>Product</button>
            <button onClick={() => scrollTo("features")}>Features</button>
            <button onClick={() => scrollTo("how")}>How it works</button>
          </nav>

          <div className="nav-actions">
            <button className="login" onClick={() => scrollTo("cta")}>Sign in</button>
            <button className="nav-cta" onClick={() => scrollTo("cta")}>Get started <ArrowRight size={15} /></button>
          </div>

          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero section">
          <div className="hero-grid" />
          <div className="hero-content">
            <div className="pill"><span className="pulse" /> Analytics, without the busywork</div>
            <h1>Turn data into <em>better decisions.</em></h1>
            <p>DataFlow AI brings your business metrics into one clear workspace—so you can understand what changed, why it matters, and what to do next.</p>
            <div className="hero-actions">
              <button className="primary" onClick={() => scrollTo("cta")}>Start analyzing <ArrowRight size={17} /></button>
              <button className="secondary" onClick={() => scrollTo("product")}><Play size={15} /> See the product</button>
            </div>
            <div className="trust-note"><Check size={15} /> Demo workspace — no sign-up required</div>
          </div>
          <DashboardPreview />
        </section>

        <section className="section product-section" id="product">
          <div className="section-heading">
            <span className="section-kicker">THE WORKSPACE</span>
            <h2>Everything important.<br /><span>Nothing in the way.</span></h2>
            <p>A focused analytics workspace designed to help teams move from numbers to action.</p>
          </div>
          <div className="feature-stage">
            <div className="mini-card card-one"><span>AI insight</span><strong>Revenue is accelerating</strong><small>Top driver: repeat purchases</small></div>
            <div className="mini-card card-two"><span>Weekly goal</span><strong>82%</strong><div className="progress"><i /></div></div>
            <div className="product-window"><DashboardPreview /></div>
          </div>
        </section>

        <section className="section features-section" id="features">
          <div className="section-heading compact">
            <span className="section-kicker">BUILT FOR CLARITY</span>
            <h2>The signal, not the noise.</h2>
          </div>
          <div className="feature-grid">
            {features.map(({ icon: Icon, title, text }) => (
              <article className="feature-card" key={title}>
                <div className="feature-icon"><Icon size={20} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="learn">Explore <ArrowRight size={14} /></span>
              </article>
            ))}
          </div>
        </section>

        <section className="section how-section" id="how">
          <div className="how-copy">
            <span className="section-kicker">HOW IT WORKS</span>
            <h2>From raw data to a clear next step.</h2>
            <p>Connect your source, choose the metrics you care about, and let the workspace turn complexity into a story your team can act on.</p>
          </div>
          <div className="steps">
            {["Connect your data", "Understand the story", "Act with confidence"].map((s, i) => (
              <div className="step" key={s}>
                <span>0{i + 1}</span><div><h3>{s}</h3><p>{["Bring your business information into one workspace.", "Explore trends, changes and AI-generated observations.", "Share the signal and make the next decision faster."][i]}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className="cta-section" id="cta">
          <div className="cta-inner">
            <span className="section-kicker">READY WHEN YOU ARE</span>
            <h2>Your data is already<br /><em>telling a story.</em></h2>
            <p>Build the habit of making decisions from the signal—not the spreadsheet.</p>
            <button className="primary" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Explore DataFlow <ArrowRight size={17} /></button>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-inner">
          <button className="brand" onClick={() => scrollTo("top")}><span className="brand-mark"><Sparkles size={15} /></span>DataFlow<span className="brand-ai">AI</span></button>
          <span>Demo concept · Built for Acdyon Technologies challenge</span>
          <span>© 2026 DataFlow AI</span>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);