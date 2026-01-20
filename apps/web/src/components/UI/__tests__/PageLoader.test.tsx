import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect,it } from 'vitest';

import PageLoader from '../PageLoader';

describe('PageLoader Component', () => {
  it('renders correctly', () => {
    render(<PageLoader />);
    expect(screen.getByText(/loading content/i)).toBeInTheDocument();
    expect(screen.getByRole('status')).toBeInTheDocument();
  });
});
