/**
 * 캔버스 요소의 타입 정의
 */
export type ElementType = 'text' | 'image' | 'shape' | 'icon';

/**
 * 위치 정보
 */
export interface Position {
  x: number;
  y: number;
}

/**
 * 크기 정보
 */
export interface Size {
  width: number;
  height: number;
}

/**
 * 텍스트 스타일
 */
export interface TextStyle {
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  color: string;
  textAlign: 'left' | 'center' | 'right';
  lineHeight?: number;
}

/**
 * 이미지 스타일
 */
export interface ImageStyle {
  opacity?: number;
  brightness?: number;
  contrast?: number;
  borderRadius?: number;
}

/**
 * 도형 스타일
 */
export interface ShapeStyle {
  backgroundColor: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  opacity?: number;
}

/**
 * 캔버스 요소
 */
export interface CanvasElement {
  id: string;
  type: ElementType;
  position: Position;
  size: Size;
  rotation?: number;
  zIndex: number;
  locked?: boolean;
  visible?: boolean;

  // 타입별 속성
  text?: string;
  textStyle?: TextStyle;
  imageUrl?: string;
  imageStyle?: ImageStyle;
  shapeType?: 'rectangle' | 'circle' | 'triangle';
  shapeStyle?: ShapeStyle;
  iconName?: string;
}

/**
 * 템플릿 카테고리
 */
export type TemplateCategory =
  | 'business'
  | 'vlog'
  | 'education'
  | 'gaming'
  | 'tech'
  | 'lifestyle'
  | 'all';

/**
 * 플랫폼 타입
 */
export type PlatformType =
  | 'youtube'
  | 'instagram-feed'
  | 'instagram-story'
  | 'blog'
  | 'custom';

/**
 * 템플릿 정의
 */
export interface Template {
  id: string;
  name: string;
  category: TemplateCategory;
  thumbnailUrl: string;
  description: string;
  defaultPlatform: PlatformType;
  elements: CanvasElement[];
  createdAt: string;
  updatedAt: string;
  isPremium: boolean;
  tags?: string[];
}

/**
 * 사용자 작업물
 */
export interface UserProject {
  id: string;
  templateId: string;
  name: string;
  platform: PlatformType;
  elements: CanvasElement[];
  thumbnailUrl?: string;
  createdAt: string;
  updatedAt: string;
}
