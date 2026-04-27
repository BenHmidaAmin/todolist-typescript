import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the app heading', () => {
  render(<App />);
  const heading = screen.getByRole('heading', { level: 1 });
  expect(heading).toBeInTheDocument();
});

test('shows empty state when no tasks', () => {
  render(<App />);
  expect(screen.getByText(/nothing here yet/i)).toBeInTheDocument();
});
