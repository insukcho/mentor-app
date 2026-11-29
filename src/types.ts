export type CountryCode = 'JP' | 'KR' | 'FR' | 'BR' | 'IN' | 'US' | 'NZ';

export type Mentor = {
  name: string;
  title: string;
  bigTech: boolean;
  years: number;
  country: CountryCode;
  utc: number;
};

/** null은 "전체"(조건 없음)를 뜻한다. */
export type MentorFilter = {
  minYears: number | null;
  bigTech: boolean | null;
  country: CountryCode | null;
  maxTimezoneDiff: number | null;
};
