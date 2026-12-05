# 🍳 Let's Cook
 
A multi-page React web app with a clean, responsive interface, built with **React 19**, **Vite**, **Tailwind CSS 4** and **React Router 7**. It is the foundation for a recipe and cooking website, with the layout, navigation and core pages already in place.
 
**[🚀 Live Demo](https://let-s-cook-murex.vercel.app)**
 
---
 
## ✨ Features
 
- **Multi-page navigation:** Home, Gallery, About and Contact pages with client-side routing (no page reloads)
- **Shared layout:** one header and footer wrapped around every page
- **Gallery:** responsive card grid (1, 2 or 3 columns) with animated hover effects
- **Contact page:** a styled, responsive contact form
- **404 page:** a friendly "Page Not Found" screen with a link back home
- **Responsive design:** mobile-first layouts built with Tailwind utility classes
- **Dark mode ready:** components include dark-theme styles that follow the user's system preference
- **Icons:** Font Awesome 7
 
## 🛠️ Built With
 
| Technology | Purpose |
| --- | --- |
| [React 19](https://react.dev/) | UI components |
| [Vite 7](https://vite.dev/) | Dev server and build tool |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first styling |
| [React Router DOM 7](https://reactrouter.com/) | Routing |
| [Font Awesome 7](https://fontawesome.com/) | Icons |
| [ESLint](https://eslint.org/) | Code quality |
 
## 🧭 Routes
 
| Path | Page |
| --- | --- |
| `/` | Home |
| `/gallery` | Gallery |
| `/about` | About |
| `/contact` | Contact |
| `*` | 404 Not Found |
 
## 📁 Project Structure
 
```text
Let-s-Cook/
├── public/                  # Static assets
├── src/
│   ├── assets/              # Images
│   ├── Components/
│   │   ├── Layout/          # Header + page outlet + Footer
│   │   ├── Header/
│   │   ├── Footer/
│   │   ├── Home/
│   │   ├── Gallery/
│   │   ├── About/
│   │   ├── Contact/
│   │   └── Notfound/
│   ├── App.jsx              # Router configuration
│   ├── main.jsx             # App entry point
│   └── index.css            # Tailwind import
├── Template/                # Component template (generate-react-cli)
├── index.html
├── vite.config.js
├── eslint.config.js
└── package.json
```
 
## 🚀 Getting Started
 
### Prerequisites
 
- [Node.js](https://nodejs.org/) (LTS recommended)
- npm
 
### Installation
 
```bash
# 1. Clone the repository
git clone https://github.com/Ahmed-ElRefaeiA/Let-s-Cook.git
 
# 2. Go into the project folder
cd Let-s-Cook
 
# 3. Install dependencies
npm install
 
# 4. Start the development server
npm run dev
```
 
Then open the local URL that Vite prints in the terminal (usually `http://localhost:5173`).
 
### Available Scripts
 
| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the code with ESLint |
 
## 🗺️ Roadmap
 
- [ ] Real recipe data (for example from a recipe API)
- [ ] Recipe search and category filters
- [ ] Recipe details page
- [ ] Favorites list
- [ ] Working contact and newsletter forms
- [ ] Dark / light theme toggle
 
## 🤝 Contributing
 
Suggestions and improvements are welcome. Feel free to fork the repo, open an issue, or submit a pull request.
 
## 👤 Author
 
**Ahmed ElRefaei**
 
- GitHub: [@Ahmed-ElRefaeiA](https://github.com/Ahmed-ElRefaeiA)
 
---
 
⭐ If you like this project, consider giving it a star!
 
