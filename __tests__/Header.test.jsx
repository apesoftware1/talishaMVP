import { render, screen } from '@testing-library/react';
import Header from '@/components/Header';

describe('Header', () => {
  it('renders brand name and nav links', () => {
    render(<Header />);
    expect(screen.getByText('GDC Capital')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Request Quote/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Services' })).toBeInTheDocument();
  });
});


