# Divyanshu’s portfolio

A local copy of the [published portfolio](https://goal-delay-818645.framer.app/) for design iterations. The five pages use HTML, CSS, and JavaScript. Images, fonts, and the portfolio’s motion assets are served locally. External links and the Dunzo YouTube embed use their original destinations.

## Run locally

```sh
npm ci
npm run dev
```

Vite prints the local URL and reloads the preview as you edit. `npm run build` builds the five pages into `dist/client`.

## Publish changes

Push to `main` to deploy through GitHub Actions. The workflow sets the URL base from GitHub Pages so navigation and media work under the repository path or a custom domain.

## Make an edit

| Change | Files |
| --- | --- |
| Homepage copy and sections | `index.html` |
| Homepage spacing, portrait, and project cards | `src/styles/home.css` |
| Shared navigation | `src/components/navigation.html` and `src/styles/navigation.css` |
| Eye Candy, About, Bantr, and Dunzo | Each route’s `index.html` and its matching stylesheet in `src/styles/` |
| Entrance, hover, and scroll effects | `src/styles/interactions.css` and `src/main.js` |
| Images, typefaces, videos, and animation files | `public/assets/` |

The baseline uses the published site’s fixed desktop layout and viewport settings. At narrow desktop-browser widths, the layout clips in the same places as the source. `design-qa.md` records the comparison and the remaining differences.
