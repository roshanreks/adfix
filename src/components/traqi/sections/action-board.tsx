"use client";

import React from "react";
import { Icon } from "../icon";
import { KPI, Insight } from "../ui";
import { fmtINR, fmtX } from "../format";
import { TRAQI, type Campaign } from "../data";

type ColKey = "kill" | "fix" | "scale" | "hold";

const COLS: { key: ColKey; label: string; icon: string; tone: string; hint: string }[] = [
  { key: "kill", label: "Kill", icon: "x", tone: "var(--bad)", hint: "Bleeding spend, no tracked return" },
  { key: "fix", label: "Fix", icon: "alert", tone: "var(--warn)", hint: "Inflated or fatiguing — needs work" },
  { key: "scale", label: "Scale", icon: "up", tone: "var(--good)", hint: "True ROAS proven — fund more" },
  { key: "hold", label: "Hold", icon: "check", tone: "var(--accent)", hint: "Steady — watch, don't touch" },
];

function classify(c: Campaign): ColKey {
  if (c.verdict === "kill") return "kill";
  if (c.verdict === "watch" || c.verdict === "over") return "fix";
  if (c.verdict === "scale") return "scale";
  return "hold";
}

const REC: Record<ColKey, string> = {
  kill: "Pause now",
  fix: "Reduce / refresh",
  scale: "Increase budget",
  hold: "Keep running",
};

export function SectionActionBoard() {
  const D = TRAQI;
  const [moved, setMoved] = React.useState<Record<string, ColKey>>({});

  const grouped: Record<ColKey, Campaign[]> = { kill: [], fix: [], scale: [], hold: [] };
  D.allCampaigns.forEach((c) => {
    const col = moved[c.id] ?? classify(c);
    grouped[col].push(c);
  });

  const killSpend = grouped.kill.reduce((a, b) => a + b.spend, 0);
  const scaleRev = grouped.scale.reduce((a, b) => a + b.revenue, 0);

  return (
    <div>
      <Insight tone="accent" icon="zap">
        <strong>One decision per campaign.</strong> Traqi pre-sorted {D.allCampaigns.length} campaigns using
        <em> Traqi-tracked</em> ROAS, not platform claims. Moving{" "}
        <strong>{fmtINR(killSpend, { short: true })}</strong> out of Kill and into Scale is projected to add
        <strong> +₹45k</strong> revenue this week.
        <div className="actions">
          <button className="btn is-primary is-sm"><Icon name="sparkles" size={12} />Apply all suggestions</button>
          <button className="btn is-sm">Simulate impact</button>
        </div>
      </Insight>

      <div className="kpi-grid cols-4" style={{ marginBottom: 22 }}>
        <KPI label={<><Icon name="x" size={12} className="kpi__label-icon" />To kill</>} value={`${grouped.kill.length}`} sub={`${fmtINR(killSpend, { short: true })} wasted/mo`} delta="−wasteful" deltaTone="bad" valueTone="bad" />
        <KPI label={<><Icon name="alert" size={12} className="kpi__label-icon" />To fix</>} value={`${grouped.fix.length}`} sub="inflated or fatiguing" delta="review" deltaTone="flat" />
        <KPI primary label={<><Icon name="up" size={12} className="kpi__label-icon" />To scale</>} value={`${grouped.scale.length}`} sub={`${fmtINR(scaleRev, { short: true })} true rev`} delta="+headroom" deltaTone="good" valueTone="accent" />
        <KPI label={<><Icon name="check" size={12} className="kpi__label-icon" />Holding</>} value={`${grouped.hold.length}`} sub="steady performers" delta="stable" deltaTone="flat" />
      </div>

      <div className="grid grid-4" style={{ alignItems: "start" }}>
        {COLS.map((col) => (
          <div key={col.key} className="card card--quiet" style={{ padding: 14, background: "var(--surface-2)" }}>
            <div className="row between" style={{ marginBottom: 12 }}>
              <div className="row" style={{ gap: 8 }}>
                <span style={{ width: 26, height: 26, borderRadius: 8, display: "grid", placeItems: "center", background: col.tone, color: "#fff" }}>
                  <Icon name={col.icon} size={14} stroke={2.2} />
                </span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "var(--fg)" }}>{col.label}</div>
                  <div style={{ fontSize: 10.5, color: "var(--fg-4)" }}>{grouped[col.key].length} campaigns</div>
                </div>
              </div>
            </div>
            <div style={{ fontSize: 11, color: "var(--fg-4)", marginBottom: 10, lineHeight: 1.4 }}>{col.hint}</div>
            <div className="stack" style={{ gap: 10 }}>
              {grouped[col.key].map((c) => (
                <div key={c.id} className="card" style={{ padding: 12, cursor: "grab" }}>
                  <div className="row between" style={{ marginBottom: 8, alignItems: "flex-start" }}>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 12, fontWeight: 550, color: "var(--fg)", lineHeight: 1.3, wordBreak: "break-word" }}>{c.name}</div>
                      <div style={{ fontSize: 10.5, color: "var(--fg-4)", marginTop: 2 }}>{c.ch} · {c.obj}</div>
                    </div>
                    <Icon name="grip" size={13} className="" />
                  </div>
                  <div className="row between" style={{ fontSize: 11, marginBottom: 4 }}>
                    <span style={{ color: "var(--fg-3)" }}>Platform</span>
                    <span style={{ fontFamily: "var(--font-mono)", color: "var(--fg-3)" }}>{fmtX(c.platRoas)}</span>
                  </div>
                  <div className="row between" style={{ fontSize: 11, marginBottom: 10 }}>
                    <span style={{ color: "var(--fg)", fontWeight: 500 }}>Traqi true</span>
                    <span style={{ fontFamily: "var(--font-mono)", color: col.tone, fontWeight: 600 }}>{c.trueRoas === 0 ? "0×" : fmtX(c.trueRoas)}</span>
                  </div>
                  <div className="row between">
                    <span style={{ fontSize: 11, color: "var(--fg-4)" }}>{fmtINR(c.spend, { short: true })} spend</span>
                    <button className="btn is-sm" style={{ height: 24, fontSize: 11 }}>{REC[col.key]}</button>
                  </div>
                </div>
              ))}
              {grouped[col.key].length === 0 && (
                <div style={{ padding: "18px 8px", textAlign: "center", color: "var(--fg-5)", fontSize: 12, border: "1px dashed var(--border)", borderRadius: 10 }}>
                  Nothing here
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
