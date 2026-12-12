/** Raffles NYE call outcomes (mirrors backend app/constants/dispositions.py). */

export const IDAC_DISPOSITIONS = [
  {
    key: "Wants Tickets",
    label: "Wants Tickets",
    filterKey: "Wants Tickets",
    color: "#22b07d",
    badgeClass: "border bg-emerald-900/30 text-emerald-300 border-emerald-500/30",
  },
  {
    key: "Callback",
    label: "Callback",
    filterKey: "Callback",
    color: "#2563A8",
    badgeClass: "border bg-sky-900/30 text-sky-300 border-sky-500/30",
  },
  {
    key: "Thinking",
    label: "Thinking",
    filterKey: "Thinking",
    color: "#f59e0b",
    badgeClass: "border bg-yellow-900/30 text-yellow-300 border-yellow-500/30",
  },
  {
    key: "Not Interested",
    label: "Not Interested",
    filterKey: "Not Interested",
    color: "#d25f86",
    badgeClass: "border bg-red-900/30 text-red-300 border-red-500/30",
  },
  {
    key: "Has Plans",
    label: "Has Plans",
    filterKey: "Has Plans",
    color: "#4A7AB5",
    badgeClass: "border bg-blue-900/30 text-blue-300 border-blue-500/30",
  },
  {
    key: "DND",
    label: "DND",
    filterKey: "DND",
    color: "#0D2A4A",
    badgeClass: "border bg-orange-900/30 text-orange-300 border-orange-500/30",
  },
  {
    key: "Wrong Number",
    label: "Wrong Number",
    filterKey: "Wrong Number",
    color: "#1B4F8C",
    badgeClass: "border bg-purple-900/30 text-purple-300 border-purple-500/30",
  },
];

const NEUTRAL_BADGE = "border bg-gray-900/30 text-gray-300 border-gray-500/30";

const BADGE_BY_KEY = Object.fromEntries(
  IDAC_DISPOSITIONS.map((d) => [d.key.toLowerCase(), d.badgeClass])
);

export function getIdacDispositionBadgeClass(disposition) {
  const raw = String(disposition || "").trim().toLowerCase();
  return BADGE_BY_KEY[raw] || NEUTRAL_BADGE;
}

export function normalizeDispositionChartLabel(key) {
  const raw = String(key || "").trim();
  if (raw === "No Answer") return "NA";
  return raw;
}

/** Disposition is set server-side from the agent's call_outcome code; never guessed here. */
export function resolveCallDisposition(call) {
  return String(call?.disposition || "").trim();
}
