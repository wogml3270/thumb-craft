'use client';

import { useState } from 'react';
import { useEditorStore } from '@/stores/editorStore';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import { PLATFORM_NAMES } from '@/lib/constants';
import { exportToPNG, exportToJPG } from '@/lib/canvas/export';

function Toolbar() {
  const { canUndo, undo, canRedo, redo, platform, elements, canvasSize } = useEditorStore();
  const [isExporting, setIsExporting] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);

  const handleExportPNG = async () => {
    try {
      setIsExporting(true);
      setShowExportMenu(false);
      await exportToPNG(
        elements,
        canvasSize.width,
        canvasSize.height,
        `thumbnail-${Date.now()}`
      );
    } catch (error) {
      console.error('PNG 내보내기 실패:', error);
      alert('이미지 내보내기에 실패했습니다.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportJPG = async () => {
    try {
      setIsExporting(true);
      setShowExportMenu(false);
      await exportToJPG(
        elements,
        canvasSize.width,
        canvasSize.height,
        `thumbnail-${Date.now()}`
      );
    } catch (error) {
      console.error('JPG 내보내기 실패:', error);
      alert('이미지 내보내기에 실패했습니다.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleSave = () => {
    // localStorage에 저장
    const projectData = {
      elements,
      platform,
      canvasSize,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem('thumbcraft-project', JSON.stringify(projectData));
    alert('프로젝트가 저장되었습니다!');
  };

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between">
        {/* 좌측: 로고 및 프로젝트명 */}
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-gradient-blue-purple rounded-lg" />
            <span className="text-lg font-bold text-gray-900">ThumbCraft</span>
          </Link>
          <div className="h-6 w-px bg-gray-300" />
          <span className="text-sm text-gray-600">
            {PLATFORM_NAMES[platform]} 썸네일
          </span>
        </div>

        {/* 중앙: 실행 취소/다시 실행 */}
        <div className="flex items-center gap-2">
          <button
            onClick={undo}
            disabled={!canUndo()}
            className="p-2 rounded hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            title="실행 취소 (Ctrl+Z)"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
            </svg>
          </button>
          <button
            onClick={redo}
            disabled={!canRedo()}
            className="p-2 rounded hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            title="다시 실행 (Ctrl+Y)"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 10H11a8 8 0 00-8 8v2m18-10l-6 6m6-6l-6-6" />
            </svg>
          </button>
        </div>

        {/* 우측: 저장 및 내보내기 */}
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={handleSave}>
            저장
          </Button>

          <div className="relative">
            <Button
              size="sm"
              onClick={() => setShowExportMenu(!showExportMenu)}
              disabled={isExporting || elements.length === 0}
            >
              {isExporting ? '내보내는 중...' : '내보내기'}
            </Button>

            {showExportMenu && (
              <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg border border-gray-200 py-2 min-w-[150px] z-50">
                <button
                  onClick={handleExportPNG}
                  className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 transition-colors"
                >
                  PNG로 내보내기
                </button>
                <button
                  onClick={handleExportJPG}
                  className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 transition-colors"
                >
                  JPG로 내보내기
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 메뉴 닫기용 오버레이 */}
      {showExportMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowExportMenu(false)}
        />
      )}
    </header>
  );
}

export default Toolbar;
