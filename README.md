# إقرى مليح — static site + Gemini on Vercel
Files: index.html, style.css, data.js, script.js, static/, api/generate.js, package.json, vercel.json
Browser -> POST /api/generate {prompt} -> api/generate.js (@google/genai, key from GEMINI_API_KEY) -> Gemini.
Vercel: Settings > Environment Variables > add GEMINI_API_KEY (and optionally GEMINI_MODEL), then REDEPLOY.
Local test with the function: npm install, then `npx vercel dev`. Fonts: put AH-Moharram-Bold.ttf in fonts/.
