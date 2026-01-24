export interface Instructor {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  socials?: {
    twitter?: string;
    github?: string;
    linkedin?: string;
  };
}
