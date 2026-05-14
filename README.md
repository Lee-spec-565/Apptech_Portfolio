# Contact Portfolio (React + TypeScript)

A multi-page portfolio website built with React, TypeScript, and Vite.
Each navbar link redirects to its own page using React Router.
The Contact page sends emails using **EmailJS** (no backend required).

> Made for **APTECH1 — Finals Lab Activity 08 (Components in React).**

---

## Features

- React + TypeScript with **Vite**
- **React Router** for separate pages (About, Skills, Portfolio, Contact)
- **Reusable components** (`Sidebar`, `Navbar`)
- **Controlled form inputs** with `useState`
- **Client-side validation** (required fields + email format)
- **Async/await** form submission via **EmailJS**
- Loading state, success / error feedback messages
- Responsive layout (split light/dark on desktop, stacked on mobile)
- Environment variables in `.env` (no API keys committed to git)

---

## 1. Install

```bash
npm install
```

## 2. Configure EmailJS

1. Go to <https://www.emailjs.com> and create an account.
2. **Add Email Service** → connect your Gmail → copy the **Service ID** (e.g. `service_abcd123`).
3. **Email Templates** → New template with this content:

   ```
   Subject: Portfolio Contact Message

   Name: {{from_name}}
   Email: {{from_email}}
   Message:
   {{message}}
   ```
   Save and copy the **Template ID** (e.g. `template_xyz456`).
4. **Account → API Keys** → copy your **Public Key** (e.g. `abcDEF123456`).
5. In the project root, copy `.env.example` to `.env` and paste your keys:

   ```
   VITE_EMAIL_SERVICE_ID=service_abcd123
   VITE_EMAIL_TEMPLATE_ID=template_xyz456
   VITE_EMAIL_PUBLIC_KEY=abcDEF123456
   ```

> ⚠️ `.env` is git-ignored — never commit your real keys to GitHub.

## 3. Run locally

```bash
npm run dev
```

Open <http://localhost:5173> in your browser.

## 4. Build for production

```bash
npm run build
```

Output goes to `dist/`.

---

## Deploy to GitHub Pages

This project uses **HashRouter**, so it works on GitHub Pages with no extra config.

1. Create a new GitHub repo (e.g. `contact-portfolio`) and push your code:

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/contact-portfolio.git
   git push -u origin main
   ```

2. Deploy with the included `gh-pages` script:

   ```bash
   npm run deploy
   ```

3. On GitHub, go to **Settings → Pages** and set:
   - Source: **Deploy from a branch**
   - Branch: **gh-pages** / `(root)`

4. Your live URL will be:
   `https://YOUR_USERNAME.github.io/contact-portfolio/`

---

## Project Structure

```
contact-portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx        # Top navigation with React Router NavLinks
│   │   ├── Navbar.css
│   │   ├── Sidebar.tsx       # Left panel: logo, name, role, socials
│   │   └── Sidebar.css
│   ├── pages/
│   │   ├── Home.tsx          # /
│   │   ├── About.tsx         # /about
│   │   ├── Skills.tsx        # /skills
│   │   ├── Portfolio.tsx     # /portfolio
│   │   ├── Contact.tsx       # /contact  ← uses EmailJS
│   │   └── Page.css          # Shared page styles
│   ├── App.tsx               # Routes definition
│   ├── main.tsx              # Entry point with HashRouter
│   └── index.css             # Global styles & theme variables
├── .env.example              # Template for EmailJS keys
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Customizing

Open these files and replace the placeholder content with your own info:

- **`src/components/Sidebar.tsx`** → Your name, role, social links
- **`src/pages/About.tsx`** → Education, location, focus
- **`src/pages/Skills.tsx`** → Skills array (`name`, `level`)
- **`src/pages/Portfolio.tsx`** → Projects array
- **`src/pages/Contact.tsx`** → Already wired to EmailJS — no changes needed

To change the **logo letter**, edit the `<Link to="/" className="logo">P</Link>` line in `Sidebar.tsx`.
To change the **accent color**, edit `--color-accent` in `src/index.css`.
