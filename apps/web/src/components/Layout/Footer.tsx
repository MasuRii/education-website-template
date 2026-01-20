import {
  Facebook,
  GraduationCap,
  Instagram,
  Linkedin,
  Twitter,
} from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';

import {
  FadeIn,
  ScrollTrigger,
  SlideIn,
  StaggerContainer,
} from '../../animations';
import { useDemoModalStore } from '../../store';
import { Button, ExternalLink, Input } from '../UI';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { openModal } = useDemoModalStore();

  return (
    <footer className="bg-neutral-900 text-neutral-400">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <ScrollTrigger>
          <StaggerContainer className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand and Tagline */}
            <SlideIn direction="up">
              <div className="space-y-4">
                <Link to="/" className="flex items-center gap-2 group w-fit">
                  <div className="p-2 bg-brand-primary/10 rounded-lg group-hover:bg-brand-primary/20 transition-colors">
                    <GraduationCap className="h-8 w-8 text-brand-primary" />
                  </div>
                  <span className="text-xl font-bold text-white tracking-tight">
                    EduPlatform
                  </span>
                </Link>
                <p className="text-sm leading-relaxed max-w-xs">
                  Empowering learners worldwide with high-quality courses and
                  expert instruction. Join our community and start your learning
                  journey today.
                </p>
                <div className="flex gap-4">
                  {[
                    { name: 'Facebook', Icon: Facebook, href: 'https://facebook.com' },
                    { name: 'Twitter', Icon: Twitter, href: 'https://twitter.com' },
                    { name: 'Instagram', Icon: Instagram, href: 'https://instagram.com' },
                    { name: 'Linkedin', Icon: Linkedin, href: 'https://linkedin.com' },
                  ].map(({ Icon, href, name }) => (
                    <ExternalLink
                      key={name}
                      href={href}
                      className="p-2 bg-neutral-800 rounded-full hover:bg-brand-primary hover:text-white transition-all duration-300 transform hover:-translate-y-1"
                    >
                      <Icon className="h-5 w-5" />
                    </ExternalLink>
                  ))}
                </div>
              </div>
            </SlideIn>

            {/* Quick Links */}
            <SlideIn direction="up">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Platform</h3>
                <ul className="space-y-2">
                  {[
                    { label: 'Browse Courses', to: '/courses' },
                    { label: 'Categories', to: '/categories' },
                    { label: 'About Us', to: '/about' },
                    { label: 'Contact', to: '/contact' },
                  ].map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-sm hover:text-brand-primary hover:translate-x-1 inline-block transition-all duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </SlideIn>

            {/* Support Links */}
            <SlideIn direction="up">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Support</h3>
                <ul className="space-y-2">
                  {[
                    { label: 'Help Center', href: 'https://github.com/MasuRii/education-website-template/issues' },
                    { label: 'Privacy Policy', to: '/privacy' },
                    { label: 'Terms of Service', to: '/terms' },
                    { label: 'FAQ', href: 'https://github.com/MasuRii/education-website-template#readme' },
                  ].map((link) => (
                    <li key={link.label}>
                      {link.to ? (
                        <Link
                          to={link.to}
                          className="text-sm hover:text-brand-primary hover:translate-x-1 inline-block transition-all duration-200"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <ExternalLink
                          href={link.href!}
                          className="text-sm hover:text-brand-primary hover:translate-x-1 inline-block transition-all duration-200"
                        >
                          {link.label}
                        </ExternalLink>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </SlideIn>

            {/* Newsletter (Mock) */}
            <SlideIn direction="up">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">
                  Stay Updated
                </h3>
                <p className="text-sm">
                  Subscribe to our newsletter for the latest updates and
                  resources.
                </p>
                <form
                  className="flex flex-col gap-3"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    className="bg-neutral-800 border-neutral-700 text-white placeholder-neutral-500 focus:ring-brand-primary"
                  />
                  <Button
                    variant="primary"
                    className="w-full"
                    onClick={() =>
                      openModal({
                        title: 'Newsletter Subscription',
                        message:
                          'The newsletter subscription feature is not available in this demo environment. In a full production application, this would add your email to our mailing list for updates.',
                      })
                    }
                  >
                    Subscribe
                  </Button>
                </form>
              </div>
            </SlideIn>
          </StaggerContainer>
        </ScrollTrigger>

        <FadeIn delay={0.5}>
          <div className="mt-12 border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>© {currentYear} EduPlatform Template. All rights reserved.</p>
            <p className="text-neutral-500">
              Built with React, Vite, and TailwindCSS. Created by{' '}
              <ExternalLink
                href="https://github.com/MasuRii"
                className="text-neutral-400 hover:text-brand-primary transition-colors font-medium"
              >
                MasuRii
              </ExternalLink>
            </p>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
};

export default Footer;
