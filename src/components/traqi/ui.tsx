"use client";

import React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar as RBar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { Icon } from "./icon";
import { fmtINR } from "./format";

/* ---------- Card ---------- */
export function Card({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`card ${className}`} style={style}>
      {children}
    </div>
  );
}

export function CardHead({
  title,
  sub,
  chip,
  right,
}: {
  title: React.ReactNode;
  sub?: React.ReactNode;
  chip?: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <div className="card-head">
      <div>
        <div className="card-title">
          {title}
          {chip && <span className="card-title__chip">{chip}</span>}
        </div>
        {sub && <div className="card-sub">{sub}</div>}
      </div>
      {right && <div className="row" style={{ gap: 6 }}>{right}</div>}
    </div>
  );
}

/* ---------- KPI ---------- */
export function KPI({
  label,
  value,
  delta,
  deltaTone = "good",
  sub,
  spark,
  sparkColor = "var(--fg-4)",
  primary = false,
  valueTone,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
  delta?: React.ReactNode;
  deltaTone?: "good" | "bad" | "flat";
  sub?: React.ReactNode;
  spark?: number[];
  sparkColor?: string;
  primary?: boolean;
  valueTone?: "accent" | "bad" | "good";
}) {
  const toneCls =
    deltaTone === "bad" ? "is-bad" : deltaTone === "flat" ? "is-flat" : "";
  const valueStyle: React.CSSProperties =
    valueTone === "bad"
      ? { color: "var(--bad)" }
      : valueTone === "good"
      ? { color: "var(--good)" }
      : {};
  return (
    <div className={`kpi ${primary ? "is-primary" : ""}`}>
      <div className="kpi__label">{label}</div>
      <div className="kpi__value" style={valueStyle}>
        {value}
      </div>
      <div className="kpi__foot">
        {delta != null && (
          <span className={`kpi__delta ${toneCls}`}>
            {deltaTone === "good" && <Icon name="up" size={11} />}
            {deltaTone === "bad" && <Icon name="down" size={11} />}
            {delta}
          </span>
        )}
        {sub && <span>{sub}</span>}
      </div>
      {spark && spark.length > 1 && (
        <div className="kpi__spark">
          <Sparkline data={spark} color={sparkColor} width={80} height={28} />
        </div>
      )}
    </div>
  );
}

/* ---------- Badges / pills ---------- */
export function Badge({
  children,
  tone,
}: {
  children: React.ReactNode;
  tone?: "good" | "bad" | "warn" | "accent" | "solid";
}) {
  return <span className={`badge ${tone ?? ""}`}>{children}</span>;
}

export function Verdict({ kind }: { kind: string }) {
  const labels: Record<string, string> = {
    scale: "Scale",
    kill: "Kill",
    watch: "Fix",
    truth: "Hold",
    over: "Inflated",
  };
  const cls =
    kind === "over" ? "truth" : kind === "watch" ? "watch" : kind;
  return <span className={`verdict ${cls}`}>{labels[kind] ?? kind}</span>;
}

export function ChannelPill({ ch, label }: { ch: string; label?: string }) {
  return (
    <span className={`channel-pill ${ch}`}>
      <span className="pip" />
      {label ?? ch}
    </span>
  );
}

export function Bar({
  pct,
  tone,
}: {
  pct: number;
  tone?: "good" | "bad" | "warn" | "muted";
}) {
  return (
    <span className={`bar ${tone ?? ""}`}>
      <span style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} />
    </span>
  );
}

export function Insight({
  tone = "accent",
  icon = "sparkles",
  children,
}: {
  tone?: "good" | "warn" | "bad" | "accent";
  icon?: string;
  children: React.ReactNode;
}) {
  const cls =
    tone === "good" ? "is-good" : tone === "warn" ? "is-warn" : tone === "bad" ? "is-bad" : "";
  return (
    <div className={`insight ${cls}`}>
      <div className="insight__icon">
        <Icon name={icon} size={18} />
      </div>
      <div className="insight__body">{children}</div>
    </div>
  );
}

/* ---------- Sparkline (inline SVG) ---------- */
export function Sparkline({
  data,
  color = "var(--accent)",
  width = 120,
  height = 28,
}: {
  data: number[];
  color?: string;
  width?: number;
  height?: number;
}) {
  const id = React.useId();
  if (!data.length) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const step = width / (data.length - 1 || 1);
  const pts = data.map((v, i) => {
    const x = i * step;
    const y = height - ((v - min) / range) * (height - 4) - 2;
    return [x, y] as const;
  });
  const d = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const area = `${d} L${width},${height} L0,${height} Z`;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${id})`} />
      <path d={d} stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------- Audit ring ---------- */
export function AuditRing({ score, size = 92 }: { score: number; size?: number }) {
  const r = (size - 10) / 2;
  const c = 2 * Math.PI * r;
  const off = c - (score / 100) * c;
  const color = score >= 70 ? "var(--good)" : score >= 60 ? "var(--warn)" : "var(--bad)";
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="var(--surface-3)" strokeWidth={7} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={7}
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={off}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: "stroke-dashoffset .6s ease" }}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "grid",
          placeItems: "center",
          flexDirection: "column",
        }}
      >
        <div style={{ fontSize: size * 0.3, fontWeight: 600, color: "var(--fg)", fontFamily: "var(--font-display)", lineHeight: 1 }}>
          {score}
        </div>
        <div style={{ fontSize: 9, color: "var(--fg-4)", fontFamily: "var(--font-mono)" }}>/ 100</div>
      </div>
    </div>
  );
}

/* ---------- Tooltip ---------- */
type TTPayload = { name?: string; value?: number; color?: string; dataKey?: string };
function ChartTooltip({ active, payload, label, money = true }: { active?: boolean; payload?: TTPayload[]; label?: string; money?: boolean }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 10,
        boxShadow: "var(--shadow-pop)",
        padding: "8px 10px",
        fontSize: 12,
      }}
    >
      <div style={{ color: "var(--fg-3)", marginBottom: 4, fontFamily: "var(--font-mono)", fontSize: 10.5 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} className="row between" style={{ gap: 16, color: "var(--fg)" }}>
          <span className="row" style={{ gap: 6 }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: p.color }} />
            {p.name}
          </span>
          <strong style={{ fontFamily: "var(--font-mono)", fontWeight: 600 }}>
            {money ? fmtINR(p.value ?? 0, { short: true }) : (p.value ?? 0).toLocaleString("en-IN")}
          </strong>
        </div>
      ))}
    </div>
  );
}

/* ---------- Trend chart (revenue area + spend line) ---------- */
export function TrendChart({
  data,
  height = 260,
  keys = [
    { key: "revenue", name: "Revenue", color: "var(--accent)", area: true },
    { key: "spend", name: "Ad spend", color: "var(--fg-4)", area: false, dashed: true },
  ],
  money = true,
}: {
  data: Array<Record<string, number | string>>;
  height?: number;
  keys?: { key: string; name: string; color: string; area?: boolean; dashed?: boolean }[];
  money?: boolean;
}) {
  const gid = React.useId().replace(/:/g, "");
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 6, left: 6, bottom: 0 }}>
        <defs>
          {keys.map((k, i) => (
            <linearGradient key={i} id={`${gid}-${i}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={k.color} stopOpacity={0.22} />
              <stop offset="100%" stopColor={k.color} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid stroke="var(--border-soft)" strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="label" tick={{ fontSize: 10, fill: "var(--fg-4)" }} tickLine={false} axisLine={false} minTickGap={28} />
        <YAxis
          tick={{ fontSize: 10, fill: "var(--fg-4)" }}
          tickLine={false}
          axisLine={false}
          width={44}
          tickFormatter={(v: number) => (money ? fmtINR(v, { short: true, decimals: 0 }) : `${v}`)}
        />
        <Tooltip content={<ChartTooltip money={money} />} />
        {keys.map((k, i) => (
          <Area
            key={k.key}
            type="monotone"
            dataKey={k.key}
            name={k.name}
            stroke={k.color}
            strokeWidth={k.dashed ? 1.6 : 2.4}
            strokeDasharray={k.dashed ? "5 4" : undefined}
            fill={k.area ? `url(#${gid}-${i})` : "transparent"}
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0 }}
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  );
}

/* ---------- Donut ---------- */
export function Donut({
  data,
  height = 200,
  centerLabel,
  centerValue,
}: {
  data: { name: string; value: number; color: string }[];
  height?: number;
  centerLabel?: string;
  centerValue?: string;
}) {
  return (
    <div style={{ position: "relative" }}>
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="92%" paddingAngle={2} stroke="none">
            {data.map((d, i) => (
              <Cell key={i} fill={d.color} />
            ))}
          </Pie>
          <Tooltip content={<ChartTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      {(centerValue || centerLabel) && (
        <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", pointerEvents: "none" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 20, fontWeight: 600, color: "var(--fg)", fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}>
              {centerValue}
            </div>
            <div style={{ fontSize: 10.5, color: "var(--fg-4)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.04em" }}>
              {centerLabel}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Mini bar chart ---------- */
export function MiniBars({
  data,
  height = 200,
  money = true,
}: {
  data: { label: string; value: number; color?: string }[];
  height?: number;
  money?: boolean;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 8, right: 6, left: 6, bottom: 0 }}>
        <CartesianGrid stroke="var(--border-soft)" strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="label" tick={{ fontSize: 10, fill: "var(--fg-4)" }} tickLine={false} axisLine={false} />
        <YAxis tick={{ fontSize: 10, fill: "var(--fg-4)" }} tickLine={false} axisLine={false} width={42} tickFormatter={(v: number) => (money ? fmtINR(v, { short: true, decimals: 0 }) : `${v}`)} />
        <Tooltip cursor={{ fill: "var(--surface-2)" }} content={<ChartTooltip money={money} />} />
        <RBar dataKey="value" radius={[5, 5, 0, 0]}>
          {data.map((d, i) => (
            <Cell key={i} fill={d.color ?? "var(--accent)"} />
          ))}
        </RBar>
      </BarChart>
    </ResponsiveContainer>
  );
}

/* ---------- Funnel row ---------- */
export function FunnelRow({
  label,
  value,
  pct,
  display,
}: {
  label: string;
  value: number;
  pct: number;
  display: string;
}) {
  return (
    <div className="funnel-row">
      <div className="funnel-row__label">{label}</div>
      <div className="funnel-row__bar">
        <div className="funnel-row__fill" style={{ width: `${pct}%` }}>
          {pct > 18 ? `${pct.toFixed(0)}%` : ""}
        </div>
      </div>
      <div className="funnel-row__value">{display}</div>
    </div>
  );
}
