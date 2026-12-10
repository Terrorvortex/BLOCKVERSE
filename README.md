# BLOCKVERSE

A local Roblox-inspired platform UI prototype with real-time 3D scenes powered by Three.js.

## Requirements
- Node.js 20.19+ or 22.12+
- npm
- Internet connection for the first dependency install

## Run locally
1. Extract the ZIP.
2. Open a terminal in the `blockverse-project` folder.
3. Run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Included
- Three.js 3D block avatar. Drag the avatar to rotate it.
- Individual 3D game scenes made from 3D geometry.
- Animated featured 3D scene.
- Games, friends, avatar, creator, shop, profile navigation.
- Demo currency, inventory, purchases and equipping.
- Local persistence using browser localStorage.

## Notes
This is a frontend prototype. Game launch, real multiplayer, account authentication, moderation, cloud saves and real payments are not connected. Currency and inventory are stored locally and are not secure for a public economy.

## Publish with GitHub Pages

1. Create a GitHub repository (for example, `blockverse`) and upload the contents of this folder. Make sure `package.json`, `index.html`, `src/` and `vite.config.js` are in the repository root.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions** as the source.
4. Add this workflow at `.github/workflows/deploy.yml`:

   ```yaml
   name: Deploy BLOCKVERSE
   on:
     push:
       branches: [main]
     workflow_dispatch:
   permissions:
     contents: read
     pages: write
     id-token: write
   concurrency:
     group: pages
     cancel-in-progress: true
   jobs:
     build:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 22
             cache: npm
         - run: npm install
         - run: npm run build
         - uses: actions/upload-pages-artifact@v3
           with:
             path: dist
     deploy:
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       runs-on: ubuntu-latest
       needs: build
       steps:
         - id: deployment
           uses: actions/deploy-pages@v4
   ```
5. Push to `main`. GitHub Actions will build and publish the site; the Pages URL appears under **Settings → Pages**.

The project uses a relative Vite base path so it works from a GitHub repository URL as well as a custom domain. The first deployment may take a few minutes.

## Playground controls
- **WASD** or **arrow keys**: move
- **Space**: jump
- **C** or **Ctrl**: crouch (hold)
- On-screen controls are included for touch devices.
