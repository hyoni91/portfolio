import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import { archivedProjects, liveProjects } from './utils/projects';

jest.mock('./ImageModal', () => () => null);

test('archive cards open local details without site links', () => {
  render(<App />);
  const projects = within(screen.getByRole('group', { name: '過去のプロジェクト' }));
  expect(projects.getAllByRole('button')).toHaveLength(archivedProjects.length);
  fireEvent.click(projects.getByRole('button', { name: /NewBookStore/i }));
  const dialog = screen.getByRole('dialog');
  expect(within(dialog).getByText('NEW BOOKSTORE')).toBeInTheDocument();
  expect(dialog.querySelector('a')).toBeNull();
});

test('published projects open in order with their own site links', () => {
  render(<App />);
  const cards = within(document.querySelector('.live-grid')).getAllByRole('button');
  expect(cards.map(card => card.getAttribute('aria-label'))).toEqual([
    'Language', 'Ticket Practice', 'Falling Star Catcher', 'Study Tracker',
  ]);
  cards.forEach((card, index) => {
    fireEvent.click(card);
    const dialog = within(screen.getByRole('dialog'));
    expect(dialog.getByRole('link')).toHaveAttribute('href', liveProjects[index].url);
    fireEvent.click(dialog.getByRole('button', { name: '閉じる' }));
  });
});
