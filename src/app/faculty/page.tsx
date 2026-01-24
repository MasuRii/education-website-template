import { authors } from 'content';
import { FacultyCard } from '@/components/faculty-card';

export const metadata = {
  title: 'Faculty',
  description: 'Meet our distinguished faculty members and industry experts.',
};

export default function FacultyPage() {
  return (
    <div className="container py-8 md:py-12 lg:py-24">
      <div className="flex flex-col items-start gap-4 md:flex-row md:justify-between md:gap-8">
        <div className="flex-1 space-y-4">
          <h1 className="inline-block font-serif text-4xl leading-tight lg:text-5xl">
            Faculty Directory
          </h1>
          <p className="text-xl text-muted-foreground">
            Meet our distinguished faculty members and industry experts
            dedicated to your success.
          </p>
        </div>
      </div>
      <hr className="my-8" />
      {authors?.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {authors.map((instructor) => (
            <FacultyCard key={instructor.id} instructor={instructor} />
          ))}
        </div>
      ) : (
        <p>No faculty members found.</p>
      )}
    </div>
  );
}
