// Placeholder contact details. Swap for the real ones before launch.
export const PHONE_DISPLAY = "(555) 010-0123";
export const PHONE_HREF = "tel:+15550100123";

// Placeholder Google review figures. Swap for the real numbers before launch.
export const REVIEW_RATING = "5.0";
export const REVIEW_COUNT = "120+";

export type ServiceKey = "repair" | "new" | "drainfield" | "aerobic" | "pumps" | "risers";

export const SERVICES: {
  key: ServiceKey;
  title: string;
  blurb: string;
  points: string[];
}[] = [
  {
    key: "repair",
    title: "Septic Repair",
    blurb: "Backups, odors, slow drains or a failed component. We find the cause and fix it right the first time.",
    points: ["Diagnostics & camera inspection", "Baffles, pipes & tank repair", "Emergency calls"],
  },
  {
    key: "new",
    title: "New Septic Systems",
    blurb: "Building a home or replacing an old system? We handle it from site evaluation to final inspection.",
    points: ["Site & soil evaluation", "Permitting support", "Full installation"],
  },
  {
    key: "drainfield",
    title: "Drain Fields",
    blurb: "Soggy yard or sewage smell outside? We repair, rejuvenate and replace failing drain fields.",
    points: ["Drain field repair", "Full replacement", "Distribution box service"],
  },
  {
    key: "aerobic",
    title: "Aerobic Systems",
    blurb: "Install, repair and maintain aerobic treatment units so they stay compliant and running clean.",
    points: ["Installation", "Aerator & alarm repair", "Maintenance plans"],
  },
  {
    key: "pumps",
    title: "Pumps & Lift Stations",
    blurb: "Pump failure or alarm going off? We repair and replace effluent pumps, floats and lift stations.",
    points: ["Pump replacement", "Floats & control panels", "Lift station service"],
  },
  {
    key: "risers",
    title: "Risers & Lids",
    blurb: "Bring your tank access to the surface. No more digging up the yard every time it needs service.",
    points: ["Riser installation", "Secure lid replacement", "Cracked lid repair"],
  },
];
