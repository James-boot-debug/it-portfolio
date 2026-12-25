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


