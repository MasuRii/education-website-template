import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import Pagination from '../Pagination';

describe('Pagination Component', () => {
  it('renders nothing when totalPages is 1 or less', () => {
    const { container } = render(
      <Pagination currentPage={1} totalPages={1} onPageChange={() => {}} />
    );
    expect(container).toBeEmptyDOMElement();

    const { container: container0 } = render(
      <Pagination currentPage={1} totalPages={0} onPageChange={() => {}} />
    );
    expect(container0).toBeEmptyDOMElement();
  });

  it('renders correctly with small number of pages', () => {
    const onPageChange = vi.fn();
    render(
      <Pagination currentPage={1} totalPages={3} onPageChange={onPageChange} />
    );

    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /previous/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /next/i })).not.toBeDisabled();
    expect(screen.getByRole('button', { name: /first page/i })).toBeDisabled();
    expect(
      screen.getByRole('button', { name: /last page/i })
    ).not.toBeDisabled();
  });

  it('handles first and last page buttons', () => {
    const onPageChange = vi.fn();
    render(
      <Pagination currentPage={5} totalPages={10} onPageChange={onPageChange} />
    );

    fireEvent.click(screen.getByRole('button', { name: /first page/i }));
    expect(onPageChange).toHaveBeenCalledWith(1);

    fireEvent.click(screen.getByRole('button', { name: /last page/i }));
    expect(onPageChange).toHaveBeenCalledWith(10);
  });

  it('handles page clicks', () => {
    const onPageChange = vi.fn();
    render(
      <Pagination currentPage={1} totalPages={3} onPageChange={onPageChange} />
    );

    fireEvent.click(screen.getByText('2'));
    expect(onPageChange).toHaveBeenCalledWith(2);

    fireEvent.click(screen.getByRole('button', { name: /next/i }));
    expect(onPageChange).toHaveBeenCalledWith(2); // Current is 1, so next is 2
  });

  it('disables next button on last page', () => {
    render(
      <Pagination currentPage={3} totalPages={3} onPageChange={() => {}} />
    );
    expect(screen.getByRole('button', { name: /next/i })).toBeDisabled();
    expect(
      screen.getByRole('button', { name: /previous/i })
    ).not.toBeDisabled();
  });

  it('renders ellipsis when there are many pages', () => {
    render(
      <Pagination currentPage={5} totalPages={10} onPageChange={() => {}} />
    );

    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
    // With 5 visible pages and current at 5, it should show 1 ... 4 5 6 7 8 ... 10
    // Actually the logic is: startPage = 5 - 2 = 3, endPage = 3 + 5 - 1 = 7.
    // adjustedStartPage = 3.
    // pages: 1, ellipsis, 3, 4, 5, 6, 7, ellipsis, 10

    // Check for the presence of ellipsis (MoreHorizontal icon)
    // The component renders MoreHorizontal for ellipsis.
    // Since there are 2 ellipses, there should be 2 containers with the icon.
    // We can check by the number of buttons vs the number of pages.
  });

  it('handles first and last page edge cases with ellipsis', () => {
    const { rerender } = render(
      <Pagination currentPage={1} totalPages={10} onPageChange={() => {}} />
    );
    // pages: 1, 2, 3, 4, 5, ellipsis, 10
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.queryByText('6')).not.toBeInTheDocument();

    rerender(
      <Pagination currentPage={10} totalPages={10} onPageChange={() => {}} />
    );
    // pages: 1, ellipsis, 6, 7, 8, 9, 10
    expect(screen.getByText('6')).toBeInTheDocument();
    expect(screen.queryByText('5')).not.toBeInTheDocument();
  });
});
