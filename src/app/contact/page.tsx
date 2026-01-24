import { Metadata } from 'next';

import { ContactForm } from '@/components/contact-form';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with us for any inquiries or support.',
};

export default function ContactPage() {
  return (
    <div className="container max-w-4xl py-6 lg:py-10">
      <div className="flex flex-col items-start gap-4 md:flex-row md:justify-between md:gap-8">
        <div className="flex-1 space-y-4">
          <h1 className="inline-block font-serif text-4xl font-bold tracking-tight lg:text-5xl">
            Contact Us
          </h1>
          <p className="text-xl text-muted-foreground">
            Have a question or need help? Fill out the form below and we&apos;ll
            get back to you shortly.
          </p>
        </div>
      </div>
      <hr className="my-8" />
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <ContactForm />
        </div>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-bold">Email</h3>
            <p className="text-muted-foreground">
              support@eduplatform.example.com
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold">Office</h3>
            <p className="text-muted-foreground">
              123 Education Way
              <br />
              Academic City, AC 12345
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold">Hours</h3>
            <p className="text-muted-foreground">
              Monday - Friday: 9am - 5pm
              <br />
              Saturday - Sunday: Closed
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
