import React from 'react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className = '' }) => {
  return (
    <nav className={`flex text-sm font-medium text-text-tertiary ${className}`} aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2 flex-wrap">
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            {index > 0 && <span className="mx-2 text-text-tertiary/50">/</span>}
            {item.href ? (
              <a
                href={item.href}
                className="hover:text-brand-primary transition-colors duration-200"
              >
                {item.label}
              </a>
            ) : (
              <span 
                className="text-text-primary font-semibold truncate max-w-[150px] sm:max-w-[300px]" 
                title={item.label}
                aria-current="page"
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
