"use client";

import React from "react";
import { Icon } from "../icon";
import { Card, CardHead, KPI } from "../ui";
import { TRAQI } from "../data";

const TEMPLATES = [
  { name: "Profit & MER", icon: "money", desc: "Net profit, blended MER, RTO drag" },
  { name: "Channel ROAS", icon: "campaign", desc: "True vs claimed ROAS per channel" },
  { name: "Creative fatigue", icon: "creatives", desc: "Hook/hold decay & refresh queue" },
  { name: "Customer LTV", icon: "users", desc: "Cohorts, payback & retention" },
];

export function SectionReports() {
  const D = TRAQI;
  return (
    <div>
      <div className="kpi-grid cols-4" style={{ marginBottom: 22 }}>
        <KPI label={<><Icon name="reports" size={12} className="kpi__label-icon" />Saved reports</>} value={`${D.reports.length}`} delta="scheduled" deltaTone="flat" sub="auto-delivered" />
        <KPI primary label={<><Icon name="whatsapp" size={12} className="kpi__label-icon" />Next delivery</>} value="9:00 am" valueTone="accent" delta="tomorrow" deltaTone="good" sub="Daily Profit Digest" />
        <KPI label={<><Icon name="mail" size={12} className="kpi__label-icon" />Recipients</>} value="6" delta="team + you" deltaTone="flat" sub="WhatsApp + Email" />
        <KPI label={<><Icon name="download" size={12} className="kpi__label-icon" />Exports / mo</>} value="48" delta="PDF + CSV" deltaTone="flat" sub="last 30 days" />
      </div>

      <Card style={{ marginBottom: 22 }}>
        <CardHead title={<><Icon name="sparkles" size={13} />Start from a template</>} sub="One click to a scheduled, branded report" />
        <div className="grid grid-4">
          {TEMPLATES.map((t) => (
            <button key={t.name} className="card" style={{ textAlign: "left", cursor: "pointer", padding: 16 }}>
              <span style={{ width: 34, height: 34, borderRadius: 10, background: "var(--accent-soft)", color: "var(--accent)", display: "grid", placeItems: "center", marginBottom: 10 }}>
                <Icon name={t.icon} size={16} />
              </span>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--fg)", marginBottom: 4 }}>{t.name}</div>
              <div style={{ fontSize: 11.5, color: "var(--fg-3)", lineHeight: 1.4 }}>{t.desc}</div>
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <CardHead title={<><Icon name="reports" size={13} />Scheduled reports</>} sub="Build, save and schedule" right={<button className="btn is-primary is-sm"><Icon name="plus" size={12} />New report</button>} />
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Report</th>
                <th>Schedule</th>
                <th>Format</th>
                <th>Owner</th>
                <th>Last sent</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {D.reports.map((r) => (
                <tr key={r.id} className="is-drill">
                  <td className="name">{r.name}</td>
                  <td style={{ color: "var(--fg-3)" }}><span className="row" style={{ gap: 6 }}><Icon name="clock" size={12} />{r.schedule}</span></td>
                  <td><span className="badge accent">{r.format}</span></td>
                  <td style={{ color: "var(--fg-3)" }}>{r.owner}</td>
                  <td style={{ color: "var(--fg-4)" }}>{r.last}</td>
                  <td style={{ textAlign: "right" }}>
                    <button className="btn is-sm is-ghost"><Icon name="download" size={12} />Run now</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
