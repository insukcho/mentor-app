import type { Mentor, MentorFilter } from './types';

/** 크리스의 시간대. 로그인·프로필이 생기기 전까지 대한민국(UTC+9)으로 고정한다. */
export const VIEWER_UTC = 9;

export function timezoneDiff(mentor: Mentor): number {
  return Math.abs(mentor.utc - VIEWER_UTC);
}

/** 모든 조건을 동시에 만족하는(AND) 멘토만 돌려준다. */
export function filterMentors(mentors: Mentor[], filter: MentorFilter): Mentor[] {
  return mentors.filter(
    (m) =>
      (filter.minYears === null || m.years >= filter.minYears) &&
      (filter.bigTech === null || m.bigTech === filter.bigTech) &&
      (filter.country === null || m.country === filter.country) &&
      (filter.maxTimezoneDiff === null || timezoneDiff(m) <= filter.maxTimezoneDiff),
  );
}
