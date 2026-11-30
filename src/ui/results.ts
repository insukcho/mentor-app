import { timezoneDiff } from '../timezone';
import type { Mentor } from '../types';
import { COUNTRY_NAMES } from './filters';

function card(m: Mentor): HTMLLIElement {
  const li = document.createElement('li');
  li.className = 'card';
  const name = document.createElement('strong');
  name.textContent = m.name;
  const title = document.createElement('span');
  title.textContent = ` · ${m.title}`;
  const detail = document.createElement('p');
  detail.textContent = [
    `경력 ${m.years}년`,
    m.bigTech ? '빅테크 경험' : '빅테크 경험 없음',
    COUNTRY_NAMES[m.country],
    `시차 ${timezoneDiff(m)}시간`,
  ].join(' · ');
  li.append(name, title, detail);
  return li;
}

export function renderResults(container: HTMLElement, found: Mentor[], onReset: () => void) {
  container.replaceChildren();

  if (found.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty';
    const msg = document.createElement('p');
    msg.className = 'empty-message';
    msg.textContent = '조건에 맞는 멘토가 없습니다';
    const reset = document.createElement('button');
    reset.type = 'button';
    reset.textContent = '필터 초기화';
    reset.addEventListener('click', onReset);
    empty.append(msg, reset);
    container.append(empty);
    return;
  }

  const heading = document.createElement('h2');
  heading.append('조건에 맞는 멘토 ');
  const count = document.createElement('span');
  count.textContent = `${found.length}명`;
  heading.append(count);

  const list = document.createElement('ul');
  list.className = 'cards';
  list.append(...found.map(card));
  container.append(heading, list);
}
