# Vennfolio

A responsive React and Tailwind CSS portfolio for Venn Angelo Rocafort, built with Vite. It includes an introduction, about section, CvSU vision and mission, CvSU Focus and Calculator projects, education and skills, a progress checklist, and a validated contact form.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`. Vite writes the deployable site to `dist/`.

## Personalize before submitting

- In `src/App.jsx`, replace the sample education and experience details with your own information.
- The contact email is `vennangelo3456@gmail.com`.
- Update the LinkedIn and GitHub links to your profiles.
- Add a real CV file and update the CV link if you want the button to download it.

The contact form validates the fields in the browser and opens the visitor's email application with a prefilled message. It does not send or store messages on a server.

## Deploy to Vercel

1. Push the completed project to a GitHub repository.
2. In Vercel, import that repository and keep the project root as the root directory.
3. Use the Vite defaults: build command `npm run build`, output directory `dist`.
4. Deploy, then open the generated public URL and test navigation, the project filters and dialogs, checklist persistence, contact form validation, and mobile layout.

`vercel.json` records the Vite build and output settings. A Vercel account and repository authorization are required to publish the site.
