import { render, screen } from '@testing-library/react';
import App from './App';

// Smoke test: the app shell must mount without crashing.
// Replaces the Create React App boilerplate test that asserted on the
// "learn react" link, which this app never had.
test('renders the app shell', () => {
  const { container } = render(<App />);
  expect(container.firstChild).not.toBeNull();
  expect(screen.getAllByRole('button').length).toBeGreaterThan(0);
});
