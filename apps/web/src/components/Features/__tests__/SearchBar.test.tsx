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

  it('shows clear button when query is not empty', () => {
    render(<SearchBar />);
    const input = screen.getByPlaceholderText(/search/i);
    fireEvent.change(input, { target: { value: 'react' } });
    expect(screen.getByLabelText(/clear search/i)).toBeInTheDocument();
  });

  it('clears query and calls onSearch when clear button is clicked', () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);
    const input = screen.getByPlaceholderText(/search/i) as HTMLInputElement;
    
    fireEvent.change(input, { target: { value: 'react' } });
    const clearButton = screen.getByLabelText(/clear search/i);
    fireEvent.click(clearButton);
    
    expect(input.value).toBe('');
    expect(onSearch).toHaveBeenCalledWith('');
  });

  it('does not show clear button when query is empty', () => {
    render(<SearchBar />);
    expect(screen.queryByLabelText(/clear search/i)).not.toBeInTheDocument();
  });
});
