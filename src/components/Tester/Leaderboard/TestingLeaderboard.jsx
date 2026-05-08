"use client";

import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import Badge from "@/components/ui/Badge";
import { Crown, TrendingDown, TrendingUp, ShieldCheck, Sparkles } from "lucide-react";

import { fetchTestingLeaderboard } from "@/store/slices/testingSlice";

const StatCard = ({ label, value, hint, icon }) => (
  <div className="relative overflow-hidden rounded-3xl border border-teal-100/80 bg-white/90 backdrop-blur-xl p-4 sm:p-5 shadow-[0_10px_30px_rgba(13,148,136,0.08)]">
    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-400 via-cyan-200 to-emerald-300" />
    <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-teal-100/50 blur-3xl" />
    <div className="absolute -left-8 -bottom-8 h-24 w-24 rounded-full bg-cyan-50 blur-2xl" />

    <div className="relative flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="text-[11px] sm:text-xs font-medium uppercase tracking-wide text-teal-600/90">
          {label}
        </p>
        <p className="mt-2 text-xl sm:text-2xl lg:text-3xl font-black text-teal-800 break-words">
          {value}
        </p>
        {hint ? (
          <p className="mt-2 text-[11px] sm:text-xs text-slate-500 leading-relaxed">
            {hint}
          </p>
        ) : null}
      </div>

      <div className="shrink-0 rounded-2xl border border-teal-100 bg-teal-50/80 p-2.5 text-teal-700 shadow-sm">
        {icon}
      </div>
    </div>
  </div>
);

const RuleCard = ({ icon, title, desc, tone }) => {
  const toneMap = {
    green:
      "border-teal-100 bg-gradient-to-br from-teal-50 to-white text-teal-900",
    red:
      "border-red-100 bg-gradient-to-br from-red-50 to-white text-red-900",
  };

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border p-4 sm:p-5 shadow-[0_8px_24px_rgba(15,23,42,0.05)] ${toneMap[tone]}`}
    >
      <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-white/70 blur-3xl" />

      <div className="relative flex items-start gap-3">
        <div
          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border ${
            tone === "red"
              ? "border-red-100 bg-white text-red-600"
              : "border-teal-100 bg-white text-teal-700"
          }`}
        >
          {icon}
        </div>

        <div>
          <p className="text-sm sm:text-base font-bold">{title}</p>
          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed opacity-90">
            {desc}
          </p>
        </div>
      </div>
    </div>
  );
};

const SkeletonRow = () => (
  <div className="animate-pulse rounded-3xl border border-teal-100 bg-teal-50/40 p-3 sm:p-4">
    <div className="flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3 flex-1">
        <div className="h-9 w-9 rounded-2xl bg-white border border-teal-100" />
        <div className="h-11 w-11 rounded-2xl bg-white border border-teal-100" />
        <div className="min-w-0 flex-1">
          <div className="h-3.5 w-28 rounded bg-white mb-2" />
          <div className="h-2.5 w-full max-w-[220px] rounded-full bg-white" />
          <div className="h-3 w-24 rounded bg-white mt-2" />
        </div>
      </div>
      <div className="h-7 w-16 rounded-full bg-white border border-teal-100" />
    </div>
  </div>
);

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

export default function TestingLeaderboard() {
  const dispatch = useDispatch();
  const { leaderboard, loading } = useSelector((s) => s.testing);

  useEffect(() => {
    dispatch(fetchTestingLeaderboard());
  }, [dispatch]);

  const rows = useMemo(() => {
    return [...(leaderboard || [])]
      .map((r) => ({
        name: r.testerName || "Tester",
        impactNum: Number(r.impact) || 0,
      }))
      .sort((a, b) => b.impactNum - a.impactNum);
  }, [leaderboard]);

  const totalTesters = rows.length;
  const negatives = rows.filter((r) => r.impactNum < 0).length;
  const positives = rows.filter((r) => r.impactNum >= 0).length;
  const top = rows[0];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[radial-gradient(circle_at_top,_rgba(20,184,166,0.10),_transparent_30%),linear-gradient(to_bottom,_rgba(240,253,250,0.85),_white)]">
      <div className="mx-auto w-full max-w-[1440px] px-3 sm:px-4 md:px-6 lg:px-8 pt-4 sm:pt-6 pb-8 sm:pb-10 space-y-5 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white/80 px-3 py-1 text-[11px] sm:text-xs font-medium text-teal-700 shadow-sm backdrop-blur">
              <Sparkles size={14} />
              Premium Testing Insights
            </div>

            <h1 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-teal-800">
              Leaderboard
            </h1>
            {/* <p className="mt-2 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-teal-700/90">
              Clean testing improves ratings, while post-completion bugs reduce
              overall impact. Track tester quality with a more polished live
              leaderboard.
            </p> */}
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:justify-end">
            <span className="inline-flex text-[11px] sm:text-xs px-3 py-1.5 rounded-full bg-white border border-teal-100 text-teal-700 shadow-sm">
              {loading?.leaderboard ? "Updating..." : "Updated just now"}
            </span>
            <span className="inline-flex text-[11px] sm:text-xs px-3 py-1.5 rounded-full bg-teal-50 border border-teal-100 text-teal-700 shadow-sm">
              Live Ranking
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Total Testers"
            value={totalTesters}
            hint="All active testers in this cycle"
            icon={<ShieldCheck size={18} />}
          />
          <StatCard
            label="Top Tester"
            value={top?.name || "-"}
            hint="Highest positive impact"
            icon={<Crown size={18} />}
          />
          <StatCard
            label="Negative Impacts"
            value={negatives}
            hint="Penalty due to post-completion bugs"
            icon={<TrendingDown size={18} />}
          />
          <StatCard
            label="Positive Impacts"
            value={positives}
            hint="Clean verification contributions"
            icon={<TrendingUp size={18} />}
          />
        </div>

        {/* Rule cards */}
        <div className="grid gap-3 lg:grid-cols-2">
          <RuleCard
            tone="green"
            icon={<TrendingUp size={18} />}
            title="Clean Testing"
            desc="If no bug is found after a phase is marked complete, the tester gets a positive impact on the leaderboard."
          />
          <RuleCard
            tone="red"
            icon={<TrendingDown size={18} />}
            title="Post-Completion Bugs"
            desc="If bugs appear after the tester marked the phase complete, that tester receives a negative impact penalty."
          />
        </div>

        {/* Ranking Table/Card */}
        <div className="overflow-hidden rounded-[28px] border border-teal-100 bg-white/90 backdrop-blur-xl shadow-[0_14px_40px_rgba(13,148,136,0.08)]">
          <div className="border-b border-teal-100/80 px-4 sm:px-5 lg:px-6 py-4 sm:py-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-base sm:text-lg font-bold text-teal-800">
                  Tester Ranking
                </p>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Impact score is calculated from clean verification and
                  post-completion bug penalties.
                </p>
              </div>

              <span className="inline-flex w-fit items-center rounded-full border border-teal-100 bg-teal-50 px-3 py-1 text-[11px] sm:text-xs font-medium text-teal-700">
                Live
              </span>
            </div>
          </div>

          <div className="p-3 sm:p-4 lg:p-5">
            {loading?.leaderboard ? (
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <SkeletonRow key={i} />
                ))}
              </div>
            ) : rows.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-teal-200 bg-teal-50/40 px-4 py-12 text-center">
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-3xl border border-teal-100 bg-white text-teal-700 shadow-sm">
                  <Crown size={22} />
                </div>
                <p className="text-sm sm:text-base font-semibold text-teal-800">
                  No leaderboard data available
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  Once tester impact data arrives from the backend, rankings
                  will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {rows.map((r, i) => {
                  const isNegative = r.impactNum < 0;
                  const initials = getInitials(r.name);
                  const safeValue = Math.abs(r.impactNum);
                  const impactWidth = Math.min(
                    100,
                    Math.max(12, safeValue * 8)
                  );
                  const isTop = i === 0 && !isNegative;

                  return (
                    <div
                      key={`${r.name}-${i}`}
                      className={`group rounded-3xl border p-3 sm:p-4 transition-all duration-200 ${
                        isTop
                          ? "border-teal-200 bg-gradient-to-r from-white via-teal-50/60 to-white shadow-[0_10px_25px_rgba(13,148,136,0.08)]"
                          : "border-teal-100 bg-teal-50/30 hover:bg-teal-50/60"
                      }`}
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex min-w-0 items-start sm:items-center gap-3 flex-1">
                          <div
                            className={`flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-2xl border text-xs sm:text-sm font-extrabold ${
                              isTop
                                ? "border-teal-200 bg-white text-teal-700 shadow-sm"
                                : "border-teal-100 bg-white text-teal-700"
                            }`}
                          >
                            #{i + 1}
                          </div>

                          <div
                            className={`flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl border text-sm font-extrabold ${
                              isTop
                                ? "border-amber-200 bg-gradient-to-br from-amber-50 to-white text-amber-700 shadow-sm"
                                : "border-teal-100 bg-white text-teal-700 shadow-sm"
                            }`}
                          >
                            {initials}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="truncate text-sm sm:text-base font-semibold text-teal-900">
                                {r.name}
                              </p>

                              {isTop ? (
                                <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] sm:text-[11px] font-medium text-amber-700">
                                  <Crown size={12} /> Top Performer
                                </span>
                              ) : null}
                            </div>

                            <div className="mt-2">
                              <div className="h-2.5 sm:h-3 w-full max-w-full sm:max-w-[280px] md:max-w-[360px] rounded-full border border-teal-100 bg-white overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${
                                    isNegative
                                      ? "bg-gradient-to-r from-red-400 to-red-500"
                                      : "bg-gradient-to-r from-teal-400 to-emerald-500"
                                  }`}
                                  style={{ width: `${impactWidth}%` }}
                                />
                              </div>

                              <p className="mt-1.5 text-[11px] sm:text-xs text-slate-500">
                                {isNegative
                                  ? "Penalty due to bugs after completion"
                                  : "Positive impact from clean testing"}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="shrink-0 self-start sm:self-center">
                          <Badge tone={isNegative ? "red" : "green"}>
                            {r.impactNum >= 0 ? `+${r.impactNum}` : r.impactNum}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-4 sm:mt-5 rounded-2xl border border-teal-100 bg-teal-50/40 px-3 sm:px-4 py-3">
              <p className="text-[11px] sm:text-xs leading-relaxed text-slate-600">
                <span className="font-semibold text-teal-700">Tip:</span> Always
                validate carefully before marking a phase complete, because
                post-completion bugs directly reduce tester impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}