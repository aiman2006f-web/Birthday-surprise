# Birthday Surprise

A frontend-only React and Vite birthday story. The experience is split into eight separate pages; each continue button moves to the next page, with back/next controls and browser history support. The reference template image is not included in the photo collection.

## Run it

1. Install Node.js 18 or newer.
2. In this folder run `npm install`.
3. Run `npm run dev` and open the local URL Vite prints.
4. Run `npm run build` to create the deployment-ready `dist` folder.

## Personalise it

- Replace `public/images/photo01.jpeg` through `photo18.jpeg` with your own images. Keep the filenames, or edit the `photos` list in `src/data/content.js`. The supplied photos are already included.
- Edit all birthday wording in `src/data/content.js`.
- To add music, put your own MP3 at `public/audio/song.mp3`. The music toggle plays and pauses it after a visitor clicks.

## Deploy

**Vercel:** Import the project repository. Use `npm run build` as the build command and `dist` as the output directory.

**Netlify:** Import the project repository. Use build command `npm run build` and publish directory `dist`.

**GitHub Pages:** Push this project to a GitHub repository with the default branch named `main`. In **Settings → Pages**, set the build and deployment source to **GitHub Actions**. The included `.github/workflows/deploy.yml` builds with Node 20 and publishes `dist` on each push to `main` (or from the Actions tab with **Run workflow**). Vite is configured with a relative base path for project subpaths.

No backend, paid API, or online image service is used. Google Fonts are optional; the page falls back to system fonts if they cannot load.
