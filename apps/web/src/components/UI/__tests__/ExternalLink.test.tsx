import { fireEvent,render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { useExternalLink } from '../../../hooks/useExternalLink';
import ExternalLink from '../ExternalLink';

// Mock the hook
vi.mock('../../../hooks/useExternalLink', () => ({
  useExternalLink: vi.fn(),
}));

describe('ExternalLink Component', () => {
  it('renders correctly', () => {
    const handleLinkClick = vi.fn();
    (useExternalLink as any).mockReturnValue({ handleLinkClick });

    render(<ExternalLink href="https://example.com">Example Link</ExternalLink>);
    
    const link = screen.getByRole('link', { name: /example link/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', 'https://example.com');
  });

  it('calls handleLinkClick and triggers onClick if not intercepted', () => {
    const handleLinkClick = vi.fn().mockReturnValue(false);
    (useExternalLink as any).mockReturnValue({ handleLinkClick });
    const onClick = vi.fn();

    render(
      <ExternalLink href="/internal-path" onClick={onClick}>
        Internal Link
      </ExternalLink>
    );

    const link = screen.getByRole('link', { name: /internal link/i });
    fireEvent.click(link);

    expect(handleLinkClick).toHaveBeenCalledWith('/internal-path', expect.anything());
    expect(onClick).toHaveBeenCalled();
  });

  it('calls handleLinkClick and does NOT trigger onClick if intercepted', () => {
    const handleLinkClick = vi.fn().mockReturnValue(true);
    (useExternalLink as any).mockReturnValue({ handleLinkClick });
    const onClick = vi.fn();

    render(
      <ExternalLink href="https://twitter.com" onClick={onClick}>
        Social Link
      </ExternalLink>
    );

    const link = screen.getByRole('link', { name: /social link/i });
    fireEvent.click(link);

    expect(handleLinkClick).toHaveBeenCalledWith('https://twitter.com', expect.anything());
    expect(onClick).not.toHaveBeenCalled();
  });
});
