'use client';

import { useState, useRef } from 'react';
import { useEditorStore } from '@/stores/editorStore';
import { PLATFORM_SIZES, PLATFORM_NAMES, MAX_FILE_SIZE, ALLOWED_IMAGE_TYPES } from '@/lib/constants';
import type { PlatformType, CanvasElement } from '@/types/template';
import Button from '@/components/ui/Button';

type TabType = 'template' | 'text' | 'image' | 'element' | 'size';

function SidePanel() {
  const [activeTab, setActiveTab] = useState<TabType>('template');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { platform, setPlatform, selectedElementId, elements, addElement, updateElement, canvasSize } = useEditorStore();

  const selectedElement = elements.find((el) => el.id === selectedElementId);

  const tabs: { id: TabType; name: string; icon: string }[] = [
    { id: 'template', name: '템플릿', icon: '🎨' },
    { id: 'text', name: '텍스트', icon: '📝' },
    { id: 'image', name: '이미지', icon: '🖼️' },
    { id: 'element', name: '요소', icon: '⭐' },
    { id: 'size', name: '사이즈', icon: '📐' },
  ];

  const platforms: PlatformType[] = ['youtube', 'instagram-feed', 'instagram-story', 'blog', 'custom'];

  // 텍스트 추가
  const handleAddText = () => {
    const newText: CanvasElement = {
      id: `text-${Date.now()}`,
      type: 'text',
      position: { x: 100, y: 100 },
      size: { width: 400, height: 80 },
      zIndex: elements.length,
      text: '텍스트를 입력하세요',
      textStyle: {
        fontFamily: 'Pretendard Variable',
        fontSize: 48,
        fontWeight: 700,
        color: '#000000',
        textAlign: 'left',
      },
    };
    addElement(newText);
  };

  // 도형 추가
  const handleAddShape = (shapeType: 'rectangle' | 'circle') => {
    const newShape: CanvasElement = {
      id: `shape-${Date.now()}`,
      type: 'shape',
      position: { x: 200, y: 200 },
      size: { width: 200, height: 200 },
      zIndex: elements.length,
      shapeType,
      shapeStyle: {
        backgroundColor: '#3b82f6',
        borderRadius: shapeType === 'rectangle' ? 8 : 0,
      },
    };
    addElement(newShape);
  };

  // 이미지 업로드
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 파일 검증
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      alert('JPG, PNG, WEBP 파일만 업로드 가능합니다.');
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      alert('파일 크기는 5MB 이하여야 합니다.');
      return;
    }

    // 파일을 Data URL로 변환
    const reader = new FileReader();
    reader.onload = (event) => {
      const imageUrl = event.target?.result as string;
      const newImage: CanvasElement = {
        id: `image-${Date.now()}`,
        type: 'image',
        position: { x: 100, y: 100 },
        size: { width: 400, height: 300 },
        zIndex: elements.length,
        imageUrl,
        imageStyle: {
          opacity: 1,
          borderRadius: 0,
        },
      };
      addElement(newImage);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col h-full">
      {/* 탭 헤더 */}
      <div className="flex border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex-1 py-3 text-sm font-medium transition-colors
              ${
                activeTab === tab.id
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }
            `}
          >
            <div className="flex flex-col items-center gap-1">
              <span className="text-lg">{tab.icon}</span>
              <span className="text-xs">{tab.name}</span>
            </div>
          </button>
        ))}
      </div>

      {/* 탭 컨텐츠 */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'template' && (
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">템플릿 정보</h3>
            <p className="text-sm text-gray-600 mb-4">
              현재 템플릿에서 작업 중입니다.
            </p>
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="text-xs text-blue-600 mb-1">요소 개수</div>
              <div className="text-2xl font-bold text-blue-900">{elements.length}</div>
            </div>
          </div>
        )}

        {activeTab === 'text' && (
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">텍스트</h3>

            {/* 텍스트 추가 버튼 */}
            <Button onClick={handleAddText} className="w-full mb-4">
              + 텍스트 추가
            </Button>

            {selectedElement?.type === 'text' ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    텍스트 내용
                  </label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={3}
                    value={selectedElement.text || ''}
                    onChange={(e) => {
                      updateElement(selectedElement.id, { text: e.target.value });
                    }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    폰트 크기: {selectedElement.textStyle?.fontSize || 48}px
                  </label>
                  <input
                    type="range"
                    min="12"
                    max="120"
                    value={selectedElement.textStyle?.fontSize || 48}
                    className="w-full"
                    onChange={(e) => {
                      updateElement(selectedElement.id, {
                        textStyle: {
                          ...selectedElement.textStyle!,
                          fontSize: parseInt(e.target.value),
                        },
                      });
                    }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    색상
                  </label>
                  <input
                    type="color"
                    value={selectedElement.textStyle?.color || '#000000'}
                    className="w-full h-10 rounded cursor-pointer"
                    onChange={(e) => {
                      updateElement(selectedElement.id, {
                        textStyle: {
                          ...selectedElement.textStyle!,
                          color: e.target.value,
                        },
                      });
                    }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    폰트 굵기
                  </label>
                  <select
                    value={selectedElement.textStyle?.fontWeight || 400}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    onChange={(e) => {
                      updateElement(selectedElement.id, {
                        textStyle: {
                          ...selectedElement.textStyle!,
                          fontWeight: parseInt(e.target.value),
                        },
                      });
                    }}
                  >
                    <option value={400}>Regular</option>
                    <option value={500}>Medium</option>
                    <option value={600}>SemiBold</option>
                    <option value={700}>Bold</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    정렬
                  </label>
                  <div className="flex gap-2">
                    {(['left', 'center', 'right'] as const).map((align) => (
                      <button
                        key={align}
                        onClick={() => {
                          updateElement(selectedElement.id, {
                            textStyle: {
                              ...selectedElement.textStyle!,
                              textAlign: align,
                            },
                          });
                        }}
                        className={`flex-1 py-2 px-3 rounded border ${
                          selectedElement.textStyle?.textAlign === align
                            ? 'border-blue-600 bg-blue-50 text-blue-600'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        {align === 'left' ? '왼쪽' : align === 'center' ? '가운데' : '오른쪽'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-600">
                텍스트를 편집하려면 캔버스에서 텍스트 요소를 선택하세요.
              </p>
            )}
          </div>
        )}

        {activeTab === 'image' && (
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">이미지</h3>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />

            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 transition-colors"
            >
              <div className="text-4xl mb-2">📁</div>
              <p className="text-sm text-gray-600 mb-2">
                이미지를 드래그하거나 클릭하여 업로드
              </p>
              <p className="text-xs text-gray-500">
                JPG, PNG, WEBP (최대 5MB)
              </p>
            </div>

            {selectedElement?.type === 'image' && (
              <div className="mt-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    투명도: {Math.round((selectedElement.imageStyle?.opacity || 1) * 100)}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={(selectedElement.imageStyle?.opacity || 1) * 100}
                    className="w-full"
                    onChange={(e) => {
                      updateElement(selectedElement.id, {
                        imageStyle: {
                          ...selectedElement.imageStyle,
                          opacity: parseInt(e.target.value) / 100,
                        },
                      });
                    }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    모서리 둥글기: {selectedElement.imageStyle?.borderRadius || 0}px
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={selectedElement.imageStyle?.borderRadius || 0}
                    className="w-full"
                    onChange={(e) => {
                      updateElement(selectedElement.id, {
                        imageStyle: {
                          ...selectedElement.imageStyle,
                          borderRadius: parseInt(e.target.value),
                        },
                      });
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'element' && (
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">도형 추가</h3>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <button
                onClick={() => handleAddShape('rectangle')}
                className="aspect-square bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors flex flex-col items-center justify-center gap-2"
              >
                <div className="w-12 h-12 bg-blue-500 rounded" />
                <span className="text-xs text-gray-600">사각형</span>
              </button>
              <button
                onClick={() => handleAddShape('circle')}
                className="aspect-square bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors flex flex-col items-center justify-center gap-2"
              >
                <div className="w-12 h-12 bg-blue-500 rounded-full" />
                <span className="text-xs text-gray-600">원형</span>
              </button>
            </div>

            {selectedElement?.type === 'shape' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    배경색
                  </label>
                  <input
                    type="color"
                    value={selectedElement.shapeStyle?.backgroundColor || '#3b82f6'}
                    className="w-full h-10 rounded cursor-pointer"
                    onChange={(e) => {
                      updateElement(selectedElement.id, {
                        shapeStyle: {
                          ...selectedElement.shapeStyle,
                          backgroundColor: e.target.value,
                        },
                      });
                    }}
                  />
                </div>
                {selectedElement.shapeType === 'rectangle' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      모서리 둥글기: {selectedElement.shapeStyle?.borderRadius || 0}px
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={selectedElement.shapeStyle?.borderRadius || 0}
                      className="w-full"
                      onChange={(e) => {
                        updateElement(selectedElement.id, {
                          shapeStyle: {
                            ...selectedElement.shapeStyle,
                            borderRadius: parseInt(e.target.value),
                          },
                        });
                      }}
                    />
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    투명도: {Math.round((selectedElement.shapeStyle?.opacity || 1) * 100)}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={(selectedElement.shapeStyle?.opacity || 1) * 100}
                    className="w-full"
                    onChange={(e) => {
                      updateElement(selectedElement.id, {
                        shapeStyle: {
                          ...selectedElement.shapeStyle,
                          opacity: parseInt(e.target.value) / 100,
                        },
                      });
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'size' && (
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">플랫폼 선택</h3>
            <div className="space-y-2">
              {platforms.map((platformType) => {
                const size = PLATFORM_SIZES[platformType];
                const isActive = platform === platformType;

                return (
                  <button
                    key={platformType}
                    onClick={() => setPlatform(platformType)}
                    className={`
                      w-full p-3 rounded-lg border-2 transition-all text-left
                      ${
                        isActive
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }
                    `}
                  >
                    <div className="font-medium text-sm text-gray-900">
                      {PLATFORM_NAMES[platformType]}
                    </div>
                    <div className="text-xs text-gray-600 mt-1">
                      {size.width} × {size.height}px
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SidePanel;
