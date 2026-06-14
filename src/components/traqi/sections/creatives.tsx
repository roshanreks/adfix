"use client";

import React from "react";
import { Icon } from "../icon";
import { Card, CardHead, KPI, Sparkline, Bar } from "../ui";
import { fmtINR, fmtX } from "../format";
import { TRAQI, type Creative } from "../data";

const TABS = ["Creative Studio", "Contribution"] as const;
type Tab = (typeof TABS)[number];

function CreativeCard({ c }: { c: Creative }) {
  const tone = c.roas >= 4 ? "var(--good)" : c.roas >= 2.5 ? "var(--warn)" : "var(--bad)";
  return (
    <Card style={{ padding: 14 }}>
      <div
        className="creative-thumb placeholder"
        style={{
          height: 150,
          borderRadius: 12,
          marginBottom: 12,
          position: "relative",
          display: "grid",
          placeItems: "center",
          overflow: "hidden",
        }}
      >
        <Icon name={c.type === "video" ? "play" : "package"} size={26} className="" />
        <span className="badge solid" style={{ position: "absolute", top: 8, left: 8 }}>
          {c.type === "video" ? `${c.duration}s` : "Static"}
        </span>
        {c.fatigueWarning && (
          <span className="badge bad" style={{ position: "absolute", top: 8, right: 8 }}>
            <Icon name="alert" size={10} />Fatigue
          </span>
        )}
      </div>
      <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--fg)", marginBottom: 8, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
        {c.name}
      </div>
      <div className="row between" style={{ marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 10.5, color: "var(--fg-4)" }}>True ROAS</div>
          <div style={{ fontSize: 17, fontWeight: 600, color: tone, fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}>{fmtX(c.roas)}</div>
        </div>
        <Sparkline data={c.fatigue} color={tone} width={92} height={34} />
      </div>
      {c.type === "video" && (
        <div className="stack" style={{ gap: 6, marginBottom: 10 }}>
          <div className="row between" style={{ fontSize: 11 }}>
            <span style={{ color: "var(--fg-3)" }}>Hook rate</span>
            <span style={{ fontFamily: "var(--font-mono)", color: "var(--fg)" }}>{c.hook}%</span>
          </div>
          <Bar pct={c.hook} tone={c.hook >= 65 ? "good" : "warn"} />
          <div className="row between" style={{ fontSize: 11, marginTop: 4 }}>
            <span style={{ color: "var(--fg-3)" }}>Hold rate</span>
            <span style={{ fontFamily: "var(--font-mono)", color: "var(--fg)" }}>{c.hold}%</span>
          </div>
          <Bar pct={c.hold * 2} tone={c.hold >= 40 ? "good" : "warn"} />
        </div>
      )}
      <div className="row" style={{ gap: 4, flexWrap: "wrap", marginBottom: 10 }}>
        {c.tags.slice(0, 3).map((t) => (
          <span key={t} className="badge">{t}</span>
        ))}
      </div>
      <div className="row between" style={{ fontSize: 11, color: "var(--fg-4)" }}>
        <span>{fmtINR(c.spend, { short: true })} spend</span>
        <span>{c.purchases} orders · {c.ctr.toFixed(2)}% CTR</span>
      </div>
    </Card>
  );
}

export function SectionCreatives() {
  const D = TRAQI;
  const [tab, setTab] = React.useState<Tab>("Creative Studio");

  const totalSpend = D.creatives.reduce((a, b) => a + b.spend, 0);
  const avgRoas = D.creatives.reduce((a, b) => a + b.roas, 0) / D.creatives.length;
  const fatigued = D.creatives.filter((c) => c.fatigueWarning).length;
  const topHook = [...D.creatives].filter((c) => c.type === "video").sort((a, b) => b.hook - a.hook)[0];

  // contribution: roas-weighted spend
  const contrib = [...D.creatives]
    .map((c) => ({ ...c, contribution: c.spend * c.roas }))
    .sort((a, b) => b.contribution - a.contribution);
  const maxContrib = Math.max(...contrib.map((c) => c.contribution));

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
        <KPI label={<><Icon name="creatives" size={12} className="kpi__label-icon" />Live creatives</>} value={`${D.creatives.length}`} delta="this account" deltaTone="flat" sub={`${fmtINR(totalSpend, { short: true })} spend`} />
        <KPI primary label={<><Icon name="up" size={12} className="kpi__label-icon" />Avg true ROAS</>} value={fmtX(avgRoas)} valueTone="accent" delta="blended" deltaTone="good" sub="weighted by spend" />
        <KPI label={<><Icon name="alert" size={12} className="kpi__label-icon" />Fatiguing</>} value={`${fatigued}`} valueTone="bad" delta="refresh soon" deltaTone="bad" sub="hold-rate dropping" />
        <KPI label={<><Icon name="eye" size={12} className="kpi__label-icon" />Best hook</>} value={`${topHook?.hook ?? 0}%`} delta={topHook?.name.split("_")[0]} deltaTone="flat" sub="3s view rate" />
      </div>

      {tab === "Creative Studio" ? (
        <div className="grid grid-4" style={{ alignItems: "start" }}>
          {D.creatives.map((c) => (
            <CreativeCard key={c.id} c={c} />
          ))}
        </div>
      ) : (
        <Card>
          <CardHead title={<><Icon name="layers" size={13} />Creative contribution</>} sub="Which creatives actually drive tracked revenue (spend × true ROAS)" />
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Creative</th>
                  <th>Type</th>
                  <th style={{ width: 240 }}>Contribution</th>
                  <th className="num">Tracked rev</th>
                  <th className="num">True ROAS</th>
                  <th>Funnel role</th>
                </tr>
              </thead>
              <tbody>
                {contrib.map((c) => (
                  <tr key={c.id} className="is-drill">
                    <td className="name" style={{ maxWidth: 200, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.name}</td>
                    <td><span className="badge">{c.type}</span></td>
                    <td><Bar pct={(c.contribution / maxContrib) * 100} tone={c.roas >= 4 ? "good" : c.roas >= 2.5 ? "warn" : "bad"} /></td>
                    <td className="num">{fmtINR(c.contribution)}</td>
                    <td className="num" style={{ fontWeight: 600 }}>{fmtX(c.roas)}</td>
                    <td>
                      <span className="verdict truth">{c.hook >= 65 ? "Top of funnel" : c.roas >= 4 ? "Closer" : "Mid funnel"}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
