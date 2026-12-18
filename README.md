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

`npm i page-code-validation`
1. Change into the `react` folder and run `npm install`.
2. Run `npm run dev` and open the local URL shown by Vite.
3. Check the browser console for HTML validation and SEO validation results.

## Publish this project to npm

The repository root has an npm manifest in `package.json` that publishes the
standalone validator and React app. Install the React app dependencies, sign in
to npm, and publish from the repository root:

```sh
npm install --prefix react
npm login
npm publish
```

The publish script builds the React app first. The package name
`page-code-validation` must be available on npm; change the `name` in
`package.json` if it is already taken. The React app can also be published
separately from `react/`; see [`react/README.md`](react/README.md).

## Notes

- HTML validation uses `https://validator.w3.org/nu/?out=json`
- SEO validation logs warnings and errors directly in the console
- Update `index.html` metadata and DOM structure to improve validation results
-
-
<a href="https://www.buymeacoffee.com/irfanghuori" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" style="height: 60px !important;width: 217px !important;" ></a>
