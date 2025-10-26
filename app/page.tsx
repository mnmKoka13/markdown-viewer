// app/page.tsx
import fs from 'fs'
import path from 'path'
import Link from 'next/link'

export default function HomePage() {
  const dir = path.join(process.cwd(), 'data/markdowns')
  const files = fs.readdirSync(dir)

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Markdown一覧</h1>
      <ul>
        {files.map((file) => {
          const slug = file.replace(/\.md$/, '')
          return (
            <li key={slug}>
              <Link href={`/view/${slug}`} className="text-blue-500 underline">
                {slug}
              </Link>
            </li>
          )
        })}
      </ul>
      <Link href="/new" className="mt-6 inline-block text-white bg-blue-500 px-4 py-2 rounded">
        新規作成
      </Link>
    </main>
  )
}