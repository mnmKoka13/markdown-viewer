"use client";

import { useState, useMemo, useEffect } from "react"
import { useRouter } from "next/navigation"
import { marked } from "marked"
import { markedHighlight } from "marked-highlight"
import hljs from "highlight.js"
import "highlight.js/styles/github-dark.css"
import { saveMarkdown } from "../../actions/saveMarkdown"

type Props = {
  params: { slug?: string };
};

export default function EditMarkdownPage({ params }: Props) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [originalTitle, setOriginalTitle] = useState("");

  // markedの設定をメモ化
  const configuredMarked = useMemo(() => {
    marked.use(markedHighlight({
      langPrefix: 'hljs language-',
      highlight(code, lang) {
        const language = hljs.getLanguage(lang) ? lang : 'plaintext';
        return hljs.highlight(code, { language }).value;
      }
    }));
    return marked;
  }, []);

  // プレビューHTMLをメモ化
  const previewHtml = useMemo(() => {
    return content ? configuredMarked(content) : '';
  }, [content, configuredMarked]);

  // Markdownファイルを読み込む
  useEffect(() => {
    const loadMarkdown = async () => {
      try {
        const resolvedParams = await params;
        const decodedSlug = decodeURIComponent(resolvedParams.slug ?? "");
        
        if (!decodedSlug) {
          router.push("/");
          return;
        }

        setTitle(decodedSlug);
        setOriginalTitle(decodedSlug);

        // ファイルの内容を取得
        const response = await fetch(`/api/markdown/${encodeURIComponent(decodedSlug)}`);
        
        if (response.ok) {
          const data = await response.text();
          setContent(data);
        } else {
          setMessage("❌ ファイルの読み込みに失敗しました。");
        }
      } catch (error) {
        console.error("読み込みエラー:", error);
        setMessage("❌ ファイルの読み込みに失敗しました。");
      } finally {
        setIsLoading(false);
      }
    };

    loadMarkdown();
  }, [params, router]);

  const handleSave = async () => {
    if (!title.trim()) {
      setMessage("タイトルを入力してください！");
      return;
    }
    if (!content.trim()) {
      setMessage("Markdownの内容を入力してください！");
      return;
    }

    try {
      setIsSaving(true);
      setMessage("💾 保存中...");
      
      await saveMarkdown(title, content, originalTitle);
      setMessage("✅ 保存しました！表示ページに戻ります...");
      
      // 1.5秒後に表示ページに遷移
      setTimeout(() => {
        router.push(`/view/${encodeURIComponent(title)}`);
      }, 1500);
      
    } catch (error) {
      console.error("保存エラー:", error);
      setMessage("❌ 保存に失敗しました。もう一度お試しください。");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    router.push(`/view/${encodeURIComponent(originalTitle)}`);
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto p-4">
        <div className="flex items-center justify-center h-96">
          <p className="text-xl text-gray-600 dark:text-gray-400">読み込み中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-200">Markdownを編集</h1>

      {/* タイトル入力欄 */}
      <input
        type="text"
        className="w-full p-3 border rounded-lg mb-6 text-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
        placeholder="タイトルを入力..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* エディタとプレビューの並列表示 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Markdown入力欄 */}
        <div>
          <h2 className="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-200">エディタ</h2>
          <textarea
            className="w-full h-96 p-3 border rounded-lg resize-none border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-mono text-sm"
            placeholder="ここにMarkdownを入力..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        {/* プレビュー表示 */}
        <div>
          <h2 className="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-200">プレビュー</h2>
          {content && (
            <div
              className="markdown-content prose prose-sm max-w-none dark:prose-invert border p-4 rounded-lg bg-gray-50 dark:bg-gray-800 border-gray-300 dark:border-gray-600 h-96 overflow-y-auto"
              dangerouslySetInnerHTML={{ __html: previewHtml }}
            />
          )}
          {!content && (
            <div className="border p-4 rounded-lg bg-gray-50 dark:bg-gray-800 border-gray-300 dark:border-gray-600 h-96 flex items-center justify-center">
              <p className="text-gray-500 dark:text-gray-400 text-center">
                Markdownを入力するとプレビューが表示されます
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 保存ボタンとメッセージ */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className={`font-semibold px-6 py-3 rounded-lg transition-colors text-white ${
            isSaving
              ? 'bg-gray-400 cursor-not-allowed'
              : ''
          }`}
          style={isSaving ? {} : { backgroundColor: '#8fbc8f' }}
          onMouseEnter={(e) => {
            if (!isSaving) e.currentTarget.style.backgroundColor = '#6b8e6b';
          }}
          onMouseLeave={(e) => {
            if (!isSaving) e.currentTarget.style.backgroundColor = '#8fbc8f';
          }}
        >
          {isSaving ? '保存中...' : '保存'}
        </button>
        <button
          onClick={handleCancel}
          disabled={isSaving}
          className="bg-gray-500 hover:bg-gray-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-lg transition-colors"
        >
          キャンセル
        </button>
        {message && (
          <p className={`font-medium ${
            message.includes('✅') 
              ? 'text-green-600' 
              : message.includes('❌') 
                ? 'text-red-600' 
                : 'text-blue-600'
          }`}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}