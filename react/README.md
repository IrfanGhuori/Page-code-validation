# Page Code Validation (React)

A React and Vite app that checks the current page's HTML with the W3C Nu HTML
Checker and reports common SEO and accessibility issues in the browser console.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite, then open the browser developer console to
see the HTML and SEO validation results.

## Publish to npm

The package is configured to build before publishing. From this directory, sign
in to npm and publish the package:

```sh
npm login
npm publish
```

The package name `page-code-validation-react` must be available on npm. If it is
already taken, choose an available name in `package.json` before publishing.

## Checks performed

- HTML document validation through `https://validator.w3.org/nu/?out=json`
- SEO checks for the document language, title, description, canonical URL,
  viewport, charset, robots directive, heading structure, and image alt text

The HTML checker sends the current page markup to the W3C Nu service. SEO results
are logged locally in the browser console.
