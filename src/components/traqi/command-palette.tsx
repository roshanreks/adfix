"use client";

import React from "react";
import { Icon } from "./icon";

type NavEntry = { id: string; label: string; icon: string };

const ACTIONS: { id: string; label: string; icon: string; route?: string }[] = [
  { id: "run-audit", label: "Run a fresh audit", icon: "audit", route: "attribution" },
  { id: "export", label: "Export current view as PDF", icon: "download" },
  { id: "kill", label: "Review campaigns flagged to Kill", icon: "alert", route: "actionboard" },
  { id: "scale", label: "Scale top retargeting campaign", icon: "up", route: "actionboard" },
  { id: "digest", label: "Send daily WhatsApp digest now", icon: "whatsapp", route: "alerts" },
];

export function CommandPalette({
  open,
  setOpen,
  nav,
  onNavigate,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
  nav: NavEntry[];
  onNavigate: (id: string) => void;
}) {
  const [q, setQ] = React.useState("");
  const [active, setActive] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (open) {
      setQ("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const ql = q.toLowerCase();
  const navMatches = nav.filter((n) => n.label.toLowerCase().includes(ql));
  const actMatches = ACTIONS.filter((a) => a.label.toLowerCase().includes(ql));
  const flat = [
    ...navMatches.map((n) => ({ kind: "nav" as const, ...n })),
    ...actMatches.map((a) => ({ kind: "act" as const, ...a })),
  ];

  const run = (i: number) => {
    const item = flat[i];
    if (!item) return;
    if (item.kind === "nav") onNavigate(item.id);
    else if (item.route) onNavigate(item.route);
    setOpen(false);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, flat.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(active);
    }
  };

  if (!open) return null;

  return (
    <div className="cmdk-overlay" onClick={() => setOpen(false)}>
      <div className="cmdk" onClick={(e) => e.stopPropagation()}>
        <input
          ref={inputRef}
          className="cmdk__input"
          placeholder="Search pages, ask Traqi, jump to an action…"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKey}
        />
        <div className="cmdk__list">
          {navMatches.length > 0 && <div className="cmdk__group-label">Pages</div>}
          {navMatches.map((n) => {
            const i = flat.findIndex((f) => f.kind === "nav" && f.id === n.id);
            return (
              <div
                key={n.id}
                className={`cmdk__item ${i === active ? "is-active" : ""}`}
                onMouseEnter={() => setActive(i)}
                onClick={() => run(i)}
              >
                <Icon name={n.icon} size={15} />
                <span>{n.label}</span>
                <span className="kbd">↵</span>
              </div>
            );
          })}
          {actMatches.length > 0 && <div className="cmdk__group-label">Actions</div>}
          {actMatches.map((a) => {
            const i = flat.findIndex((f) => f.kind === "act" && f.id === a.id);
            return (
              <div
                key={a.id}
                className={`cmdk__item ${i === active ? "is-active" : ""}`}
                onMouseEnter={() => setActive(i)}
                onClick={() => run(i)}
              >
                <Icon name={a.icon} size={15} />
                <span>{a.label}</span>
              </div>
            );
          })}
          {flat.length === 0 && (
            <div style={{ padding: "20px 14px", color: "var(--fg-4)", fontSize: 13 }}>
              No matches. Try “channels”, “kill”, or “digest”.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
