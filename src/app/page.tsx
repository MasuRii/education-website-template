import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Features } from '@/components/features';
import { FeaturedCourses } from '@/components/featured-courses';

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pb-8">
      <section className="space-y-6 pb-8 pt-6 duration-1000 animate-in fade-in slide-in-from-bottom-4 md:pb-12 md:pt-10 lg:py-32">
        <div className="container flex max-w-[64rem] flex-col items-center gap-4 text-center">
          <Link
            href={siteConfig.links.twitter}
            className="rounded-2xl bg-muted px-4 py-1.5 text-sm font-medium transition-colors hover:bg-muted/80"
            target="_blank"
          >
            Follow along on Twitter
          </Link>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl">
            {siteConfig.name}
          </h1>
          <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
            {siteConfig.description}
          </p>
          <div className="space-x-4">
            <Link
              href="/courses"
              className={cn(
                buttonVariants({ size: 'lg' }),
                'transition-transform hover:scale-105'
              )}
            >
              Get Started
            </Link>
            <Link
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                'transition-transform hover:scale-105'
              )}
            >
              GitHub
            </Link>
          </div>
        </div>
      </section>
      <FeaturedCourses />
      <Features />
    </div>
  );
}
