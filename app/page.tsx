"use client";

import { useState } from "react";
import NoticeInput from "@/components/NoticeInput";
import Loading from "@/components/Loading";
import SummaryCard from "@/components/SummaryCard";
import type { NoticeSummary } from "@/lib/notice-schema";

export default function Home() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<NoticeSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function summarize() {
    if (!text.trim()) {
      setError("通達本文を入力してください。");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "要約に失敗しました。");
      }

      setResult(data);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "予期しないエラーが発生しました。"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-8 text-4xl font-bold text-slate-900">
          📄 通達AIまとめ
        </h1>

        <NoticeInput value={text} onChange={setText} />

        <button
          type="button"
          onClick={summarize}
          disabled={loading}
          className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {loading ? "AIが確認中..." : "AIで要約する"}
        </button>

        {loading && (
          <div className="mt-6">
            <Loading />
          </div>
        )}

        {error && (
          <div className="mt-6 rounded-xl bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {result && <SummaryCard notice={result} />}
      </div>
    </main>
  );
}