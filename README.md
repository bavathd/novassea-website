# Novassea website

React + Vite site for Novassea patient-specific implants.

## Run

```bash
npm install
npm run dev       # local dev server with hot reload
npm run build     # production build into dist/
npm run preview   # serve the built dist/ locally
```

Deploy by uploading the contents of `dist/` to any static host. Asset paths are relative, so it also works from a subfolder.

## Where things live

- `src/components/`: one component per page section (Hero, Subperiosteal, Implants, Process, …)
- `src/data/implants.js`: the implant catalogue (names, specs, materials, images, case-type tags). Add or edit implants here; the implants explorer, materials filter and enquiry form all read from it.
- `src/styles.css`: all styling
- `src/lib.js`: contact details, nav links and the `img()` helper
- `public/img/`: images, served as-is
- `source-images/`: original photos and the old single-file site, kept for reference (not deployed)
