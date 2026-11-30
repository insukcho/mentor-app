import type { Mentor } from './types';

/** 크리스의 시간대. 로그인·프로필이 생기기 전까지 대한민국(UTC+9)으로 고정한다. */
export const VIEWER_UTC = 9;

export function timezoneDiff(mentor: Mentor): number {
  return Math.abs(mentor.utc - VIEWER_UTC);
}
