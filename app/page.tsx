import fs from "fs";
import path from "path";
import Link from "next/link";

export default function HomePage() {
  const dir = path.join(process.cwd(), "data/markdowns");

  // ✅ ディレクトリ存在チェック（なければ空配列）
  const files = fs.existsSync(dir) ? fs.readdirSync(dir) : [];

  // ✅ .mdファイルだけを抽出
  const markdownFiles = files.filter((file) => file.endsWith(".md"));

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">Markdown一覧</h1>

      {markdownFiles.length === 0 ? (
        <p className="text-gray-600 mb-6">まだMarkdownファイルがありません。</p>
      ) : (
        <ul className="space-y-2 mb-6">
          {markdownFiles.map((file) => {
            const slug = file.replace(/\.md$/, "");
            const encodedSlug = encodeURIComponent(slug); // ✅ エンコード！
            return (
              <li key={slug}>
                <Link
                  href={`/view/${encodedSlug}`}
                  className="text-blue-600 hover:text-blue-800 underline"
                >
                  {slug}
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      <Link
        href="/new"
        className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded"
      >
        新規作成
      </Link>
    </main>
  );
}