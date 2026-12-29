"use client";

import { useState } from "react";
import type { ResumeProject } from "@/data/resume";

export function ProjectVisual({ type }: { type: ResumeProject["visualType"] }) {
  switch (type) {
    case "powerbi":
      return <PowerBIMiniVisual />;
    case "yolo":
      return <YoloDroneVisual />;
    case "expense":
      return <ExpenseTrackerVisual />;
    case "morph":
      return <ImageMorphInteractive />;
  }
}

function PowerBIMiniVisual() {
  return (
    <div className="flex h-44 w-full flex-col justify-between rounded-xl border border-line bg-obsidian p-4 text-white">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-teal-bright">
          Sales & Customer BI
        </span>
        <span className="rounded bg-amber-bright/15 px-1.5 py-0.5 font-mono text-[10px] text-amber-bright">
          2 Pages
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          { k: "Top Cat", v: "Electronics" },
          { k: "Top Region", v: "South" },
          { k: "Audit", v: "258 vs 260" },
        ].map((d) => (
          <div key={d.k} className="rounded-lg border border-line-dark bg-obsidian-soft p-2">
            <p className="font-mono text-[9px] uppercase text-zinc-500">{d.k}</p>
            <p className="mt-0.5 truncate text-[11px] font-semibold text-white">{d.v}</p>
          </div>
        ))}
      </div>
      <div className="flex h-10 items-end gap-1.5">
        {[38, 52, 46, 66, 61, 78, 84, 72, 95, 88].map((h, i) => (
          <div
            key={i}
            className={`flex-1 rounded-t-sm ${
              i === 8 ? "bg-amber-bright" : "bg-teal-bright/70"
            }`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </div>
  );
}

function YoloDroneVisual() {
  const boxes = [
    { x: 34, y: 36, w: 38, h: 24, label: "obj_01", color: "#14b8a6" },
    { x: 118, y: 24, w: 30, h: 22, label: "obj_02", color: "#f59e0b" },
    { x: 186, y: 58, w: 34, h: 26, label: "obj_03", color: "#14b8a6" },
    { x: 84, y: 78, w: 28, h: 20, label: "obj_04", color: "#14b8a6" },
    { x: 244, y: 30, w: 26, h: 20, label: "obj_05", color: "#f59e0b" },
  ];

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-line-dark bg-[#0c1012]">
      <svg
        viewBox="0 0 300 130"
        className="h-full w-full"
        aria-label="Schematic diagram of YOLOv10 small-object detection bounding boxes on aerial drone grid"
      >
        <defs>
          <pattern id="droneGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect width="300" height="130" fill="url(#droneGrid)" />
        {/* Stylized aerial road/terrain lines */}
        <path
          d="M0 95 Q 90 65 180 88 T 300 50"
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="12"
        />
        <path
          d="M0 95 Q 90 65 180 88 T 300 50"
          fill="none"
          stroke="rgba(255,255,255,0.09)"
          strokeDasharray="6 6"
          strokeWidth="1"
        />
        <path
          d="M110 0 L 145 130"
          fill="none"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth="8"
        />
        {/* Detection boxes */}
        {boxes.map((b) => (
          <g key={b.label}>
            <rect
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              fill={`${b.color}1A`}
              stroke={b.color}
              strokeWidth="1.2"
              rx="2"
            />
            <rect x={b.x} y={b.y - 10} width="32" height="10" fill={b.color} rx="1.5" />
            <text
              x={b.x + 3}
              y={b.y - 2.5}
              fill="#0e1113"
              fontSize="6.5"
              fontFamily="monospace"
              fontWeight="700"
            >
              {b.label}
            </text>
          </g>
        ))}
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/10 bg-obsidian/85 px-3 py-1.5 backdrop-blur-sm">
        <span className="font-mono text-[10px] text-teal-bright">YOLOv10 · Aerial View</span>
        <span className="font-mono text-[10px] text-zinc-400">Eval: Precision · Recall · mAP</span>
      </div>
    </div>
  );
}

function ExpenseTrackerVisual() {
  const categories = [
    { name: "Food & Dining", pct: 68, color: "bg-teal" },
    { name: "Transport", pct: 42, color: "bg-amber" },
    { name: "Utilities", pct: 54, color: "bg-obsidian" },
    { name: "Subscriptions", pct: 28, color: "bg-teal/60" },
  ];

  return (
    <div className="flex h-44 w-full flex-col justify-between rounded-xl border border-line bg-canvas p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-ink-muted">
          Category Summary Layout
        </span>
        <span className="rounded-full border border-teal/25 bg-teal/10 px-2 py-0.5 font-mono text-[10px] font-medium text-teal">
          Budget View
        </span>
      </div>
      <div className="space-y-2.5">
        {categories.map((cat) => (
          <div key={cat.name} className="space-y-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-medium text-ink-secondary">{cat.name}</span>
              <span className="font-mono text-[10px] text-ink-muted">Logged</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
              <div className={`h-full rounded-full ${cat.color}`} style={{ width: `${cat.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Interactive SVG triangulation morph preview illustrating Python + OpenCV affine warping
const SHAPE_A: [number, number][] = [
  [150, 18],
  [210, 44],
  [222, 92],
  [150, 114],
  [78, 92],
  [90, 44],
  [150, 64],
];

const SHAPE_B: [number, number][] = [
  [150, 10],
  [234, 30],
  [200, 104],
  [150, 96],
  [100, 104],
  [66, 30],
  [150, 56],
];

const TRIANGLES: [number, number, number][] = [
  [0, 1, 6],
  [1, 2, 6],
  [2, 3, 6],
  [3, 4, 6],
  [4, 5, 6],
  [5, 0, 6],
];

function ImageMorphInteractive() {
  const [t, setT] = useState(45);
  const alpha = t / 100;

  const verts = SHAPE_A.map(([ax, ay], i) => {
    const [bx, by] = SHAPE_B[i];
    return [ax + (bx - ax) * alpha, ay + (by - ay) * alpha] as [number, number];
  });

  const fillAlpha = 0.14 + alpha * 0.14;

  return (
    <div className="flex h-44 w-full flex-col justify-between rounded-xl border border-line bg-canvas p-3">
      <div className="flex items-center justify-between px-1">
        <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-ink-muted">
          Interactive Triangulation Morph
        </span>
        <span className="font-mono text-[10px] font-semibold text-teal tabular-nums">
          α = {alpha.toFixed(2)}
        </span>
      </div>

      <svg
        viewBox="0 0 300 120"
        className="h-24 w-full"
        aria-label="Interactive affine triangulation morph demo"
      >
        {TRIANGLES.map(([i, j, k], idx) => {
          const pts = `${verts[i][0]},${verts[i][1]} ${verts[j][0]},${verts[j][1]} ${verts[k][0]},${verts[k][1]}`;
          const shade = idx % 2 === 0 ? `rgba(15,118,110,${fillAlpha})` : `rgba(180,83,9,${fillAlpha * 0.72})`;
          return (
            <polygon
              key={idx}
              points={pts}
              fill={shade}
              stroke="#0f766e"
              strokeWidth="1"
              strokeOpacity="0.65"
            />
          );
        })}
        {verts.map(([vx, vy], i) => (
          <circle key={i} cx={vx} cy={vy} r="2.6" fill="#0e1113" />
        ))}
      </svg>

      <div className="flex items-center gap-2.5 px-1">
        <span className="font-mono text-[10px] text-ink-muted">Src A</span>
        <input
          type="range"
          min={0}
          max={100}
          value={t}
          onChange={(e) => setT(Number(e.target.value))}
          className="morph-slider"
          aria-label="Morph blend ratio between source A and source B"
        />
        <span className="font-mono text-[10px] text-ink-muted">Src B</span>
      </div>
    </div>
  );
}
