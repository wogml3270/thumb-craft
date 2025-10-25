import type { Template } from '@/types/template';

/**
 * 템플릿 더미 데이터
 */
export const mockTemplates: Template[] = [
  {
    id: 'template-1',
    name: '비즈니스 프레젠테이션',
    category: 'business',
    thumbnailUrl: '/templates/business-1.jpg',
    description: '전문적이고 신뢰감 있는 비즈니스 템플릿',
    defaultPlatform: 'youtube',
    isPremium: false,
    tags: ['프로페셔널', '기업', '발표'],
    createdAt: '2025-01-01',
    updatedAt: '2025-01-01',
    elements: [
      {
        id: 'bg-1',
        type: 'shape',
        position: { x: 0, y: 0 },
        size: { width: 1280, height: 720 },
        zIndex: 0,
        shapeType: 'rectangle',
        shapeStyle: {
          backgroundColor: '#1e40af',
        },
      },
      {
        id: 'text-1',
        type: 'text',
        position: { x: 100, y: 300 },
        size: { width: 800, height: 120 },
        zIndex: 1,
        text: '비즈니스 썸네일',
        textStyle: {
          fontFamily: 'Pretendard Variable',
          fontSize: 72,
          fontWeight: 700,
          color: '#ffffff',
          textAlign: 'left',
        },
      },
    ],
  },
  {
    id: 'template-2',
    name: '일상 브이로그',
    category: 'vlog',
    thumbnailUrl: '/templates/vlog-1.jpg',
    description: '따뜻하고 감성적인 브이로그 템플릿',
    defaultPlatform: 'youtube',
    isPremium: false,
    tags: ['일상', '감성', '브이로그'],
    createdAt: '2025-01-01',
    updatedAt: '2025-01-01',
    elements: [
      {
        id: 'bg-2',
        type: 'shape',
        position: { x: 0, y: 0 },
        size: { width: 1280, height: 720 },
        zIndex: 0,
        shapeType: 'rectangle',
        shapeStyle: {
          backgroundColor: '#ec4899',
        },
      },
    ],
  },
  {
    id: 'template-3',
    name: '교육 컨텐츠',
    category: 'education',
    thumbnailUrl: '/templates/education-1.jpg',
    description: '학습에 집중하는 심플한 교육 템플릿',
    defaultPlatform: 'youtube',
    isPremium: false,
    tags: ['교육', '학습', '강의'],
    createdAt: '2025-01-01',
    updatedAt: '2025-01-01',
    elements: [
      {
        id: 'bg-3',
        type: 'shape',
        position: { x: 0, y: 0 },
        size: { width: 1280, height: 720 },
        zIndex: 0,
        shapeType: 'rectangle',
        shapeStyle: {
          backgroundColor: '#10b981',
        },
      },
    ],
  },
  {
    id: 'template-4',
    name: '게이밍 하이라이트',
    category: 'gaming',
    thumbnailUrl: '/templates/gaming-1.jpg',
    description: '에너지 넘치는 게임 컨텐츠 템플릿',
    defaultPlatform: 'youtube',
    isPremium: false,
    tags: ['게임', '하이라이트', '액션'],
    createdAt: '2025-01-01',
    updatedAt: '2025-01-01',
    elements: [
      {
        id: 'bg-4',
        type: 'shape',
        position: { x: 0, y: 0 },
        size: { width: 1280, height: 720 },
        zIndex: 0,
        shapeType: 'rectangle',
        shapeStyle: {
          backgroundColor: '#ef4444',
        },
      },
    ],
  },
  {
    id: 'template-5',
    name: '기술 리뷰',
    category: 'tech',
    thumbnailUrl: '/templates/tech-1.jpg',
    description: '미래지향적이고 세련된 기술 템플릿',
    defaultPlatform: 'youtube',
    isPremium: false,
    tags: ['기술', '리뷰', '테크'],
    createdAt: '2025-01-01',
    updatedAt: '2025-01-01',
    elements: [
      {
        id: 'bg-5',
        type: 'shape',
        position: { x: 0, y: 0 },
        size: { width: 1280, height: 720 },
        zIndex: 0,
        shapeType: 'rectangle',
        shapeStyle: {
          backgroundColor: '#6366f1',
        },
      },
    ],
  },
  {
    id: 'template-6',
    name: '라이프스타일',
    category: 'lifestyle',
    thumbnailUrl: '/templates/lifestyle-1.jpg',
    description: '감각적이고 스타일리시한 라이프 템플릿',
    defaultPlatform: 'instagram-feed',
    isPremium: false,
    tags: ['라이프스타일', '패션', '뷰티'],
    createdAt: '2025-01-01',
    updatedAt: '2025-01-01',
    elements: [
      {
        id: 'bg-6',
        type: 'shape',
        position: { x: 0, y: 0 },
        size: { width: 1080, height: 1080 },
        zIndex: 0,
        shapeType: 'rectangle',
        shapeStyle: {
          backgroundColor: '#a855f7',
        },
      },
    ],
  },
  {
    id: 'template-7',
    name: '비즈니스 성장',
    category: 'business',
    thumbnailUrl: '/templates/business-2.jpg',
    description: '성장과 발전을 담은 비즈니스 템플릿',
    defaultPlatform: 'youtube',
    isPremium: true,
    tags: ['성장', '비즈니스', '전략'],
    createdAt: '2025-01-01',
    updatedAt: '2025-01-01',
    elements: [],
  },
  {
    id: 'template-8',
    name: '여행 브이로그',
    category: 'vlog',
    thumbnailUrl: '/templates/vlog-2.jpg',
    description: '추억을 담는 여행 브이로그 템플릿',
    defaultPlatform: 'youtube',
    isPremium: true,
    tags: ['여행', '브이로그', '추억'],
    createdAt: '2025-01-01',
    updatedAt: '2025-01-01',
    elements: [],
  },
];

/**
 * 카테고리별 템플릿 필터링
 */
export function getTemplatesByCategory(category: string): Template[] {
  if (category === 'all') {
    return mockTemplates;
  }
  return mockTemplates.filter((template) => template.category === category);
}

/**
 * ID로 템플릿 찾기
 */
export function getTemplateById(id: string): Template | undefined {
  return mockTemplates.find((template) => template.id === id);
}

/**
 * 프리미엄 템플릿 필터링
 */
export function getPremiumTemplates(): Template[] {
  return mockTemplates.filter((template) => template.isPremium);
}

/**
 * 무료 템플릿 필터링
 */
export function getFreeTemplates(): Template[] {
  return mockTemplates.filter((template) => !template.isPremium);
}
