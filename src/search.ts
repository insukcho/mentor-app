import type { Mentor, MentorFilter } from './types';
import { timezoneDiff } from './timezone';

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
