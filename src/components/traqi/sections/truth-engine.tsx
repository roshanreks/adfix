"use client";

import React from "react";
import { Icon } from "../icon";
import { Card, CardHead, TrendChart, Bar, ChannelPill, Insight } from "../ui";
import { fmtINR } from "../format";
import { TRAQI } from "../data";

const SUBNAV = [
  "Tracking Dashboard",
  "Performance Report",
  "Source / Medium",
  "Journeys",
  "Contribution",
  "Funnel & Flow",
  "Survey",
  "Pixel & Events",
  "Customers",
  "Tracking Settings",
];

export function SectionTruthEngine() {
  const D = TRAQI;
  const [view, setView] = React.useState(SUBNAV[0]);

  const claimed = D.audit.headline.platformClaims;
  const tracked = D.audit.headline.tracked;
  const gap = claimed - tracked;
  const gapPct = (gap / claimed) * 100;

  const chartData = D.trend.slice(-30).map((d) => ({
    label: d.label,
    tracked: d.revenue,
    claimed: Math.round(d.revenue * 1.34),
  }));

  const sources = [
    { src: "facebook / paid_social", ch: "meta", claimed: 2_340_000, tracked: 1_730_000 },
    { src: "google / cpc", ch: "google", claimed: 980_000, tracked: 712_000 },
    { src: "google / organic", ch: "organic", claimed: 540_000, tracked: 540_000 },
    { src: "klaviyo / email", ch: "email", claimed: 360_000, tracked: 360_000 },
    { src: "chatgpt.com / referral", ch: "direct", claimed: 0, tracked: 88_000 },
    { src: "(direct) / (none)", ch: "direct", claimed: 220_000, tracked: 523_000 },
  ];
  const maxClaimed = Math.max(...sources.map((s) => s.claimed));

  return (
    <div>
      {/* sub-nav */}
      <div className="row" style={{ gap: 6, marginBottom: 18, flexWrap: "wrap" }}>
        {SUBNAV.map((v) => (
          <button key={v} className={`chip ${v === view ? "is-active" : ""}`} onClick={() => setView(v)}>
            {v}
          </button>
        ))}
      </div>

      <Insight tone="warn" icon="truth">
        Platforms are claiming <strong>{fmtINR(claimed, { short: true })}</strong> but Traqi tracked{" "}
        <strong>{fmtINR(tracked, { short: true })}</strong> — a <strong>{gapPct.toFixed(0)}% inflation gap</strong> of{" "}
        {fmtINR(gap, { short: true })}. Every number below is clickable down to the individual customer journey.
      </Insight>

      {/* Truth strip */}
      <Card style={{ marginBottom: 22 }}>
        <div className="truth-strip">
          <div className="truth-strip__col">
            <div className="truth-strip__lbl"><Icon name="campaign" size={13} />Platforms claim</div>
            <div className="truth-strip__val">{fmtINR(claimed, { short: true })}</div>
            <div className="truth-strip__sub">Meta + Google reported</div>
          </div>
          <div className="divider" />
          <div className="truth-strip__col good">
            <div className="truth-strip__lbl"><Icon name="check" size={13} />Traqi tracked</div>
            <div className="truth-strip__val">{fmtINR(tracked, { short: true })}</div>
            <div className="truth-strip__sub">Deterministic + modeled</div>
          </div>
          <div className="divider" />
          <div className="truth-strip__col gap">
            <div className="truth-strip__lbl"><Icon name="alert" size={13} />Inflation gap</div>
            <div className="truth-strip__val">{fmtINR(gap, { short: true })}</div>
            <div className="truth-strip__sub">{gapPct.toFixed(1)}% over-reported</div>
          </div>
        </div>
      </Card>

      {/* Claimed vs tracked trend */}
      <Card style={{ marginBottom: 22 }}>
        <CardHead
          title={<><Icon name="activity" size={13} />Claimed vs Tracked revenue</>}
          sub="30-day view — the gap is the platforms' double-counting"
          right={<span className="badge accent">{D.audit.window}</span>}
        />
        <TrendChart
          data={chartData}
          height={240}
          keys={[
            { key: "claimed", name: "Platform claims", color: "var(--fg-4)", area: false, dashed: true },
            { key: "tracked", name: "Traqi tracked", color: "var(--accent)", area: true },
          ]}
        />
      </Card>

      {/* Source / medium */}
      <Card>
        <CardHead title={<><Icon name="layers" size={13} />Source / Medium breakdown</>} sub="Claimed vs Traqi-tracked revenue by traffic source" />
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Source / Medium</th>
                <th>Claimed</th>
                <th style={{ width: 220 }}>Tracked</th>
                <th className="num">Tracked rev</th>
                <th className="num">Gap</th>
              </tr>
            </thead>
            <tbody>
              {sources.map((s) => {
                const g = s.claimed - s.tracked;
                return (
                  <tr key={s.src} className="is-drill">
                    <td className="name"><ChannelPill ch={s.ch} label={s.src} /></td>
                    <td style={{ fontFamily: "var(--font-mono)", color: "var(--fg-3)" }}>{fmtINR(s.claimed, { short: true })}</td>
                    <td>
                      <div className="row" style={{ gap: 8 }}>
                        <Bar pct={(s.tracked / maxClaimed) * 100} tone={g > 0 ? "warn" : "good"} />
                      </div>
                    </td>
                    <td className="num">{fmtINR(s.tracked)}</td>
                    <td className="num" style={{ color: g > 0 ? "var(--bad)" : "var(--good)" }}>
                      {g > 0 ? "+" : ""}{fmtINR(g, { short: true })}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="row" style={{ gap: 8, marginTop: 14, color: "var(--fg-3)", fontSize: 12 }}>
          <Icon name="sparkles" size={13} />
          ChatGPT referral revenue ({fmtINR(88000, { short: true })}) is invisible to Meta &amp; Google — only Traqi catches it.
        </div>
      </Card>
    </div>
  );
}
