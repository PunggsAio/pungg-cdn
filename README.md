<div align="center"><img width="100%" src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=800&size=38&pause=1000&color=A855F7&center=true&vCenter=true&width=800&height=100&lines=PUNGGS+CDN;UPLOAD.+STORE.+DELIVER.;YOUR+FILES.+YOUR+INFRASTRUCTURE." />PUNGGS CDN

A Modern File Uploader & Content Delivery Platform

Upload files. Store them on GitHub. Deliver them through permanent CDN links.

<br/><img src="https://img.shields.io/badge/STATUS-ACTIVE-9333EA?style=for-the-badge" />
<img src="https://img.shields.io/badge/DEPLOY-VERCEL-000000?style=for-the-badge&logo=vercel&logoColor=white" />
<img src="https://img.shields.io/badge/STORAGE-GITHUB-181717?style=for-the-badge&logo=github&logoColor=white" /></div>---

01 / OVERVIEW

Punggs CDN is a web-based file uploader and content delivery platform built with a modern interface and GitHub-backed storage.

The platform allows users to upload files, manage stored content, and access files through direct CDN URLs.

Designed for simplicity, flexibility, and easy deployment.

02 / TECHNOLOGIES

<div align="center"><img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
<img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
<img src="https://img.shields.io/badge/Node.js-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white" />
<img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" />
<img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" />
<img src="https://img.shields.io/badge/JSON-000000?style=for-the-badge&logo=json&logoColor=white" /></div>03 / FEATURES

Feature| Description
File Upload| Upload images, videos, audio, documents, JSON, and ZIP
Permanent Links| Access files using "/f/:name"
Upload API| Upload files programmatically
Admin Dashboard| Manage website configuration and files
Theme Presets| 17 ready-to-use themes
UI Styles| 6 interface styles
Custom Logo| Upload a logo or use an image URL
Custom CSS| Customize the website appearance
File Management| View and delete stored files
Documentation| API documentation at "/docs"

04 / PLATFORM STRUCTURE

             PUNGGS CDN
                  |
       +----------+----------+
       |                     |
   WEB UPLOADER          ADMIN PANEL
       |                     |
       +----------+----------+
                  |
              VERCEL
                  |
             API ROUTES
                  |
             GITHUB API
                  |
             DATA REPOSITORY
                  |
             FILE STORAGE
                  |
             CDN DELIVERY

05 / QUICK DEPLOYMENT

Requirements

- GitHub account
- Vercel account
- GitHub Fine-grained Personal Access Token

Step 1 — Create Storage Repository

Create a separate private GitHub repository for storing uploaded files.

Example:

punggs-cdn-data

Initialize it with a README file.

Step 2 — Generate GitHub Token

1. Open GitHub Settings.
2. Go to Developer Settings.
3. Select Personal Access Tokens.
4. Create a Fine-grained Token.
5. Select your storage repository.
6. Enable "Contents: Read and write".
7. Generate and copy the token.

Keep your token private.

Step 3 — Deploy to Vercel

1. Push the Punggs CDN source code to GitHub.
2. Open Vercel.
3. Import your project repository.
4. Select the Framework Preset: Other.
5. Configure the environment variables.
6. Deploy your project.

Step 4 — Environment Variables

Configure these variables in Vercel:

Variable| Description
"GH_TOKEN"| GitHub access token
"GH_REPO"| Storage repository
"GH_BRANCH"| Storage branch, optional
"ADMIN_PASSWORD"| Admin dashboard password
"SESSION_SECRET"| Session secret
"UPLOAD_API_KEY"| Upload API authentication key

After deployment, open:

https://your-domain.vercel.app/admin

06 / API DOCUMENTATION

API documentation is available at:

https://your-domain.vercel.app/docs

Main API routes:

Endpoint| Function
"/api/upload"| File upload
"/api/file"| File delivery
"/api/files"| File management
"/api/config"| Website configuration
"/api/login"| Admin authentication

CDN File URL

Uploaded files are delivered through:

https://your-domain.vercel.app/f/filename

Check "/docs" for the exact request format, authentication requirements, and response structure.

07 / ADMIN DASHBOARD

The admin dashboard provides controls for managing the platform.

- Website name and branding
- Logo configuration
- Theme presets
- Interface styles
- Custom CSS
- Contact information
- Uploaded file management

Dashboard URL:

/admin

08 / PROJECT STRUCTURE

punggs-cdn/
|
+-- api/
|   +-- _lib/
|   +-- upload.js
|   +-- file.js
|   +-- files.js
|   +-- config.js
|   +-- login.js
|
+-- public/
|   +-- assets/
|   +-- index.html
|   +-- admin.html
|   +-- docs.html
|
+-- vercel.json
+-- package.json
+-- README.md

09 / STORAGE LIMITATIONS

Configuration| Limit
Maximum file size| 100 MB
Chunk size| 3 MB
Chunking| Automatic for files above 3 MB
Storage provider| GitHub
Deployment platform| Vercel

Important notes:

- Large files are split into chunks before being stored.
- A 100 MB file can require approximately 34 GitHub commits.
- GitHub has API rate limits and repository size considerations.
- Use a separate storage repository to avoid unnecessary application redeployments.
- Remove unused files from the admin dashboard to manage storage.
- File delivery uses security headers such as CSP sandbox and "nosniff".

10 / LOCAL DEVELOPMENT

Install Vercel CLI:

npm install -g vercel

Install project dependencies:

npm install

Start local development:

vercel dev

11 / CONTACT & SUPPORT

Project: Punggs CDN
Developer: Punggs

- WhatsApp: https://wa.me/6282125774233
- Telegram: https://t.me/CsPunggs
- GitHub: https://github.com/PunggsAio

---

<div align="center">PUNGGS CDN

UPLOAD / STORE / DELIVER

Built for a simpler way to manage files.

<sub>© Punggs CDN. All rights reserved.</sub>

</div>
