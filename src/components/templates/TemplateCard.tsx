import type { Template } from '@/types/template';
import { CATEGORIES } from '@/lib/constants';
import Link from 'next/link';

interface TemplateCardProps {
  template: Template;
}

function TemplateCard({ template }: TemplateCardProps) {
  const category = CATEGORIES[template.category];

  return (
    <Link href={`/editor/${template.id}`}>
      <div className="group bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden shadow-sm hover:shadow-primary-500/20 hover:shadow-xl hover:border-primary-600 transition-all duration-300 cursor-pointer">
        <div className={`aspect-video ${category.gradient} relative overflow-hidden`}>
          {/* 프리미엄 뱃지 */}
          {template.isPremium && (
            <div className="absolute top-4 right-4 bg-yellow-500 text-yellow-950 px-3 py-1 rounded-full text-xs font-semibold">
              Premium
            </div>
          )}

          <div className="absolute inset-0 flex items-center justify-center text-white">
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">{category.name}</div>
              <div className="text-sm opacity-90">{category.description}</div>
            </div>
          </div>

          {/* 호버 오버레이 */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="text-white text-lg font-semibold">
              템플릿 사용하기
            </div>
          </div>
        </div>

        <div className="p-6">
          <h3 className="font-semibold text-white mb-2">{template.name}</h3>
          <p className="text-sm text-slate-400 mb-3">{template.description}</p>

          {/* 태그 */}
          {template.tags && template.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {template.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

export default TemplateCard;
