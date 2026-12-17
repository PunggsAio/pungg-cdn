FEATURES

<table>
<tr>
<td width="50%" valign="top"><h3>01. FILE UPLOAD</h3>Upload images, videos, audio, documents, JSON, and ZIP files.

</td>
<td width="50%" valign="top"><h3>02. PERMANENT CDN</h3>Generate direct file links for accessing uploaded content.

</td>
</tr>
<tr>
<td width="50%" valign="top"><h3>03. API INTEGRATION</h3>Upload files programmatically through the upload API.

</td>
<td width="50%" valign="top"><h3>04. ADMIN DASHBOARD</h3>Manage website settings, themes, branding, and files.

</td>
</tr>
<tr>
<td width="50%" valign="top"><h3>05. CUSTOM THEMES</h3>17 theme presets and 6 different interface styles.

</td>
<td width="50%" valign="top"><h3>06. CUSTOM DESIGN</h3>Configure logos, layouts, and custom CSS.

</td>
</tr>
</table>PLATFORM ARCHITECTURE

flowchart TD
    A["PUNGGS CDN"] --> B["WEB UPLOADER"]
    A --> C["ADMIN DASHBOARD"]
    B --> D["VERCEL API"]
    C --> D
    D --> E["GITHUB API"]
    E --> F["DATA REPOSITORY"]
    F --> G["CDN DELIVERY"]

QUICK DEPLOYMENT

<table>
<tr>
<td valign="top"><h3>01 — STORAGE</h3>Create a separate private GitHub repository for file storage.

</td>
<td valign="top"><h3>02 — TOKEN</h3>Generate a Fine-grained token with Contents Read and Write permissions.

</td>
</tr>
<tr>
<td valign="top"><h3>03 — VERCEL</h3>Import your source repository and configure environment variables.

</td>
<td valign="top"><h3>04 — LAUNCH</h3>Deploy the project and open the "/admin" dashboard.

</td>
</tr>
</table>PROJECT IDENTITY

<table>
<tr>
<td align="center">PUNGGS CDN

FILE INFRASTRUCTURE. REDEFINED.

DESIGNED BY PUNGGS

POWERED BY GITHUB · DEPLOYED ON VERCEL

</td>
</tr>
</table>
