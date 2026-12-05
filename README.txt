HOW TO RUN (VS Code)
1. Open this folder in VS Code.
2. Install the "Live Server" extension, right-click index.html, and choose "Open with Live Server".
   You can also open index.html directly in a modern browser.

This is a static HTML, CSS, and JavaScript site. It has no package.json, so npm install
and npm run dev are not required or available for this project as currently structured.

EDIT YOUR INFORMATION
- Open data.js to update your name, email, GitHub/LinkedIn/Facebook links, tagline, roles, About
  text, personal information, skills, projects, certificates, and achievements.
- Add skills under the appropriate group using { n, l }; describe experience with honest words,
  never percentages.
- To add a project, copy an object in "projects" and edit name, status, tags, desc, role, github,
  and demo. Leave unknown fields empty rather than guessing.
- To add a certificate, copy an object in "certificates" with title, issuer, date, and link.
  Add an image path only when you have a real certificate image.
- Add achievements to "achievements" using title, detail, and date. Empty certificates or
  achievements arrays automatically hide their section and navigation link.
- Replace assets/profile.jpg with a square image under 300 KB to change your photo. It is used in
  the navbar, Hero, and About;
  if it cannot load, your initials appear in the navbar.
- Update colors and responsive styles in style.css.

No separate personal information or project claims are added unless they are confirmed.
