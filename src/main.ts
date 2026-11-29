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

if (location.pathname === '/mentors') {
  renderMentorSearch();
}
