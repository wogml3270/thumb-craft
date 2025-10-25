import type { PlatformType } from './template';

/**
 * 캔버스 사이즈
 */
export interface CanvasSize {
  width: number;
  height: number;
  platform: PlatformType;
}

/**
 * 편집 모드
 */
export type EditMode = 'select' | 'text' | 'image' | 'shape' | 'icon';

/**
 * 편집 히스토리
 */
export interface HistoryEntry {
  id: string;
  action: 'add' | 'update' | 'delete' | 'move' | 'resize';
  timestamp: number;
  data: unknown;
}
