import Button from '@/components/ui/Button';
import Link from 'next/link';

function Header() {
  return (
    <header className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-800 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg" />
            <span className="text-lg sm:text-xl font-bold text-white">ThumbCraft</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <Link href="/#features" className="text-sm lg:text-base text-slate-300 hover:text-white transition-colors">
              기능
            </Link>
            <Link href="/#templates" className="text-sm lg:text-base text-slate-300 hover:text-white transition-colors">
              템플릿
            </Link>
            <Link href="/templates">
              <Button size="sm" className="bg-primary-600 hover:bg-primary-700 text-white">시작하기</Button>
            </Link>
          </nav>
          {/* 모바일 메뉴 버튼 */}
          <Link href="/templates" className="md:hidden">
            <Button size="sm" className="bg-primary-600 hover:bg-primary-700 text-white">시작하기</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
