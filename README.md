# Princella Boakye: portfolio

A static React site: home page, a case study page for each project, and an interactive terminal.

Built with React, TypeScript, Vite, Tailwind CSS, Motion, React Router and Lucide icons. There is no backend. Contact form messages are delivered by Web3Forms.

## Run it locally

Requires a current LTS version of Node.js.

```bash
npm install
npm run dev
```

| Command           | What it does                               |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Development server                         |
| `npm run build`   | Type-check, then production build (`dist`) |
| `npm run preview` | Serve the production build locally         |
| `npm test`        | Unit tests for the terminal and content    |
| `npm run lint`    | Lint                                       |
| `npm run format`  | Format with Prettier                       |

On Windows, if Vitest fails with `reading 'config'`, the terminal was opened with a lowercase drive
letter (`c:\`). Run `cd C:\path\to\Portfolio` with a capital letter and try again.

## Add your files

The site checks for these when it starts or builds. `npm run dev` picks up new files by itself.

| File     | Put it here                      | Until then                                         |
| -------- | -------------------------------- | -------------------------------------------------- |
| CV       | `public/Princella_Boakye_CV.pdf` | Buttons say "Request CV" and open the contact form |
| Portrait | `public/portrait.jpg`            | The top of the page shows text only                |

The portrait is cropped to 4:5. About 1100 × 1375 pixels and under 300 KB works well.

Leave the CV out to share it on request: the "Request CV" buttons then open the contact form.

### Contact form

1. Enter your email address at https://web3forms.com. They email you an access key.
2. In Vercel, add it under **Settings > Environment Variables** as `VITE_CONTACT_FORM_KEY`, then redeploy.
3. To test locally, put `VITE_CONTACT_FORM_KEY=your-key` in a file named `.env.local` and restart.

Without a key, the form opens the visitor's own email app with their message filled in.

### Project screenshots

1. Put images in `public/projects/`. WebP is best.
2. List them on the project in `src/data/projects.ts`:

```ts
screenshots: [
  { src: '/projects/astrapos-sales.webp', alt: 'AstraPOS sales screen', width: 1600, height: 1000 },
],
```

Get permission before publishing screens of internal company systems, and use sample data.

## Edit the content

All content is in `src/data/`. The pages and the terminal both read from it, so each change is made once.

## Structure

```
public/          Favicon, social image, CV and portrait
src/
  data/          Profile, experience, projects, skills, education
  sections/      Home page sections
  pages/         Home, project case study, not found
  components/    Navigation, footer, buttons, cards and other shared parts
  visuals/       Project illustrations
  terminal/      Commands (plain functions, unit tested) and the terminal interface
  hooks/         Theme, active section, page metadata
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New > Project** and import it. The Vite preset is detected.
3. Deploy. `vercel.json` makes case study links work when opened directly.

Canonical and social-sharing URLs use the project's production domain on Vercel. To override it, or on
another host, set `SITE_URL` (see `.env.example`), then redeploy.
