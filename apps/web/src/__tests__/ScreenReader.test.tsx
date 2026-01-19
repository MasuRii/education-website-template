import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

import {
  Dropdown,
  DropdownCheckboxItem,
  DropdownItem,
} from '../components/UI/Dropdown';
import { Modal, ModalHeader, ModalTitle } from '../components/UI/Modal';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../components/UI/Tabs';
import { Toast } from '../components/UI/Toast';
import { Tooltip } from '../components/UI/Tooltip';

describe('Screen Reader Accessibility (ARIA)', () => {
  describe('Modal', () => {
    it('should have correct ARIA attributes and link title', () => {
      render(
        <Modal isOpen={true} onClose={() => {}}>
          <ModalHeader onClose={() => {}}>
            <ModalTitle>Modal Title</ModalTitle>
          </ModalHeader>
          <div>Modal Content</div>
        </Modal>
      );

      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveAttribute('aria-modal', 'true');

      const title = screen.getByText('Modal Title');
      expect(title).toHaveAttribute('id');
      const titleId = title.getAttribute('id');

      expect(dialog).toHaveAttribute('aria-labelledby', titleId);

      const closeButton = screen.getByLabelText('Close modal');
      expect(closeButton).toBeInTheDocument();
    });
  });

  describe('Tabs', () => {
    it('should have correct ARIA roles and link triggers to content', () => {
      render(
        <Tabs defaultValue="tab1">
          <TabsList>
            <TabsTrigger value="tab1">Tab 1</TabsTrigger>
            <TabsTrigger value="tab2">Tab 2</TabsTrigger>
          </TabsList>
          <TabsContent value="tab1">Content 1</TabsContent>
          <TabsContent value="tab2">Content 2</TabsContent>
        </Tabs>
      );

      const tabList = screen.getByRole('tablist');
      expect(tabList).toHaveAttribute('aria-orientation', 'horizontal');

      const tab1 = screen.getByRole('tab', { name: /tab 1/i });
      const tab2 = screen.getByRole('tab', { name: /tab 2/i });

      expect(tab1).toHaveAttribute('aria-selected', 'true');
      expect(tab2).toHaveAttribute('aria-selected', 'false');

      const panel1 = screen.getByRole('tabpanel');
      expect(panel1).toHaveTextContent('Content 1');

      const tab1Id = tab1.getAttribute('id');
      const panel1Id = panel1.getAttribute('id');

      expect(tab1).toHaveAttribute('aria-controls', panel1Id);
      expect(panel1).toHaveAttribute('aria-labelledby', tab1Id);
    });
  });

  describe('Dropdown', () => {
    it('should have correct ARIA attributes for trigger and menu', async () => {
      render(
        <Dropdown trigger={<button>Open Menu</button>}>
          <DropdownItem>Item 1</DropdownItem>
          <DropdownCheckboxItem checked={true}>
            Checkbox Item
          </DropdownCheckboxItem>
        </Dropdown>
      );

      const trigger = screen.getByRole('button', { name: /open menu/i });
      expect(trigger).toHaveAttribute('aria-haspopup', 'true');
      expect(trigger).toHaveAttribute('aria-expanded', 'false');

      fireEvent.click(trigger);

      expect(trigger).toHaveAttribute('aria-expanded', 'true');
      const triggerId = trigger?.getAttribute('id');

      const menu = screen.getByRole('menu');
      expect(menu).toHaveAttribute('aria-labelledby', triggerId);

      const item = screen.getByRole('menuitem', { name: /item 1/i });
      expect(item).toBeInTheDocument();

      const checkboxItem = screen.getByRole('menuitemcheckbox', {
        name: /checkbox item/i,
      });
      expect(checkboxItem).toHaveAttribute('aria-checked', 'true');
    });
  });

  describe('Tooltip', () => {
    it('should link trigger to tooltip via aria-describedby', async () => {
      render(
        <Tooltip content="Tooltip Info" delay={0}>
          <button>Hover me</button>
        </Tooltip>
      );

      const trigger = screen.getByRole('button', { name: /hover me/i });
      expect(trigger).not.toHaveAttribute('aria-describedby');

      fireEvent.mouseEnter(trigger.parentElement!);

      const tooltip = await screen.findByRole('tooltip');
      expect(tooltip).toBeInTheDocument();
      const tooltipId = tooltip.getAttribute('id');
      expect(trigger).toHaveAttribute('aria-describedby', tooltipId);
    });
  });

  describe('Toast', () => {
    it('should have correct ARIA roles', () => {
      render(
        <Toast message="Success message" variant="success" onClose={() => {}} />
      );

      const toast = screen.getByRole('status');
      expect(toast).toHaveAttribute('aria-live', 'polite');
      expect(screen.getByLabelText('Close')).toBeInTheDocument();
    });
  });
});
