# Wedding invitation (Next.js)

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
```

## Deploy to Vercel
**Option A - GitHub (easiest)**
1. Create a GitHub repository and upload every file in this folder.
2. On vercel.com choose Add New -> Project, import the repository.
3. Framework is detected as Next.js. Click Deploy.

**Option B - CLI**
```bash
npm i -g vercel
vercel --prod
```

## Change the details
Open `app/page.js` and edit the date, time and venue in the "EDIT THESE DETAILS" block.
The card text is also in `app/page.js`; colors and sizes are in `app/globals.css`.

## Folder structure
```
package.json
.gitignore
app/layout.js
app/page.js
app/globals.css
public/roses/tl.webp  tr.webp  bl.webp  br.webp
```
