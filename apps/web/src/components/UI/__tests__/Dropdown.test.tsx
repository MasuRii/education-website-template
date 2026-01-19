import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import {
  Dropdown,
  DropdownCheckboxItem,
  DropdownDivider,
  DropdownItem,
} from '../Dropdown';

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

  it('closes menu when an item is clicked', async () => {
    render(
      <Dropdown trigger={<button>Open</button>}>
        <DropdownItem>Item 1</DropdownItem>
      </Dropdown>
    );

    fireEvent.click(screen.getByText('Open'));
    expect(screen.getByText('Item 1')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Item 1'));
    await waitFor(() => {
      expect(screen.queryByText('Item 1')).not.toBeInTheDocument();
    });
  });

  it('closes menu when clicking outside', async () => {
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
    await waitFor(() => {
      expect(screen.queryByText('Item 1')).not.toBeInTheDocument();
    });
  });

  it('closes menu on Escape key press', async () => {
    render(
      <Dropdown trigger={<button>Open</button>}>
        <DropdownItem>Item 1</DropdownItem>
      </Dropdown>
    );

    fireEvent.click(screen.getByText('Open'));
    expect(screen.getByText('Item 1')).toBeInTheDocument();

    fireEvent.keyDown(screen.getByText('Open').parentElement!, {
      key: 'Escape',
    });
    await waitFor(() => {
      expect(screen.queryByText('Item 1')).not.toBeInTheDocument();
    });
  });

  it('respects the align prop', () => {
    const { rerender } = render(
      <Dropdown trigger={<button>Open</button>} align="left">
        <DropdownItem>Item 1</DropdownItem>
      </Dropdown>
    );
    fireEvent.click(screen.getByText('Open'));
    expect(screen.getByRole('menu')).toHaveClass('left-0');

    rerender(
      <Dropdown trigger={<button>Open</button>} align="right">
        <DropdownItem>Item 1</DropdownItem>
      </Dropdown>
    );
    expect(screen.getByRole('menu')).toHaveClass('right-0');
  });

  it('works as a controlled component', () => {
    const onOpenChange = vi.fn();
    const { rerender } = render(
      <Dropdown
        trigger={<button>Open</button>}
        open={false}
        onOpenChange={onOpenChange}
      >
        <DropdownItem>Item 1</DropdownItem>
      </Dropdown>
    );

    fireEvent.click(screen.getByText('Open'));
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.queryByText('Item 1')).not.toBeInTheDocument();

    rerender(
      <Dropdown
        trigger={<button>Open</button>}
        open={true}
        onOpenChange={onOpenChange}
      >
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

    expect(screen.getByRole('separator')).toBeInTheDocument();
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

  it('renders CheckboxItem and toggles checked state', () => {
    const onCheckedChange = vi.fn();
    render(
      <Dropdown trigger={<button>Open</button>} open={true}>
        <DropdownCheckboxItem checked={false} onCheckedChange={onCheckedChange}>
          Checkable Item
        </DropdownCheckboxItem>
      </Dropdown>
    );

    fireEvent.click(screen.getByText('Checkable Item'));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it('renders item with icon', () => {
    render(
      <Dropdown trigger={<button>Open</button>} open={true}>
        <DropdownItem icon={<span data-testid="test-icon" />}>
          Item with Icon
        </DropdownItem>
      </Dropdown>
    );

    expect(screen.getByTestId('test-icon')).toBeInTheDocument();
  });

  it('navigates with keyboard', async () => {
    render(
      <Dropdown trigger={<button data-testid="trigger">Open</button>}>
        <DropdownItem>Item 1</DropdownItem>
        <DropdownItem>Item 2</DropdownItem>
      </Dropdown>
    );

    const trigger = screen.getByTestId('trigger');
    const container = trigger.parentElement!;

    // Open with ArrowDown
    fireEvent.keyDown(container, { key: 'ArrowDown' });
    expect(screen.getByText('Item 1')).toBeInTheDocument();

    // Item 1 should be active (bg-gray-100)
    expect(screen.getByText('Item 1')).toHaveClass('bg-gray-100');

    // Move to next item
    fireEvent.keyDown(container, { key: 'ArrowDown' });
    expect(screen.getByText('Item 2')).toHaveClass('bg-gray-100');
    expect(screen.getByText('Item 1')).not.toHaveClass('bg-gray-100');

    // Select with Enter
    fireEvent.keyDown(container, { key: 'Enter' });
    await waitFor(() => {
      expect(screen.queryByText('Item 1')).not.toBeInTheDocument();
    });
  });
});
