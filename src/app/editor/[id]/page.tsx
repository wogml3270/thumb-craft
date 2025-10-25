"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useEditorStore } from "@/stores/editorStore";
import { getTemplateById } from "@/lib/data/templates";
import Toolbar from "@/components/editor/Toolbar";
import SidePanel from "@/components/editor/SidePanel";
import Canvas from "@/components/editor/Canvas";

export default function EditorPage() {
  const [isMac] = useState(() =>
    typeof window !== 'undefined' && navigator.platform.toUpperCase().indexOf('MAC') >= 0
  );

  const params = useParams();
  const templateId = params.id as string;
  const {
    setTemplate,
    currentTemplate,
    undo,
    redo,
    selectedElementId,
    duplicateElement,
  } = useEditorStore();

  useEffect(() => {
    // 템플릿 로드
    const template = getTemplateById(templateId);
    if (template) {
      setTemplate(template);
    }
  }, [templateId, setTemplate]);

  // 키보드 단축키
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + Z: 실행 취소
      if ((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey) {
        e.preventDefault();
        undo();
      }

      // Ctrl/Cmd + Shift + Z 또는 Ctrl/Cmd + Y: 다시 실행
      if (
        ((e.ctrlKey || e.metaKey) && e.key === "z" && e.shiftKey) ||
        ((e.ctrlKey || e.metaKey) && e.key === "y")
      ) {
        e.preventDefault();
        redo();
      }

      // Ctrl/Cmd + D: 복제
      if ((e.ctrlKey || e.metaKey) && e.key === "d" && selectedElementId) {
        e.preventDefault();
        duplicateElement(selectedElementId);
      }

      // Ctrl/Cmd + S: 저장
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        const event = new CustomEvent("save-project");
        window.dispatchEvent(event);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [undo, redo, selectedElementId, duplicateElement]);

  if (!currentTemplate) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="text-4xl mb-4">⏳</div>
          <p className="text-slate-400">템플릿을 불러오는 중...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-slate-950">
      {/* 상단 툴바 */}
      <Toolbar />

      {/* 메인 컨텐츠: 사이드패널 + 캔버스 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 좌측 사이드 패널 */}
        <SidePanel />

        {/* 캔버스 영역 */}
        <Canvas />
      </div>

      {/* 키보드 단축키 안내 (하단) */}
      <div className="bg-slate-900 border-t border-slate-800 px-4 py-2 text-xs text-slate-400 flex justify-center gap-6">
        {isMac ? (
          <>
            <span>
              <kbd className="px-2 py-1 bg-slate-800 text-slate-300 rounded border border-slate-700">⌘Z</kbd> 실행 취소
            </span>
            <span>
              <kbd className="px-2 py-1 bg-slate-800 text-slate-300 rounded border border-slate-700">⌘⇧Z</kbd> 다시 실행
            </span>
            <span>
              <kbd className="px-2 py-1 bg-slate-800 text-slate-300 rounded border border-slate-700">⌘D</kbd> 복제
            </span>
          </>
        ) : (
          <>
            <span>
              <kbd className="px-2 py-1 bg-slate-800 text-slate-300 rounded border border-slate-700">Ctrl+Z</kbd> 실행 취소
            </span>
            <span>
              <kbd className="px-2 py-1 bg-slate-800 text-slate-300 rounded border border-slate-700">Ctrl+Y</kbd> 다시 실행
            </span>
            <span>
              <kbd className="px-2 py-1 bg-slate-800 text-slate-300 rounded border border-slate-700">Ctrl+D</kbd> 복제
            </span>
          </>
        )}
        <span>
          <kbd className="px-2 py-1 bg-slate-800 text-slate-300 rounded border border-slate-700">Delete</kbd> 삭제
        </span>
      </div>
    </div>
  );
}
