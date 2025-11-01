import fs from "fs";
import path from "path";
import { marked } from "marked";
import { markedHighlight } from "marked-highlight";
import hljs from "highlight.js";
import "highlight.js/styles/github-dark.css";
import { notFound } from "next/navigation";
import Link from "next/link";

type Props = {
  params: { slug?: string };
};

export default async function MarkdownViewPage({ params }: Props) {
  const { slug } = await params;
  const decodeSlug = decodeURIComponent(slug ?? ""); // ✅ デコード！

  // ✅ slugが未定義なら404
  if (!decodeSlug) {
    notFound();
  }

  const filePath = path.join(process.cwd(), "data/markdowns", `${decodeSlug}.md`);

  // ✅ ファイル存在チェック（なければ404）
  if (!fs.existsSync(filePath)) {
    notFound();
  }

  const content = fs.readFileSync(filePath, "utf-8");

  marked.use(markedHighlight({
    langPrefix: 'hljs language-',
    highlight(code, lang) {
      const language = hljs.getLanguage(lang) ? lang : 'plaintext';
      return hljs.highlight(code, { language }).value;
    }
  }))

  const html = marked(content);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
          {decodeSlug}
        </h1>
        <Link 
          href={`/edit/${encodeURIComponent(decodeSlug)}`}
          className="btn-sage font-semibold px-4 py-2 rounded-lg"
        >
          編集
        </Link>
      </div>
      <div 
        className="markdown-content prose prose-lg max-w-none dark:prose-invert"
        dangerouslySetInnerHTML={{ __html: html }} 
      />
    </div>
  );
}