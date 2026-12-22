# Ajai Kannan M — Portfolio with owner editor

Open the folder in VS Code. The web folder contains the page, scripts, styles and downloadable resume. The server handles owner checks, saved entries and uploads.

## Build and test

With Node.js 24, run these commands from the extracted folder.

```
node build.mjs
node test.mjs
```

No package installation is required. The tests use temporary storage and simulated identities.

## Share the portfolio

Anyone with the [public portfolio link](https://ajai-kannan-dev-24.stellarmirth32.chatgpt.site/) can view it and download the resume without an account or sign-in.

## Edit the live portfolio

Use the [owner sign-in link](https://ajai-kannan-dev-24.stellarmirth32.chatgpt.site/signin-with-chatgpt?return_to=%2F), sign in to ChatGPT with `ajai72455@gmail.com`, and choose **Edit portfolio**. Select Projects, Certificates or Skills. Save your changes there. Upload JPG, PNG or WebP images or PDF certificates up to 5 MB each.

Opening web/index.html directly only previews the original content. The editor needs the hosted Sites identity service and the BUCKET storage binding. The server trusts identity headers supplied by Sites. Do not expose it directly on a host that accepts those headers from visitors.

This archive includes source code and the original resume. It excludes hosted records, later uploads, credentials and Git history. Keep the archive private because the resume contains personal contact information.
