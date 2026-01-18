import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Dropdown, DropdownDivider, DropdownItem } from '../Dropdown';

describe('Dropdown Component', () => {
  it('renders trigger and opens menu on click', () => {
    render(
      <Dropdown trigger={<button>Open</button>}>
        <DropdownItem>Item 1</DropdownItem>
        <DropdownItem>Item 2</DropdownItem>
      </Dropdown>
    );

    expect(screen.getByText('Open')).toBeInTheDocument();
    expect(screen.queryByText('Item 1')).not.toBeInTheDocument();

    fireEvent.click(screen.getByText('Open'));
    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.getByText('Item 2')).toBeInTheDocument();
  });

  it('closes menu when an item is clicked', () => {
    render(
      <Dropdown trigger={<button>Open</button>}>
        <DropdownItem>Item 1</DropdownItem>
      </Dropdown>
    );

    fireEvent.click(screen.getByText('Open'));
    expect(screen.getByText('Item 1')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Item 1'));
    expect(screen.queryByText('Item 1')).not.toBeInTheDocument();
  });

  it('closes menu when clicking outside', () => {
    render(
      <div>
        <div data-testid="outside">Outside</div>
        <Dropdown trigger={<button>Open</button>}>
          <DropdownItem>Item 1</DropdownItem>
        </Dropdown>
      </div>
    );

    fireEvent.click(screen.getByText('Open'));
    expect(screen.getByText('Item 1')).toBeInTheDocument();

    fireEvent.mouseDown(screen.getByTestId('outside'));
    expect(screen.queryByText('Item 1')).not.toBeInTheDocument();
  });

  it('closes menu on Escape key press', () => {
    render(
      <Dropdown trigger={<button>Open</button>}>
        <DropdownItem>Item 1</DropdownItem>
      </Dropdown>
    );

    fireEvent.click(screen.getByText('Open'));
    expect(screen.getByText('Item 1')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByText('Item 1')).not.toBeInTheDocument();
  });

  it('respects the align prop', () => {
    const { rerender } = render(
      <Dropdown trigger={<button>Open</button>} align="left">
        <DropdownItem>Item 1</DropdownItem>
      </Dropdown>
    );
    fireEvent.click(screen.getByText('Open'));
    expect(screen.getByText('Item 1').parentElement?.parentElement).toHaveClass('left-0');

    rerender(
      <Dropdown trigger={<button>Open</button>} align="right">
        <DropdownItem>Item 1</DropdownItem>
      </Dropdown>
    );
    expect(screen.getByText('Item 1').parentElement?.parentElement).toHaveClass('right-0');
  });

  it('works as a controlled component', () => {
    const onOpenChange = vi.fn();
    const { rerender } = render(
      <Dropdown trigger={<button>Open</button>} open={false} onOpenChange={onOpenChange}>
        <DropdownItem>Item 1</DropdownItem>
      </Dropdown>
    );

    fireEvent.click(screen.getByText('Open'));
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.queryByText('Item 1')).not.toBeInTheDocument();

    rerender(
      <Dropdown trigger={<button>Open</button>} open={true} onOpenChange={onOpenChange}>
        <DropdownItem>Item 1</DropdownItem>
      </Dropdown>
    );
    expect(screen.getByText('Item 1')).toBeInTheDocument();
  });

  it('renders Divider correctly', () => {
    render(
      <Dropdown trigger={<button>Open</button>} open={true}>
        <DropdownItem>Item 1</DropdownItem>
        <DropdownDivider />
        <DropdownItem>Item 2</DropdownItem>
      </Dropdown>
    );

    // Divider is a div with my-1 h-px bg-gray-100
    const divider = document.querySelector('.h-px');
    expect(divider).toBeInTheDocument();
  });

  it('disables items when disabled prop is true', () => {
    const onClick = vi.fn();
    render(
      <Dropdown trigger={<button>Open</button>} open={true}>
        <DropdownItem disabled onClick={onClick}>
          Disabled Item
        </DropdownItem>
      </Dropdown>
    );

    const item = screen.getByText('Disabled Item');
    expect(item).toHaveClass('pointer-events-none');
    expect(item).toHaveClass('opacity-50');

    fireEvent.click(item);
    expect(onClick).not.toHaveBeenCalled();
  });
});
