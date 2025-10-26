"use server";

import fs from "fs";
import path from "path";

export async function saveMarkdown(title: string, content: string) {
  const dir = path.join(process.cwd(), "data/markdowns");
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const filePath = path.join(dir, `${title}.md`);
  fs.writeFileSync(filePath, content, "utf-8");

  console.log(`✅ Markdown saved: ${filePath}`);
}