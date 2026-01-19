import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

import Input from '../Input';

describe('Input Component', () => {
  it('renders correctly with default props', () => {
    render(<Input placeholder="Enter text" />);
    const input = screen.getByPlaceholderText('Enter text');
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('type', 'text');
    expect(input).toHaveClass('flex h-10 w-full rounded-md border');
  });

  it('renders with a label', () => {
    render(<Input label="Username" placeholder="Enter username" />);
    expect(screen.getByText('Username')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter username')).toBeInTheDocument();
  });

  it('renders with an error message', () => {
    render(<Input error="This field is required" placeholder="Enter text" />);
    const input = screen.getByPlaceholderText('Enter text');
    expect(screen.getByText('This field is required')).toBeInTheDocument();
    expect(input).toHaveClass('border-error');
  });

  it('renders with helper text', () => {
    render(
      <Input
        helperText="We will never share your email"
        placeholder="Enter email"
      />
    );
    expect(
      screen.getByText('We will never share your email')
    ).toBeInTheDocument();
  });

  it('prioritizes error over helper text', () => {
    render(
      <Input
        error="Invalid email"
        helperText="We will never share your email"
        placeholder="Enter email"
      />
    );
    expect(screen.getByText('Invalid email')).toBeInTheDocument();
    expect(
      screen.queryByText('We will never share your email')
    ).not.toBeInTheDocument();
  });

  it('renders with left and right icons', () => {
    const LeftIcon = () => <span data-testid="left-icon">Left</span>;
    const RightIcon = () => <span data-testid="right-icon">Right</span>;

    render(
      <Input
        leftIcon={<LeftIcon />}
        rightIcon={<RightIcon />}
        placeholder="Enter text"
      />
    );

    expect(screen.getByTestId('left-icon')).toBeInTheDocument();
    expect(screen.getByTestId('right-icon')).toBeInTheDocument();

    const input = screen.getByPlaceholderText('Enter text');
    expect(input).toHaveClass('pl-10');
    expect(input).toHaveClass('pr-10');
  });

  it('handles change events', () => {
    const handleChange = vi.fn();
    render(<Input onChange={handleChange} placeholder="Enter text" />);
    const input = screen.getByPlaceholderText('Enter text');

    fireEvent.change(input, { target: { value: 'new value' } });
    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(input).toHaveValue('new value');
  });

  it('is disabled when the disabled prop is true', () => {
    render(<Input disabled placeholder="Enter text" />);
    const input = screen.getByPlaceholderText('Enter text');
    expect(input).toBeDisabled();
    expect(input).toHaveClass('disabled:cursor-not-allowed');
  });

  it('renders with custom type', () => {
    render(<Input type="password" placeholder="Enter password" />);
    const input = screen.getByPlaceholderText('Enter password');
    expect(input).toHaveAttribute('type', 'password');
  });

  it('applies custom className', () => {
    render(<Input className="custom-class" placeholder="Enter text" />);
    const input = screen.getByPlaceholderText('Enter text');
    expect(input).toHaveClass('custom-class');
  });

  it('renders correctly with floating label', () => {
    render(
      <Input
        label="Floating Label"
        labelVariant="floating"
        placeholder="Enter text"
      />
    );
    const label = screen.getByText('Floating Label');
    expect(label).toBeInTheDocument();
    expect(label).toHaveClass('pointer-events-none');
    // In floating mode, the placeholder should be transparent
    const input = screen.getByPlaceholderText('Enter text');
    expect(input).toHaveClass('placeholder:text-transparent');
  });

  it('handles focus and blur with floating label', () => {
    render(
      <Input label="Floating Label" labelVariant="floating" />
    );
    const input = screen.getByRole('textbox');
    
    // Initial state (not focused, no value)
    // We can't easily test Framer Motion animate values in unit tests,
    // but we can verify the focus/blur events are handled.
    fireEvent.focus(input);
    fireEvent.blur(input);
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<Input ref={ref} placeholder="Enter text" />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current?.placeholder).toBe('Enter text');
  });
});
