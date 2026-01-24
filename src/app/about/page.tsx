import { Metadata } from 'next';
import Link from 'next/link';

import { siteConfig } from '@/config/site';
import { Icons } from '@/components/ui/Icons';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn more about ${siteConfig.name} and our mission to provide quality education.`,
};

const values = [
  {
    title: 'Academic Excellence',
    description:
      'We strive for the highest standards in teaching and learning, ensuring our students receive a top-tier education.',
    icon: 'award',
  },
  {
    title: 'Innovation',
    description:
      'We embrace new technologies and teaching methodologies to keep our curriculum relevant and engaging.',
    icon: 'clock',
  },
  {
    title: 'Inclusivity',
    description:
      'We believe education should be accessible to everyone, regardless of their background or location.',
    icon: 'globe',
  },
  {
    title: 'Community',
    description:
      'We foster a supportive environment where students can collaborate, share ideas, and grow together.',
    icon: 'user',
  },
];

export default function AboutPage() {
  return (
    <div className="container py-8 md:py-12 lg:py-24">
      <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
        <h1 className="font-serif text-3xl leading-[1.1] sm:text-3xl md:text-6xl">
          Empowering the Next Generation of Learners
        </h1>
        <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
          {siteConfig.name} was founded with a simple goal: to make high-quality
          education accessible to everyone. We believe that learning is a
          lifelong journey, and we are here to support you every step of the
          way.
        </p>
      </div>

      <section className="mt-16 grid gap-8 md:grid-cols-2 lg:mt-24">
        <div className="flex flex-col justify-center space-y-4">
          <h2 className="font-serif text-2xl md:text-4xl">Our Mission</h2>
          <p className="text-muted-foreground sm:text-lg">
            To provide a comprehensive, flexible, and engaging learning platform
            that empowers individuals to achieve their professional and personal
            goals through expert-led courses and a supportive community.
          </p>
        </div>
        <div className="aspect-video rounded-xl bg-muted" />
      </section>

      <section className="mt-16 lg:mt-24">
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <h2 className="font-serif text-2xl md:text-4xl">Our Core Values</h2>
          <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg">
            These principles guide everything we do, from course development to
            student support.
          </p>
        </div>
        <div className="mx-auto mt-8 grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem]">
          {values.map((value) => {
            const Icon = Icons[value.icon as keyof typeof Icons];
            return (
              <Card key={value.title} className="flex flex-col justify-between">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="font-serif">{value.title}</CardTitle>
                  <CardDescription className="text-base">
                    {value.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="mt-16 flex flex-col items-center space-y-4 text-center lg:mt-24">
        <h2 className="font-serif text-2xl md:text-4xl">Join Our Community</h2>
        <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg">
          Ready to start your learning journey? Explore our courses and find the
          perfect fit for you.
        </p>
        <div className="flex gap-4">
          <Link href="/courses" className={cn(buttonVariants({ size: 'lg' }))}>
            Browse Courses
          </Link>
          <Link
            href="/contact"
            className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
