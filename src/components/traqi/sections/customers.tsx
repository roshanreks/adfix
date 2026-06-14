"use client";

import React from "react";
import { Icon } from "../icon";
import { Card, CardHead, KPI, Donut, Bar, MiniBars } from "../ui";
import { fmtINR, fmtNum, pct } from "../format";
import { TRAQI } from "../data";

const TABS = ["Segments", "Cohorts & LTV", "Sales Velocity"] as const;
type Tab = (typeof TABS)[number];

function CohortHeatmap() {
  const D = TRAQI;
  const weeks = ["W0", "W1", "W2", "W3", "W4", "W5", "W6", "W7"];
  const cell = (v: number | null) => {
    if (v == null) return { bg: "transparent", color: "var(--fg-5)", txt: "" };
    const t = v / 100;
    return {
      bg: `color-mix(in srgb, var(--accent) ${Math.round(t * 90 + 6)}%, var(--surface))`,
      color: t > 0.5 ? "#fff" : "var(--fg-2)",
      txt: `${v}%`,
    };
  };
  return (
    <div style={{ overflowX: "auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: `120px repeat(${weeks.length}, 1fr)`, gap: 4, minWidth: 560 }}>
        <div />
        {weeks.map((w) => (
          <div key={w} style={{ textAlign: "center", fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--fg-4)", paddingBottom: 4 }}>{w}</div>
        ))}
        {D.cohorts.map((c) => (
          <React.Fragment key={c.label}>
            <div style={{ fontSize: 11.5, color: "var(--fg-3)", display: "flex", alignItems: "center", gap: 6 }}>
              {c.label} <span style={{ color: "var(--fg-5)", fontFamily: "var(--font-mono)", fontSize: 10 }}>{c.size}</span>
            </div>
            {c.retention.map((v, i) => {
              const s = cell(v);
              return (
                <div key={i} style={{ height: 34, borderRadius: 6, background: s.bg, border: v == null ? "1px dashed var(--border)" : "none", display: "grid", placeItems: "center", fontSize: 11, fontFamily: "var(--font-mono)", color: s.color }}>
                  {s.txt}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export function SectionCustomers() {
  const D = TRAQI;
  const [tab, setTab] = React.useState<Tab>("Segments");

  const totalCust = D.segments.reduce((a, b) => a + b.count, 0);
  const blendedLtv = D.segments.reduce((a, b) => a + b.ltv * b.count, 0) / totalCust;
  const segDonut = D.segments.map((s) => ({ name: s.name, value: s.count, color: s.color }));

  const velocity = D.trend.slice(-30).map((d) => ({ label: d.label, value: d.orders }));

  return (
    <div>
      <div className="row" style={{ gap: 8, marginBottom: 18 }}>
        <div className="btn-group">
          {TABS.map((t) => (
            <button key={t} className={`btn ${tab === t ? "is-active" : ""}`} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="kpi-grid cols-4" style={{ marginBottom: 22 }}>
        <KPI label={<><Icon name="users" size={12} className="kpi__label-icon" />Customers</>} value={fmtNum(totalCust)} delta={pct(6.1)} deltaTone="good" sub="all-time" />
        <KPI primary label={<><Icon name="money" size={12} className="kpi__label-icon" />Blended LTV</>} value={fmtINR(blendedLtv, { short: true })} valueTone="accent" delta={pct(4.2)} deltaTone="good" sub="90-day projected" />
        <KPI label={<><Icon name="repeat" size={12} className="kpi__label-icon" />Repeat rate</>} value="34%" delta={pct(2.1)} deltaTone="good" sub="2+ orders" />
        <KPI label={<><Icon name="cart" size={12} className="kpi__label-icon" />Avg AOV</>} value={fmtINR(1620)} delta={pct(-1.4)} deltaTone="bad" sub="trailing 30d" />
      </div>

      {tab === "Segments" && (
        <div className="grid" style={{ gridTemplateColumns: "1fr 1.5fr" }}>
          <Card>
            <CardHead title={<><Icon name="users" size={13} />Segment mix</>} sub="By customer count" />
            <Donut data={segDonut} centerValue={fmtNum(totalCust, { short: true })} centerLabel="Customers" />
          </Card>
          <Card>
            <CardHead title={<><Icon name="layers" size={13} />Segments</>} sub="LTV, share & average order value" />
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Segment</th>
                    <th className="num">Count</th>
                    <th style={{ width: 130 }}>Share</th>
                    <th className="num">LTV</th>
                    <th className="num">AOV</th>
                  </tr>
                </thead>
                <tbody>
                  {D.segments.map((s) => (
                    <tr key={s.name} className="is-drill">
                      <td className="name">
                        <span className="row" style={{ gap: 8 }}>
                          <span style={{ width: 9, height: 9, borderRadius: 3, background: s.color }} />
                          {s.name}
                        </span>
                      </td>
                      <td className="num">{fmtNum(s.count)}</td>
                      <td><Bar pct={s.share * 100} /></td>
                      <td className="num" style={{ fontWeight: 600 }}>{fmtINR(s.ltv, { short: true })}</td>
                      <td className="num">{fmtINR(s.aov)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {tab === "Cohorts & LTV" && (
        <div className="grid" style={{ gridTemplateColumns: "1fr", gap: 18 }}>
          <Card>
            <CardHead title={<><Icon name="users" size={13} />Retention cohorts</>} sub="% of each acquisition cohort still ordering, by week" />
            <CohortHeatmap />
          </Card>
          <Card>
            <CardHead title={<><Icon name="money" size={13} />LTV &amp; payback by channel</>} sub="Cumulative revenue per customer vs CAC" />
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Channel</th>
                    <th className="num">New cust.</th>
                    <th className="num">CAC</th>
                    <th className="num">Day 30</th>
                    <th className="num">Day 90</th>
                    <th className="num">Payback</th>
                  </tr>
                </thead>
                <tbody>
                  {D.cohortLtv.map((c) => (
                    <tr key={c.ch} className="is-drill">
                      <td className="name">{c.ch}</td>
                      <td className="num">{fmtNum(c.newOrders)}</td>
                      <td className="num">{c.cac === 0 ? "—" : fmtINR(c.cac)}</td>
                      <td className="num">{fmtINR(c.day30Rev)}</td>
                      <td className="num" style={{ fontWeight: 600 }}>{fmtINR(c.day90Rev)}</td>
                      <td className="num" style={{ color: c.paybackDays === 0 ? "var(--good)" : c.paybackDays > 45 ? "var(--warn)" : "var(--fg)" }}>
                        {c.paybackDays === 0 ? "Instant" : `${c.paybackDays}d`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {tab === "Sales Velocity" && (
        <Card>
          <CardHead title={<><Icon name="activity" size={13} />Order velocity</>} sub="Daily orders, last 30 days" right={<span className="badge accent">+6.1% vs prior</span>} />
          <MiniBars data={velocity} height={260} money={false} />
        </Card>
      )}
    </div>
  );
}
