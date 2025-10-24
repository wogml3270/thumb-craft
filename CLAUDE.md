# ThumbCraft 프로젝트 개발 가이드

## 프로젝트 개요

- **프로젝트명**: ThumbCraft (썸네일 생성기)
- **기술 스택**: Next.js 14, Tailwind CSS, TypeScript
- **목적**: 콘텐츠 크리에이터를 위한 썸네일 생성 웹 서비스

---

## 코드 컨벤션

### 1. 명명 규칙

#### 파일명

- 컴포넌트: PascalCase (예: `ThumbnailEditor.tsx`)
- 유틸/훅: camelCase (예: `useCanvas.ts`, `imageUtils.ts`)
- 페이지: kebab-case (Next.js App Router 규칙)

#### 변수/함수명

```typescript
// 변수: camelCase
const templateList = [];
const isLoading = false;

// 함수: camelCase, 동사로 시작
function handleClick() {}
function fetchTemplates() {}

// 컴포넌트: PascalCase
function TemplateCard() {}

// 상수: UPPER_SNAKE_CASE
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const DEFAULT_CANVAS_WIDTH = 1280;

// 타입/인터페이스: PascalCase
interface Template {}
type CanvasSize = { width: number; height: number };
```

### 2. 폴더 구조

```
src/
├── app/                      # Next.js App Router
│   ├── (main)/              # 메인 레이아웃 그룹
│   │   ├── page.tsx         # 홈페이지
│   │   └── templates/       # 템플릿 선택 페이지
│   ├── editor/              # 편집기 페이지
│   │   └── [id]/
│   └── api/                 # API 라우트
├── components/              # 공통 컴포넌트
│   ├── ui/                  # 기본 UI 컴포넌트
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── Modal.tsx
│   ├── editor/              # 편집기 관련 컴포넌트
│   │   ├── Canvas.tsx
│   │   ├── Toolbar.tsx
│   │   └── SidePanel.tsx
│   └── templates/           # 템플릿 관련 컴포넌트
│       └── TemplateCard.tsx
├── hooks/                   # Custom Hooks
│   ├── useCanvas.ts
│   └── useTemplates.ts
├── lib/                     # 유틸리티 & 설정
│   ├── canvas/             # 캔버스 관련 로직
│   │   ├── renderer.ts
│   │   └── export.ts
│   ├── utils/              # 공통 유틸
│   │   └── imageUtils.ts
│   └── constants.ts        # 상수 정의
├── stores/                  # 상태 관리 (Zustand)
│   └── editorStore.ts
└── types/                   # TypeScript 타입 정의
    ├── template.ts
    └── canvas.ts
```

### 3. TypeScript 규칙

```typescript
// 명시적 타입 선언 필수
function processImage(file: File): Promise<string> {
  // ...
}

// any 사용 금지, unknown 사용
function handleData(data: unknown) {
  if (typeof data === "string") {
    // ...
  }
}

// 옵셔널 체이닝 활용
const userName = user?.profile?.name ?? "게스트";

// 인터페이스 정의 예시
interface Template {
  id: string;
  name: string;
  category: string;
  thumbnailUrl: string;
  elements: CanvasElement[];
}

interface CanvasElement {
  id: string;
  type: "text" | "image" | "shape";
  position: { x: number; y: number };
  size: { width: number; height: number };
  properties: Record<string, unknown>;
}
```

### 4. React 컴포넌트 작성 규칙

```typescript
// 함수형 컴포넌트, export는 하단에
import { useState } from "react";

interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary";
}

function Button({
  label,
  onClick,
  disabled = false,
  variant = "primary",
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded ${
        variant === "primary" ? "bg-blue-500" : "bg-gray-500"
      }`}
    >
      {label}
    </button>
  );
}

export default Button;
```

**컴포넌트 작성 순서:**

1. import 문
2. 타입/인터페이스 정의
3. 컴포넌트 함수
4. export 문

### 5. Tailwind CSS 규칙

```typescript
// 조건부 클래스는 clsx 또는 cn 유틸 사용
import { cn } from '@/lib/utils';

<div className={cn(
  'base-class',
  isActive && 'active-class',
  variant === 'primary' ? 'bg-blue-500' : 'bg-gray-500'
)}>

// 복잡한 스타일은 @apply 대신 컴포넌트 분리
// ❌ 나쁜 예
<div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">

// ✅ 좋은 예
<Card className="p-4">
```

**Tailwind 클래스 순서:**

1. 레이아웃 (flex, grid, block)
2. 포지셔닝 (absolute, relative)
3. 크기 (w-, h-, max-w-)
4. 여백 (m-, p-)
5. 타이포그래피 (text-, font-)
6. 색상 (bg-, text-)
7. 기타 (rounded, shadow, hover)

### 6. 상태 관리 (Zustand)

```typescript
// stores/editorStore.ts
import { create } from "zustand";

interface EditorState {
  currentTemplate: Template | null;
  canvasSize: CanvasSize;
  elements: CanvasElement[];
  selectedElementId: string | null;

  // Actions
  setTemplate: (template: Template) => void;
  addElement: (element: CanvasElement) => void;
  updateElement: (id: string, updates: Partial<CanvasElement>) => void;
  deleteElement: (id: string) => void;
  selectElement: (id: string | null) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  currentTemplate: null,
  canvasSize: { width: 1280, height: 720 },
  elements: [],
  selectedElementId: null,

  setTemplate: (template) => set({ currentTemplate: template }),
  addElement: (element) =>
    set((state) => ({
      elements: [...state.elements, element],
    })),
  updateElement: (id, updates) =>
    set((state) => ({
      elements: state.elements.map((el) =>
        el.id === id ? { ...el, ...updates } : el
      ),
    })),
  deleteElement: (id) =>
    set((state) => ({
      elements: state.elements.filter((el) => el.id !== id),
    })),
  selectElement: (id) => set({ selectedElementId: id }),
}));
```

### 7. API 라우트 (Next.js)

```typescript
// app/api/templates/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const templates = await fetchTemplates();
    return NextResponse.json({ templates });
  } catch (error) {
    console.error("템플릿 조회 실패:", error);
    return NextResponse.json(
      { error: "템플릿을 불러올 수 없습니다." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const newTemplate = await createTemplate(body);
    return NextResponse.json({ template: newTemplate }, { status: 201 });
  } catch (error) {
    console.error("템플릿 생성 실패:", error);
    return NextResponse.json(
      { error: "템플릿 생성에 실패했습니다." },
      { status: 500 }
    );
  }
}
```

### 8. 에러 핸들링

```typescript
// try-catch 사용
async function uploadImage(file: File) {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("업로드 실패");
    }

    return await response.json();
  } catch (error) {
    console.error("이미지 업로드 에러:", error);
    throw error; // 또는 적절한 에러 처리
  }
}

// 사용자 친화적 에러 메시지
function ErrorMessage({ message }: { message: string }) {
  return <div className="p-4 bg-red-50 text-red-700 rounded">{message}</div>;
}
```

### 9. 주석 규칙

```typescript
// 함수 상단에 목적 설명
/**
 * 캔버스를 PNG 이미지로 내보내기
 * @param canvas - HTML Canvas 요소
 * @param filename - 저장할 파일명
 * @returns 다운로드 성공 여부
 */
export async function exportCanvasToPNG(
  canvas: HTMLCanvasElement,
  filename: string
): Promise<boolean> {
  // 구현...
}

// 복잡한 로직에만 주석 추가
// 자명한 코드에는 주석 불필요
// ❌ 나쁜 예
const count = 0; // count를 0으로 초기화

// ✅ 좋은 예
// 캔버스 렌더링 최적화를 위해 requestAnimationFrame 사용
requestAnimationFrame(() => {
  renderCanvas();
});
```

### 10. Git 커밋 컨벤션

```
feat: 새로운 기능 추가
fix: 버그 수정
refactor: 코드 리팩토링
style: 코드 포맷팅 (기능 변경 없음)
docs: 문서 수정
chore: 빌드 설정, 패키지 설치 등
test: 테스트 코드

예시:
feat: 템플릿 선택 페이지 구현
fix: 캔버스 렌더링 오류 수정
refactor: 편집기 상태 관리 Zustand로 변경
```

---

## 성능 최적화 가이드

### 1. 이미지 최적화

```typescript
// Next.js Image 컴포넌트 사용
import Image from "next/image";

<Image
  src="/template-thumbnail.jpg"
  alt="템플릿 미리보기"
  width={400}
  height={300}
  quality={80}
  loading="lazy"
/>;
```

### 2. 코드 스플리팅

```typescript
// 동적 import로 초기 로딩 속도 개선
import dynamic from "next/dynamic";

const Editor = dynamic(() => import("@/components/editor/Canvas"), {
  loading: () => <div>로딩 중...</div>,
  ssr: false, // 클라이언트에서만 렌더링
});
```

### 3. 메모이제이션

```typescript
import { useMemo, useCallback } from "react";

function TemplateList({ templates }: { templates: Template[] }) {
  // 비용이 큰 계산은 useMemo
  const sortedTemplates = useMemo(() => {
    return templates.sort((a, b) => a.name.localeCompare(b.name));
  }, [templates]);

  // 자식에게 전달하는 함수는 useCallback
  const handleSelect = useCallback((id: string) => {
    // ...
  }, []);

  return <div>{/* ... */}</div>;
}
```

---

## 보안 가이드

### 1. 환경 변수

```bash
# .env.local (Git에 커밋하지 않음)
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="..."
CLOUDINARY_API_KEY="..."

# 클라이언트에서 접근 가능한 변수는 NEXT_PUBLIC_ 접두사
NEXT_PUBLIC_API_URL="https://api.thumbcraft.com"
```

### 2. 입력 검증

```typescript
// 파일 업로드 시 검증
function validateImageFile(file: File): boolean {
  const maxSize = 5 * 1024 * 1024; // 5MB
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

  if (file.size > maxSize) {
    throw new Error("파일 크기는 5MB 이하여야 합니다.");
  }

  if (!allowedTypes.includes(file.type)) {
    throw new Error("지원하지 않는 파일 형식입니다.");
  }

  return true;
}
```

### 3. XSS 방지

```typescript
// 사용자 입력은 항상 이스케이프
// React는 기본적으로 XSS 방지하지만, dangerouslySetInnerHTML 사용 금지

// ❌ 위험
<div dangerouslySetInnerHTML={{ __html: userInput }} />

// ✅ 안전
<div>{userInput}</div>
```

---

## 테스트 가이드 (추후 적용)

```typescript
// 컴포넌트 테스트 예시
import { render, screen } from "@testing-library/react";
import Button from "@/components/ui/Button";

describe("Button", () => {
  it("클릭 시 onClick 핸들러가 호출된다", () => {
    const handleClick = jest.fn();
    render(<Button label="클릭" onClick={handleClick} />);

    const button = screen.getByRole("button");
    button.click();

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

---

## 개발 워크플로우

1. **기능 개발 전**

   - 이슈 생성 (또는 기획서 확인)
   - 브랜치 생성: `feat/template-selection`

2. **개발 중**

   - 자주 커밋 (작은 단위)
   - 컨벤션 준수 확인
   - 콘솔 에러 없는지 확인

3. **개발 완료 후**
   - 로컬에서 테스트
   - 커밋 메시지 확인
   - 머지 전 코드 리뷰 (필요시)

---

## 자주 사용하는 명령어

```bash
# 개발 서버 실행
npm run dev

# 빌드
npm run build

# 프로덕션 실행
npm start

# 린트 체크
npm run lint

# 타입 체크
npm run type-check
```

---

## 참고 문서

- Next.js 14 공식 문서: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- Zustand: https://github.com/pmndrs/zustand
- TypeScript 핸드북: https://www.typescriptlang.org/docs/

---

## 추가 규칙

### 새로운 기능 추가 시

1. 기존 코드 스타일 확인
2. 비슷한 기능 참고
3. 재사용 가능한 컴포넌트 우선 고려
4. 새 라이브러리 추가는 신중히 (논의 후 결정)

### 코드 리뷰 시 체크리스트

- [ ] 타입 정의가 명확한가?
- [ ] 에러 핸들링이 적절한가?
- [ ] 불필요한 리렌더링은 없는가?
- [ ] 접근성(a11y)을 고려했는가?
- [ ] 모바일 반응형이 적용되었는가?
