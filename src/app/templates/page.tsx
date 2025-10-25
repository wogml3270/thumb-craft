'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Container from '@/components/layout/Container';
import TemplateCard from '@/components/templates/TemplateCard';
import { mockTemplates, getTemplatesByCategory } from '@/lib/data/templates';
import { CATEGORIES } from '@/lib/constants';
import type { TemplateCategory } from '@/types/template';

export default function TemplatesPage() {
  const [selectedCategory, setSelectedCategory] = useState<TemplateCategory>('all');

  const filteredTemplates = getTemplatesByCategory(selectedCategory);

  const categories: TemplateCategory[] = ['all', 'business', 'vlog', 'education', 'gaming', 'tech', 'lifestyle'];

  return (
    <div className="min-h-screen bg-slate-950">
      <Header />

      <main className="pt-24 pb-20">
        <Container>
          {/* 헤더 섹션 */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-4">
              템플릿 선택하기
            </h1>
            <p className="text-lg text-slate-300">
              마음에 드는 템플릿을 선택하고 나만의 썸네일을 만들어보세요
            </p>
          </div>

          {/* 카테고리 필터 */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => {
              const categoryInfo = CATEGORIES[category];
              const isActive = selectedCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`
                    px-6 py-3 rounded-full font-medium transition-all duration-200
                    ${
                      isActive
                        ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                    }
                  `}
                >
                  {categoryInfo.name}
                </button>
              );
            })}
          </div>

          {/* 템플릿 그리드 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTemplates.map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>

          {/* 결과 없음 */}
          {filteredTemplates.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🎨</div>
              <h3 className="text-2xl font-semibold text-white mb-2">
                템플릿이 없습니다
              </h3>
              <p className="text-slate-400">
                다른 카테고리를 선택해보세요
              </p>
            </div>
          )}

          {/* 통계 정보 */}
          <div className="mt-16 pt-12 border-t border-slate-800">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary-400 mb-2">
                  {mockTemplates.length}
                </div>
                <div className="text-slate-400">전체 템플릿</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-400 mb-2">
                  {mockTemplates.filter(t => !t.isPremium).length}
                </div>
                <div className="text-slate-400">무료 템플릿</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-400 mb-2">
                  {mockTemplates.filter(t => t.isPremium).length}
                </div>
                <div className="text-slate-400">프리미엄 템플릿</div>
              </div>
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
