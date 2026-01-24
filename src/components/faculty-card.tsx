import Image from 'next/image';
import { Instructor } from '@/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Icons } from '@/components/icons';

interface FacultyCardProps {
  instructor: Instructor;
}

export function FacultyCard({ instructor }: FacultyCardProps) {
  return (
    <Card className="overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg">
      <CardHeader className="p-0">
        <div className="relative aspect-square">
          <Image
            src={instructor.image}
            alt={instructor.name}
            fill
            className="object-cover transition-transform hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>
      </CardHeader>
      <CardContent className="p-6 text-center">
        <h3 className="mb-1 font-serif text-xl font-bold">{instructor.name}</h3>
        <p className="mb-4 text-sm font-medium text-primary">
          {instructor.role}
        </p>
        <p className="mb-6 line-clamp-3 text-sm text-muted-foreground">
          {instructor.bio}
        </p>
        <div className="flex justify-center space-x-4">
          {instructor.socials?.twitter && (
            <a
              href={instructor.socials.twitter}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-primary"
            >
              <Icons.twitter className="h-5 w-5" />
              <span className="sr-only">Twitter</span>
            </a>
          )}
          {instructor.socials?.github && (
            <a
              href={instructor.socials.github}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-primary"
            >
              <Icons.gitHub className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </a>
          )}
          {instructor.socials?.linkedin && (
            <a
              href={instructor.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-primary"
            >
              <Icons.linkedin className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
