import { z } from "zod";

export const noticeSchema = z.object({
  title: z.string(),
  summary: z.string(),
  importance: z.enum(["高", "中", "低"]),
  deadline: z.string(),
  target: z.string(),
  category: z.enum([
    "メニュー",
    "衛生",
    "キャンペーン",
    "労務",
    "システム",
    "研修",
    "その他",
  ]),
  taskRequired: z.boolean(),
  actions: z.array(z.string()),
  notice: z.string(),
});

export type NoticeSummary = z.infer<typeof noticeSchema>;