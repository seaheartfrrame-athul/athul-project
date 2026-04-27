import { Blog } from '@/types';

export const staticBlogs: Blog[] = [
  {
    id: 'static-1',
    slug: 'getting-started-with-nextjs',
    title: 'Getting Started with Next.js',
    excerpt:
      'Learn the fundamentals of Next.js and build your first modern React application with server-side rendering.',
    content: `Next.js is a powerful React framework that enables server-side rendering, static site generation, and more. In this comprehensive guide, we'll walk through everything you need to know to get started.

## Why Next.js?

Next.js simplifies the process of building production-ready React applications. It provides features like:

- Server-side rendering (SSR)
- Static site generation (SSG)
- API routes
- File-based routing
- Automatic code splitting

## Setting Up Your First Project

Getting started is as simple as running:

\`\`\`bash
npx create-next-app@latest my-app
cd my-app
npm run dev
\`\`\`

This sets up a fully configured Next.js project with TypeScript, ESLint, and Tailwind CSS.

## Key Concepts

### Pages and Routing

Next.js uses a file-based routing system. Every file in the \`app\` directory becomes a route.

### Data Fetching

You can fetch data on the server using async components or use client-side fetching with hooks.

## Conclusion

Next.js is an excellent choice for building modern web applications. Its developer experience and performance optimizations make it a top choice for React developers.`,
    author: 'Sarah Chen',
    created_at: '2025-01-15T10:00:00Z',
  },
  {
    id: 'static-2',
    slug: 'mastering-typescript-generics',
    title: 'Mastering TypeScript Generics',
    excerpt:
      'Deep dive into TypeScript generics and learn how to write flexible, reusable, and type-safe code.',
    content: `TypeScript generics are one of the most powerful features of the language. They allow you to write flexible, reusable code while maintaining type safety.

## What Are Generics?

Generics enable you to create reusable components that work with multiple types rather than a single one. Think of them as variables for types.

## Basic Syntax

\`\`\`typescript
function identity<T>(arg: T): T {
  return arg;
}
\`\`\`

Here, \`T\` is a type variable that captures the type passed in by the user.

## Generic Constraints

Sometimes you want to constrain the types that can be used with a generic:

\`\`\`typescript
interface HasLength {
  length: number;
}

function logLength<T extends HasLength>(arg: T): T {
  console.log(arg.length);
  return arg;
}
\`\`\`

## Generic Interfaces and Classes

Generics work beautifully with interfaces and classes:

\`\`\`typescript
interface GenericResponse<T> {
  data: T;
  status: number;
  message: string;
}

class Queue<T> {
  private data: T[] = [];
  
  push(item: T) {
    this.data.push(item);
  }
  
  pop(): T | undefined {
    return this.data.shift();
  }
}
\`\`\`

## Real-World Use Cases

Generics are essential for:
- API response wrappers
- State management libraries
- Utility functions
- Component props in React

## Conclusion

Mastering generics will elevate your TypeScript skills and help you write more maintainable, type-safe code.`,
    author: 'Marcus Johnson',
    created_at: '2025-02-03T14:30:00Z',
  },
  {
    id: 'static-3',
    slug: 'building-accessible-web-apps',
    title: 'Building Accessible Web Applications',
    excerpt:
      'Discover best practices for creating inclusive web experiences that work for everyone, regardless of ability.',
    content: `Web accessibility ensures that websites and applications are usable by everyone, including people with disabilities. It's not just a legal requirement—it's a moral imperative and good business.

## Why Accessibility Matters

Over 1 billion people worldwide live with some form of disability. Accessible design benefits everyone:

- Screen reader users
- Keyboard-only navigators
- People with low vision
- Users with motor impairments
- Even mobile users in bright sunlight

## Semantic HTML

The foundation of accessibility is semantic HTML:

\`\`\`html
<!-- Bad -->
<div class="button" onclick="submit()">Submit</div>

<!-- Good -->
<button type="submit">Submit</button>
\`\`\`

Use the right element for the right purpose. Buttons should be \`<button>\`, links should be \`<a>\`, and headings should use \`<h1>\` through \`<h6>\`.

## ARIA Attributes

When semantic HTML isn't enough, ARIA (Accessible Rich Internet Applications) attributes help:

\`\`\`html
<div role="alert" aria-live="assertive">
  Form submission failed. Please try again.
</div>
\`\`\`

## Keyboard Navigation

Ensure all interactive elements are keyboard accessible:

- Tab order follows visual order
- Focus indicators are visible
- Custom components handle keyboard events

## Testing for Accessibility

Tools to help you audit accessibility:

- axe DevTools
- Lighthouse
- WAVE
- Screen readers (NVDA, VoiceOver)

## Conclusion

Building accessible applications creates a better web for everyone. Start with semantic HTML, add ARIA when needed, and always test with real users and assistive technologies.`,
    author: 'Aisha Patel',
    created_at: '2025-02-20T09:15:00Z',
  },
];

