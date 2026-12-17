<div align="center"><a href="https://github.com/PunggsAio/punggs-cdn">
<img width="100%" src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=800&size=48&pause=1200&color=A855F7&center=true&vCenter=true&width=900&height=120&lines=PUNGGS+CDN;UPLOAD.+STORE.+DELIVER.;YOUR+FILES.+YOUR+INFRASTRUCTURE." />
</a>PUNGGS CDN

A MODERN FILE UPLOADER & CONTENT DELIVERY PLATFORM

A centralized platform to upload, store, manage, and deliver files through permanent CDN links.

<br/><img src="https://img.shields.io/badge/PLATFORM-VERCEL-000000?style=for-the-badge&logo=vercel&logoColor=white"/>
<img src="https://img.shields.io/badge/STORAGE-GITHUB-181717?style=for-the-badge&logo=github&logoColor=white"/>
<img src="https://img.shields.io/badge/INTERFACE-CUSTOMIZABLE-9333EA?style=for-the-badge"/>
<img src="https://img.shields.io/badge/PROJECT-PUNGGS_CDN-A855F7?style=for-the-badge"/></div>---

01 — OVERVIEW

<table>
<tr>
<td>ABOUT PUNGGS CDN

Punggs CDN is a web-based file uploader and content delivery platform built with a modern interface and GitHub-backed storage.

The platform provides a centralized environment where users can upload different types of files, organize stored content, manage website configuration, and access files through direct CDN URLs.

Built to provide a simple deployment process, flexible customization, and API integration for external applications.

CORE PURPOSE

- Simplify file uploading and storage.
- Generate direct links for uploaded files.
- Provide centralized file management.
- Support programmatic uploads through an API.
- Allow website customization through an admin dashboard.

</td>
</tr>
</table>02 — TECHNOLOGIES

<div align="center"><table>
<tr>
<td align="center" width="33%"><img src="https://skillicons.dev/icons?i=html" width="48"/>HTML5

</td>
<td align="center" width="33%"><img src="https://skillicons.dev/icons?i=css" width="48"/>CSS3

</td>
<td align="center" width="33%"><img src="https://skillicons.dev/icons?i=js" width="48"/>JavaScript

</td>
</tr>
<tr>
<td align="center"><img src="https://skillicons.dev/icons?i=nodejs" width="48"/>Node.js

</td>
<td align="center"><img src="https://skillicons.dev/icons?i=github" width="48"/>GitHub

</td>
<td align="center"><img src="https://skillicons.dev/icons?i=vercel" width="48"/>Vercel

</td>
</tr>
</table></div>03 — FEATURES

<table>
<tr>
<td width="50%" valign="top">01. FILE UPLOADER

Upload multiple types of content through the web interface, including images, videos, audio, documents, JSON files, and ZIP archives.

</td>
<td width="50%" valign="top">02. PERMANENT CDN LINKS

Access uploaded files through direct URLs using the "/f/:name" route, making it easier to integrate hosted content into other applications.

</td>
</tr>
<tr>
<td width="50%" valign="top">03. UPLOAD API

Upload files programmatically through the API. This allows supported external applications, scripts, and services to integrate with Punggs CDN.

</td>
<td width="50%" valign="top">04. ADMIN DASHBOARD

Manage website settings, branding, contact information, themes, layouts, custom CSS, and uploaded files from a centralized dashboard.

</td>
</tr>
<tr>
<td width="50%" valign="top">05. THEME PRESETS

Choose from 17 available theme presets to customize the visual appearance of the website without manually rebuilding the interface.

</td>
<td width="50%" valign="top">06. UI STYLES

Choose between 6 different interface styles to adjust the overall presentation and layout of the uploader.

</td>
</tr>
<tr>
<td width="50%" valign="top">07. CUSTOM LOGO

Upload a custom logo image or configure the logo using an external image URL to establish your own website identity.

</td>
<td width="50%" valign="top">08. CUSTOM CSS

Customize the website appearance using custom CSS to adjust visual elements and create a more personalized interface.

</td>
</tr>
<tr>
<td width="50%" valign="top">09. FILE MANAGEMENT

View stored files and remove unwanted content through the administration interface.

</td>
<td width="50%" valign="top">10. API DOCUMENTATION

Access the API documentation directly from "/docs" to understand the available endpoints and integration requirements.

</td>
</tr>
</table>04 — PLATFORM ARCHITECTURE

<table>
<tr>
<td align="center">SYSTEM OVERVIEW

flowchart TD
    A["PUNGGS CDN"] --> B["WEB UPLOADER"]
    A --> C["ADMIN DASHBOARD"]
    B --> D["VERCEL API"]
    C --> D
    D --> E["GITHUB API"]
    E --> F["DATA REPOSITORY"]
    F --> G["FILE STORAGE"]
    G --> H["CDN DELIVERY"]

</td>
</tr>
<tr>
<td>HOW IT WORKS

The web uploader and admin dashboard communicate with the API hosted on Vercel. The API interacts with GitHub to store and retrieve file data from a separate repository. Uploaded content is then delivered through the CDN file route.

</td>
</tr>
</table>05 — QUICK DEPLOYMENT

<table>
<tr>
<td>REQUIREMENTS

Before deploying Punggs CDN, prepare the following:

- A GitHub account to host the source code and storage repository.
- A Vercel account to deploy the application.
- A GitHub Fine-grained Personal Access Token with the required repository permissions.

</td>
</tr>
</table>STEP 01 — CREATE STORAGE REPOSITORY

<table>
<tr>
<td>Create a separate private GitHub repository dedicated to storing uploaded files.

Example repository name:

"punggs-cdn-data"

Initialize the repository with a README file.

Using a separate storage repository helps prevent file uploads from triggering unnecessary application redeployments.

</td>
</tr>
</table>STEP 02 — GENERATE GITHUB TOKEN

<table>
<tr>
<td>1. Open GitHub Settings.
2. Navigate to Developer Settings.
3. Select Personal Access Tokens.
4. Create a Fine-grained Token.
5. Select your storage repository.
6. Enable "Contents: Read and write".
7. Generate the token and copy it securely.

IMPORTANT: Never publish your GitHub token in frontend code or public repositories.

</td>
</tr>
</table>STEP 03 — DEPLOY TO VERCEL

<table>
<tr>
<td>1. Push the Punggs CDN source code to your GitHub repository.
2. Open your Vercel dashboard.
3. Import the project repository.
4. Select "Other" as the Framework Preset.
5. Configure the required environment variables.
6. Start the deployment process.
7. Open your deployed website after the deployment completes.

</td>
</tr>
</table>STEP 04 — ENVIRONMENT VARIABLES

<table>
<tr>
<th>VARIABLE</th>
<th>DESCRIPTION</th>
</tr>
<tr>
<td><code>GH_TOKEN</code></td>
<td>GitHub access token used by the backend.</td>
</tr>
<tr>
<td><code>GH_REPO</code></td>
<td>Repository used for file storage.</td>
</tr>
<tr>
<td><code>GH_BRANCH</code></td>
<td>Storage branch configuration (optional).</td>
</tr>
<tr>
<td><code>ADMIN_PASSWORD</code></td>
<td>Password used to access the admin dashboard.</td>
</tr>
<tr>
<td><code>SESSION_SECRET</code></td>
<td>Secret used for session configuration.</td>
</tr>
<tr>
<td><code>UPLOAD_API_KEY</code></td>
<td>API key used for upload authentication.</td>
</tr>
</table>ADMIN DASHBOARD

After deployment, access your administration panel:

"https://your-domain.vercel.app/admin"

06 — API DOCUMENTATION

<table>
<tr>
<td>API OVERVIEW

Punggs CDN provides API endpoints for file uploads, file delivery, file management, website configuration, and admin authentication.

The documentation page is available at:

"https://your-domain.vercel.app/docs"

Use the documentation to check the exact request parameters, authentication requirements, and response formats.

</td>
</tr>
</table>AVAILABLE ENDPOINTS

<table>
<tr>
<td width="50%" valign="top">UPLOAD API

"/api/upload"

Handles file upload requests.

</td>
<td width="50%" valign="top">FILE API

"/api/file"

Handles file delivery requests.

</td>
</tr>
<tr>
<td width="50%" valign="top">FILES API

"/api/files"

Provides file management functionality.

</td>
<td width="50%" valign="top">CONFIG API

"/api/config"

Handles website configuration.

</td>
</tr>
<tr>
<td width="50%" valign="top">LOGIN API

"/api/login"

Handles admin authentication.

</td>
<td width="50%" valign="top">DOCUMENTATION

"/docs"

Provides API usage documentation.

</td>
</tr>
</table>CDN FILE DELIVERY

<table>
<tr>
<td>Uploaded files are accessed using the following URL pattern:

https://your-domain.vercel.app/f/filename

The "/f/:name" route is configured to deliver stored files through the application's file endpoint.

</td>
</tr>
</table>07 — ADMIN DASHBOARD

<table>
<tr>
<td width="50%" valign="top">WEBSITE BRANDING

Configure the website name, logo image, logo URL, and contact information to establish the identity of your CDN platform.

</td>
<td width="50%" valign="top">THEME CUSTOMIZATION

Select from 17 theme presets and 6 UI styles to change the website's appearance and presentation.

</td>
</tr>
<tr>
<td width="50%" valign="top">CUSTOM CSS & LAYOUT

Customize the visual appearance and layout using the available dashboard configuration.

</td>
<td width="50%" valign="top">FILE MANAGEMENT

View stored content and delete files that are no longer required from your storage repository.

</td>
</tr>
</table>DASHBOARD ACCESS

"/admin"

08 — PROJECT STRUCTURE

<table>
<tr>
<td>SOURCE CODE ORGANIZATION

punggs-cdn/
│
├── api/
│   ├── _lib/
│   ├── upload.js
│   ├── file.js
│   ├── files.js
│   ├── config.js
│   └── login.js
│
├── public/
│   ├── assets/
│   ├── index.html
│   ├── admin.html
│   └── docs.html
│
├── vercel.json
├── package.json
└── README.md

</td>
</tr>
<tr>
<td>API DIRECTORY

Contains the serverless API endpoints and shared backend utilities.

PUBLIC DIRECTORY

Contains the website interface, admin dashboard, documentation, and static assets.

VERCEL CONFIGURATION

Defines application routing and the file delivery rewrite configuration.

</td>
</tr>
</table>09 — STORAGE LIMITATIONS

<table>
<tr>
<td align="center" width="50%">100 MB

Maximum file size

</td>
<td align="center" width="50%">3 MB

Chunk size

</td>
</tr>
<tr>
<td align="center">AUTOMATIC

Chunking for files above 3 MB

</td>
<td align="center">GITHUB

Storage provider

</td>
</tr>
</table>STORAGE INFORMATION

<table>
<tr>
<td>Files larger than 3 MB are automatically split into smaller chunks before being stored in GitHub. When requested, the application reassembles the stored parts for file delivery.

A file of approximately 100 MB may require around 34 GitHub commits.

IMPORTANT CONSIDERATIONS

- GitHub API rate limits apply to storage operations.
- Repository size can increase as more files are uploaded.
- A separate storage repository helps avoid unnecessary Vercel redeployments.
- Unused files should be removed through the admin dashboard.
- File delivery uses security headers including CSP sandbox and "nosniff".

</td>
</tr>
</table>10 — LOCAL DEVELOPMENT

<table>
<tr>
<td>INSTALL VERCEL CLI

npm install -g vercel

INSTALL DEPENDENCIES

npm install

START LOCAL SERVER

vercel dev

The local development environment uses Vercel CLI to run the application and its serverless functions.

</td>
</tr>
</table>11 — CONTACT & SUPPORT

<table>
<tr>
<td align="center" width="50%">WHATSAPP

Contact the project support team.

"OPEN WHATSAPP" (https://wa.me/6282125774233)

</td>
<td align="center" width="50%">TELEGRAM

Get in touch through Telegram.

"OPEN TELEGRAM" (https://t.me/CsPunggs)

</td>
</tr>
<tr>
<td align="center" colspan="2">GITHUB ORGANIZATION

Explore the project and other repositories.

"VISIT PUNGGS AIO" (https://github.com/PunggsAio)

</td>
</tr>
</table>---

<div align="center"><img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=800&size=25&pause=1500&color=A855F7&center=true&vCenter=true&width=650&height=60&lines=PUNGGS+CDN;BUILT+FOR+DIGITAL+INFRASTRUCTURE." />UPLOAD. STORE. DELIVER.

A platform built to manage and deliver files through a unified infrastructure.

"DESIGNED BY PUNGGS" · "POWERED BY GITHUB" · "DEPLOYED ON VERCEL"

</div>
