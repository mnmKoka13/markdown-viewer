"use client";

import { useState } from "react"
import { marked } from "marked"
import { saveMarkdown } from "../actions/saveMarkdown"

export default function NewMarkdownPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");

  const handleSave = async () => {
    if (!title.trim()) {
      setMessage("タイトルを入力してください！");
      return;
    }
    if (!content.trim()) {
      setMessage("Markdownの内容を入力してください！");
      return;
    }

    await saveMarkdown(title, content);
    setMessage("✅ 保存しました！");
    setTitle("");
    setContent("");
  };

  return (
    <main className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">新しいMarkdownを作成</h1>

      {/* タイトル入力欄 */}
      <input
        type="text"
        className="w-full p-2 border rounded mb-4"
        placeholder="タイトルを入力..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* Markdown入力欄 */}
      <textarea
        className="w-full h-64 p-2 border rounded"
        placeholder="ここにMarkdownを入力..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      {/* 保存ボタン */}
      <button
        onClick={handleSave}
        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 mt-4 rounded"
      >
        保存
      </button>

      {/* メッセージ表示 */}
      {message && <p className="text-green-600 mt-2">{message}</p>}

      {/* プレビュー表示 */}
      <h2 className="text-xl font-semibold mt-6 mb-2">プレビュー</h2>
      <div
        className="prose border p-3 rounded bg-gray-50"
        dangerouslySetInnerHTML={{ __html: marked(content) }}
      />
    </main>
  );
}