'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DemoModal({ isOpen, onClose }: DemoModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>This is a Demo</DialogTitle>
          <DialogDescription>
            This feature is disabled in the preview. This template is designed
            to showcase the UI and structure of a modern education platform.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <p className="text-sm text-muted-foreground">
            You can view the full source code for this project on GitHub to see
            how it&apos;s built and customize it for your own needs.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button
            onClick={() =>
              window.open(
                'https://github.com/MasuRii/education-website-template',
                '_blank'
              )
            }
          >
            View Source
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
