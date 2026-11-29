import type { CountryCode, MentorFilter } from '../types';

export const COUNTRY_NAMES: Record<CountryCode, string> = {
  KR: '대한민국',
  JP: '일본',
  FR: '프랑스',
  BR: '브라질',
  IN: '인도',
  US: '미국',
  NZ: '뉴질랜드',
};

type Option = { label: string; value: string };

const ALL: Option = { label: '전체', value: '' };

const FIELDS = {
  경력: [ALL, { label: '5년 이상', value: '5' }, { label: '10년 이상', value: '10' }, { label: '15년 이상', value: '15' }],
  경험: [ALL, { label: '빅테크 있음', value: 'true' }, { label: '빅테크 없음', value: 'false' }],
  국가: [ALL, ...Object.entries(COUNTRY_NAMES).map(([value, label]) => ({ label, value }))],
  시간대: [ALL, { label: '±1시간', value: '1' }, { label: '±3시간', value: '3' }, { label: '±6시간', value: '6' }],
} satisfies Record<string, Option[]>;

type FieldName = keyof typeof FIELDS;

export function createFilters(onApply: () => void) {
  const form = document.createElement('form');
  form.className = 'filters';
  const selects = {} as Record<FieldName, HTMLSelectElement>;

  (Object.keys(FIELDS) as FieldName[]).forEach((name, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'field';
    const label = document.createElement('label');
    label.htmlFor = `filter-${i}`;
    label.textContent = name;
    const select = document.createElement('select');
    select.id = `filter-${i}`;
    for (const o of FIELDS[name]) {
      const opt = document.createElement('option');
      opt.value = o.value;
      opt.textContent = o.label;
      select.append(opt);
    }
    selects[name] = select;
    wrap.append(label, select);
    form.append(wrap);
  });

  const apply = document.createElement('button');
  apply.type = 'submit';
  apply.className = 'apply';
  apply.textContent = '필터 적용';
  form.append(apply);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    onApply();
  });

  const num = (v: string) => (v === '' ? null : Number(v));

  return {
    element: form,
    read(): MentorFilter {
      return {
        minYears: num(selects.경력.value),
        bigTech: selects.경험.value === '' ? null : selects.경험.value === 'true',
        country: (selects.국가.value || null) as CountryCode | null,
        maxTimezoneDiff: num(selects.시간대.value),
      };
    },
    reset() {
      for (const s of Object.values(selects)) s.value = '';
    },
  };
}
