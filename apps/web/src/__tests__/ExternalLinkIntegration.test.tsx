import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { DemoModalProvider } from '../components/Layout/DemoModalProvider';
import { ExternalLink } from '../components/UI/ExternalLink';
import { useDemoModalStore } from '../store/useDemoModalStore';

describe('ExternalLink Integration', () => {
  beforeEach(() => {
    useDemoModalStore.setState({
      isOpen: false,
      title: '',
      message: '',
      linkUrl: undefined,
    });
  });

  it('6.3.4 should open DemoModal when an external link is clicked', async () => {
    const user = userEvent.setup();
    
    render(
      <DemoModalProvider>
        <ExternalLink href="https://twitter.com/test">
          Twitter Profile
        </ExternalLink>
      </DemoModalProvider>
    );

    // 1. Initially modal is closed
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // 2. Click the external link
    const link = screen.getByText('Twitter Profile');
    await user.click(link);

    // 3. Verify modal is visible
    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('External Link Notice')).toBeInTheDocument();
    expect(screen.getByText(/You are about to visit an external website/)).toBeInTheDocument();
    expect(screen.getByText('https://twitter.com/test')).toBeInTheDocument();
  });

  it('should NOT open DemoModal when an internal link is clicked', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    
    render(
      <DemoModalProvider>
        <ExternalLink href="/courses" onClick={onClick}>
          Internal Courses
        </ExternalLink>
      </DemoModalProvider>
    );

    // 1. Click the internal link
    const link = screen.getByText('Internal Courses');
    await user.click(link);

    // 2. Verify modal is NOT visible
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    
    // 3. Verify onClick was called
    expect(onClick).toHaveBeenCalled();
  });
});
