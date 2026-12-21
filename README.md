# ⚡ Aleksander Marszałkiewicz - Netrunner Portfolio

![System Status](https://img.shields.io/website?url=https%3A%2F%2Fcr-business-card-single.statichost.page%2F&up_message=ONLINE&down_message=OFFLINE&style=for-the-badge&label=SYSTEM&color=00FF9F)
![Tech Stack](https://img.shields.io/badge/SVELTE_KIT-FF3E00?style=for-the-badge&logo=svelte&logoColor=white)
![TypeScript](https://img.shields.io/badge/TYPESCRIPT-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/TAILWIND_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

> _"High-performance backend logic wrapped in a neon-noir digital experience."_

## 🌐 Transmission Incoming

Welcome to my digital node. This is a **single-page business card (wizytówka)** and portfolio designed with a **Neon Cyberpunk** aesthetic. It serves as a gateway to my professional career as a Backend Python Developer, showcasing my skills in automation, cloud ecosystems, and open-source contributions.

Unlike standard corporate portfolios, this project treats the UI as a terminal into my "Tech DNA"—fast, responsive, and visually distinct.

## 🔮 Key Features

- **Cyberpunk UI/UX:** A dark, immersive interface featuring Neo Emerald highlights (`#00FF9F`), Hyper Blue gradients, and "scanline" aesthetics.
- **Interactive Thermal Katana:** A custom-built, interactive Svelte component allowing users to slice through bamboo with mouse gestures—a nod to precision and sharpness in coding.
- **Tech DNA & Timeline:** Visualized experience path and technology stack (Python, FastAPI, Docker, AWS).
- **Responsive Design:** Optimized for desktop "Netrunners" but fully functional on mobile devices.

## 🛠️ Tech Stack & Architecture

Built on the **FARM** stack principles, adapted for the frontend:

- **Framework:** [SvelteKit](https://kit.svelte.dev/) (Svelte 5 Runes)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Language:** TypeScript
- **Bundler:** Vite
- **Linting:** ESLint + Prettier

## 🚀 Initialization (Dev Mode)

To jack into the system locally:

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/Cybernetic-Ransomware/business-card.git
    cd business-card
    ```

2.  **Install dependencies:**

    ```bash
    npm ci
    ```

3.  **Start the development server:**

    ```bash
    npm run dev
    ```

4.  **Open your browser:**
    Navigate to `http://localhost:5173` to view the live signal.

## 🏗️ Build for Production

To compile the source code for deployment:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## ☁️ Deployment (statichost.eu)

[GitHub Actions](.github/workflows/statichost.yml) builds the site on Node.js 24.
Pull requests targeting `main` run `npm ci`, `npm run check` and `npm run build`.
The workflow copies the SvelteKit fallback `200.html` to `index.html` if needed and
archives the **contents** of `build/`. Download `site.zip` from the run for up to seven days.

Pushes to `main` and manual runs on `main` repeat these checks. When deployment is enabled,
a separate job publishes that same ZIP only if the commit is still at the tip of `main`.
Pull requests never publish.

### Enable automatic deployment

1. Confirm the target site in the [statichost.eu dashboard](https://builder.statichost.eu).
   Disable any existing auto-build webhook for this site to avoid duplicate deployments.
2. In GitHub **Settings → Environments**, create `production` and limit deployments to the
   `main` branch. Add `STATICHOST_API_KEY` as an **environment secret**. Generate it under
   **Account → API keys** on statichost.eu. The key can access every site on that account.
   Check the [beta API instructions](https://www.statichost.eu/docs/api/) before enabling it.
3. In **Settings → Secrets and variables → Actions → Variables**, add the **repository variable**
   `STATICHOST_SITE` with the value `cr-business-card-single`. Use the site name alone.
   Leave it unset to build ZIPs without publishing.
4. From **Actions → Build and deploy to statichost.eu → Run workflow**, select `main`.
   Verify the [live site](https://cr-business-card-single.statichost.page/) and the CV link.

A successful upload returns HTTP 201 and replaces the full site. After HTTP 504 the host
may still be publishing. The workflow checks the live site every 15 seconds for up to
five minutes without repeating the upload. It reports success only when both
`/_app/version.json` and `/` return HTTP 200 and match the version file and `index.html`
in that run's ZIP byte for byte. If verification fails, check the dashboard before retrying.

To roll back through Git, revert the change on `main`. For a manual recovery, pause automatic
deployment by removing `STATICHOST_SITE` and [upload a known-good ZIP](https://www.statichost.eu/docs/direct-upload/)
from an earlier successful `main` run.

## 📂 Project Structure

```text
src/
├── lib/
│   ├── components/      # UI Elements (Hero, Katana, Timeline)
│   ├── assets/          # Static assets (Favicons, images)
│   └── index.ts         # Library exports
├── routes/
│   ├── +layout.svelte   # Global layout (Matrix/Grid backgrounds)
│   └── +page.svelte     # Main entry point (Single Page Architecture)
└── app.css              # Global Tailwind & Cyberpunk Utility Classes
```

## 🎨 Design System

The visual identity follows the **"Neon Cyberpunk Brief"**:

| Element              | Color        | Hex       |
| :------------------- | :----------- | :-------- |
| **Highlight / Glow** | Neo Emerald  | `#00FF9F` |
| **Headers**          | Hyper Blue   | `#1A8CFF` |
| **Accents**          | Ember Orange | `#FF7B2A` |
| **Background**       | Void Black   | `#05060A` |

---
