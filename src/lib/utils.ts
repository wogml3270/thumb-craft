import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * 조건부 클래스 이름을 병합하는 유틸리티 함수
 * Tailwind CSS 클래스 충돌을 방지하고 조건부 스타일을 쉽게 적용
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
