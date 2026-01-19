import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { ErrorAlert } from '../Alert/ErrorAlert';

describe('ErrorAlert Component', () => {
  it('renders correctly with default props', () => {
    render(<ErrorAlert />);
    expect(screen.getByText('Connection Error')).toBeInTheDocument();
    expect(
      screen.getByText('An unexpected error occurred while fetching data.')
    ).toBeInTheDocument();
  });

  it('renders custom message and title', () => {
    render(<ErrorAlert title="Custom Title" message="Custom Message" />);
    expect(screen.getByText('Custom Title')).toBeInTheDocument();
    expect(screen.getByText('Custom Message')).toBeInTheDocument();
  });

  it('renders retry button when onRetry is provided', () => {
    const onRetry = vi.fn();
    render(<ErrorAlert onRetry={onRetry} />);
    const retryButton = screen.getByRole('button', { name: /retry/i });
    expect(retryButton).toBeInTheDocument();

    fireEvent.click(retryButton);
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('does not render retry button when onRetry is not provided', () => {
    render(<ErrorAlert />);
    expect(
      screen.queryByRole('button', { name: /retry/i })
    ).not.toBeInTheDocument();
  });
});
