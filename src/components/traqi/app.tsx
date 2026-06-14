"use client";

import React from "react";
import { Icon } from "./icon";
import { CommandPalette } from "./command-palette";
import { SectionOverview } from "./sections/overview";
import { SectionActionBoard } from "./sections/action-board";
import { SectionTruthEngine } from "./sections/truth-engine";
import { SectionChannels } from "./sections/channels";
import { SectionCreatives } from "./sections/creatives";
import { SectionShopify } from "./sections/shopify";
import { SectionCustomers } from "./sections/customers";
import { SectionAlerts } from "./sections/alerts";
import { SectionReports } from "./sections/reports";
import { SectionSettings } from "./sections/settings";

type NavItem = {
  id: string;
  label: string;
  icon: string;
  group: "home" | "work" | "configure";
  badge?: string;
};

const NAV: NavItem[] = [
  { id: "overview", label: "Command Center", icon: "overview", group: "home" },
  { id: "actionboard", label: "Action Board", icon: "zap", group: "home", badge: "⚡" },
  { id: "attribution", label: "Truth Engine", icon: "truth", group: "work" },
  { id: "channels", label: "Channels", icon: "campaign", group: "work" },
  { id: "creatives", label: "Creatives", icon: "creatives", group: "work" },
  { id: "shopify", label: "Profit & Shopify", icon: "shopify", group: "work" },
  { id: "customers", label: "Customers", icon: "users", group: "work" },
  { id: "alerts", label: "Alerts & WhatsApp", icon: "bell", group: "configure" },
  { id: "reports", label: "Reports", icon: "reports", group: "configure" },
  { id: "integrations", label: "Settings", icon: "settings", group: "configure" },
];

const GROUP_LABELS: Record<string, string> = {
  home: "Home",
  work: "Workspaces",
  configure: "Configure",
};

const TITLES: Record<string, { h: string; p: string }> = {
  overview: { h: "Command Center", p: "Profit, truth, and what to do next — your whole store at a glance" },
  actionboard: { h: "Action Board", p: "Every campaign sorted Kill · Fix · Scale · Hold. Decide in one place." },
  attribution: { h: "Truth Engine", p: "Tracking & attribution hub — what platforms claim vs what Traqi tracked" },
  channels: { h: "Channels", p: "Meta, Google & all campaigns — drilled to every ad, with true ROAS" },
  creatives: { h: "Creatives", p: "Which creatives earn — studio, fatigue, funnel roles & contribution" },
  shopify: { h: "Profit & Shopify", p: "What your store actually nets — profit, RTO, COD, products" },
  customers: { h: "Customers", p: "Who your customers are — segments, LTV, retention, velocity" },
  alerts: { h: "Alerts & WhatsApp", p: "Get told before it costs you — rules, anomalies, daily digest" },
  reports: { h: "Reports", p: "Build, save, and schedule the reports your team needs" },
  integrations: { h: "Settings", p: "Integrations, tracking, cost & margin, and pixel health" },
};

const SECTIONS: Record<string, React.ComponentType> = {
  overview: SectionOverview,
  actionboard: SectionActionBoard,
  attribution: SectionTruthEngine,
  channels: SectionChannels,
  creatives: SectionCreatives,
  shopify: SectionShopify,
  customers: SectionCustomers,
  alerts: SectionAlerts,
  reports: SectionReports,
  integrations: SectionSettings,
};

const MODELS = ["Traqi Truth", "Last click", "First click", "Linear", "Time decay", "Position-based"];
const RANGES = ["Today", "Yesterday", "Last 7 days", "Last 14 days", "Last 30 days", "Last 90 days"];

function Dropdown({
  label,
  icon,
  options,
  value,
  onChange,
}: {
  label?: string;
  icon?: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button className="dr-trigger" onClick={() => setOpen((o) => !o)}>
        {icon && <Icon name={icon} size={13} />}
        {label && <span style={{ color: "var(--fg-4)" }}>{label}</span>}
        <strong style={{ fontWeight: 500 }}>{value}</strong>
        <Icon name="chevronD" size={12} />
      </button>
      {open && (
        <div
          className="dr-popover"
          style={{ gridTemplateColumns: "1fr", width: 200, padding: 6 }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {options.map((o) => (
              <button
                key={o}
                className={`dr-popover__preset ${o === value ? "is-active" : ""}`}
                onClick={() => {
                  onChange(o);
                  setOpen(false);
                }}
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function TraqiApp() {
  const [route, setRoute] = React.useState("overview");
  const [pinned, setPinned] = React.useState<string[]>(["overview", "actionboard"]);
  const [cmdkOpen, setCmdkOpen] = React.useState(false);
  const [navOpen, setNavOpen] = React.useState(false);
  const [theme, setTheme] = React.useState<"light" | "dark">("light");
  const [model, setModel] = React.useState("Traqi Truth");
  const [range, setRange] = React.useState("Last 7 days");

  // restore persisted theme
  React.useEffect(() => {
    const t = (localStorage.getItem("traqi-theme") as "light" | "dark") || "light";
    setTheme(t);
  }, []);
  React.useEffect(() => {
    localStorage.setItem("traqi-theme", theme);
  }, [theme]);

  // ⌘K
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdkOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  React.useEffect(() => {
    setNavOpen(false);
  }, [route]);

  const current = NAV.find((n) => n.id === route);
  const Section = SECTIONS[route] ?? SectionOverview;

  const togglePin = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setPinned((p) => (p.includes(id) ? p.filter((i) => i !== id) : [...p, id]));
  };

  const navTo = (id: string) => {
    setRoute(id);
    setNavOpen(false);
  };

  return (
    <div className={`traqi-app app ${navOpen ? "nav-open" : ""}`} data-theme={theme}>
      <div className="sidebar__scrim" onClick={() => setNavOpen(false)} />

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar__brand">
          <div className="brand-mark">T</div>
          <div>
            <div className="brand-name">Traqi</div>
            <div className="brand-sub">AI ATTRIBUTION</div>
          </div>
        </div>

        {pinned.length > 0 && (
          <div className="nav-group">
            <div className="nav-label">Pinned</div>
            {pinned.map((id) => {
              const n = NAV.find((x) => x.id === id);
              if (!n) return null;
              return (
                <button key={n.id} className={`nav-item ${route === n.id ? "is-active" : ""}`} onClick={() => navTo(n.id)}>
                  <span className="nav-item__icon"><Icon name={n.icon} size={15} /></span>
                  <span>{n.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {(["home", "work", "configure"] as const).map((g) => (
          <div key={g} className="nav-group">
            <div className="nav-label">{GROUP_LABELS[g]}</div>
            {NAV.filter((n) => n.group === g).map((n) => (
              <button key={n.id} className={`nav-item ${route === n.id ? "is-active" : ""}`} onClick={() => navTo(n.id)}>
                <span className="nav-item__icon"><Icon name={n.icon} size={15} /></span>
                <span>{n.label}</span>
                {n.badge && <span className="nav-item__badge">{n.badge}</span>}
                {!n.badge && (
                  <span
                    className={`nav-item__star ${pinned.includes(n.id) ? "is-pinned" : ""}`}
                    onClick={(e) => togglePin(n.id, e)}
                  >
                    <Icon name="pin" size={11} stroke={pinned.includes(n.id) ? 2 : 1.5} />
                  </span>
                )}
              </button>
            ))}
          </div>
        ))}

        <div className="sidebar__footer">
          <button className="search-trigger" style={{ width: "100%" }} onClick={() => setCmdkOpen(true)}>
            <Icon name="search" size={13} />
            <span style={{ flex: 1, textAlign: "left" }}>Search…</span>
            <kbd>⌘K</kbd>
          </button>
          <div className="workspace-card">
            <div className="workspace-avatar">X</div>
            <div className="workspace-meta">
              <div className="workspace-name">XLNC Perfumery</div>
              <div className="workspace-sub"><span className="dot" />Live · synced 2m ago</div>
            </div>
            <button className="icon-btn" style={{ width: 24, height: 24 }}>
              <Icon name="chevronD" size={11} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="main">
        <div className="topbar">
          <button className="icon-btn nav-toggle" onClick={() => setNavOpen((o) => !o)} title="Menu">
            <Icon name="list" size={16} />
          </button>
          <div className="crumbs">
            <strong>XLNC Perfumery</strong>
            <span className="sep">/</span>
            <span>{current?.label}</span>
          </div>
          <div className="topbar__spacer" />
          <Dropdown icon="truth" label="Model" options={MODELS} value={model} onChange={setModel} />
          <Dropdown icon="clock" options={RANGES} value={range} onChange={setRange} />
          <button className="icon-btn" onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))} title="Toggle theme">
            <Icon name={theme === "light" ? "moon" : "sun"} size={14} />
          </button>
          <button className="icon-btn" title="Notifications" style={{ position: "relative" }}>
            <Icon name="bell" size={14} />
            <span style={{ position: "absolute", top: 4, right: 5, width: 6, height: 6, borderRadius: 99, background: "var(--bad)" }} />
          </button>
          <div className="avatar" title="admin@xlncperfumery.in">R</div>
        </div>

        <div className="content" key={route}>
          <div className="page-head">
            <div className="page-head__title">
              <h1>{TITLES[route]?.h}</h1>
              <p>{TITLES[route]?.p}</p>
            </div>
            <div className="page-head__actions">
              <button className="btn"><Icon name="filter" size={13} />Filter</button>
              <button className="btn"><Icon name="download" size={13} />Export</button>
              <button className="btn is-primary"><Icon name="refresh" size={13} />Refresh</button>
            </div>
          </div>
          <Section />
        </div>
      </main>

      <CommandPalette
        open={cmdkOpen}
        setOpen={setCmdkOpen}
        nav={NAV.map((n) => ({ id: n.id, label: n.label, icon: n.icon }))}
        onNavigate={navTo}
      />
    </div>
  );
}
