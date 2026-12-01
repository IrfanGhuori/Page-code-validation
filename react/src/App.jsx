import React, { useEffect } from 'react';

const APP_VERSION = '1.0.0';

function getMetaContent(selector) {
  const meta = document.head.querySelector(selector);
  return meta ? meta.getAttribute('content') || '' : '';
}

async function validateHTML(htmlContent) {
  console.log('Validating HTML content...');
  try {
    const response = await fetch('https://validator.w3.org/nu/?out=json', {
      method: 'POST',
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
      },
      body: htmlContent,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const messages = data.messages || [];

    if (messages.length > 0) {
      console.warn(`HTML Validation found ${messages.length} issues:`);
      messages.forEach((message) => {
        let typePrefix = 'ℹ️ INFO';
        if (message.type === 'error') {
          typePrefix = '❌ ERROR';
        } else if (message.type === 'info' && message.subType === 'warning') {
          typePrefix = '⚠️ WARNING';
        }

        const locationInfo = message.lastLine
          ? `(Line: ${message.lastLine}, Column: ${message.lastColumn})`
          : '';
        console.log(`${typePrefix}: ${message.message} ${locationInfo}`);
      });
    } else {
      console.log('✅ HTML Validation passed with no errors!');
    }

    return messages;
  } catch (error) {
    console.error('❌ Error validating HTML:', error);
    return null;
  }
}

function logSeoResult(status, message, detail = '') {
  const prefix = status === 'PASS' ? '✅' : status === 'WARN' ? '⚠️' : '❌';
  console.log(`${prefix} [SEO ${status}] ${message}${detail ? ` — ${detail}` : ''}`);
}

function validateSeoRules() {
  const results = [];
  const htmlLang = document.documentElement.lang;
  const title = document.title.trim();
  const description = getMetaContent('meta[name="description"]');
  const canonical = document.head.querySelector('link[rel="canonical"]');
  const viewport = document.head.querySelector('meta[name="viewport"]');
  const charset = document.head.querySelector('meta[charset]');
  const robots = getMetaContent('meta[name="robots"]');
  const h1Elements = document.querySelectorAll('h1');
  const images = document.querySelectorAll('img');
  const imagesMissingAlt = Array.from(images).filter(
    (image) => !image.hasAttribute('alt') || !image.getAttribute('alt').trim(),
  );

  if (!htmlLang) {
    results.push({ status: 'WARN', message: 'Missing html lang attribute', detail: 'Add <html lang="en"> or the appropriate language code.' });
  } else {
    results.push({ status: 'PASS', message: `html lang attribute is present (${htmlLang})` });
  }

  if (!title) {
    results.push({ status: 'ERROR', message: 'Missing title element', detail: 'Add a unique and descriptive <title> for the page.' });
  } else if (title.length < 10) {
    results.push({ status: 'WARN', message: 'Title is too short', detail: `Current length is ${title.length} characters.` });
  } else if (title.length > 70) {
    results.push({ status: 'WARN', message: 'Title is too long', detail: `Current length is ${title.length} characters.` });
  } else {
    results.push({ status: 'PASS', message: `Title is good (${title.length} characters)` });
  }

  if (!description) {
    results.push({ status: 'ERROR', message: 'Missing meta description', detail: 'Add <meta name="description" content="..."> to describe the page.' });
  } else if (description.length < 50) {
    results.push({ status: 'WARN', message: 'Meta description is too short', detail: `Current length is ${description.length} characters.` });
  } else if (description.length > 160) {
    results.push({ status: 'WARN', message: 'Meta description is too long', detail: `Current length is ${description.length} characters.` });
  } else {
    results.push({ status: 'PASS', message: `Meta description is good (${description.length} characters)` });
  }

  if (!canonical || !canonical.getAttribute('href')) {
    results.push({ status: 'WARN', message: 'Missing canonical link', detail: 'Add a <link rel="canonical" href="..."> to avoid duplicate content issues.' });
  } else {
    results.push({ status: 'PASS', message: `Canonical link is present (${canonical.getAttribute('href')})` });
  }

  if (!viewport) {
    results.push({ status: 'ERROR', message: 'Missing viewport meta tag', detail: 'Add <meta name="viewport" content="width=device-width, initial-scale=1.0"> for mobile SEO.' });
  } else {
    results.push({ status: 'PASS', message: 'Viewport meta tag is present' });
  }

  if (!charset) {
    results.push({ status: 'ERROR', message: 'Missing charset meta tag', detail: 'Add <meta charset="UTF-8"> in the head.' });
  } else {
    results.push({ status: 'PASS', message: 'Charset meta tag is present' });
  }

  if (!robots) {
    results.push({ status: 'WARN', message: 'Missing robots meta tag', detail: 'Add <meta name="robots" content="index, follow"> if you want the page indexed.' });
  } else {
    results.push({ status: 'PASS', message: `Robots meta tag is present (${robots})` });
  }

  if (h1Elements.length === 0) {
    results.push({ status: 'ERROR', message: 'No <h1> element found', detail: 'Add one main heading to the page.' });
  } else if (h1Elements.length > 1) {
    results.push({ status: 'WARN', message: `Multiple <h1> elements found (${h1Elements.length})`, detail: 'Use a single primary heading for best SEO.' });
  } else {
    results.push({ status: 'PASS', message: '<h1> element count is optimal' });
  }

  if (imagesMissingAlt.length > 0) {
    results.push({ status: 'WARN', message: `${imagesMissingAlt.length} image(s) missing alt text`, detail: 'Provide descriptive alt attributes for accessibility and SEO.' });
  } else {
    results.push({ status: 'PASS', message: 'All images include alt text or no images are present' });
  }

  return results;
}

function runSeoValidation() {
  console.log('Starting SEO validation for the current page...');
  validateSeoRules().forEach((result) =>
    logSeoResult(result.status, result.message, result.detail),
  );
}

export default function App() {
  useEffect(() => {
    let active = true;

    async function runValidation() {
      console.log(
        `Page Code Validation version: ${getMetaContent('meta[name="version"]') || APP_VERSION}`,
      );
      console.log('Starting Auto HTML + SEO Validation for the current page...');
      const fullHtml = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
      await validateHTML(fullHtml);
      if (active) {
        runSeoValidation();
      }
    }

    runValidation();
    return () => {
      active = false;
    };
  }, []);

  return (
    <main>
      <h1>Auto Full Page Code Validation</h1>
    </main>
  );
}
