import Button from '@/components/ui/Button';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Container from '@/components/layout/Container';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Header />

      {/* 히어로 섹션 */}
      <section className="pt-24 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-950 border border-primary-700/30 text-primary-300 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
              완전 무료로 시작하기
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              클릭 몇 번으로
              <br />
              <span className="text-primary-400">
                전문가급 썸네일
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 mb-10 leading-relaxed">
              디자인 툴 없이도 누구나 쉽게 만드는 눈길을 사로잡는 썸네일.
              <br className="hidden sm:block" />
              유튜브, 인스타그램, 블로그 등 플랫폼별 최적화를 한 번에.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/templates">
                <Button size="lg" className="w-full sm:w-auto bg-primary-600 hover:bg-primary-700 text-white">
                  무료로 시작하기
                </Button>
              </Link>
              <Link href="/templates">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary-600 text-primary-400 hover:bg-primary-950">
                  템플릿 둘러보기
                </Button>
              </Link>
            </div>

            {/* 통계 */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mt-12 sm:mt-16 pt-12 sm:pt-16 border-t border-slate-800">
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-primary-400 mb-2">50+</div>
                <div className="text-sm sm:text-base text-slate-400">프리미엄 템플릿</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-primary-400 mb-2">5분</div>
                <div className="text-sm sm:text-base text-slate-400">평균 제작 시간</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-primary-400 mb-2">1,000+</div>
                <div className="text-sm sm:text-base text-slate-400">만족한 크리에이터</div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 템플릿 미리보기 섹션 */}
      <section id="templates" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
        <Container>
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              다양한 카테고리의 템플릿
            </h2>
            <p className="text-base sm:text-lg text-slate-300">
              비즈니스부터 브이로그까지, 모든 콘텐츠에 어울리는 템플릿을 준비했어요
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* 템플릿 카드 1 */}
            <div className="group bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden shadow-sm hover:shadow-primary-500/20 hover:shadow-xl hover:border-primary-600 transition-all duration-300 cursor-pointer">
              <div className="aspect-video bg-gradient-to-br from-primary-600 to-primary-800 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-white">
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold mb-2">비즈니스</div>
                    <div className="text-xs sm:text-sm opacity-90">프로페셔널한 썸네일</div>
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="font-semibold text-white mb-2">비즈니스 템플릿</h3>
                <p className="text-sm text-slate-400">
                  전문적이고 신뢰감 있는 디자인
                </p>
              </div>
            </div>

            {/* 템플릿 카드 2 */}
            <div className="group bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden shadow-sm hover:shadow-primary-500/20 hover:shadow-xl hover:border-primary-600 transition-all duration-300 cursor-pointer">
              <div className="aspect-video bg-gradient-to-br from-teal-600 to-teal-800 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-white">
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold mb-2">브이로그</div>
                    <div className="text-xs sm:text-sm opacity-90">감성적인 썸네일</div>
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="font-semibold text-white mb-2">브이로그 템플릿</h3>
                <p className="text-sm text-slate-400">
                  일상을 담는 따뜻한 디자인
                </p>
              </div>
            </div>

            {/* 템플릿 카드 3 */}
            <div className="group bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden shadow-sm hover:shadow-primary-500/20 hover:shadow-xl hover:border-primary-600 transition-all duration-300 cursor-pointer">
              <div className="aspect-video bg-gradient-to-br from-cyan-600 to-cyan-800 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-white">
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold mb-2">교육</div>
                    <div className="text-xs sm:text-sm opacity-90">깔끔한 썸네일</div>
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="font-semibold text-white mb-2">교육 템플릿</h3>
                <p className="text-sm text-slate-400">
                  학습에 집중하는 심플한 디자인
                </p>
              </div>
            </div>

            {/* 템플릿 카드 4 */}
            <div className="group bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden shadow-sm hover:shadow-primary-500/20 hover:shadow-xl hover:border-primary-600 transition-all duration-300 cursor-pointer">
              <div className="aspect-video bg-gradient-to-br from-emerald-600 to-emerald-800 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-white">
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold mb-2">게임</div>
                    <div className="text-xs sm:text-sm opacity-90">역동적인 썸네일</div>
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="font-semibold text-white mb-2">게임 템플릿</h3>
                <p className="text-sm text-slate-400">
                  에너지 넘치는 다이나믹한 디자인
                </p>
              </div>
            </div>

            {/* 템플릿 카드 5 */}
            <div className="group bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden shadow-sm hover:shadow-primary-500/20 hover:shadow-xl hover:border-primary-600 transition-all duration-300 cursor-pointer">
              <div className="aspect-video bg-gradient-to-br from-green-600 to-green-800 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-white">
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold mb-2">기술</div>
                    <div className="text-xs sm:text-sm opacity-90">모던한 썸네일</div>
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="font-semibold text-white mb-2">기술 템플릿</h3>
                <p className="text-sm text-slate-400">
                  미래지향적이고 세련된 디자인
                </p>
              </div>
            </div>

            {/* 템플릿 카드 6 */}
            <div className="group bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden shadow-sm hover:shadow-primary-500/20 hover:shadow-xl hover:border-primary-600 transition-all duration-300 cursor-pointer">
              <div className="aspect-video bg-gradient-to-br from-primary-500 to-primary-700 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-white">
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold mb-2">라이프</div>
                    <div className="text-xs sm:text-sm opacity-90">트렌디한 썸네일</div>
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="font-semibold text-white mb-2">라이프스타일 템플릿</h3>
                <p className="text-sm text-slate-400">
                  감각적이고 스타일리시한 디자인
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/templates">
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary-600 text-primary-400 hover:bg-primary-950">
                모든 템플릿 보기
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* 기능 소개 섹션 */}
      <section id="features" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
        <Container>
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              왜 ThumbCraft인가요?
            </h2>
            <p className="text-base sm:text-lg text-slate-300">
              복잡한 디자인 툴은 이제 그만. 누구나 쉽게 만드는 전문가급 썸네일
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-950 border border-primary-700/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-3">빠른 제작</h3>
              <p className="text-sm sm:text-base text-slate-400">
                템플릿 선택부터 다운로드까지 단 5분. 시간은 아끼고 퀄리티는 높이세요.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-950 border border-primary-700/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-3">플랫폼 최적화</h3>
              <p className="text-sm sm:text-base text-slate-400">
                유튜브, 인스타그램, 블로그 등 플랫폼별 최적 사이즈를 자동으로 조정해드려요.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-950 border border-primary-700/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-3">직관적인 편집</h3>
              <p className="text-sm sm:text-base text-slate-400">
                드래그 앤 드롭으로 간편하게. 디자인 경험이 없어도 누구나 쉽게 사용 가능해요.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA 섹션 */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary-600 to-primary-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            지금 바로 시작해보세요
          </h2>
          <p className="text-lg sm:text-xl text-primary-100 mb-10">
            무료로 시작하고, 필요할 때 프리미엄으로 업그레이드하세요
          </p>
          <Link href="/templates">
            <Button size="lg" className="w-full sm:w-auto bg-white hover:bg-slate-100 text-primary-700">
              무료로 시작하기
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
