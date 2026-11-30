import './style.css';
import { mentors } from './data/mentors';
import { filterMentors } from './search';
import { createFilters } from './ui/filters';
import { renderResults } from './ui/results';

function renderMentorSearch() {
  document.title = '멘토 찾기';
  const root = document.body;
  root.replaceChildren();

  const title = document.createElement('h1');
  title.textContent = '멘토 찾기';
  const results = document.createElement('section');

  const show = () => renderResults(results, filterMentors(mentors, filters.read()), reset);
  const filters = createFilters(show);
  const reset = () => {
    filters.reset();
    show();
  };

  root.append(title, filters.element, results);
  show();
}

// 배포(GitHub Pages)에서는 base 경로 아래(/mentor-app/mentors)에 있고,
// 디렉터리형 진입 파일은 끝에 '/'가 붙어 리다이렉트되므로 둘 다 허용한다.
const MENTORS_PATH = `${import.meta.env.BASE_URL}mentors`;

if (location.pathname.replace(/\/$/, '') === MENTORS_PATH) {
  renderMentorSearch();
}
