# Deepanshu Shukla — Full-Stack Developer Portfolio

A fast, responsive, zero-build developer portfolio built for **Deepanshu Shukla** (B.Tech 3rd Year, Full-Stack Developer) using semantic HTML, modern CSS, and vanilla JavaScript.

## Included Features
- **3D Interactive Effects**: Floating CSS 3D orbital wireframe cube in the Hero + pointer-tracked 3D perspective tilt with dynamic glare on cards (disabled automatically on touch & `prefers-reduced-motion`)
- **On-Device AI Portfolio Assistant (`Deepanshu AI`)**: Interactive chat drawer with quick-prompt chips answering questions about internships, MERN tech stack, Jan Samadhan, GLA University Mathura, recruiter summary, and contact links — works offline with zero API keys
- **Open for Internships Banner**: Dedicated recruiter-ready CTA section with one-click email, LinkedIn, GitHub, live project link, and AI recruiter summary launcher
- Dark & light mode toggle (remembers preference via `localStorage`)
- Interactive hero code window (`profile.ts`, `stack.json`, `status.sh`)
- Filterable Projects section (`All`, `Full-Stack`, `Frontend`, `Backend & API`) with custom SVG previews
- Interactive Case Study modal with keyboard navigation (`Escape` to close)
- Copy-to-clipboard email buttons with toast feedback
- Validated contact form with `mailto:` handoff
- Mobile-responsive navigation drawer and scroll-reveal animations

## Profile Details Configured
- **Name**: Deepanshu Shukla (B.Tech 3rd Year — Full-Stack Developer)
- **University**: GLA University, Mathura
- **Email**: `deepanshushukla60@gmail.com`
- **GitHub**: https://github.com/deepanshushukla-28
- **LinkedIn**: https://www.linkedin.com/in/deepanshu-shukla-a739812a1
- **Featured Live Project**: Jan Samadhan — https://jan-samadhan-seven.vercel.app/

## Customize Remaining Details
1. **Other Projects**: Replace the remaining template cards in `index.html` and `projectDetails` in `script.js` with your other GitHub projects and live links.
2. **Jan Samadhan Direct Repo**: Update the `GitHub` button link on the Jan Samadhan card (`index.html`) and `codeUrl` in `script.js` once you share its exact repository URL.
3. **Resume**: Place your `resume.pdf` in this folder and point the Hero `Resume` link to `./resume.pdf`.

## Run Locally
Double-click `index.html`, or run a quick local server:
```powershell
python -m http.server 5500
```
Then open `http://localhost:5500`.

## Free Deployment
- **Vercel / Netlify**: Drag-and-drop this folder or connect your GitHub repo.
- **GitHub Pages**: Push these files to a repo and enable **Settings → Pages → Deploy from branch (`main`)**.
