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
    <div className="max-w-6xl mx-auto p-8">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-gray-200 text-center">
          Markdown一覧
        </h1>

        {markdownFiles.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg">
              まだMarkdownファイルがありません。
            </p>
            <Link
              href="/new"
              className="inline-block btn-sage font-semibold px-6 py-3 rounded-lg"
            >
              最初のファイルを作成
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {markdownFiles.map((file) => {
                const slug = file.replace(/\.md$/, "");
                const encodedSlug = encodeURIComponent(slug);
                return (
                  <div key={slug} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <Link
                      href={`/view/${encodedSlug}`}
                      className="text-sage-600 font-medium text-lg block"
                    >
                      {slug}
                    </Link>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}