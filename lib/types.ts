export type Complexity = "low" | "medium" | "high";

export const PROJECT_TYPES = [
  "Web App",
  "Mobile App",
  "AI / ML Product",
  "SaaS Platform",
  "Marketing Website",
  "Internal Tool",
  "E-commerce",
  "Data Platform",
  "Oil & Gas",
  "Construction",
  "Infrastructure",
  "Manufacturing",
  "Healthcare",
  "FinTech",
  "Logistics & Supply Chain",
  "Energy & Utilities",
  "Real Estate",
  "Education / EdTech",
  "Hospitality",
  "Research & Development",
  "Consulting Engagement",
  "Government / Public Sector",
  "Automotive",
  "Aerospace & Defense",
  "Telecommunications",
  "Retail",
  "Media & Entertainment",
  "Non-profit",
  "Event Management",
  "Mining & Metals",
] as const;

export interface ProjectInput {
  type: string;
  description: string;
  budget?: string;
  timelineWeeks?: number;
  teamSize?: number;
  complexity: Complexity;
}

export interface Phase {
  id: string;
  name: string;
  goal: string;
  startDay: number;
  durationDays: number;
  milestones: string[];
}

export interface WBSNode {
  id: string;
  code?: string;
  name: string;
  kind?: "deliverable" | "work_package";
  owner?: string;
  hours?: number;
  children?: WBSNode[];
}

export interface TimelineItem {
  id: string;
  phaseId: string;
  name: string;
  startDay: number;
  durationDays: number;
}

export interface EffortItem {
  area: string;
  hours: number;
}

export interface Risk {
  id: string;
  title: string;
  category: string;
  impact: "low" | "medium" | "high";
  likelihood: "low" | "medium" | "high";
  mitigation: string;
}

export interface ProjectPlan {
  summary: string;
  phases: Phase[];
  wbs: WBSNode[];
  timeline: TimelineItem[];
  effort: EffortItem[];
  risks: Risk[];
  totalEstimateHours: number;
  totalDurationDays: number;
}
