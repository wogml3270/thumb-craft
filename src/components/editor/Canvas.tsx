"use client";
import Image from "next/image";

import { useRef, useEffect, useState } from "react";
import { useEditorStore } from "@/stores/editorStore";
import type { CanvasElement } from "@/types/template";

function Canvas() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const {
    canvasSize,
    elements,
    selectedElementId,
    selectElement,
    updateElement,
    deleteElement,
  } = useEditorStore();
  const [draggedElementId, setDraggedElementId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [resizing, setResizing] = useState<{
    elementId: string;
    handle: string;
    startX: number;
    startY: number;
    startWidth: number;
    startHeight: number;
    startPosX: number;
    startPosY: number;
  } | null>(null);

  // 캔버스 비율 계산 (화면에 맞게 스케일)
  const scale = 0.6; // 60% 크기로 표시
  const displayWidth = canvasSize.width * scale;
  const displayHeight = canvasSize.height * scale;

  const handleElementClick = (elementId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    selectElement(elementId);
  };

  // 요소 드래그 시작
  const handleMouseDown = (elementId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const element = elements.find((el) => el.id === elementId);
    if (!element) return;

    setDraggedElementId(elementId);
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // 리사이징 핸들 클릭
  const handleResizeStart = (
    elementId: string,
    handle: string,
    e: React.MouseEvent
  ) => {
    e.stopPropagation();
    const element = elements.find((el) => el.id === elementId);
    if (!element) return;

    setResizing({
      elementId,
      handle,
      startX: e.clientX,
      startY: e.clientY,
      startWidth: element.size.width,
      startHeight: element.size.height,
      startPosX: element.position.x,
      startPosY: element.position.y,
    });
  };

  // 마우스 이동
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!canvasRef.current) return;

      // 드래그 이동
      if (draggedElementId) {
        const canvasRect = canvasRef.current.getBoundingClientRect();
        const newX = (e.clientX - canvasRect.left - dragOffset.x) / scale;
        const newY = (e.clientY - canvasRect.top - dragOffset.y) / scale;

        updateElement(draggedElementId, {
          position: {
            x: Math.max(0, Math.min(canvasSize.width - 50, newX)),
            y: Math.max(0, Math.min(canvasSize.height - 50, newY)),
          },
        });
      }

      // 리사이징
      if (resizing) {
        const deltaX = (e.clientX - resizing.startX) / scale;
        const deltaY = (e.clientY - resizing.startY) / scale;

        let newWidth = resizing.startWidth;
        let newHeight = resizing.startHeight;
        let newX = resizing.startPosX;
        let newY = resizing.startPosY;

        switch (resizing.handle) {
          case "se": // 우하단
            newWidth = Math.max(50, resizing.startWidth + deltaX);
            newHeight = Math.max(50, resizing.startHeight + deltaY);
            break;
          case "sw": // 좌하단
            newWidth = Math.max(50, resizing.startWidth - deltaX);
            newHeight = Math.max(50, resizing.startHeight + deltaY);
            newX = resizing.startPosX + (resizing.startWidth - newWidth);
            break;
          case "ne": // 우상단
            newWidth = Math.max(50, resizing.startWidth + deltaX);
            newHeight = Math.max(50, resizing.startHeight - deltaY);
            newY = resizing.startPosY + (resizing.startHeight - newHeight);
            break;
          case "nw": // 좌상단
            newWidth = Math.max(50, resizing.startWidth - deltaX);
            newHeight = Math.max(50, resizing.startHeight - deltaY);
            newX = resizing.startPosX + (resizing.startWidth - newWidth);
            newY = resizing.startPosY + (resizing.startHeight - newHeight);
            break;
        }

        updateElement(resizing.elementId, {
          size: { width: newWidth, height: newHeight },
          position: { x: newX, y: newY },
        });
      }
    };

    const handleMouseUp = () => {
      setDraggedElementId(null);
      setResizing(null);
    };

    if (draggedElementId || resizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [
    draggedElementId,
    dragOffset,
    scale,
    canvasSize,
    updateElement,
    resizing,
    elements,
  ]);

  // 키보드 이벤트 (삭제) - input/textarea에서는 동작하지 않도록 수정
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedElementId) return;

      // input, textarea, contenteditable에서는 삭제 동작 안함
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        deleteElement(selectedElementId);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedElementId, deleteElement]);

  const renderElement = (element: CanvasElement) => {
    const isSelected = selectedElementId === element.id;

    const style: React.CSSProperties = {
      position: "absolute",
      left: `${element.position.x * scale}px`,
      top: `${element.position.y * scale}px`,
      width: `${element.size.width * scale}px`,
      height: `${element.size.height * scale}px`,
      zIndex: element.zIndex,
      transform: element.rotation
        ? `rotate(${element.rotation}deg)`
        : undefined,
      cursor: draggedElementId === element.id ? "grabbing" : "grab",
    };

    // 선택된 요소 표시
    const selectedStyle: React.CSSProperties = isSelected
      ? {
          outline: "2px solid #10b981",
          outlineOffset: "2px",
        }
      : {};

    // 리사이징 핸들
    const resizeHandles = isSelected ? (
      <>
        {["nw", "ne", "sw", "se"].map((handle) => (
          <div
            key={handle}
            onMouseDown={(e) => handleResizeStart(element.id, handle, e)}
            style={{
              position: "absolute",
              width: "10px",
              height: "10px",
              backgroundColor: "#10b981",
              border: "2px solid white",
              borderRadius: "50%",
              cursor: `${handle}-resize`,
              zIndex: 1000,
              ...(handle === "nw" && { top: "-5px", left: "-5px" }),
              ...(handle === "ne" && { top: "-5px", right: "-5px" }),
              ...(handle === "sw" && { bottom: "-5px", left: "-5px" }),
              ...(handle === "se" && { bottom: "-5px", right: "-5px" }),
            }}
          />
        ))}
      </>
    ) : null;

    switch (element.type) {
      case "text":
        return (
          <div
            key={element.id}
            style={{ ...style, ...selectedStyle }}
            onClick={(e) => handleElementClick(element.id, e)}
            onMouseDown={(e) => handleMouseDown(element.id, e)}
          >
            <div
              style={{
                fontFamily: element.textStyle?.fontFamily || "inherit",
                fontSize: `${(element.textStyle?.fontSize || 48) * scale}px`,
                fontWeight: element.textStyle?.fontWeight || 400,
                color: element.textStyle?.color || "#000000",
                textAlign: element.textStyle?.textAlign || "left",
                lineHeight: element.textStyle?.lineHeight || 1.2,
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                pointerEvents: "none",
                userSelect: "none",
              }}
            >
              {element.text || "텍스트 입력"}
            </div>
            {resizeHandles}
          </div>
        );

      case "shape":
        const shapeStyle: React.CSSProperties = {
          ...style,
          ...selectedStyle,
          backgroundColor: element.shapeStyle?.backgroundColor || "#3b82f6",
          borderRadius:
            element.shapeType === "circle"
              ? "50%"
              : `${(element.shapeStyle?.borderRadius || 0) * scale}px`,
          border: element.shapeStyle?.borderWidth
            ? `${element.shapeStyle.borderWidth * scale}px solid ${
                element.shapeStyle.borderColor || "#000"
              }`
            : undefined,
          opacity: element.shapeStyle?.opacity || 1,
        };

        return (
          <div
            key={element.id}
            style={shapeStyle}
            onClick={(e) => handleElementClick(element.id, e)}
            onMouseDown={(e) => handleMouseDown(element.id, e)}
          >
            {resizeHandles}
          </div>
        );

      case "image":
        return (
          <div
            key={element.id}
            style={{ ...style, ...selectedStyle }}
            onClick={(e) => handleElementClick(element.id, e)}
            onMouseDown={(e) => handleMouseDown(element.id, e)}
          >
            {element.imageUrl ? (
              <Image
                src={element.imageUrl}
                alt=""
                fill
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: element.imageStyle?.opacity || 1,
                  borderRadius: `${
                    (element.imageStyle?.borderRadius || 0) * scale
                  }px`,
                  pointerEvents: "none",
                  userSelect: "none",
                }}
              />
            ) : (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500 pointer-events-none">
                이미지
              </div>
            )}
            {resizeHandles}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex-1 bg-gray-100 flex items-center justify-center p-8 overflow-auto">
      <div className="relative">
        {/* 캔버스 정보 */}
        <div className="absolute -top-8 left-0 text-sm text-gray-600">
          {canvasSize.width} × {canvasSize.height}px
        </div>

        {/* 캔버스 */}
        <div
          ref={canvasRef}
          className="bg-white shadow-2xl relative"
          style={{
            width: `${displayWidth}px`,
            height: `${displayHeight}px`,
          }}
          onClick={(e) => {
            // 빈 공간 클릭 시 선택 해제
            if (e.target === canvasRef.current) {
              selectElement(null);
            }
          }}
        >
          {/* 요소들 렌더링 */}
          {elements
            .sort((a, b) => a.zIndex - b.zIndex)
            .map((element) => renderElement(element))}

          {/* 요소가 없을 때 안내 */}
          {elements.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center text-gray-400 pointer-events-none">
              <div className="text-center">
                <div className="text-4xl mb-2">🎨</div>
                <p className="text-sm">좌측 패널에서 요소를 추가하세요</p>
              </div>
            </div>
          )}
        </div>

        {/* 선택된 요소 정보 */}
        {selectedElementId && (
          <div className="absolute -bottom-16 left-0 bg-white px-3 py-2 rounded shadow-lg text-xs text-gray-600">
            선택됨 | Delete 키로 삭제
          </div>
        )}
      </div>
    </div>
  );
}

export default Canvas;
