import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-sage-500 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* アプリタイトル */}
          <Link 
            href="/" 
            className="text-white text-2xl font-bold hover:text-sage-100 transition-colors"
          >
            Markdown Editor
          </Link>
          
          {/* 新規作成ボタン */}
          <Link 
            href="/new"
            className="bg-white text-sage-600 hover-sage-50 font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm"
          >
            新規作成
          </Link>
        </div>
      </div>
    </header>
  );
}