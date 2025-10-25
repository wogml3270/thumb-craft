import html2canvas from 'html2canvas';
import type { CanvasElement } from '@/types/template';

/**
 * 캔버스 요소들을 실제 크기로 렌더링하여 이미지로 내보내기
 */
export async function exportCanvasToImage(
  elements: CanvasElement[],
  width: number,
  height: number,
  format: 'png' | 'jpg' = 'png',
  filename: string = 'thumbnail'
): Promise<void> {
  // 임시 div 생성
  const tempDiv = document.createElement('div');
  tempDiv.style.width = `${width}px`;
  tempDiv.style.height = `${height}px`;
  tempDiv.style.position = 'fixed';
  tempDiv.style.left = '-9999px';
  tempDiv.style.top = '0';
  tempDiv.style.background = '#ffffff';
  document.body.appendChild(tempDiv);

  try {
    // 요소들을 zIndex 순서대로 렌더링
    const sortedElements = [...elements].sort((a, b) => a.zIndex - b.zIndex);

    for (const element of sortedElements) {
      const el = document.createElement('div');
      el.style.position = 'absolute';
      el.style.left = `${element.position.x}px`;
      el.style.top = `${element.position.y}px`;
      el.style.width = `${element.size.width}px`;
      el.style.height = `${element.size.height}px`;
      el.style.zIndex = element.zIndex.toString();

      if (element.rotation) {
        el.style.transform = `rotate(${element.rotation}deg)`;
      }

      switch (element.type) {
        case 'text':
          el.style.fontFamily = element.textStyle?.fontFamily || 'inherit';
          el.style.fontSize = `${element.textStyle?.fontSize || 48}px`;
          el.style.fontWeight = (element.textStyle?.fontWeight || 400).toString();
          el.style.color = element.textStyle?.color || '#000000';
          el.style.textAlign = element.textStyle?.textAlign || 'left';
          el.style.lineHeight = (element.textStyle?.lineHeight || 1.2).toString();
          el.style.display = 'flex';
          el.style.alignItems = 'center';
          el.textContent = element.text || '';
          break;

        case 'shape':
          el.style.backgroundColor = element.shapeStyle?.backgroundColor || '#3b82f6';
          el.style.borderRadius =
            element.shapeType === 'circle'
              ? '50%'
              : `${element.shapeStyle?.borderRadius || 0}px`;
          el.style.opacity = (element.shapeStyle?.opacity || 1).toString();
          if (element.shapeStyle?.borderWidth) {
            el.style.border = `${element.shapeStyle.borderWidth}px solid ${
              element.shapeStyle.borderColor || '#000'
            }`;
          }
          break;

        case 'image':
          if (element.imageUrl) {
            const img = document.createElement('img');
            img.src = element.imageUrl;
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.objectFit = 'cover';
            img.style.opacity = (element.imageStyle?.opacity || 1).toString();
            img.style.borderRadius = `${element.imageStyle?.borderRadius || 0}px`;
            el.appendChild(img);
          }
          break;
      }

      tempDiv.appendChild(el);
    }

    // html2canvas로 캡처
    const canvas = await html2canvas(tempDiv, {
      width,
      height,
      backgroundColor: '#ffffff',
      scale: 2, // 고해상도
      logging: false,
      useCORS: true,
    });

    // Blob으로 변환 후 다운로드
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          throw new Error('이미지 생성 실패');
        }

        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${filename}.${format}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      },
      format === 'png' ? 'image/png' : 'image/jpeg',
      format === 'jpg' ? 0.95 : undefined
    );
  } finally {
    // 임시 div 제거
    document.body.removeChild(tempDiv);
  }
}

/**
 * 캔버스를 PNG로 내보내기
 */
export async function exportToPNG(
  elements: CanvasElement[],
  width: number,
  height: number,
  filename: string = 'thumbnail'
): Promise<void> {
  return exportCanvasToImage(elements, width, height, 'png', filename);
}

/**
 * 캔버스를 JPG로 내보내기
 */
export async function exportToJPG(
  elements: CanvasElement[],
  width: number,
  height: number,
  filename: string = 'thumbnail'
): Promise<void> {
  return exportCanvasToImage(elements, width, height, 'jpg', filename);
}
