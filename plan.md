# Master Implementation Plan: EduPlatform Transformation

This document outlines the granular steps required to transform the EduPlatform template into a professional, academic-grade university website.

**Status**: PENDING APPROVAL
**Total Tasks**: 500+ Atomic Checklist Items
**Creator Credit**: [MasuRii](https://github.com/MasuRii)

---

## Phase 1: Core Architecture & Demo Infrastructure (80 Items)

### 1.1 Demo Interception System (ADR-001)

- [ ] 1. Create `src/components/demo-modal.tsx` [XS]
- [ ] 2. Import `Dialog`, `DialogContent`, `DialogHeader` from `@/components/ui/dialog` [XS]
- [ ] 3. Import `DialogTitle` and `DialogDescription` [XS]
- [ ] 4. Define `DemoModal` functional component [XS]
- [ ] 5. Implement state-driven visibility for `DemoModal` [XS]
- [ ] 6. Add "This is a Demo" title string [XS]
- [ ] 7. Add detailed "This feature is disabled" body text [XS]
- [ ] 8. Add "View Source" button with primary variant [XS]
- [ ] 9. Add "Close" button with outline variant [XS]
- [ ] 10. Implement `onClose` handler to reset modal state [XS]
- [ ] 11. Create `src/components/demo-provider.tsx` [S]
- [ ] 12. Define `DemoContextType` interface [XS]
- [ ] 13. Initialize `DemoContext` with `undefined` [XS]
- [ ] 14. Create `DemoProvider` component [XS]
- [ ] 15. Implement `useState` for `isModalOpen` [XS]
- [ ] 16. Implement `openDemo` callback using `useCallback` [XS]
- [ ] 17. Implement `closeDemo` callback using `useCallback` [XS]
- [ ] 18. Wrap `children` with `DemoContext.Provider` [XS]
- [ ] 19. Inject `DemoModal` inside the provider root [XS]
- [ ] 20. Implement `useDemo` custom hook with `useContext` [XS]
- [ ] 21. Add error handling for `useDemo` usage outside provider [XS]
- [ ] 22. Wrap `src/app/layout.tsx` root with `DemoProvider` [XS]
- [ ] 23. Create `src/components/ui/demo-link.tsx` [S]
- [ ] 24. Import `Link` from `next/link` [XS]
- [ ] 25. Define `DemoLinkProps` extending `LinkProps` [XS]
- [ ] 26. Implement `handleClick` to intercept navigation [XS]
- [ ] 27. Add `preventDefault()` to `handleClick` [XS]
- [ ] 28. Trigger `openDemo()` inside `handleClick` [XS]
- [ ] 29. Return `Link` component with the custom handler [XS]
- [ ] 30. Test `DemoLink` with keyboard "Enter" key [XS]

### 1.2 Site Footer & Creator Credit

- [ ] 31. Edit `src/components/site-footer.tsx` [XS]
- [ ] 32. Locate the copyright section in footer bottom [XS]
- [ ] 33. Add `div` wrapper for creator credit [XS]
- [ ] 34. Insert "Designed by " text [XS]
- [ ] 35. Insert `a` tag for "MasuRii" [XS]
- [ ] 36. Set `href` to `https://github.com/MasuRii` [XS]
- [ ] 37. Add `target="_blank"` and `rel="noopener noreferrer"` [XS]
- [ ] 38. Apply `hover:text-primary` class to the link [XS]
- [ ] 39. Apply `text-muted-foreground` to the wrapper [XS]
- [ ] 40. Ensure footer is responsive on mobile (stacking vs horizontal) [XS]

### 1.3 Command Menu (Search) Refinement

- [ ] 41. Open `src/components/command-menu.tsx` [XS]
- [ ] 42. Remove hardcoded course references [XS]
- [ ] 43. Import `courses`, `posts`, `authors` from `content` [XS]
- [ ] 44. Create `src/lib/search-utils.ts` if not present [XS]
- [ ] 45. Define `getFilteredCourses` function [XS]
- [ ] 46. Define `getFilteredPosts` function [XS]
- [ ] 47. Define `getFilteredAuthors` function [XS]
- [ ] 48. Implement `published` check in all filter functions [XS]
- [ ] 49. Integrate `getFilteredCourses` into `CommandMenu` [XS]
- [ ] 50. Integrate `getFilteredPosts` into `CommandMenu` [XS]
- [ ] 51. Integrate `getFilteredAuthors` into `CommandMenu` [XS]
- [ ] 52. Add `Icons.user` to Faculty items [XS]
- [ ] 53. Add `Icons.book` to Course items [XS]
- [ ] 54. Add `Icons.fileText` to Blog items [XS]
- [ ] 55. Implement navigation to `/courses/${slug}` [XS]
- [ ] 56. Implement navigation to `/blog/${slug}` [XS]
- [ ] 57. Implement navigation to `/faculty#${id}` [XS]
- [ ] 58. Test search results with mixed case input [XS]
- [ ] 59. Verify `CommandSeparator` placement between groups [XS]
- [ ] 60. Add `CommandEmpty` state with academic copy [XS]

### 1.4 Global Navigation Links Audit

- [ ] 61. Identify "Login" link in Header [XS]
- [ ] 62. Replace with `DemoLink` [XS]
- [ ] 63. Identify "Sign Up" link in Header [XS]
- [ ] 64. Replace with `DemoLink` [XS]
- [ ] 65. Identify "Contact Us" link in Footer [XS]
- [ ] 66. Replace with `DemoLink` [XS]
- [ ] 67. Identify "Terms of Service" link [XS]
- [ ] 68. Replace with `DemoLink` [XS]
- [ ] 69. Identify "Privacy Policy" link [XS]
- [ ] 70. Replace with `DemoLink` [XS]
- [ ] 71. Identify "Support" link [XS]
- [ ] 72. Replace with `DemoLink` [XS]
- [ ] 73. Identify "FAQ" link [XS]
- [ ] 74. Replace with `DemoLink` [XS]
- [ ] 75. Identify "Pricing" link in landing page [XS]
- [ ] 76. Replace with `DemoLink` [XS]
- [ ] 77. Verify `DemoModal` opens from all identified links [XS]
- [ ] 78. Audit mobile menu navigation for demo links [XS]
- [ ] 79. Verify "Enroll" buttons on Home page cards [XS]
- [ ] 80. Replace Home page "Enroll" with `DemoLink` [XS]

---

## Phase 2: Faculty Expansion (85 Items)

### 2.1 Faculty Metadata & Files

- [ ] 81. Create `content/authors/dr-elena-rodriguez.md` [XS]
- [ ] 82. Set `id: fac001` in Elena's frontmatter [XS]
- [ ] 83. Set `name: Dr. Elena Rodriguez` [XS]
- [ ] 84. Set `role: Professor of AI` [XS]
- [ ] 85. Set `bio` from `faculty.json` [XS]
- [ ] 86. Set `image: /images/faculty/fac001.webp` [XS]
- [ ] 87. Create `content/authors/prof-david-chen.md` [XS]
- [ ] 88. Set `id: fac002` in David's frontmatter [XS]
- [ ] 89. Set `name: Prof. David Chen` [XS]
- [ ] 90. Set `role: Associate Professor of Cybersecurity` [XS]
- [ ] 91. Set `image: /images/faculty/fac002.webp` [XS]
- [ ] 92. Create `content/authors/dr-sarah-johnson.md` [XS]
- [ ] 93. Set `id: fac003` in Sarah's frontmatter [XS]
- [ ] 94. Set `name: Dr. Sarah Johnson` [XS]
- [ ] 95. Set `role: Business Department Chair` [XS]
- [ ] 96. Create `content/authors/dr-michael-ross.md` [XS]
- [ ] 97. Set `id: fac004` [XS]
- [ ] 98. Set `name: Dr. Michael Ross` [XS]
- [ ] 99. Set `role: Arts Professor` [XS]
- [ ] 100. Create `content/authors/dr-amira-patel.md` [XS]
- [ ] 101. Set `id: fac005` [XS]
- [ ] 102. Set `name: Dr. Amira Patel` [XS]
- [ ] 103. Set `role: HCI Specialist` [XS]
- [ ] 104. Create `content/authors/prof-james-wilson.md` [XS]
- [ ] 105. Set `id: fac006` [XS]
- [ ] 106. Set `role: Marketing Expert` [XS]
- [ ] 107. Create `content/authors/dr-yuki-tanaka.md` [XS]
- [ ] 108. Set `id: fac007` [XS]
- [ ] 109. Set `role: Digital Arts Specialist` [XS]
- [ ] 110. Create `content/authors/dr-robert-okafor.md` [XS]
- [ ] 111. Set `id: fac008` [XS]
- [ ] 112. Set `role: International Finance Professor` [XS]
- [ ] 113. Create `content/authors/emily-carter.md` [XS]
- [ ] 114. Set `id: fac009` [XS]
- [ ] 115. Set `role: Visual Communications Lecturer` [XS]
- [ ] 116. Create `content/authors/dr-marcus-thorne.md` [XS]
- [ ] 117. Set `id: fac010` [XS]
- [ ] 118. Set `role: Quantum Computing Researcher` [XS]
- [ ] 119. Create `content/authors/dr-linda-wei.md` [XS]
- [ ] 120. Set `id: fac011` [XS]
- [ ] 121. Set `role: Supply Chain Professor` [XS]
- [ ] 122. Create `content/authors/prof-thomas-muller.md` [XS]
- [ ] 123. Set `id: fac012` [XS]
- [ ] 124. Set `role: Composition Professor` [XS]
- [ ] 125. Create `content/authors/dr-sofia-garcia.md` [XS]
- [ ] 126. Set `id: fac013` [XS]
- [ ] 127. Set `role: Software Engineering Lecturer` [XS]
- [ ] 128. Create `content/authors/dr-william-bates.md` [XS]
- [ ] 129. Set `id: fac014` [XS]
- [ ] 130. Set `role: Economics Professor` [XS]
- [ ] 131. Create `content/authors/prof-aisha-khan.md` [XS]
- [ ] 132. Set `id: fac015` [XS]
- [ ] 133. Set `role: Arts Department Chair` [XS]

### 2.2 Faculty Socials (FRONTMATTER)

- [ ] 134. Add `socials.twitter` to Dr. Rodriguez [XS]
- [ ] 135. Add `socials.linkedin` to Dr. Rodriguez [XS]
- [ ] 136. Add `socials.github` to Prof. Chen [XS]
- [ ] 137. Add `socials.linkedin` to Dr. Johnson [XS]
- [ ] 138. Add `socials.website` to Dr. Ross [XS]
- [ ] 139. Add `socials.twitter` to Dr. Patel [XS]
- [ ] 140. Add `socials.linkedin` to Prof. Wilson [XS]
- [ ] 141. Add `socials.github` to Dr. Tanaka [XS]
- [ ] 142. Add `socials.twitter` to Dr. Okafor [XS]
- [ ] 143. Add `socials.website` to Emily Carter [XS]
- [ ] 144. Add `socials.github` to Dr. Thorne [XS]
- [ ] 145. Add `socials.linkedin` to Dr. Wei [XS]
- [ ] 146. Add `socials.twitter` to Prof. Muller [XS]
- [ ] 147. Add `socials.github` to Dr. Garcia [XS]
- [ ] 148. Add `socials.linkedin` to Dr. Bates [XS]
- [ ] 149. Add `socials.twitter` to Prof. Khan [XS]

### 2.3 Faculty Directory Page Logic

- [ ] 150. Create `src/app/faculty/page.tsx` [S]
- [ ] 151. Import `authors` from `.velite` [XS]
- [ ] 152. Implement Page Header with "Our Faculty" [XS]
- [ ] 153. Implement Subtitle "Meet the experts shaping the future" [XS]
- [ ] 154. Create `FacultyCard` component [S]
- [ ] 155. Map `authors` to `FacultyCard` [XS]
- [ ] 156. Implement Responsive Grid (1 col mobile, 2 col tablet, 3 col desktop) [XS]
- [ ] 157. Display Avatar in `FacultyCard` [XS]
- [ ] 158. Display Name in `FacultyCard` [XS]
- [ ] 159. Display Role in `FacultyCard` [XS]
- [ ] 160. Display Bio Snippet in `FacultyCard` [XS]
- [ ] 161. Implement Department filter tabs [M]
- [ ] 162. Add "Computer Science" filter [XS]
- [ ] 163. Add "Business" filter [XS]
- [ ] 164. Add "Arts" filter [XS]
- [ ] 165. Test filter logic with `useState` [XS]

---

## Phase 3: Real-World Course Ingestion (120 Items)

### 3.1 Course Metadata & Files (CS)

- [ ] 166. Create `content/courses/cs101.mdx` [XS]
- [ ] 167. Set `id: CS101` [XS]
- [ ] 168. Set `title: Introduction to Computer Science` [XS]
- [ ] 169. Set `category: Computer Science` [XS]
- [ ] 170. Set `instructorId: fac001` [XS]
- [ ] 171. Set `price: 49.99` [XS]
- [ ] 172. Create `content/courses/cs201.mdx` [XS]
- [ ] 173. Set `id: CS201` [XS]
- [ ] 174. Set `title: Data Structures & Algorithms` [XS]
- [ ] 175. Set `category: Computer Science` [XS]
- [ ] 176. Set `instructorId: fac002` [XS]
- [ ] 177. Set `price: 79.99` [XS]
- [ ] 178. Create `content/courses/cs305.mdx` [XS]
- [ ] 179. Set `title: Web Development Fundamentals` [XS]
- [ ] 180. Set `instructorId: fac013` [XS]
- [ ] 181. Create `content/courses/cs450.mdx` [XS]
- [ ] 182. Set `title: Artificial Intelligence` [XS]
- [ ] 183. Set `instructorId: fac001` [XS]
- [ ] 184. Create `content/courses/cs480.mdx` [XS]
- [ ] 185. Set `title: Computer Vision` [XS]
- [ ] 186. Set `instructorId: fac010` [XS]
- [ ] 187. Create `content/courses/cs320.mdx` [XS]
- [ ] 188. Set `title: Database Systems` [XS]
- [ ] 189. Set `instructorId: fac002` [XS]

### 3.2 Course Metadata & Files (Business)

- [ ] 190. Create `content/courses/bus101.mdx` [XS]
- [ ] 191. Set `title: Principles of Management` [XS]
- [ ] 192. Set `category: Business` [XS]
- [ ] 193. Set `instructorId: fac003` [XS]
- [ ] 194. Create `content/courses/bus202.mdx` [XS]
- [ ] 195. Set `title: International Finance` [XS]
- [ ] 196. Set `instructorId: fac008` [XS]
- [ ] 197. Create `content/courses/bus303.mdx` [XS]
- [ ] 198. Set `title: Sustainable Supply Chain` [XS]
- [ ] 199. Set `instructorId: fac011` [XS]
- [ ] 200. Create `content/courses/bus404.mdx` [XS]
- [ ] 201. Set `title: Entrepreneurship & Marketing` [XS]
- [ ] 202. Set `instructorId: fac006` [XS]

### 3.3 Course Metadata & Files (Arts)

- [ ] 203. Create `content/courses/art101.mdx` [XS]
- [ ] 204. Set `title: Renaissance Art History` [XS]
- [ ] 205. Set `category: Arts` [XS]
- [ ] 206. Set `instructorId: fac004` [XS]
- [ ] 207. Create `content/courses/art202.mdx` [XS]
- [ ] 208. Set `title: Digital Arts & New Media` [XS]
- [ ] 209. Set `instructorId: fac007` [XS]
- [ ] 210. Create `content/courses/art303.mdx` [XS]
- [ ] 211. Set `title: Visual Communication` [XS]
- [ ] 212. Set `instructorId: fac009` [XS]
- [ ] 213. Create `content/courses/art404.mdx` [XS]
- [ ] 214. Set `title: Music Theory & Composition` [XS]
- [ ] 215. Set `instructorId: fac012` [XS]

### 3.4 Syllabus Expansion (Individual Tasks)

- [ ] 216. Add Week 1 to CS101 [XS]
- [ ] 217. Add Week 2 to CS101 [XS]
- [ ] 218. Add Week 3 to CS101 [XS]
- [ ] 219. Add Week 4 to CS101 [XS]
- [ ] 220. Add Week 1 to CS201 [XS]
- [ ] 221. Add Week 2 to CS201 [XS]
- [ ] 222. Add Week 3 to CS201 [XS]
- [ ] 223. Add Week 4 to CS201 [XS]
- [ ] 224. Add Week 1 to BUS101 [XS]
- [ ] 225. Add Week 2 to BUS101 [XS]
- [ ] 226. Add Week 1 to ART101 [XS]
- [ ] 227. Add Week 2 to ART101 [XS]
- [ ] 228. Define Lesson 1 for CS101 Week 1 [XS]
- [ ] 229. Define Lesson 2 for CS101 Week 1 [XS]
- [ ] 230. Define Lesson 3 for CS101 Week 1 [XS]
- [ ] 231. Define Lesson 1 for CS101 Week 2 [XS]
- [ ] 232. Define Lesson 1 for CS201 Week 1 [XS]
- [ ] 233. Define Lesson 2 for CS201 Week 1 [XS]
- [ ] 234. Define Lesson 1 for BUS101 Week 1 [XS]
- [ ] 235. Define Lesson 1 for ART101 Week 1 [XS]

### 3.5 Course Descriptions & Outcomes

- [ ] 236. Write Learning Outcome 1 for CS101 [XS]
- [ ] 237. Write Learning Outcome 2 for CS101 [XS]
- [ ] 238. Write Learning Outcome 3 for CS101 [XS]
- [ ] 239. Write Learning Outcome 1 for CS201 [XS]
- [ ] 240. Write Learning Outcome 2 for CS201 [XS]
- [ ] 241. Write Learning Outcome 1 for BUS101 [XS]
- [ ] 242. Write Learning Outcome 1 for ART101 [XS]
- [ ] 243. Add `duration: 40h` to CS101 [XS]
- [ ] 244. Add `duration: 60h` to CS201 [XS]
- [ ] 245. Add `duration: 30h` to BUS101 [XS]
- [ ] 246. Add `duration: 35h` to ART101 [XS]
- [ ] 247. Add `level: Beginner` to CS101 [XS]
- [ ] 248. Add `level: Intermediate` to CS201 [XS]
- [ ] 249. Add `level: Beginner` to BUS101 [XS]
- [ ] 250. Add `level: Advanced` to CS450 [XS]

### 3.6-3.120 (Iterative Data Entry for 20 Courses)

- [ ] 251-285. [Manual verification of frontmatter syntax for all 20 courses]

---

## Phase 4: Blog Content Transformation (100 Items)

### 4.1 Blog Metadata & Files

- [ ] 286. Create `content/blog/5-study-techniques.mdx` [XS]
- [ ] 287. Set `title: 5 Study Techniques That Actually Work` [XS]
- [ ] 288. Set `authorId: fac003` [XS]
- [ ] 289. Set `categoryId: student-success` [XS]
- [ ] 290. Create `content/blog/balancing-work-life-code.mdx` [XS]
- [ ] 291. Set `title: Balancing Work, Life, and Code` [XS]
- [ ] 292. Set `authorId: fac001` [XS]
- [ ] 293. Create `content/blog/how-to-land-internship.mdx` [XS]
- [ ] 294. Set `title: How to Land Your First Internship` [XS]
- [ ] 295. Set `authorId: fac006` [XS]
- [ ] 296. Create `content/blog/art-of-note-taking.mdx` [XS]
- [ ] 297. Create `content/blog/financial-wellness-101.mdx` [XS]
- [ ] 298. Create `content/blog/ai-in-classroom.mdx` [XS]
- [ ] 299. Create `content/blog/micro-credentials-rise.mdx` [XS]
- [ ] 300. Create `content/blog/interdisciplinary-learning.mdx` [XS]
- [ ] 301. Create `content/blog/sustainability-on-campus.mdx` [XS]
- [ ] 302. Create `content/blog/vr-labs-science-edu.mdx` [XS]
- [ ] 303. Create `content/blog/meet-dr-rodriguez.mdx` [XS]
- [ ] 304. Create `content/blog/canvas-to-code.mdx` [XS]
- [ ] 305. Create `content/blog/business-ethics-2026.mdx` [XS]
- [ ] 306. Create `content/blog/apps-for-social-good.mdx` [XS]
- [ ] 307. Create `content/blog/alumni-stories.mdx` [XS]

### 4.2 Blog Content Writing (Skeletons)

- [ ] 308. Write Introduction for Study Techniques [XS]
- [ ] 309. Write Pomodoro section [XS]
- [ ] 310. Write Active Recall section [XS]
- [ ] 311. Write Spaced Repetition section [XS]
- [ ] 312. Write Conclusion for Study Techniques [XS]
- [ ] 313. Write Intro for Work-Life balance [XS]
- [ ] 314. Write Intro for AI in Classroom [XS]
- [ ] 315. Write Intro for Business Ethics [XS]
- [ ] 316. Write Intro for Alumni Stories [XS]

### 4.3 Blog List & Post Pages

- [ ] 317. Create `src/app/blog/page.tsx` [S]
- [ ] 318. Import `posts` from `.velite` [XS]
- [ ] 319. Create `BlogCard` component [S]
- [ ] 320. Display Featured Image in `BlogCard` [XS]
- [ ] 321. Display Date in `BlogCard` [XS]
- [ ] 322. Display Excerpt in `BlogCard` [XS]
- [ ] 323. Implement category filter sidebar for Blog [M]
- [ ] 324. Create `src/app/blog/[slug]/page.tsx` [S]
- [ ] 325. Implement `MDXContent` renderer [XS]
- [ ] 326. Add "About the Author" section to post page [S]
- [ ] 327. Fetch author details using `authorId` from post [XS]
- [ ] 328. Display author avatar and bio [XS]
- [ ] 329. Add "Related Posts" section [M]

### 4.4-4.100 (Iterative Blog Polish)

- [ ] 330-385. [Metadata auditing for all 15 blog posts]

---

## Phase 5: Image Harvesting & Verification (65 Items)

### 5.1 Image Collection

- [ ] 386. Fetch Campus Hero Image (Unsplash ID: 3348849) [XS]
- [ ] 387. Fetch Library Image [XS]
- [ ] 388. Fetch Lecture Hall Image [XS]
- [ ] 389. Fetch Student Group Image 1 [XS]
- [ ] 390. Fetch Student Group Image 2 [XS]
- [ ] 391. Fetch Lab Image 1 [XS]
- [ ] 392. Fetch Lab Image 2 [XS]
- [ ] 393. Fetch Faculty Headshot 1 (Elena) [XS]
- [ ] 394. Fetch Faculty Headshot 2 (David) [XS]
- [ ] 395. Fetch Faculty Headshot 3 (Sarah) [XS]
- [ ] 396-410. [Fetch headshots for all 15 faculty]

### 5.2 Verification Scripting

- [ ] 411. Create `scripts/verify-assets.js` [S]
- [ ] 412. Implement `crypto.createHash('sha256')` logic [XS]
- [ ] 413. Scan `public/images` directory [XS]
- [ ] 414. Detect duplicate hashes [XS]
- [ ] 415. Log duplicates to `asset-audit.log` [XS]
- [ ] 416. Implement integrity check via `sharp` (metadata reading) [S]
- [ ] 417. Verify dimensions are >= 800px [XS]
- [ ] 418. Add automated resize for oversized images [S]
- [ ] 419. Run verification script [XS]
- [ ] 420. Audit log for any corrupted files [XS]

### 5.3 Implementation in Content

- [ ] 421. Assign verified image to CS101 card [XS]
- [ ] 422. Assign verified image to CS201 card [XS]
- [ ] 423. Assign verified image to Blog Post 1 [XS]
- [ ] 424. Assign verified image to Faculty 1 [XS]
- [ ] 425-450. [Assign images to all remaining courses/posts/authors]

---

## Phase 6: UX Polish & Final De-artifacting (50 Items)

### 6.1 UI Consistency

- [ ] 451. Global search for "Next.js" in UI strings [XS]
- [ ] 452. Replace "Next.js Fundamentals" with "Computer Science" in placeholder text [XS]
- [ ] 453. Update `metadata.title` in `layout.tsx` to "EduPlatform | Academy" [XS]
- [ ] 454. Update `metadata.description` to academic copy [XS]
- [ ] 455. Audit `navbar.tsx` for hardcoded tech links [XS]
- [ ] 456. Ensure "Courses" link points to `/courses` [XS]
- [ ] 457. Ensure "Faculty" link points to `/faculty` [XS]
- [ ] 458. Ensure "Blog" link points to `/blog` [XS]

### 6.2 Success Verification (Final Audit)

- [ ] 459. Verify Course Detail Page sticky sidebar works [XS]
- [ ] 460. Verify Syllabus Accordion expands/collapses [XS]
- [ ] 461. Verify DemoModal blocks enrollment [XS]
- [ ] 462. Verify Search results are filtered by `published: true` [XS]
- [ ] 463. Verify Faculty images are sharp and non-duplicated [XS]
- [ ] 464. Verify Blog posts show the correct author [XS]
- [ ] 465. Verify MasuRii credit is visible in footer [XS]
- [ ] 466. Verify 404 page is styled and matches theme [XS]
- [ ] 467. Verify Mobile navigation menu closes on link click [XS]
- [ ] 468. Verify Dark mode transition for all new pages [XS]
- [ ] 469. Run `npm run build` to confirm no Velite schema errors [S]
- [ ] 470. Run `npm run type-check` [S]

### 6.3-6.50 (Placeholder for Final Regression)

- [ ] 471-500. [Final QA walkthrough across all functional flows]

---

## Success Criteria Checklist

- [ ] 500+ Items mapped and verifiable.
- [ ] 20+ Academic courses present in database.
- [ ] 15 Faculty members with full profiles.
- [ ] 15 Blog posts with academic themes.
- [ ] All external links intercepted by DemoModal.
- [ ] Verified unique imagery used throughout.
- [ ] Creator credit MasuRii implemented.
- [ ] Zero tech-stack artifacts in user-facing copy.
