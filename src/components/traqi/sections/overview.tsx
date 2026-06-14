"use client";

import React from "react";
import { Icon } from "../icon";
import { Card, CardHead, KPI, AuditRing, Sparkline, TrendChart, Donut, ChannelPill } from "../ui";
import { fmtINR, fmtNum, fmtX, pct } from "../format";
import { TRAQI } from "../data";

export function SectionOverview() {
  const D = TRAQI;
  const win = D.trend.slice(-7);
  const prior = D.trend.slice(-14, -7);
  const sum = (arr: typeof win) =>
    arr.reduce(
      (a, b) => ({
        revenue: a.revenue + b.revenue,
        spend: a.spend + b.spend,
        profit: a.profit + b.profit,
        orders: a.orders + b.orders,
        newOrders: a.newOrders + b.newOrders,
      }),
      { revenue: 0, spend: 0, profit: 0, orders: 0, newOrders: 0 }
    );
  const s = sum(win);
  const p = sum(prior);
  const blendedRoas = s.revenue / Math.max(1, s.spend);
  const cac = s.spend / Math.max(1, s.newOrders);
  const revDelta = ((s.revenue - p.revenue) / Math.max(1, p.revenue)) * 100;
  const spendDelta = ((s.spend - p.spend) / Math.max(1, p.spend)) * 100;
  const orderDelta = ((s.orders - p.orders) / Math.max(1, p.orders)) * 100;

  const chartData = win.map((d) => ({ label: d.label, revenue: d.revenue, spend: d.spend }));

  const chSum = win.reduce(
    (a, b) => ({
      meta: a.meta + b.metaRev,
      google: a.google + b.googleRev,
      organic: a.organic + b.organicRev,
      klaviyo: a.klaviyo + b.klaviyoRev,
      other: a.other + b.otherRev,
    }),
    { meta: 0, google: 0, organic: 0, klaviyo: 0, other: 0 }
  );
  const channels = [
    { name: "Meta", value: chSum.meta, color: "#1877F2", ch: "meta" },
    { name: "Google", value: chSum.google, color: "#FBBC05", ch: "google" },
    { name: "Organic", value: chSum.organic, color: "var(--good)", ch: "organic" },
    { name: "Klaviyo", value: chSum.klaviyo, color: "#DB7093", ch: "email" },
    { name: "Other", value: chSum.other, color: "var(--fg-4)", ch: "direct" },
  ];
  const chTotal = channels.reduce((a, b) => a + b.value, 0);

  const all = D.allCampaigns.filter((c) => c.spend > 4000 && c.status === "ACTIVE");
  const top3 = [...all].sort((a, b) => b.trueRoas - a.trueRoas).slice(0, 3);
  const worst3 = [...all].sort((a, b) => a.trueRoas - b.trueRoas).slice(0, 3);

  return (
    <div>
      {/* Verdict bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "14px 18px",
          marginBottom: 18,
          background: "var(--good-soft)",
          borderLeft: "3px solid var(--good)",
          borderRadius: "var(--r-md)",
          flexWrap: "wrap",
        }}
      >
        <div style={{ width: 32, height: 32, borderRadius: 9, background: "var(--good)", display: "grid", placeItems: "center", color: "white", flexShrink: 0 }}>
          <Icon name="check" size={16} stroke={2.4} />
        </div>
        <div style={{ flex: 1, minWidth: 220, fontSize: 14.5, color: "var(--fg)", lineHeight: 1.4 }}>
          <strong>You&apos;re profitable today — Net MER {fmtX(D.profit.netMer, 1)}</strong> on {fmtINR(D.today.revenue, { short: true })} revenue / {fmtINR(D.today.spend, { short: true })} spend.
          <span style={{ color: "var(--fg-3)" }}> ⚠ 2 campaigns flagged · {fmtINR(D.profit.rtoLoss / 30, { short: true })} RTO loss/day.</span>
        </div>
        <button className="btn is-sm">Review flags →</button>
        <button className="btn is-sm is-ghost">Ask Traqi why →</button>
      </div>

      {/* AI snapshot */}
      <div className="grid grid-3" style={{ marginBottom: 22 }}>
        <Card style={{ borderLeft: "3px solid var(--good)" }}>
          <CardHead title={<><Icon name="flame" size={13} />Win</>} chip="TODAY" />
          <div style={{ fontSize: 14, fontWeight: 550, color: "var(--fg)", marginBottom: 4, lineHeight: 1.35 }}>{D.dailySnapshot.win.headline}</div>
          <div style={{ fontSize: 12.5, color: "var(--fg-3)", lineHeight: 1.45 }}>{D.dailySnapshot.win.body}</div>
        </Card>
        <Card style={{ borderLeft: "3px solid var(--warn)" }}>
          <CardHead title={<><Icon name="alert" size={13} />Risk</>} chip="TODAY" />
          <div style={{ fontSize: 14, fontWeight: 550, color: "var(--fg)", marginBottom: 4, lineHeight: 1.35 }}>{D.dailySnapshot.risk.headline}</div>
          <div style={{ fontSize: 12.5, color: "var(--fg-3)", lineHeight: 1.45 }}>{D.dailySnapshot.risk.body}</div>
        </Card>
        <Card style={{ borderLeft: "3px solid var(--accent)" }}>
          <CardHead title={<><Icon name="sparkles" size={13} />Recommendation</>} chip="AI · 94%" />
          <div style={{ fontSize: 14, fontWeight: 550, color: "var(--fg)", marginBottom: 4, lineHeight: 1.35 }}>{D.dailySnapshot.recommendation.headline}</div>
          <div style={{ fontSize: 12.5, color: "var(--fg-3)", lineHeight: 1.45, marginBottom: 10 }}>{D.dailySnapshot.recommendation.body}</div>
          <button className="btn is-primary is-sm"><Icon name="zap" size={12} />One-tap apply</button>
        </Card>
      </div>

      {/* KPIs */}
      <div className="kpi-grid cols-4" style={{ marginBottom: 22 }}>
        <KPI
          primary
          label={<><Icon name="money" size={12} className="kpi__label-icon" />Net MER</>}
          value={<>{D.profit.netMer.toFixed(2)}<span className="unit">×</span></>}
          valueTone="accent"
          delta={pct(revDelta - spendDelta)}
          deltaTone={revDelta - spendDelta >= 0 ? "good" : "bad"}
          sub="after COGS, RTO, fees"
          spark={win.map((d) => d.revenue / Math.max(1, d.spend))}
          sparkColor="var(--accent)"
        />
        <KPI
          label={<><Icon name="target" size={12} className="kpi__label-icon" />Blended MER</>}
          value={<>{blendedRoas.toFixed(2)}<span className="unit">×</span></>}
          delta="gross"
          deltaTone="flat"
          sub={`${fmtINR(s.revenue, { short: true })} rev`}
          spark={win.map((d) => d.revenue / Math.max(1, d.spend))}
        />
        <KPI
          label={<><Icon name="cart" size={12} className="kpi__label-icon" />Orders</>}
          value={fmtNum(s.orders)}
          delta={pct(orderDelta)}
          deltaTone={s.orders >= p.orders ? "good" : "bad"}
          sub={`${s.newOrders} new · ${fmtINR(cac)} CAC`}
          spark={win.map((d) => d.orders)}
        />
        <KPI
          label={<><Icon name="alert" size={12} className="kpi__label-icon" />RTO Rate</>}
          value={`${(D.payment.blendedRto * 100).toFixed(0)}%`}
          valueTone="bad"
          delta="COD 31% · prepaid 6%"
          deltaTone="flat"
          sub={`${fmtINR(D.profit.rtoLoss, { short: true })} lost/30d`}
        />
      </div>

      {/* Audit health + trend */}
      <div className="grid" style={{ gridTemplateColumns: "320px 1fr", marginBottom: 22 }}>
        <Card>
          <CardHead
            title={<><Icon name="audit" size={13} />Audit Health</>}
            sub="Last run 9:14 am · 26 May"
            right={<button className="btn is-sm is-ghost">View →</button>}
          />
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 4 }}>
            <AuditRing score={D.audit.score} size={92} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, color: "var(--fg-3)", marginBottom: 4 }}>Verdict</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "var(--accent)", marginBottom: 8 }}>{D.audit.verdict}</div>
              <Sparkline data={D.auditHistory.slice().reverse().map((a) => a.score)} color="var(--accent)" width={140} height={28} />
              <div style={{ fontSize: 11, color: "var(--fg-4)", marginTop: 4 }}>8 weeks of history</div>
            </div>
          </div>
        </Card>
        <Card>
          <CardHead
            title={<><Icon name="activity" size={13} />Revenue vs Ad Spend</>}
            sub="Tracked revenue, last 7 days"
            right={
              <div className="row" style={{ gap: 12, fontSize: 11.5, color: "var(--fg-3)" }}>
                <span className="row" style={{ gap: 5 }}><span style={{ width: 9, height: 9, borderRadius: 3, background: "var(--accent)" }} />Revenue</span>
                <span className="row" style={{ gap: 5 }}><span style={{ width: 9, height: 9, borderRadius: 3, background: "var(--fg-4)" }} />Ad spend</span>
              </div>
            }
          />
          <TrendChart data={chartData} height={232} />
        </Card>
      </div>

      {/* Channel mix + top/worst */}
      <div className="grid" style={{ gridTemplateColumns: "1fr 1.4fr", marginBottom: 22 }}>
        <Card>
          <CardHead title={<><Icon name="campaign" size={13} />Channel mix</>} sub="Tracked revenue by source · 7d" />
          <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 8, alignItems: "center" }}>
            <Donut data={channels} centerValue={fmtINR(chTotal, { short: true })} centerLabel="Tracked" />
            <div className="stack" style={{ gap: 8 }}>
              {channels.map((c) => (
                <div key={c.name} className="row between">
                  <ChannelPill ch={c.ch} label={c.name} />
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--fg)" }}>
                    {((c.value / chTotal) * 100).toFixed(0)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>
        <Card>
          <CardHead title={<><Icon name="up" size={13} />True performers vs leaks</>} sub="Ranked by Traqi-tracked ROAS" right={<button className="btn is-sm is-ghost">Action Board →</button>} />
          <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            <div>
              <div style={{ fontSize: 11, color: "var(--good)", fontWeight: 600, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em" }}>Scale these</div>
              <div className="stack" style={{ gap: 10 }}>
                {top3.map((c) => (
                  <div key={c.id} className="row between">
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 12.5, color: "var(--fg)", fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 160 }}>{c.name}</div>
                      <div style={{ fontSize: 11, color: "var(--fg-4)" }}>{c.ch} · {fmtINR(c.spend, { short: true })}</div>
                    </div>
                    <span className="badge good">{fmtX(c.trueRoas)}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: "var(--bad)", fontWeight: 600, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em" }}>Fix or kill</div>
              <div className="stack" style={{ gap: 10 }}>
                {worst3.map((c) => (
                  <div key={c.id} className="row between">
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 12.5, color: "var(--fg)", fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 160 }}>{c.name}</div>
                      <div style={{ fontSize: 11, color: "var(--fg-4)" }}>{c.ch} · {fmtINR(c.spend, { short: true })}</div>
                    </div>
                    <span className="badge bad">{c.trueRoas === 0 ? "0×" : fmtX(c.trueRoas)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent journeys */}
      <Card>
        <CardHead
          title={<><Icon name="users" size={13} />Recent journeys</>}
          sub="Every sale is a clickable multi-touch journey"
          right={<button className="btn is-sm is-ghost">Truth Engine →</button>}
        />
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Path</th>
                <th>First → Last click</th>
                <th>Method</th>
                <th className="num">Value</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {D.journeys.slice(0, 8).map((j) => (
                <tr key={j.id} className="is-drill">
                  <td className="name">
                    {j.id.slice(-6)}
                    {j.isNew && <span className="badge accent" style={{ marginLeft: 6 }}>NEW</span>}
                  </td>
                  <td style={{ color: "var(--fg-3)", maxWidth: 180, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{j.email}</td>
                  <td>
                    <span className="row" style={{ gap: 3 }}>
                      {j.touches.map((t, i) => (
                        <React.Fragment key={i}>
                          <ChannelPill ch={t} label={t} />
                          {i < j.touches.length - 1 && <Icon name="chevronR" size={10} />}
                        </React.Fragment>
                      ))}
                    </span>
                  </td>
                  <td style={{ color: "var(--fg-3)" }}>{j.firstClick} → {j.lastClick}</td>
                  <td><span className="badge">{j.method}</span></td>
                  <td className="num">{fmtINR(j.total)}</td>
                  <td style={{ color: "var(--fg-4)", whiteSpace: "nowrap" }}>{j.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
