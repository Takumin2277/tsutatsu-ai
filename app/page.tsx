export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-6">
          📄 通達AIまとめ
        </h1>

        <textarea
          className="w-full h-72 border rounded-lg p-4"
          placeholder="ここに通達を貼り付けてください"
        />

        <button
          className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          AIで要約する
        </button>

      </div>
    </main>
  );
}