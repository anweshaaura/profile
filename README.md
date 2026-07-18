# Anwesha Ghosh Portfolio

A premium single-page portfolio built with Next.js, Tailwind CSS, Framer Motion, and Lucide React.

## 1. Install Node.js

Node.js is not installed on this computer yet. Install the LTS version from:

https://nodejs.org/

After installing, close and reopen PowerShell, then check:

```powershell
node --version
npm --version
```

## 2. Install Project Packages

Open PowerShell in this folder:

```powershell
cd "C:\Users\sanja\OneDrive\Desktop\Anwesha"
npm install
```

## 3. Run the Website

```powershell
npm run dev
```

Then open:

```text
http://localhost:3000
```

## 4. Add Your Images and Videos

Easiest way: run the website, open `http://localhost:3000`, and use the
`Easy Media Setup` buttons on the home section. Choose a profile photo, project
photos, or intro video. The site saves them into `public/media` automatically.

Put your uploaded files inside:

```text
public/media
```

Use these exact names if you want the website to show them automatically:

- `profile.jpg`
- `project-music-poster.jpg`
- `project-portfolio.jpg`

Optional future video name:

- `intro-video.mp4`

After adding or replacing files, refresh the browser.

## 5. Change Personal Details

Open:

```text
components/PortfolioPage.tsx
```

At the top, edit the `profile` object:

```ts
const profile = {
  name: "Anwesha Ghosh",
  title: "Student | Creative Learner | Music Enthusiast",
  email: "anweshaghosh@example.com",
  phone: "+91 98765 43210",
  location: "Kolkata, West Bengal, India",
  intro: "...",
  objective: "..."
};
```

You can also update:

- `education` for school names, marks, years, and goals
- `technicalSkills` and `softSkills` for skill percentages
- `projects` for project descriptions and technologies
- `achievements` for certificates, competitions, awards, or activities
- Social media links in the contact section

## 6. Build for Uploading Online

When the website is complete:

```powershell
npm run build
```

For hosting, use Vercel for the easiest Next.js deployment:

1. Create a free account at https://vercel.com/
2. Upload or connect this project folder
3. Add project name
4. Click Deploy

## Notes

- The contact form currently shows a success message but does not send real email.
- To receive messages, connect the form later using Formspree, EmailJS, or a Next.js API route.
- The site supports light mode, dark mode, smooth scrolling, animation, responsive layouts, and SEO metadata.
