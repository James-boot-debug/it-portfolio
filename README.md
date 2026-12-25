# Saw Shel Nay Say — IT Portfolio

A responsive, static personal portfolio built with HTML, CSS and vanilla JavaScript. No dependencies, API keys, backend services, build step or paid services are required.

## Run on Windows

1. Extract the ZIP.
2. Open the folder containing index.html in VS Code.
3. Double-click index.html to preview it, or use a local static web server (for example, from PowerShell in this folder):

   ```powershell
   python -m http.server 8000
   ```

4. Visit http://localhost:8000 in your browser. Stop the server with Ctrl+C.

## Deploy on Vercel using GitHub

1. Create a new GitHub repository (e.g. it-portfolio). Make sure the files in this folder, including index.html, are at the root of the repository.
2. In a PowerShell terminal opened inside the extracted portfolio folder:

   ```powershell
   git init
   git add .
   git commit -m "Create personal IT portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/it-portfolio.git
   git push -u origin main
   ```

   Replace YOUR_USERNAME with your actual GitHub username. If using an existing repository, clone it and copy these files into it rather than blindly overwriting existing content.

3. Sign in to Vercel, create a new project and import the GitHub repository.
4. Use the **Other** framework preset. Keep the root directory at the repository root and enable the Build Command override and leave its value empty. Leave the install command and output directory at their defaults (Vercel serves the project root when no public folder exists).
5. Deploy, then open the generated URL. Additional Git pushes deploy updates automatically if the Git integration is configured.

## Before publishing

- Confirm your LinkedIn and GitHub links. These are taken from the resume PDF supplied with the conversation; the resume content itself uses the newer user revisions.
- Confirm the occasional volunteer start date (August 2022 in the latest revision, versus August 2020 in the older PDF).
- Confirm the February 2028 expected graduation date and January 2027 internship availability.
- The public site and printable online resume omit the phone number intentionally. Add it only if you are comfortable with it being publicly visible.
- Project illustrations are conceptual graphics, not actual screenshots. Replace them with your own screenshots if you want to demonstrate actual implementation.
- The helpdesk project explicitly describes the use of AI assistance. No unverified project repository links are included.
- The reservation project is described as one module of the existing university library website.
- Add your final PDF resume later if desired; the included resume.html has a Print / Save PDF button and print styling.

## Customize

- index.html: all main portfolio text, sections, and contact links.
- resume.html: printable resume, synchronized to the latest content in the conversation.
- assets/styles.css: colors, typography, responsiveness and component styles.
- assets/resume.css: printable resume layout.
- assets/site.js: mobile menu, active navigation, copy-email action and print button.
- assets/favicon.svg: monogram.
- vercel.json: clean URLs for static deployment.
