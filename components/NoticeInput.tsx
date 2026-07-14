type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function NoticeInput({
  value,
  onChange,
}: Props) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="ここに通達を貼り付けてください"
      className="
        w-full
        h-72
        rounded-xl
        border
        border-slate-300
        p-4
        resize-none
        focus:outline-none
        focus:ring-2
        focus:ring-blue-500
      "
    />
  );
}