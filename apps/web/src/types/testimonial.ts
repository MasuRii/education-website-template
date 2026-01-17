export interface Testimonial {
  id: string;
  userId: string;
  courseId?: string;
  name: string;
  avatar: string;
  role: string;
  quote: string;
  rating: number;
  date: string;
}
