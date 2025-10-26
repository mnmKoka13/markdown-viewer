import fs from 'fs'
import path from 'path'
import { marked } from 'marked'

type Props = {
  params: { slug: string }
}

export default function MarkdownViewPage({ params }: Props) {
  const filePath = path.join(process.cwd(), 'data/markdowns', `${params.slug}.md`)
  const content = fs.readFileSync(filePath, 'utf-8')
  const html = marked(content)

  return (
    <main className="p-8 prose max-w-none">
      <h1 className="text-2xl font-bold mb-4">{params.slug}</h1>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </main>
  )
}