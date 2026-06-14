"use client";

import React from "react";
import { Icon } from "../icon";
import { Card, CardHead, Bar } from "../ui";
import { TRAQI } from "../data";

const SUBNAV = ["Integrations", "Tracking", "Cost & Margin", "Pixel Health"] as const;
type View = (typeof SUBNAV)[number];

const PIXEL_EVENTS = [
  { name: "PageView", health: 99, vol: "1.2M" },
  { name: "ViewContent", health: 97, vol: "486k" },
  { name: "AddToCart", health: 94, vol: "92k" },
  { name: "InitiateCheckout", health: 86, vol: "31k" },
  { name: "Purchase", health: 99, vol: "6.4k" },
];

export function SectionSettings() {
  const D = TRAQI;
  const [view, setView] = React.useState<View>("Integrations");

  return (
    <div>
      <div className="row" style={{ gap: 6, marginBottom: 18, flexWrap: "wrap" }}>
        {SUBNAV.map((v) => (
          <button key={v} className={`chip ${v === view ? "is-active" : ""}`} onClick={() => setView(v)}>
            {v}
          </button>
        ))}
      </div>

      {view === "Integrations" && (
        <div className="grid grid-3">
          {D.integrations.map((i) => (
            <Card key={i.name}>
              <div className="row between" style={{ alignItems: "flex-start" }}>
                <div className="row" style={{ gap: 10 }}>
                  <span style={{ width: 34, height: 34, borderRadius: 9, background: i.color, display: "grid", placeItems: "center", color: "#fff", fontWeight: 700, fontSize: 14 }}>
                    {i.name[0]}
                  </span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "var(--fg)" }}>{i.name}</div>
                    <div style={{ fontSize: 11.5, color: "var(--fg-4)", marginTop: 2 }}>{i.detail}</div>
                  </div>
                </div>
                {i.status === "connected" ? (
                  <span className="badge good"><span className="dot" />Live</span>
                ) : (
                  <span className="badge">Connect</span>
                )}
              </div>
              <div className="row" style={{ gap: 6, marginTop: 14 }}>
                <button className="btn is-sm" style={{ flex: 1 }}>{i.status === "connected" ? "Manage" : "Connect"}</button>
                {i.status === "connected" && <button className="btn is-sm is-ghost">Sync</button>}
              </div>
            </Card>
          ))}
        </div>
      )}

      {view === "Pixel Health" && (
        <Card>
          <CardHead title={<><Icon name="activity" size={13} />Pixel &amp; event health</>} sub="Server + browser event coverage, last 24h" right={<span className="badge warn">1 needs attention</span>} />
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Event</th>
                  <th className="num">Volume</th>
                  <th style={{ width: 240 }}>Match quality</th>
                  <th className="num">Health</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {PIXEL_EVENTS.map((e) => (
                  <tr key={e.name}>
                    <td className="name">{e.name}</td>
                    <td className="num">{e.vol}</td>
                    <td><Bar pct={e.health} tone={e.health >= 95 ? "good" : e.health >= 90 ? "warn" : "bad"} /></td>
                    <td className="num" style={{ fontWeight: 600 }}>{e.health}%</td>
                    <td>
                      <span className={`verdict ${e.health >= 95 ? "scale" : e.health >= 90 ? "watch" : "kill"}`}>
                        {e.health >= 95 ? "Healthy" : e.health >= 90 ? "Degraded" : "Check pixel"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {view === "Tracking" && (
        <Card>
          <CardHead title={<><Icon name="truth" size={13} />Tracking configuration</>} sub="How Traqi attributes every sale" />
          <div className="stack" style={{ gap: 14 }}>
            {[
              { label: "Attribution window", value: "30-day click · 1-day view", on: true },
              { label: "Server-side (CAPI) tracking", value: "Enabled for Meta & Google", on: true },
              { label: "Cross-device stitching", value: "Cookie + fingerprint + landing-site", on: true },
              { label: "Post-purchase survey", value: "“How did you hear about us?”", on: true },
              { label: "ChatGPT / AI referral capture", value: "Beta — catching referral traffic", on: true },
            ].map((r) => (
              <div key={r.label} className="row between" style={{ paddingBottom: 14, borderBottom: "1px solid var(--border-soft)" }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "var(--fg)" }}>{r.label}</div>
                  <div style={{ fontSize: 12, color: "var(--fg-3)", marginTop: 2 }}>{r.value}</div>
                </div>
                <span className="badge good"><span className="dot" />On</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {view === "Cost & Margin" && (
        <div className="grid grid-2">
          <Card>
            <CardHead title={<><Icon name="money" size={13} />Margin assumptions</>} sub="Used across every profit calculation" />
            <div className="stack" style={{ gap: 16, marginTop: 4 }}>
              {[
                { label: "Average COGS", value: "38%", hint: "of revenue" },
                { label: "Payment + gateway fees", value: "2.4%", hint: "blended" },
                { label: "Shipping / fulfilment", value: "₹70", hint: "per order" },
                { label: "RTO cost", value: "₹120", hint: "per returned COD order" },
              ].map((r) => (
                <div key={r.label} className="row between">
                  <div>
                    <div style={{ fontSize: 13, color: "var(--fg)", fontWeight: 500 }}>{r.label}</div>
                    <div style={{ fontSize: 11.5, color: "var(--fg-4)" }}>{r.hint}</div>
                  </div>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 600, color: "var(--accent)" }}>{r.value}</span>
                </div>
              ))}
            </div>
            <button className="btn is-primary is-sm" style={{ marginTop: 18 }}><Icon name="check" size={12} />Save assumptions</button>
          </Card>
          <Card>
            <CardHead title={<><Icon name="package" size={13} />Per-SKU margin</>} sub="Override COGS for individual products" />
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Product</th><th className="num">Price</th><th className="num">Margin</th></tr></thead>
                <tbody>
                  {D.products.map((p) => (
                    <tr key={p.sku}>
                      <td className="name">{p.name}</td>
                      <td className="num">₹{p.price}</td>
                      <td className="num" style={{ fontWeight: 600, color: p.margin >= 0.55 ? "var(--good)" : "var(--fg)" }}>{(p.margin * 100).toFixed(0)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
