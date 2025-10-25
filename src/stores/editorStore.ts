import { create } from 'zustand';
import type { Template, CanvasElement, PlatformType } from '@/types/template';
import type { CanvasSize, EditMode } from '@/types/canvas';
import { PLATFORM_SIZES } from '@/lib/constants';

interface EditorState {
  // 현재 템플릿
  currentTemplate: Template | null;

  // 캔버스 설정
  canvasSize: CanvasSize;
  platform: PlatformType;

  // 요소들
  elements: CanvasElement[];
  selectedElementId: string | null;

  // 편집 모드
  editMode: EditMode;

  // 히스토리
  historyIndex: number;
  history: CanvasElement[][];

  // Actions
  setTemplate: (template: Template) => void;
  setPlatform: (platform: PlatformType) => void;
  setCanvasSize: (size: CanvasSize) => void;

  // 요소 관리
  addElement: (element: CanvasElement) => void;
  updateElement: (id: string, updates: Partial<CanvasElement>) => void;
  deleteElement: (id: string) => void;
  selectElement: (id: string | null) => void;
  duplicateElement: (id: string) => void;

  // 요소 순서 변경
  bringToFront: (id: string) => void;
  sendToBack: (id: string) => void;

  // 편집 모드
  setEditMode: (mode: EditMode) => void;

  // 히스토리
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;

  // 초기화
  reset: () => void;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  currentTemplate: null,
  canvasSize: PLATFORM_SIZES.youtube,
  platform: 'youtube',
  elements: [],
  selectedElementId: null,
  editMode: 'select',
  historyIndex: -1,
  history: [],

  setTemplate: (template) => {
    set({
      currentTemplate: template,
      elements: template.elements,
      platform: template.defaultPlatform,
      canvasSize: PLATFORM_SIZES[template.defaultPlatform],
      history: [template.elements],
      historyIndex: 0,
    });
  },

  setPlatform: (platform) => {
    set({
      platform,
      canvasSize: PLATFORM_SIZES[platform],
    });
  },

  setCanvasSize: (size) => {
    set({ canvasSize: size });
  },

  addElement: (element) => {
    const { elements, history, historyIndex } = get();
    const newElements = [...elements, element];
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newElements);

    set({
      elements: newElements,
      history: newHistory,
      historyIndex: historyIndex + 1,
      selectedElementId: element.id,
    });
  },

  updateElement: (id, updates) => {
    const { elements, history, historyIndex } = get();
    const newElements = elements.map((el) =>
      el.id === id ? { ...el, ...updates } : el
    );
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newElements);

    set({
      elements: newElements,
      history: newHistory,
      historyIndex: historyIndex + 1,
    });
  },

  deleteElement: (id) => {
    const { elements, history, historyIndex } = get();
    const newElements = elements.filter((el) => el.id !== id);
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newElements);

    set({
      elements: newElements,
      history: newHistory,
      historyIndex: historyIndex + 1,
      selectedElementId: null,
    });
  },

  selectElement: (id) => {
    set({ selectedElementId: id });
  },

  duplicateElement: (id) => {
    const { elements, addElement } = get();
    const element = elements.find((el) => el.id === id);
    if (!element) return;

    const newElement: CanvasElement = {
      ...element,
      id: `${element.type}-${Date.now()}`,
      position: {
        x: element.position.x + 20,
        y: element.position.y + 20,
      },
    };

    addElement(newElement);
  },

  bringToFront: (id) => {
    const { elements } = get();
    const maxZIndex = Math.max(...elements.map((el) => el.zIndex));
    get().updateElement(id, { zIndex: maxZIndex + 1 });
  },

  sendToBack: (id) => {
    const { elements } = get();
    const minZIndex = Math.min(...elements.map((el) => el.zIndex));
    get().updateElement(id, { zIndex: minZIndex - 1 });
  },

  setEditMode: (mode) => {
    set({ editMode: mode });
  },

  undo: () => {
    const { historyIndex, history } = get();
    if (historyIndex > 0) {
      set({
        historyIndex: historyIndex - 1,
        elements: history[historyIndex - 1],
      });
    }
  },

  redo: () => {
    const { historyIndex, history } = get();
    if (historyIndex < history.length - 1) {
      set({
        historyIndex: historyIndex + 1,
        elements: history[historyIndex + 1],
      });
    }
  },

  canUndo: () => {
    const { historyIndex } = get();
    return historyIndex > 0;
  },

  canRedo: () => {
    const { historyIndex, history } = get();
    return historyIndex < history.length - 1;
  },

  reset: () => {
    set({
      currentTemplate: null,
      elements: [],
      selectedElementId: null,
      editMode: 'select',
      historyIndex: -1,
      history: [],
    });
  },
}));
