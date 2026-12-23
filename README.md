Live: https://photo-editor-bd6.pages.dev

<div align="center">
<img width="1200" height="475" alt="GHBanner" src="[https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0cw4fDi52yLPC2wrieWHTtQeE6jvW7x9qPY6IV65NIyZSDesRQCk6arlSexFR9XuWLfA&usqp=CAU)" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.


## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Run the app:
   `npm run dev`
3. For AI editing/analysis, paste your own Gemini API key into the
   "Gemini API key" field in the UI. No key is read from the environment
   or baked into the build; the key is kept only in your browser session.
   Uploading and previewing photos works without a key.

## Deploy

`npm run build` (no environment variables needed), then deploy the
`dist/` folder to any static host (e.g. Vercel).
