import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import SearchBar from '../SearchBar';

describe('SearchBar Component', () => {
  it('renders correctly', () => {
    render(<SearchBar placeholder="Test Placeholder" />);
    expect(screen.getByPlaceholderText('Test Placeholder')).toBeInTheDocument();
  });

  it('updates query state on input change', () => {
    render(<SearchBar />);
    const input = screen.getByPlaceholderText(/search/i) as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'react' } });
    expect(input.value).toBe('react');
  });

  it('calls onSearch when form is submitted', () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);
    const input = screen.getByPlaceholderText(/search/i);
    
    fireEvent.change(input, { target: { value: 'react' } });
    fireEvent.submit(screen.getByRole('searchbox').closest('form')!);
    
    expect(onSearch).toHaveBeenCalledWith('react');
  });

  it('shows search button when showButton is true', () => {
    render(<SearchBar showButton={true} />);
    expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument();
  });

  it('does not show search button by default', () => {
    render(<SearchBar />);
    expect(screen.queryByRole('button', { name: /search/i })).not.toBeInTheDocument();
  });
});
