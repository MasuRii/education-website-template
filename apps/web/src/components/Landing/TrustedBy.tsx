import React from 'react';

import { ScrollTrigger } from '../../animations/ScrollTrigger';
import { StaggerContainer } from '../../animations/StaggerContainer';

const companies = [
  {
    name: 'Google',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
  },
  {
    name: 'Microsoft',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg',
  },
  {
    name: 'Amazon',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
  },
  {
    name: 'Netflix',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
  },
  {
    name: 'Meta',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg',
  },
];

const TrustedBy: React.FC = () => {
  return (
    <section className="py-12 bg-surface-primary border-b border-border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollTrigger animation="fade">
          <p className="text-center text-sm font-semibold text-text-tertiary uppercase tracking-wider mb-8">
            Trusted by leading companies worldwide
          </p>
        </ScrollTrigger>
        <StaggerContainer className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {companies.map((company) => (
            <ScrollTrigger
              key={company.name}
              animation="fade"
              whileHover={{ scale: 1.1, filter: 'grayscale(0)', opacity: 1 }}
              className="opacity-50 grayscale transition-all duration-300 cursor-pointer"
            >
              <img
                src={company.logo}
                alt={company.name}
                className="h-6 md:h-8 w-auto object-contain"
                loading="lazy"
              />
            </ScrollTrigger>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default TrustedBy;
