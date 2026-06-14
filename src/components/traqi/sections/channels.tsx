"use client";

import React from "react";
import { Icon } from "../icon";
import { Card, CardHead, KPI, Verdict, Bar } from "../ui";
import { fmtINR, fmtNum, fmtX } from "../format";
import { TRAQI, type Campaign } from "../data";

const TABS = ["Meta", "Google", "All Campaigns", "Custom board"] as const;
type Tab = (typeof TABS)[number];

function CampaignTable({ rows }: { rows: Campaign[] }) {
  const [sort, setSort] = React.useState<keyof Campaign>("spend");
  const [dir, setDir] = React.useState<1 | -1>(-1);
  const sorted = [...rows].sort((a, b) => {
    const av = a[sort] as number;
    const bv = b[sort] as number;
    return (av > bv ? 1 : av < bv ? -1 : 0) * dir;
  });
  const maxSpend = Math.max(...rows.map((r) => r.spend));
  const th = (key: keyof Campaign, label: string, num = true) => (
    <th
      className={`${num ? "num" : ""} sortable ${sort === key ? "is-sorted" : ""}`}
      onClick={() => {
        if (sort === key) setDir((d) => (d === 1 ? -1 : 1));
        else {
          setSort(key);
          setDir(-1);
        }
      }}
    >
      {label}
      <span className="sort-ind">{sort === key ? (dir === 1 ? "▲" : "▼") : "▼"}</span>
    </th>
  );
  return (
    <div className="tbl-wrap">
      <table className="tbl tbl-sticky-first">
        <thead>
          <tr>
            {th("name", "Campaign", false)}
            <th>Status</th>
            {th("spend", "Spend")}
            <th style={{ width: 150 }}>Spend share</th>
            {th("platRoas", "Platform")}
            {th("trueRoas", "True ROAS")}
            {th("purchases", "Orders")}
            {th("ctr", "CTR %")}
            <th>Verdict</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((c) => {
            const inflated = c.platRoas - c.trueRoas;
            return (
              <tr key={c.id} className="is-drill">
                <td className="name" style={{ maxWidth: 230 }}>
                  <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.name}</div>
                  <span className="obj-tag">{c.obj}</span>
                </td>
                <td>
                  <span className={`badge ${c.status === "ACTIVE" ? "good" : ""}`}>{c.status === "ACTIVE" ? "Live" : "Paused"}</span>
                </td>
                <td className="num">{fmtINR(c.spend, { short: true })}</td>
                <td><Bar pct={(c.spend / maxSpend) * 100} tone="muted" /></td>
                <td className="num" style={{ color: "var(--fg-4)" }}>{fmtX(c.platRoas)}</td>
                <td className="num" style={{ color: c.trueRoas === 0 ? "var(--bad)" : c.trueRoas >= 3 ? "var(--good)" : "var(--fg)", fontWeight: 600 }}>
                  {c.trueRoas === 0 ? "0×" : fmtX(c.trueRoas)}
                  {inflated > 0.4 && <span className="badge warn" style={{ marginLeft: 6 }}>−{fmtX(inflated)}</span>}
                </td>
                <td className="num">{fmtNum(c.purchases)}</td>
                <td className="num">{c.ctr.toFixed(2)}</td>
                <td><Verdict kind={c.verdict} /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function SectionChannels() {
  const D = TRAQI;
  const [tab, setTab] = React.useState<Tab>("Meta");

  const rows =
    tab === "Meta" ? D.metaCampaigns : tab === "Google" ? D.googleCampaigns : D.allCampaigns;

  const spend = rows.reduce((a, b) => a + b.spend, 0);
  const rev = rows.reduce((a, b) => a + b.revenue, 0);
  const trueRev = rows.reduce((a, b) => a + b.spend * b.trueRoas, 0);
  const platRoas = rev / Math.max(1, spend);
  const trueRoas = trueRev / Math.max(1, spend);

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

      {tab === "Custom board" ? (
        <Card style={{ padding: 48, textAlign: "center" }}>
          <div style={{ width: 48, height: 48, margin: "0 auto 14px", borderRadius: 14, background: "var(--accent-soft)", color: "var(--accent)", display: "grid", placeItems: "center" }}>
            <Icon name="layers" size={22} />
          </div>
          <div style={{ fontSize: 16, fontWeight: 600, color: "var(--fg)", marginBottom: 6 }}>Build your own channel board</div>
          <div style={{ fontSize: 13, color: "var(--fg-3)", maxWidth: 420, margin: "0 auto 16px" }}>
            Drag KPI, line, bar, donut, table and funnel cards into a grid — the same ViewBuilder used across Profit and Customers.
          </div>
          <button className="btn is-primary"><Icon name="plus" size={13} />Add your first card</button>
        </Card>
      ) : (
        <>
          <div className="kpi-grid cols-4" style={{ marginBottom: 22 }}>
            <KPI label={<><Icon name="money" size={12} className="kpi__label-icon" />Spend</>} value={fmtINR(spend, { short: true })} delta="last 30d" deltaTone="flat" sub={`${rows.length} campaigns`} />
            <KPI label={<><Icon name="campaign" size={12} className="kpi__label-icon" />Platform ROAS</>} value={fmtX(platRoas)} delta="as claimed" deltaTone="flat" sub="over-reported" />
            <KPI primary label={<><Icon name="truth" size={12} className="kpi__label-icon" />True ROAS</>} value={fmtX(trueRoas)} valueTone="accent" delta={`−${fmtX(platRoas - trueRoas)} gap`} deltaTone="bad" sub="Traqi-tracked" />
            <KPI label={<><Icon name="cart" size={12} className="kpi__label-icon" />Orders</>} value={fmtNum(rows.reduce((a, b) => a + b.purchases, 0))} delta="tracked" deltaTone="flat" sub="deterministic" />
          </div>

          <Card>
            <CardHead
              title={<><Icon name="campaign" size={13} />{tab === "All Campaigns" ? "All campaigns" : `${tab} campaigns`}</>}
              sub="Sorted by spend · click any row to drill to ad → journey"
              right={<button className="btn is-sm is-ghost"><Icon name="download" size={12} />CSV</button>}
            />
            <CampaignTable rows={rows} />
          </Card>
        </>
      )}
    </div>
  );
}
