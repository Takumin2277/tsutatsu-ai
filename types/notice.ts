export type Notice = {
  id?: string;
  title: string;
  summary: string;

  importance: "high" | "medium" | "low";

  category:
    | "menu"
    | "campaign"
    | "safety"
    | "system"
    | "training"
    | "labor"
    | "other";

  deadline?: string;
  target: string[];
  actions: string[];
  taskRequired: boolean;
  notice: string;
  createdAt?: string;
};