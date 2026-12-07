import type { Stat } from "~/types";

export const stats: Stat[] = [
  { value: 5, suffix: "+", label: "Years engineering experience" },
  { value: 10, suffix: "+", label: "Production apps & systems shipped" },
  { value: 99, suffix: "%", label: "Lighthouse performance score" },
];

/** Headline above the stats band, split so the tail can be dimmed. */
export const statsHeading = {
  lead: "Good engineering is mostly choosing the right trade-offs,",
  tail: "then delivering clean code that scales without breaking.",
};

export const reel = {
  image: "/assets/resource/senior-frontend-engineer-full-stack-web-apps.png",
  alt: "Senior software engineer demonstrating full-stack and AI web application features",
  width: 1000,
  height: 625,
  embedUrl: "",
  label: "Watch project walkthrough",
};
