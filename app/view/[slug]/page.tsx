import fs from "fs";
import path from "path";
import { marked } from "marked";
import { notFound } from "next/navigation";

type Props = {
  params: { slug?: string };
};

export default async function MarkdownViewPage({ params }: Props) {
  const slug = params?.slug;

  // ✅ slugが未定義なら404
  if (!slug) {
    notFound();
  }

  const filePath = path.join(process.cwd(), "data/markdowns", `${slug}.md`);

  // ✅ ファイル存在チェック（なければ404）
  if (!fs.existsSync(filePath)) {
    notFound();
  }

  const content = fs.readFileSync(filePath, "utf-8");
  const html = marked(content);

  return (
    <main className="p-8 prose max-w-none">
      <h1 className="text-2xl font-bold mb-4">{slug}</h1>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </main>
  );
}