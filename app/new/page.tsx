"use client";

import { useState } from "react";
import { marked } from "marked";

export default function NewMarkdownPage() {
  const [content, setContent] = useState("");

  return (
    <main className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">新しいMarkdownを作成</h1>

      <textarea
        className="w-full h-64 p-2 border rounded"
        placeholder="ここにMarkdownを入力..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <h2 className="text-xl font-semibold mt-6 mb-2">プレビュー</h2>
      <div
        className="prose border p-3 rounded bg-gray-50"
        dangerouslySetInnerHTML={{ __html: marked(content) }}
      />
    </main>
  );
}