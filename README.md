# Farsi-Joon Official Website

Welcome to the official web repository for **Farsi-Joon**, the premier Persian language learning application designed specifically for the global Persian diaspora.

## Project Structure

- `index.html` / `src/App.tsx` — Homepage & App Showcase
- `privacy.html` / `src/privacy.tsx` — Privacy Policy
- `terms.html` / `src/terms.tsx` — Terms of Service
- `delete-account.html` / `src/delete-account.tsx` — Account & Data Deletion Request
- `support.html` / `src/support.tsx` — Support & Contact Page (`learnfarsijoon@gmail.com`)

---

## Local Development Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000`.

---

## Production Build & GitHub Pages Deployment

1. **Build static assets**:
   ```bash
   npm run build
   ```
   This generates all static files (`index.html`, `privacy.html`, `terms.html`, `delete-account.html`, `support.html`, along with compiled JavaScript, CSS, and images) inside the `/dist` directory.

2. **Deploying to GitHub Pages**:
   - Push the repository to GitHub.
   - Configure GitHub Pages in your repository settings to serve from the `gh-pages` branch or the `/dist` folder of your main branch.
   - All relative links (`index.html`, `privacy.html`, `terms.html`, `delete-account.html`, `support.html`) ensure seamless navigation on static hosting providers like GitHub Pages.

---

## Contact & Support
- Email: [learnfarsijoon@gmail.com](mailto:learnfarsijoon@gmail.com)
- Official Support Page: `support.html`
