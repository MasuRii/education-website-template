import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Textarea } from '../Input';

describe('Textarea Component', () => {
  it('renders correctly with default props', () => {
    render(<Textarea placeholder="Enter message" />);
    const textarea = screen.getByPlaceholderText('Enter message');
    expect(textarea).toBeInTheDocument();
    expect(textarea).toHaveClass('flex min-h-[80px] w-full rounded-md border');
  });

  it('renders with a label', () => {
    render(<Textarea label="Message" placeholder="Enter message" />);
    expect(screen.getByText('Message')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter message')).toBeInTheDocument();
  });

  it('renders with an error message', () => {
    render(<Textarea error="Required" placeholder="Enter message" />);
    const textarea = screen.getByPlaceholderText('Enter message');
    expect(screen.getByText('Required')).toBeInTheDocument();
    expect(textarea).toHaveClass('border-error');
  });

  it('renders with helper text', () => {
    render(<Textarea helperText="Tell us more" placeholder="Enter message" />);
    expect(screen.getByText('Tell us more')).toBeInTheDocument();
  });

  it('handles change events', () => {
    const handleChange = vi.fn();
    render(<Textarea onChange={handleChange} placeholder="Enter message" />);
    const textarea = screen.getByPlaceholderText('Enter message');
    
    fireEvent.change(textarea, { target: { value: 'Hello' } });
    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(textarea).toHaveValue('Hello');
  });

  it('is disabled when the disabled prop is true', () => {
    render(<Textarea disabled placeholder="Enter message" />);
    const textarea = screen.getByPlaceholderText('Enter message');
    expect(textarea).toBeDisabled();
  });

  it('applies custom className', () => {
    render(<Textarea className="custom-class" placeholder="Enter message" />);
    const textarea = screen.getByPlaceholderText('Enter message');
    expect(textarea).toHaveClass('custom-class');
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLTextAreaElement>();
    render(<Textarea ref={ref} placeholder="Enter message" />);
    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement);
    expect(ref.current?.placeholder).toBe('Enter message');
  });
});
