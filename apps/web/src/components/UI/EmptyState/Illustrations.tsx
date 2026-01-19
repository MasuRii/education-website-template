import React from 'react';

export const SearchIllustration: React.FC = () => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-full w-full"
  >
    <circle
      cx="120"
      cy="120"
      r="100"
      fill="var(--color-brand-primary-subtle)"
    />
    <path
      d="M165 165L185 185"
      stroke="var(--color-brand-primary)"
      strokeWidth="12"
      strokeLinecap="round"
    />
    <circle
      cx="110"
      cy="110"
      r="45"
      stroke="var(--color-brand-primary)"
      strokeWidth="12"
    />
    <rect
      x="70"
      y="70"
      width="20"
      height="20"
      rx="4"
      fill="var(--color-brand-primary)"
      opacity="0.2"
    />
    <rect
      x="130"
      y="130"
      width="30"
      height="30"
      rx="6"
      fill="var(--color-brand-primary)"
      opacity="0.1"
    />
  </svg>
);

export const CartIllustration: React.FC = () => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-full w-full"
  >
    <circle
      cx="120"
      cy="120"
      r="100"
      fill="var(--color-brand-secondary-subtle)"
    />
    <path
      d="M70 80H85L95 150H165L175 100H90"
      stroke="var(--color-brand-secondary)"
      strokeWidth="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="105" cy="180" r="8" fill="var(--color-brand-secondary)" />
    <circle cx="155" cy="180" r="8" fill="var(--color-brand-secondary)" />
    <rect
      x="120"
      y="60"
      width="40"
      height="40"
      rx="8"
      fill="var(--color-brand-secondary)"
      opacity="0.1"
    />
  </svg>
);

export const CoursesIllustration: React.FC = () => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-full w-full"
  >
    <circle
      cx="120"
      cy="120"
      r="100"
      fill="var(--color-brand-primary-subtle)"
    />
    <path
      d="M120 70L60 100L120 130L180 100L120 70Z"
      stroke="var(--color-brand-primary)"
      strokeWidth="10"
      strokeLinejoin="round"
    />
    <path
      d="M60 100V150C60 150 90 170 120 170C150 170 180 150 180 150V100"
      stroke="var(--color-brand-primary)"
      strokeWidth="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M180 100V160"
      stroke="var(--color-brand-primary)"
      strokeWidth="10"
      strokeLinecap="round"
    />
    <circle cx="180" cy="165" r="5" fill="var(--color-brand-primary)" />
  </svg>
);

export const GeneralIllustration: React.FC = () => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-full w-full"
  >
    <circle cx="120" cy="120" r="100" fill="var(--color-neutral-100)" />
    <rect
      x="80"
      y="80"
      width="80"
      height="80"
      rx="12"
      stroke="var(--color-neutral-400)"
      strokeWidth="10"
    />
    <line
      x1="100"
      y1="110"
      x2="140"
      y2="110"
      stroke="var(--color-neutral-400)"
      strokeWidth="8"
      strokeLinecap="round"
    />
    <line
      x1="100"
      y1="130"
      x2="130"
      y2="130"
      stroke="var(--color-neutral-400)"
      strokeWidth="8"
      strokeLinecap="round"
    />
  </svg>
);
