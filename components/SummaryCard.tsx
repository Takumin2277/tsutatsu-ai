import type { NoticeSummary } from "@/lib/notice-schema";

type Props = {
  notice: NoticeSummary;
};

export default function SummaryCard({ notice }: Props) {
  return (
    <section className="mt-8 space-y-5 rounded-2xl border border-slate-200 p-6">
      <div>
        <p className="text-sm text-slate-500">タイトル</p>
        <h2 className="text-2xl font-bold text-slate-900">
          {notice.title}
        </h2>
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-red-100 px-3 py-1 text-sm text-red-700">
          重要度：{notice.importance}
        </span>

        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
          {notice.category}
        </span>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
          {notice.taskRequired ? "作業あり" : "読むだけ"}
        </span>
      </div>

      <div>
        <h3 className="font-bold text-slate-900">要約</h3>
        <p className="mt-2 leading-7 text-slate-700">
          {notice.summary}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">期限</p>
          <p className="font-semibold text-slate-900">
            {notice.deadline}
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">対象者</p>
          <p className="font-semibold text-slate-900">
            {notice.target}
          </p>
        </div>
      </div>

      <div>
        <h3 className="font-bold text-slate-900">やること</h3>

        <ul className="mt-3 space-y-2">
          {notice.actions.map((action, index) => (
            <li
              key={`${action}-${index}`}
              className="rounded-xl bg-slate-50 p-4 text-slate-700"
            >
              □ {action}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-bold text-slate-900">注意事項</h3>
        <p className="mt-2 text-slate-700">{notice.notice}</p>
      </div>
    </section>
  );
}