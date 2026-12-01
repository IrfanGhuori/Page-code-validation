# Page Code Validation

A small browser-based project for validating HTML structure and basic SEO elements automatically.

## What it does

- Sends the current page HTML to the W3C Nu HTML Checker API for HTML validation
- Checks the page DOM for SEO best practices such as:
  - `html lang`
  - `<title>` length and presence
  - `meta description`
  - `link rel="canonical"`
  - `meta viewport`
  - `meta charset`
  - `meta robots`
  - a single `h1`
  - image `alt` text

## Files

- `index.html` – sample page with starter SEO metadata
- `src/index.js` – validation script that runs automatically on page load
- `react/` – standalone React/Vite version of the same validator

## Usage

1. Open `index.html` in a browser.
2. Follow the Quick tutorial on the page to open the browser developer tools.
3. Check the Console tab for HTML validation and SEO validation results.
4. Edit the page's metadata or content and reload to validate the changes.

## React version

1. Change into the `react` folder and run `npm install`.
2. Run `npm run dev` and open the local URL shown by Vite.
3. Check the browser console for HTML validation and SEO validation results.

## Publish the React package to npm

The React app has a publishable npm manifest in `react/package.json`. From the
`react` folder, sign in with `npm login` and run `npm publish`. The publish
script builds the app first. The package name `page-code-validation-react` must
be available on npm; change the name in `react/package.json` if it is already
taken. See [`react/README.md`](react/README.md) for package details.

## Notes

- HTML validation uses `https://validator.w3.org/nu/?out=json`
- SEO validation logs warnings and errors directly in the console
- Update `index.html` metadata and DOM structure to improve validation results

