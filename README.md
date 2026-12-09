This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Midterm Assignment 4: Dynamic Routes, Loading and Error

1. **Why do we await `params` in Next.js 16?** `params` is a Promise in Next.js 16. We await it before using values such as a project slug.

2. **When do `loading.tsx` and `error.tsx` show?** `loading.tsx` shows while a route is waiting to render. `error.tsx` shows if an unexpected error happens in that route.

3. **Why must `error.tsx` start with `"use client"`?** Error boundaries need client-side React features, so Next.js requires the error page to be a Client Component.

The project list is at `/projects`. Use `/projects/queue-ease`, `/projects/broken`, and `/projects/anything-else` to see a project page, the error screen, and the not-found screen.

## Domain Course 6 – Next.js Performance Task No. 2

**1. Which of your files are Client Components, and why?**

The search component and the Favorite Button component are Client Components because they use interactivity. The search component uses useState to filter projects while typing, while the Favorite Button allows users to click and manage their favorites.

**2. Why is your `/projects` page not a Client Component?**

My `/projects` page does not need to be a Client Component because it only reads and displays project data. Keeping it as a Server Component makes the application more efficient and reduces unnecessary client-side JavaScript.

**3. How does the list get from the server page to the search box?**

The `/projects` server page gets the project data and passes it to the search component through props. The search component then uses that data to display and filter the projects based on what the user types.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
