import { NextResponse } from "next/server";
import { openai } from "@/lib/openai";
import { noticeSchema } from "@/lib/notice-schema";
import { noticePrompt } from "@/lib/prompt";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      !("text" in body) ||
      typeof body.text !== "string"
    ) {
      return NextResponse.json(
        { error: "通達本文を正しく入力してください。" },
        { status: 400 }
      );
    }

    const text = body.text.trim();

    if (!text) {
      return NextResponse.json(
        { error: "通達本文を入力してください。" },
        { status: 400 }
      );
    }

    if (text.length > 30000) {
      return NextResponse.json(
        { error: "通達本文は3万文字以内にしてください。" },
        { status: 400 }
      );
    }

    const response = await openai.responses.create({
      model: "gpt-5-mini",
      instructions: `
${noticePrompt}

必ず次のJSON形式だけで回答してください。
コードブロックや説明文は付けないでください。

{
  "title": "短いタイトル",
  "summary": "2〜4文の要約",
  "importance": "高・中・低のいずれか",
  "deadline": "期限。不明なら期限なし",
  "target": "対象者。不明なら全員",
  "category": "メニュー・衛生・キャンペーン・労務・システム・研修・その他のいずれか",
  "taskRequired": true,
  "actions": ["具体的に行う作業"],
  "notice": "注意事項。なければなし"
}
      `,
      input: text,
    });

    const rawText = response.output_text.trim();

    if (!rawText) {
      throw new Error("AIから回答が返されませんでした。");
    }

    const jsonText = rawText
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/, "")
      .replace(/\s*```$/, "");

    const parsed: unknown = JSON.parse(jsonText);
    const result = noticeSchema.parse(parsed);

    return NextResponse.json(result);
  } catch (error) {
    console.error("通達の解析エラー:", error);

    return NextResponse.json(
      {
        error:
          "AIの解析に失敗しました。APIキー、残高、入力内容を確認してください。",
      },
      { status: 500 }
    );
  }
}