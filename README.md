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

## Usage

1. Open `index.html` in a browser.
2. The script runs when the page loads.
3. Check the browser console for HTML validation and SEO validation results.



## Notes

- HTML validation uses `https://validator.w3.org/nu/?out=json`
- SEO validation logs warnings and errors directly in the console
- Update `index.html` metadata and DOM structure to improve validation results

