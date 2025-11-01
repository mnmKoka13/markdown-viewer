"use server";

import fs from "fs";
import path from "path";

export async function saveMarkdown(title: string, content: string, originalTitle?: string) {
  const dir = path.join(process.cwd(), "data/markdowns");
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  // 編集時に元のファイル名が異なる場合、古いファイルを削除
  if (originalTitle && originalTitle !== title) {
    const oldFilePath = path.join(dir, `${originalTitle}.md`);
    if (fs.existsSync(oldFilePath)) {
      fs.unlinkSync(oldFilePath);
      console.log(`🗑️ Old file removed: ${oldFilePath}`);
    }
  }

  const filePath = path.join(dir, `${title}.md`);
  fs.writeFileSync(filePath, content, "utf-8");

  console.log(`✅ Markdown saved: ${filePath}`);
}