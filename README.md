# Altaf Raza Portfolio

Modern frontend-only personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion.

## Stack

- Next.js 16 + App Router
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide React

## Features

- Dark-first futuristic visual style with optional light mode
- Smooth scrolling, section snapping, and sticky active navigation
- Hero, About, Skills, Projects, Experience, Achievements, and Contact sections
- Animated intro overlay, scroll progress indicator, and subtle cursor glow
- Optimized local SVG project previews with `next/image`
- Responsive mobile-first layout with accessible form controls and metadata

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Checks

```bash
npm run lint
npm run build
```

## Content Notes

- Contact links use the verified GitHub, LinkedIn, email, and phone details available in local resume/project files.
- The contact form is frontend-only and opens the default email client with a prefilled message.

## Project Structure

```text
src/
  app/
  components/
    portfolio/
    theme/
  data/
  lib/
public/
  projects/
```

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

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
