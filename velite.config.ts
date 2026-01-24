import { defineConfig, s } from 'velite';

export default defineConfig({
  root: 'content',
  output: {
    data: '.velite',
    assets: 'public/static',
    base: '/static/',
    name: '[name]-[hash:6].[ext]',
    clean: true,
  },
  collections: {
    authors: {
      name: 'Author',
      pattern: 'authors/**/*.md',
      schema: s.object({
        id: s.string(),
        name: s.string(),
        role: s.string(),
        bio: s.string(),
        image: s.string(),
        socials: s
          .object({
            twitter: s.string().optional(),
            github: s.string().optional(),
            linkedin: s.string().optional(),
          })
          .optional(),
      }),
    },
    courses: {
      name: 'Course',
      pattern: 'courses/**/*.mdx',
      schema: s
        .object({
          id: s.string(),
          title: s.string(),
          description: s.string(),
          price: s.number(),
          image: s.string(),
          category: s.string(),
          level: s.enum(['Beginner', 'Intermediate', 'Advanced']),
          instructorId: s.string(),
          duration: s.string(),
          modules: s.array(
            s.object({
              id: s.string(),
              title: s.string(),
              description: s.string().optional(),
              duration: s.string().optional(),
            })
          ),
          content: s.mdx(),
        })
        .transform((data) => ({ ...data, slug: data.id })),
    },
    posts: {
      name: 'Post',
      pattern: 'blog/**/*.mdx',
      schema: s
        .object({
          title: s.string(),
          description: s.string(),
          date: s.isodate(),
          image: s.string(),
          authorId: s.string(),
          categoryId: s.string(),
          tags: s.array(s.string()).default([]),
          content: s.mdx(),
        })
        .transform((data) => ({
          ...data,
          slug: data.title.toLowerCase().replace(/ /g, '-'),
        })),
    },
  },
});
