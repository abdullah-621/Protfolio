# Abdullah Al Masum — Personal AI/ML Research Portfolio

A static, zero-backend personal academic and engineering portfolio built with React (JSX), Vite, HTML5, CSS3, Lucide icons, and Motion.

## Project Structure

- `src/data/` — Local JavaScript data files (`profile.js`, `education.js`, `research.js`, `projects.js`, `skills.js`, `achievements.js`) for updating all portfolio content without touching UI components.
- `src/components/` — Reusable UI components (`Navbar.jsx`, `Footer.jsx`, `ProjectCard.jsx`, `SectionTitle.jsx`, `Modal.jsx`, `NeuralBackground.jsx`).
- `src/sections/` — Dedicated sections (`Hero.jsx`, `About.jsx`, `Education.jsx`, `Research.jsx`, `Projects.jsx`, `Skills.jsx`, `Achievements.jsx`, `SemesterResults.jsx`, `Certificates.jsx`, `Contact.jsx`).
- `public/assets/` — Static images, certificates, and CV PDF (`public/assets/cv/Abdullah_Al_Masum_CV.pdf`).

## Updating Portfolio Content

1. **Personal details & photo**: Edit `src/data/profile.js`.
2. **Education & semester results**: Edit `src/data/education.js` with official SSC and semester transcript figures.
3. **Research & papers**: Edit `src/data/research.js` to add paper links, DOIs, or updates when published.
4. **Projects**: Edit `src/data/projects.js` with verified GitHub repository and live demo URLs.
5. **Achievements & certificates**: Place certificate images in `public/assets/certificates/` and update `src/data/achievements.js`.
6. **CV / Resume**: Replace `public/assets/cv/Abdullah_Al_Masum_CV.pdf` with your final PDF file.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel via GitHub

1. Push this repository to GitHub (`git push origin main`).
2. Sign in to [Vercel](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. Vercel automatically detects **Vite**:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. No environment variables or backend configuration are required. Click **Deploy**.
