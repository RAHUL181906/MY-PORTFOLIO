"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart3,
  Users,
  SlidersHorizontal,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  ShoppingBag,
  Info,
} from "lucide-react";
import {
  PREVIEW_ROWS,
  DISTINCT_CUSTOMER_AUDIT,
  TOP_CUSTOMERS_PREVIEW,
  type PreviewRegion,
  type PreviewCategory,
  type PreviewYear,
  type PreviewQuarter,
} from "@/data/resume";

const YEARS: PreviewYear[] = ["All", "2024", "2025"];
const QUARTERS: PreviewQuarter[] = ["All", "Q1", "Q2", "Q3", "Q4"];
const REGIONS: PreviewRegion[] = ["All", "South", "West", "North", "East"];
const CATEGORIES: PreviewCategory[] = [
  "All",
  "Electronics",
  "Home & Kitchen",
  "Apparel",
  "Accessories",
];

const formatCurrency = (val: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(val);

export function PowerBIShowcase() {
  const [page, setPage] = useState<"sales" | "customers">("sales");
  const [year, setYear] = useState<PreviewYear>("All");
  const [quarter, setQuarter] = useState<PreviewQuarter>("All");
  const [region, setRegion] = useState<PreviewRegion>("All");
  const [category, setCategory] = useState<PreviewCategory>("All");
  const [hoveredMonth, setHoveredMonth] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return PREVIEW_ROWS.filter((row) => {
      if (year !== "All" && row.year !== year) return false;
      if (quarter !== "All" && row.quarter !== quarter) return false;
      if (region !== "All" && row.region !== region) return false;
      if (category !== "All" && row.category !== category) return false;
      return true;
    });
  }, [year, quarter, region, category]);

  const metrics = useMemo(() => {
    let sales = 0;
    let cost = 0;
    let orders = 0;
    for (const r of filtered) {
      sales += r.sales;
      cost += r.cost;
      orders += r.orders;
    }
    const profit = sales - cost;
    const aov = orders > 0 ? sales / orders : 0;
    const margin = sales > 0 ? (profit / sales) * 100 : 0;
    // Mirror exact 258 overall vs regional count proportion when unfiltered
    const activeCustomers =
      year === "All" && quarter === "All" && region === "All" && category === "All"
        ? 258
        : Math.max(
            18,
            Math.round(
              258 *
                (filtered.length / PREVIEW_ROWS.length) *
                (filtered.length === PREVIEW_ROWS.length ? 1 : 1.18)
            )
          );
    return {
      sales,
      cost,
      profit,
      orders,
      aov,
      margin,
      customers: Math.min(258, activeCustomers),
    };
  }, [filtered, year, quarter, region, category]);

  const categoryBars = useMemo(() => {
    const totals = new Map<string, number>();
    for (const r of filtered) {
      totals.set(r.category, (totals.get(r.category) ?? 0) + r.sales);
    }
    const arr = Array.from(totals.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
    const max = arr[0]?.value ?? 1;
    return arr.map((item) => ({ ...item, pct: (item.value / max) * 100 }));
  }, [filtered]);

  const regionBars = useMemo(() => {
    const totals = new Map<string, number>();
    for (const r of filtered) {
      totals.set(r.region, (totals.get(r.region) ?? 0) + r.sales);
    }
    const arr = Array.from(totals.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
    const max = arr[0]?.value ?? 1;
    return arr.map((item) => ({ ...item, pct: (item.value / max) * 100 }));
  }, [filtered]);

  const monthlySeries = useMemo(() => {
    const order = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const totals = new Map<string, number>();
    for (const r of filtered) {
      totals.set(r.month, (totals.get(r.month) ?? 0) + r.sales);
    }
    const arr = order
      .filter((m) => totals.has(m))
      .map((month) => ({ month, sales: totals.get(month) ?? 0 }));
    const max = Math.max(...arr.map((a) => a.sales), 1);
    return arr.map((item) => ({ ...item, height: (item.sales / max) * 100 }));
  }, [filtered]);

  const segmentMix = useMemo(() => {
    const totals = new Map<string, number>();
    let grand = 0;
    for (const r of filtered) {
      totals.set(r.segment, (totals.get(r.segment) ?? 0) + r.sales);
      grand += r.sales;
    }
    const palette: Record<string, string> = {
      Consumer: "#14b8a6",
      Corporate: "#f59e0b",
      "Small Business": "#64748b",
    };
    return ["Consumer", "Corporate", "Small Business"]
      .map((segment) => {
        const value = totals.get(segment) ?? 0;
        const pct = grand > 0 ? (value / grand) * 100 : 0;
        return { segment, value, pct, color: palette[segment] };
      })
      .sort((a, b) => b.value - a.value);
  }, [filtered]);

  const filteredTopCustomers = useMemo(() => {
    if (region === "All") return TOP_CUSTOMERS_PREVIEW;
    return TOP_CUSTOMERS_PREVIEW.filter((c) => c.region === region);
  }, [region]);

  const hasFilters =
    year !== "All" || quarter !== "All" || region !== "All" || category !== "All";

  const resetFilters = () => {
    setYear("All");
    setQuarter("All");
    setRegion("All");
    setCategory("All");
  };

  return (
    <section
      id="analytics-lab"
      className="relative overflow-hidden bg-obsidian py-20 text-white sm:py-24 bg-arch-grid-dark"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-80px] top-[-60px] h-[380px] w-[380px] rounded-full bg-teal-bright/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-teal-bright">
              Featured BI Case Study
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Customer Shopping Analytics Lab
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              An interactive browser simulation mirroring the two-page architecture, slicers, and
              KPI hierarchy of Rahul&apos;s Power BI Desktop dashboard—highlighting verified findings
              and the documented <span className="font-mono text-zinc-200">258 vs 260</span>{" "}
              distinct-count reconciliation.
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-amber-bright/30 bg-amber-bright/10 px-3 py-1.5 text-[11px] font-medium text-amber-200 md:self-auto">
            <Info className="h-3.5 w-3.5 text-amber-bright" />
            <span>Demo Preview Data · Verified Resume Findings</span>
          </div>
        </motion.div>

        {/* Dashboard frame */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mt-10 overflow-hidden rounded-2xl border border-line-dark bg-obsidian-soft shadow-2xl"
        >
          {/* Top toolbar: Report page tabs + Reset */}
          <div className="flex flex-col gap-3 border-b border-line-dark bg-[#121619] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-center gap-3">
              <div
                className="inline-flex rounded-xl border border-line-dark bg-obsidian p-1"
                role="tablist"
                aria-label="Power BI Report Pages"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={page === "sales"}
                  onClick={() => setPage("sales")}
                  className={`relative inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                    page === "sales" ? "text-obsidian" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {page === "sales" && (
                    <motion.span
                      layoutId="pbiPageTab"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-teal-bright"
                    />
                  )}
                  <BarChart3 className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">Page 1 · Sales Overview</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={page === "customers"}
                  onClick={() => setPage("customers")}
                  className={`relative inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                    page === "customers" ? "text-obsidian" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {page === "customers" && (
                    <motion.span
                      layoutId="pbiPageTab"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-teal-bright"
                    />
                  )}
                  <Users className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">Page 2 · Customer Insights</span>
                </button>
              </div>
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 self-start rounded-lg border border-line-dark bg-obsidian px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-teal-bright/50 hover:text-white sm:self-auto"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Slicers
              </button>
            )}
          </div>

          {/* Interactive slicers bar */}
          <div className="border-b border-line-dark bg-[#14191d] px-4 py-3.5 sm:px-6">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                <SlidersHorizontal className="h-3.5 w-3.5 text-teal-bright" />
                Slicers
              </span>

              <div className="flex flex-wrap items-center gap-2">
                <label className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <span>Year</span>
                  <select
                    value={year}
                    onChange={(e) => setYear(e.target.value as PreviewYear)}
                    className="rounded-lg border border-line-dark bg-obsidian px-2.5 py-1.5 font-mono text-xs text-white focus:border-teal-bright focus:outline-none"
                  >
                    {YEARS.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <span>Quarter</span>
                  <select
                    value={quarter}
                    onChange={(e) => setQuarter(e.target.value as PreviewQuarter)}
                    className="rounded-lg border border-line-dark bg-obsidian px-2.5 py-1.5 font-mono text-xs text-white focus:border-teal-bright focus:outline-none"
                  >
                    {QUARTERS.map((q) => (
                      <option key={q} value={q}>
                        {q}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <span>Region</span>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value as PreviewRegion)}
                    className="rounded-lg border border-line-dark bg-obsidian px-2.5 py-1.5 font-mono text-xs text-white focus:border-teal-bright focus:outline-none"
                  >
                    {REGIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <span>Category</span>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as PreviewCategory)}
                    className="rounded-lg border border-line-dark bg-obsidian px-2.5 py-1.5 font-mono text-xs text-white focus:border-teal-bright focus:outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
          </div>

          {/* KPI Strip */}
          <div className="grid grid-cols-2 gap-px bg-line-dark sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: "Total Sales", value: formatCurrency(metrics.sales), accent: "text-white" },
              { label: "Total Cost", value: formatCurrency(metrics.cost), accent: "text-zinc-200" },
              { label: "Profit", value: formatCurrency(metrics.profit), accent: "text-teal-bright" },
              { label: "Orders", value: metrics.orders.toLocaleString(), accent: "text-white" },
              {
                label: hasFilters ? "Est. Customers" : "Distinct Customers",
                value: metrics.customers.toString(),
                accent: hasFilters ? "text-zinc-200" : "text-amber-bright",
              },
              {
                label: "Avg Order Value",
                value: formatCurrency(metrics.aov),
                accent: "text-white",
              },
            ].map((kpi) => (
              <div key={kpi.label} className="bg-obsidian-soft px-4 py-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  {kpi.label}
                </p>
                <p
                  className={`mt-1.5 font-display text-lg font-semibold tracking-tight tabular-nums sm:text-xl ${kpi.accent}`}
                >
                  {kpi.value}
                </p>
              </div>
            ))}
          </div>

          {/* Report page body */}
          <div className="p-5 sm:p-6">
            <AnimatePresence mode="wait">
              {page === "sales" ? (
                <motion.div
                  key="sales-page"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-6"
                >
                  <div className="grid gap-5 lg:grid-cols-12">
                    {/* Monthly trend */}
                    <div className="rounded-xl border border-line-dark bg-obsidian p-5 lg:col-span-7">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-semibold text-white">
                            Monthly Sales Trend
                          </h3>
                          <p className="text-xs text-zinc-500">
                            Hover any bar to inspect illustrative monthly sales
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-md bg-teal-bright/10 px-2 py-1 font-mono text-[11px] text-teal-bright tabular-nums">
                          <TrendingUp className="h-3 w-3" />
                          {metrics.margin.toFixed(1)}% margin
                        </span>
                      </div>

                      <div className="mt-6 flex h-44 items-end gap-2 sm:gap-2.5">
                        {monthlySeries.map((item) => {
                          const isHovered = hoveredMonth === item.month;
                          return (
                            <div
                              key={item.month}
                              onMouseEnter={() => setHoveredMonth(item.month)}
                              onMouseLeave={() => setHoveredMonth(null)}
                              className="group relative flex h-full flex-1 flex-col items-center justify-end"
                            >
                              {isHovered && (
                                <div className="absolute -top-7 z-20 whitespace-nowrap rounded-md border border-line-dark bg-[#22292f] px-2 py-0.5 font-mono text-[10px] text-white shadow-lg tabular-nums">
                                  {formatCurrency(item.sales)}
                                </div>
                              )}
                              <div className="flex w-full flex-1 items-end">
                                <motion.div
                                  initial={false}
                                  animate={{ height: `${Math.max(8, item.height)}%` }}
                                  transition={{ type: "spring", stiffness: 220, damping: 26 }}
                                  className={`w-full rounded-t-md transition-colors ${
                                    isHovered
                                      ? "bg-amber-bright"
                                      : "bg-teal-bright/75 group-hover:bg-teal-bright"
                                  }`}
                                />
                              </div>
                              <span className="mt-2 font-mono text-[10px] text-zinc-500">
                                {item.month}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Category & Region breakdowns */}
                    <div className="flex flex-col gap-5 lg:col-span-5">
                      <div className="rounded-xl border border-line-dark bg-obsidian p-5">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-semibold text-white">Sales by Category</h3>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-teal-bright">
                            {categoryBars[0] ? `#1 ${categoryBars[0].name}` : "—"}
                          </span>
                        </div>
                        <div className="mt-4 space-y-3">
                          {categoryBars.map((item, idx) => (
                            <div key={item.name}>
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-zinc-300">{item.name}</span>
                                <span className="font-mono text-zinc-400 tabular-nums">
                                  {formatCurrency(item.value)}
                                </span>
                              </div>
                              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#1e2429]">
                                <motion.div
                                  initial={false}
                                  animate={{ width: `${item.pct}%` }}
                                  transition={{ duration: 0.4 }}
                                  className={`h-full rounded-full ${
                                    idx === 0 ? "bg-teal-bright" : "bg-zinc-500"
                                  }`}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-xl border border-line-dark bg-obsidian p-5">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-semibold text-white">Sales by Region</h3>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-amber-bright">
                            {regionBars[0] ? `#1 ${regionBars[0].name}` : "—"}
                          </span>
                        </div>
                        <div className="mt-4 space-y-3">
                          {regionBars.map((item, idx) => (
                            <div key={item.name}>
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-zinc-300">{item.name}</span>
                                <span className="font-mono text-zinc-400 tabular-nums">
                                  {formatCurrency(item.value)}
                                </span>
                              </div>
                              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#1e2429]">
                                <motion.div
                                  initial={false}
                                  animate={{ width: `${item.pct}%` }}
                                  transition={{ duration: 0.4 }}
                                  className={`h-full rounded-full ${
                                    idx === 0 ? "bg-amber-bright" : "bg-teal-bright/55"
                                  }`}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="customers-page"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24 }}
                  className="grid gap-5 lg:grid-cols-12"
                >
                  {/* Top 10 Customers */}
                  <div className="rounded-xl border border-line-dark bg-obsidian p-5 lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-white">
                          Top 10 Customers Ranking
                        </h3>
                        <p className="text-xs text-zinc-500">
                          Ranked preview structure {region !== "All" ? `filtered to ${region}` : "across all regions"}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-md bg-white/5 px-2 py-1 font-mono text-[10px] text-zinc-400">
                        <ShoppingBag className="h-3 w-3 text-teal-bright" />
                        {filteredTopCustomers.length} shown
                      </span>
                    </div>

                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-line-dark font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                            <th className="pb-2.5 pr-3">Rank</th>
                            <th className="pb-2.5 pr-3">Customer ID</th>
                            <th className="pb-2.5 pr-3">Region</th>
                            <th className="pb-2.5 pr-3">Segment</th>
                            <th className="pb-2.5 text-right">Rel. Spend</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-line-dark/70">
                          {filteredTopCustomers.map((cust) => (
                            <tr key={cust.id} className="hover:bg-white/[0.02]">
                              <td className="py-2.5 pr-3 font-mono text-zinc-400 tabular-nums">
                                #{cust.rank}
                              </td>
                              <td className="py-2.5 pr-3 font-mono font-medium text-white">
                                {cust.id}
                              </td>
                              <td className="py-2.5 pr-3 text-zinc-300">{cust.region}</td>
                              <td className="py-2.5 pr-3 text-zinc-400">{cust.segment}</td>
                              <td className="py-2.5 text-right">
                                <div className="flex items-center justify-end gap-2">
                                  <div className="hidden h-1.5 w-20 overflow-hidden rounded-full bg-[#1e2429] sm:block">
                                    <div
                                      className="h-full rounded-full bg-teal-bright"
                                      style={{ width: `${cust.share}%` }}
                                    />
                                  </div>
                                  <span className="font-mono text-zinc-300 tabular-nums">
                                    {cust.orders} ord
                                  </span>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Segment mix + Distinct-Count Validation Audit */}
                  <div className="flex flex-col gap-5 lg:col-span-5">
                    <div className="rounded-xl border border-line-dark bg-obsidian p-5">
                      <h3 className="text-sm font-semibold text-white">Customer Segment Mix</h3>
                      <p className="mt-0.5 text-xs text-zinc-500">
                        Sales share across segments under active slicers
                      </p>
                      <div className="mt-4 space-y-3">
                        {segmentMix.map((seg) => (
                          <div key={seg.segment}>
                            <div className="flex items-center justify-between text-xs">
                              <span className="flex items-center gap-2 text-zinc-300">
                                <span
                                  className="h-2.5 w-2.5 rounded-full"
                                  style={{ backgroundColor: seg.color }}
                                />
                                {seg.segment}
                              </span>
                              <span className="font-mono text-zinc-400 tabular-nums">
                                {seg.pct.toFixed(1)}%
                              </span>
                            </div>
                            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#1e2429]">
                              <motion.div
                                initial={false}
                                animate={{ width: `${seg.pct}%` }}
                                transition={{ duration: 0.35 }}
                                className="h-full rounded-full"
                                style={{ backgroundColor: seg.color }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Exact documented Data Validation Audit */}
                    <div className="rounded-xl border border-amber-bright/30 bg-amber-bright/[0.06] p-5">
                      <div className="flex items-center gap-2 text-amber-bright">
                        <AlertTriangle className="h-4 w-4 shrink-0" />
                        <h3 className="text-sm font-semibold text-white">
                          Documented Validation Audit
                        </h3>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                        {DISTINCT_CUSTOMER_AUDIT.explanation}
                      </p>
                      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                        <div className="rounded-lg border border-line-dark bg-obsidian p-2.5">
                          <p className="font-mono text-[10px] uppercase text-zinc-500">Overall</p>
                          <p className="mt-1 font-display text-lg font-semibold text-teal-bright tabular-nums">
                            {DISTINCT_CUSTOMER_AUDIT.overallDistinct}
                          </p>
                        </div>
                        <div className="rounded-lg border border-line-dark bg-obsidian p-2.5">
                          <p className="font-mono text-[10px] uppercase text-zinc-500">Summed</p>
                          <p className="mt-1 font-display text-lg font-semibold text-amber-bright tabular-nums">
                            {DISTINCT_CUSTOMER_AUDIT.regionalSum}
                          </p>
                        </div>
                        <div className="rounded-lg border border-line-dark bg-obsidian p-2.5">
                          <p className="font-mono text-[10px] uppercase text-zinc-500">Delta</p>
                          <p className="mt-1 font-display text-lg font-semibold text-white tabular-nums">
                            +{DISTINCT_CUSTOMER_AUDIT.variance}
                          </p>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center gap-1.5 text-[11px] text-teal-bright">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        <span>Verified non-additive DISTINCTCOUNT behavior</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
