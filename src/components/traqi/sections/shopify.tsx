"use client";

import React from "react";
import { Icon } from "../icon";
import { Card, CardHead, KPI, Bar, Donut } from "../ui";
import { fmtINR, fmtNum, pct } from "../format";
import { TRAQI } from "../data";

const TABS = ["Profit & Store", "Products", "Custom board"] as const;
type Tab = (typeof TABS)[number];

export function SectionShopify() {
  const D = TRAQI;
  const [tab, setTab] = React.useState<Tab>("Profit & Store");

  const revenue = D.last30.revenue;
  const cogs = Math.round(revenue * D.profit.cogsPct);
  const adSpend = D.last30.spend;
  const fees = Math.round(revenue * 0.04);
  const rto = D.profit.rtoLoss;
  const net = revenue - cogs - adSpend - fees - rto;

  const waterfall = [
    { label: "Gross revenue", value: revenue, tone: "var(--fg)" },
    { label: "− COGS (38%)", value: -cogs, tone: "var(--bad)" },
    { label: "− Ad spend", value: -adSpend, tone: "var(--bad)" },
    { label: "− Fees & shipping", value: -fees, tone: "var(--bad)" },
    { label: "− RTO loss", value: -rto, tone: "var(--bad)" },
    { label: "= Net profit", value: net, tone: "var(--good)" },
  ];

  const codSplit = [
    { name: "Prepaid", value: revenue * (1 - D.payment.codShare), color: "var(--good)" },
    { name: "COD", value: revenue * D.payment.codShare, color: "var(--warn)" },
  ];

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
        <KPI primary label={<><Icon name="money" size={12} className="kpi__label-icon" />Net profit</>} value={fmtINR(net, { short: true })} valueTone="accent" delta={pct(8.4)} deltaTone="good" sub="after everything · 30d" />
        <KPI label={<><Icon name="percent" size={12} className="kpi__label-icon" />Margin</>} value={`${((net / revenue) * 100).toFixed(0)}%`} delta={pct(1.9)} deltaTone="good" sub="net / gross" />
        <KPI label={<><Icon name="truck" size={12} className="kpi__label-icon" />RTO loss</>} value={fmtINR(rto, { short: true })} valueTone="bad" delta="COD 31%" deltaTone="bad" sub="returns to origin" />
        <KPI label={<><Icon name="wallet" size={12} className="kpi__label-icon" />COD share</>} value={`${(D.payment.codShare * 100).toFixed(0)}%`} delta="of orders" deltaTone="flat" sub="prepaid is safer" />
      </div>

      {tab === "Profit & Store" && (
        <div className="grid" style={{ gridTemplateColumns: "1.5fr 1fr", marginBottom: 22 }}>
          <Card>
            <CardHead title={<><Icon name="money" size={13} />Profit waterfall</>} sub="Where every rupee of revenue actually goes · last 30 days" />
            <div className="stack" style={{ gap: 6, marginTop: 4 }}>
              {waterfall.map((w) => {
                const widthPct = (Math.abs(w.value) / revenue) * 100;
                const isTotal = w.label.startsWith("=");
                return (
                  <div key={w.label} className="row" style={{ gap: 12, alignItems: "center", padding: isTotal ? "10px 0 0" : "0", borderTop: isTotal ? "1px solid var(--border)" : "none", marginTop: isTotal ? 6 : 0 }}>
                    <div style={{ width: 150, fontSize: 12.5, color: isTotal ? "var(--fg)" : "var(--fg-3)", fontWeight: isTotal ? 600 : 400 }}>{w.label}</div>
                    <div style={{ flex: 1 }}>
                      <span className="bar" style={{ background: "transparent" }}>
                        <span style={{ width: `${widthPct}%`, background: w.tone }} />
                      </span>
                    </div>
                    <div style={{ width: 90, textAlign: "right", fontFamily: "var(--font-mono)", fontSize: 12.5, color: w.tone, fontWeight: isTotal ? 600 : 400 }}>
                      {fmtINR(w.value, { short: true })}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
          <Card>
            <CardHead title={<><Icon name="wallet" size={13} />Payment mix</>} sub="Prepaid vs COD · revenue split" />
            <Donut data={codSplit} centerValue={`${(D.payment.codShare * 100).toFixed(0)}%`} centerLabel="COD" />
            <div className="insight is-warn" style={{ marginTop: 12, marginBottom: 0 }}>
              <div className="insight__icon"><Icon name="alert" size={16} /></div>
              <div className="insight__body" style={{ fontSize: 12.5 }}>
                COD orders return at <strong>31%</strong> vs <strong>6%</strong> prepaid. Pushing prepaid via WhatsApp could recover{" "}
                <strong>{fmtINR(rto * 0.4, { short: true })}/mo</strong>.
              </div>
            </div>
          </Card>
        </div>
      )}

      {tab === "Products" && (
        <Card>
          <CardHead title={<><Icon name="package" size={13} />Products</>} sub="Net contribution after returns & margin" right={<button className="btn is-sm is-ghost"><Icon name="download" size={12} />CSV</button>} />
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>SKU</th>
                  <th className="num">Price</th>
                  <th className="num">Units</th>
                  <th className="num">Revenue</th>
                  <th style={{ width: 130 }}>Return rate</th>
                  <th className="num">Margin</th>
                </tr>
              </thead>
              <tbody>
                {D.products.map((p) => (
                  <tr key={p.sku} className="is-drill">
                    <td className="name">{p.name}</td>
                    <td style={{ fontFamily: "var(--font-mono)", color: "var(--fg-4)" }}>{p.sku}</td>
                    <td className="num">{fmtINR(p.price)}</td>
                    <td className="num">{fmtNum(p.units)}</td>
                    <td className="num">{fmtINR(p.revenue, { short: true })}</td>
                    <td>
                      <div className="row" style={{ gap: 8 }}>
                        <Bar pct={p.returns * 100 * 3} tone={p.returns > 0.15 ? "bad" : p.returns > 0.1 ? "warn" : "good"} />
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--fg-3)" }}>{(p.returns * 100).toFixed(0)}%</span>
                      </div>
                    </td>
                    <td className="num" style={{ color: p.margin >= 0.55 ? "var(--good)" : "var(--fg)", fontWeight: 600 }}>{(p.margin * 100).toFixed(0)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === "Custom board" && (
        <Card style={{ padding: 48, textAlign: "center" }}>
          <div style={{ width: 48, height: 48, margin: "0 auto 14px", borderRadius: 14, background: "var(--accent-soft)", color: "var(--accent)", display: "grid", placeItems: "center" }}>
            <Icon name="layers" size={22} />
          </div>
          <div style={{ fontSize: 16, fontWeight: 600, color: "var(--fg)", marginBottom: 6 }}>Your profit board</div>
          <div style={{ fontSize: 13, color: "var(--fg-3)", maxWidth: 420, margin: "0 auto 16px" }}>
            Compose KPI, line, bar, donut, table and funnel cards into a layout that matches how you run the store.
          </div>
          <button className="btn is-primary"><Icon name="plus" size={13} />Add your first card</button>
        </Card>
      )}
    </div>
  );
}
