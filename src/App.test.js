import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Learn React link', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: /learn react/i })).toBeInTheDocument();
});

