import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

import { Avatar, AvatarGroup } from '../Avatar';

describe('Avatar', () => {
  it('renders initials when no src is provided', () => {
    render(<Avatar initials="JD" />);
    expect(screen.getByText('JD')).toBeInTheDocument();
  });

  it('renders image when src is provided', () => {
    render(<Avatar src="test.jpg" alt="Test Avatar" />);
    const img = screen.getByRole('img');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', 'test.jpg');
    expect(img).toHaveAttribute('alt', 'Test Avatar');
  });

  it('applies size classes correctly', () => {
    const { rerender, container } = render(<Avatar size="sm" />);
    expect(container.firstChild?.firstChild).toHaveClass('h-8');
    expect(container.firstChild?.firstChild).toHaveClass('w-8');

    rerender(<Avatar size="xl" />);
    expect(container.firstChild?.firstChild).toHaveClass('h-16');
    expect(container.firstChild?.firstChild).toHaveClass('w-16');
  });

  it('renders status indicator correctly', () => {
    render(<Avatar status="online" />);
    const status = screen.getByLabelText('Status: online');
    expect(status).toBeInTheDocument();
    expect(status).toHaveClass('bg-success');
  });

  it('applies variant classes correctly', () => {
    const { rerender, container } = render(<Avatar variant="circle" />);
    expect(container.firstChild?.firstChild).toHaveClass('rounded-full');

    rerender(<Avatar variant="rounded" />);
    expect(container.firstChild?.firstChild).toHaveClass('rounded-lg');
  });
});

describe('AvatarGroup', () => {
  it('renders children correctly', () => {
    render(
      <AvatarGroup>
        <Avatar initials="A" />
        <Avatar initials="B" />
        <Avatar initials="C" />
      </AvatarGroup>
    );
    expect(screen.getByText('A')).toBeInTheDocument();
    expect(screen.getByText('B')).toBeInTheDocument();
    expect(screen.getByText('C')).toBeInTheDocument();
  });

  it('limits visible avatars based on max prop', () => {
    render(
      <AvatarGroup max={2}>
        <Avatar initials="A" />
        <Avatar initials="B" />
        <Avatar initials="C" />
        <Avatar initials="D" />
      </AvatarGroup>
    );
    expect(screen.getByText('A')).toBeInTheDocument();
    expect(screen.getByText('B')).toBeInTheDocument();
    expect(screen.queryByText('C')).not.toBeInTheDocument();
    expect(screen.getByText('+2')).toBeInTheDocument();
  });
});
