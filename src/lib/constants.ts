import type { CanvasSize } from '@/types/canvas';
import type { TemplateCategory, PlatformType } from '@/types/template';

/**
 * 플랫폼별 캔버스 사이즈
 */
export const PLATFORM_SIZES: Record<PlatformType, CanvasSize> = {
  youtube: {
    width: 1280,
    height: 720,
    platform: 'youtube',
  },
  'instagram-feed': {
    width: 1080,
    height: 1080,
    platform: 'instagram-feed',
  },
  'instagram-story': {
    width: 1080,
    height: 1920,
    platform: 'instagram-story',
  },
  blog: {
    width: 800,
    height: 600,
    platform: 'blog',
  },
  custom: {
    width: 1280,
    height: 720,
    platform: 'custom',
  },
};

/**
 * 플랫폼 이름
 */
export const PLATFORM_NAMES: Record<PlatformType, string> = {
  youtube: '유튜브',
  'instagram-feed': '인스타그램 피드',
  'instagram-story': '인스타그램 스토리',
  blog: '블로그',
  custom: '커스텀',
};

/**
 * 카테고리 정보
 */
export const CATEGORIES: Record<
  TemplateCategory,
  {
    name: string;
    description: string;
    color: string;
    gradient: string;
  }
> = {
  all: {
    name: '전체',
    description: '모든 템플릿',
    color: 'primary',
    gradient: 'bg-gradient-to-br from-primary-600 to-primary-800',
  },
  business: {
    name: '비즈니스',
    description: '프로페셔널한 썸네일',
    color: 'primary',
    gradient: 'bg-gradient-to-br from-primary-600 to-primary-800',
  },
  vlog: {
    name: '브이로그',
    description: '감성적인 썸네일',
    color: 'teal',
    gradient: 'bg-gradient-to-br from-teal-600 to-teal-800',
  },
  education: {
    name: '교육',
    description: '깔끔한 썸네일',
    color: 'cyan',
    gradient: 'bg-gradient-to-br from-cyan-600 to-cyan-800',
  },
  gaming: {
    name: '게임',
    description: '역동적인 썸네일',
    color: 'emerald',
    gradient: 'bg-gradient-to-br from-emerald-600 to-emerald-800',
  },
  tech: {
    name: '기술',
    description: '모던한 썸네일',
    color: 'green',
    gradient: 'bg-gradient-to-br from-green-600 to-green-800',
  },
  lifestyle: {
    name: '라이프스타일',
    description: '트렌디한 썸네일',
    color: 'primary',
    gradient: 'bg-gradient-to-br from-primary-500 to-primary-700',
  },
};

/**
 * 지원하는 폰트
 */
export const FONTS = {
  korean: [
    { name: 'Pretendard', value: 'Pretendard Variable' },
    { name: '나눔고딕', value: 'Nanum Gothic' },
    { name: '배달의민족 주아', value: 'BMJUA' },
  ],
  english: [
    { name: 'Inter', value: 'Inter' },
    { name: 'Roboto', value: 'Roboto' },
    { name: 'Montserrat', value: 'Montserrat' },
  ],
};

/**
 * 파일 업로드 제한
 */
export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

/**
 * 캔버스 기본 설정
 */
export const DEFAULT_CANVAS_WIDTH = 1280;
export const DEFAULT_CANVAS_HEIGHT = 720;
export const MIN_CANVAS_WIDTH = 400;
export const MAX_CANVAS_WIDTH = 3840;
export const MIN_CANVAS_HEIGHT = 300;
export const MAX_CANVAS_HEIGHT = 2160;

/**
 * 작업 히스토리 제한
 */
export const MAX_HISTORY_LENGTH = 50;
export const MAX_RECENT_PROJECTS = 5;
