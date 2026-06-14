"use client";

import React from "react";
import { Icon } from "../icon";
import { Card, CardHead, KPI } from "../ui";
import { TRAQI } from "../data";

const SEV: Record<string, { tone: string; icon: string }> = {
  bad: { tone: "var(--bad)", icon: "alert" },
  warn: { tone: "var(--warn)", icon: "alert" },
  good: { tone: "var(--good)", icon: "check" },
  accent: { tone: "var(--accent)", icon: "sparkles" },
};

export function SectionAlerts() {
  const D = TRAQI;
  const [rules, setRules] = React.useState(D.alertRules);

  const toggle = (id: string) =>
    setRules((rs) => rs.map((r) => (r.id === id ? { ...r, active: !r.active } : r)));

  return (
    <div>
      <div className="kpi-grid cols-4" style={{ marginBottom: 22 }}>
        <KPI label={<><Icon name="bell" size={12} className="kpi__label-icon" />Active rules</>} value={`${rules.filter((r) => r.active).length}`} delta="monitoring" deltaTone="flat" sub={`${rules.length} total`} />
        <KPI label={<><Icon name="alert" size={12} className="kpi__label-icon" />Open alerts</>} value={`${D.alerts.length}`} valueTone="bad" delta="today" deltaTone="bad" sub="2 critical" />
        <KPI primary label={<><Icon name="whatsapp" size={12} className="kpi__label-icon" />WhatsApp digest</>} value="9:00 am" valueTone="accent" delta="daily" deltaTone="good" sub="delivered" />
        <KPI label={<><Icon name="clock" size={12} className="kpi__label-icon" />Avg response</>} value="14m" delta="−3m" deltaTone="good" sub="alert → action" />
      </div>

      <div className="grid" style={{ gridTemplateColumns: "1.3fr 1fr" }}>
        <Card>
          <CardHead title={<><Icon name="activity" size={13} />Live alert feed</>} sub="Anomalies caught across spend, tracking, RTO & creative" right={<button className="btn is-sm is-ghost">Mark all read</button>} />
          <div className="stack" style={{ gap: 10 }}>
            {D.alerts.map((a) => {
              const s = SEV[a.sev] ?? SEV.accent;
              return (
                <div key={a.id} className="card" style={{ padding: 12, borderLeft: `3px solid ${s.tone}` }}>
                  <div className="row between" style={{ alignItems: "flex-start" }}>
                    <div className="row" style={{ gap: 10, alignItems: "flex-start" }}>
                      <span style={{ width: 26, height: 26, borderRadius: 8, background: s.tone, color: "#fff", display: "grid", placeItems: "center", flexShrink: 0 }}>
                        <Icon name={s.icon} size={13} stroke={2.2} />
                      </span>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 550, color: "var(--fg)" }}>{a.title}</div>
                        <div style={{ fontSize: 12, color: "var(--fg-3)", marginTop: 2, lineHeight: 1.4 }}>{a.body}</div>
                        <div className="row" style={{ gap: 8, marginTop: 6 }}>
                          <span className="badge">{a.channel}</span>
                          <span style={{ fontSize: 11, color: "var(--fg-4)" }}>{a.when}</span>
                        </div>
                      </div>
                    </div>
                    <button className="btn is-sm">View →</button>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card>
          <CardHead title={<><Icon name="settings" size={13} />Alert rules</>} sub="Toggle what triggers a WhatsApp or email" right={<button className="btn is-primary is-sm"><Icon name="plus" size={12} />New rule</button>} />
          <div className="stack" style={{ gap: 8 }}>
            {rules.map((r) => (
              <div key={r.id} className="row between" style={{ padding: "10px 12px", border: "1px solid var(--border-soft)", borderRadius: 10, background: "var(--surface-2)" }}>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 500, color: "var(--fg)" }}>{r.name}</div>
                  <div style={{ fontSize: 11, color: "var(--fg-4)", marginTop: 2 }}>{r.scope} · {r.channel}</div>
                </div>
                <button
                  onClick={() => toggle(r.id)}
                  aria-label="toggle rule"
                  style={{
                    width: 38,
                    height: 22,
                    borderRadius: 99,
                    border: "none",
                    cursor: "pointer",
                    background: r.active ? "var(--accent)" : "var(--border-2)",
                    position: "relative",
                    transition: "background .2s",
                    flexShrink: 0,
                  }}
                >
                  <span style={{ position: "absolute", top: 2, left: r.active ? 18 : 2, width: 18, height: 18, borderRadius: 99, background: "#fff", transition: "left .2s", boxShadow: "0 1px 3px rgba(0,0,0,.3)" }} />
                </button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
