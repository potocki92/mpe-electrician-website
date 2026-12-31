import type { Quote } from "./work";
export type Snapshot = {
  pages: { name: string; image: string; legend: string[] }[];
  quote?: Quote;
};
export type Review = {
  snapshot: Snapshot;
  revision: number;
  expires: string;
  decision: "approved" | "changes" | null;
  feedback: string | null;
};
