## Personal Portfolio – Next.js + Tailwind

This is a clean, minimal, three-page personal portfolio designed to be fast, easy to maintain, and ready for deployment to platforms like Vercel.

### Stack

- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript

### Pages

- **Home**: Hero, short intro, featured projects, newsletter signup.
- **About**: Personal introduction, skills, and a simple journey timeline.
- **Projects**: Grid of placeholder projects with hover effects and tech stacks.

### Reusable Components

- `Navbar`
- `Footer`
- `Section`
- `ProjectCard`
- `NewsletterForm`

### Newsletter

The newsletter form on the home page only logs the submitted email to the console and shows a success message. It is **not** connected to any external service, so you can wire it up later.

### Getting Started

```bash
npm install
npm run dev
```

Then open `http://localhost:3000` in your browser.

