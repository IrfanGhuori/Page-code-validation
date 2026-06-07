const APP_VERSION = '1.0.0';

function getAppVersion() {
    return getMetaContent('meta[name="version"]') || APP_VERSION;
}

/**
 * Validates HTML content using the W3C Nu HTML Checker API.
 * 
 * @param {string} htmlContent - The HTML string to validate.
 * @returns {Promise<Array>} - A promise that resolves to an array of validation messages.
 */
async function validateHTML(htmlContent) {
    console.log("Validating HTML content...");
    try {
        const response = await fetch('https://validator.w3.org/nu/?out=json', {
            method: 'POST',
            headers: {
                // The validator requires the Content-Type to be text/html
                'Content-Type': 'text/html; charset=utf-8'
            },
            body: htmlContent
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.messages && data.messages.length > 0) {
            console.warn(`HTML Validation found ${data.messages.length} issues:`);
            data.messages.forEach(msg => {
                let typePrefix = 'ℹ️ INFO';
                if (msg.type === 'error') {
                    typePrefix = '❌ ERROR';
                } else if (msg.type === 'info' && msg.subType === 'warning') {
                    typePrefix = '⚠️ WARNING';
                }
                
                const locationInfo = msg.lastLine ? `(Line: ${msg.lastLine}, Column: ${msg.lastColumn})` : '';
                console.log(`${typePrefix}: ${msg.message} ${locationInfo}`);
            });
        } else {
            console.log('✅ HTML Validation passed with no errors!');
        }
        
        return data.messages;
    } catch (error) {
        console.error('❌ Error validating HTML:', error);
        return null;
    }
}

/**
 * Logs an SEO validation result to the console.
 *
 * @param {string} status - 'PASS', 'WARN', or 'ERROR'.
 * @param {string} message - The summary message.
 * @param {string} [detail] - Optional extra detail.
 */
function logSeoResult(status, message, detail = '') {
    const prefix = status === 'PASS' ? '✅' : status === 'WARN' ? '⚠️' : '❌';
    console.log(`${prefix} [SEO ${status}] ${message}${detail ? ` — ${detail}` : ''}`);
}

function getMetaContent(selector) {
    const meta = document.head.querySelector(selector);
    return meta ? meta.getAttribute('content') || '' : '';
}

function validateSeoRules() {
    const results = [];

    const htmlLang = document.documentElement.lang;
    if (!htmlLang) {
        results.push({ status: 'WARN', message: 'Missing html lang attribute', detail: 'Add <html lang="en"> or the appropriate language code.' });
    } else {
        results.push({ status: 'PASS', message: `html lang attribute is present (${htmlLang})` });
    }

    const title = document.title?.trim();
    if (!title) {
        results.push({ status: 'ERROR', message: 'Missing title element', detail: 'Add a unique and descriptive <title> for the page.' });
    } else if (title.length < 10) {
        results.push({ status: 'WARN', message: 'Title is too short', detail: `Current length is ${title.length} characters.` });
    } else if (title.length > 70) {
        results.push({ status: 'WARN', message: 'Title is too long', detail: `Current length is ${title.length} characters.` });
    } else {
        results.push({ status: 'PASS', message: `Title is good (${title.length} characters)` });
    }

    const description = getMetaContent('meta[name="description"]');
    if (!description) {
        results.push({ status: 'ERROR', message: 'Missing meta description', detail: 'Add <meta name="description" content="..."> to describe the page.' });
    } else if (description.length < 50) {
        results.push({ status: 'WARN', message: 'Meta description is too short', detail: `Current length is ${description.length} characters.` });
    } else if (description.length > 160) {
        results.push({ status: 'WARN', message: 'Meta description is too long', detail: `Current length is ${description.length} characters.` });
    } else {
        results.push({ status: 'PASS', message: `Meta description is good (${description.length} characters)` });
    }

    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical || !canonical.getAttribute('href')) {
        results.push({ status: 'WARN', message: 'Missing canonical link', detail: 'Add a <link rel="canonical" href="..."> to avoid duplicate content issues.' });
    } else {
        results.push({ status: 'PASS', message: `Canonical link is present (${canonical.getAttribute('href')})` });
    }

    const viewport = document.head.querySelector('meta[name="viewport"]');
    if (!viewport) {
        results.push({ status: 'ERROR', message: 'Missing viewport meta tag', detail: 'Add <meta name="viewport" content="width=device-width, initial-scale=1.0"> for mobile SEO.' });
    } else {
        results.push({ status: 'PASS', message: 'Viewport meta tag is present' });
    }

    const charset = document.head.querySelector('meta[charset]');
    if (!charset) {
        results.push({ status: 'ERROR', message: 'Missing charset meta tag', detail: 'Add <meta charset="UTF-8"> in the head.' });
    } else {
        results.push({ status: 'PASS', message: 'Charset meta tag is present' });
    }

    const robots = getMetaContent('meta[name="robots"]');
    if (!robots) {
        results.push({ status: 'WARN', message: 'Missing robots meta tag', detail: 'Add <meta name="robots" content="index, follow"> if you want the page indexed.' });
    } else {
        results.push({ status: 'PASS', message: `Robots meta tag is present (${robots})` });
    }

    const h1Elements = document.querySelectorAll('h1');
    if (h1Elements.length === 0) {
        results.push({ status: 'ERROR', message: 'No <h1> element found', detail: 'Add one main heading to the page.' });
    } else if (h1Elements.length > 1) {
        results.push({ status: 'WARN', message: `Multiple <h1> elements found (${h1Elements.length})`, detail: 'Use a single primary heading for best SEO.' });
    } else {
        results.push({ status: 'PASS', message: '<h1> element count is optimal' });
    }

    const images = document.querySelectorAll('img');
    const imagesMissingAlt = Array.from(images).filter(img => !img.hasAttribute('alt') || !img.getAttribute('alt').trim());
    if (imagesMissingAlt.length > 0) {
        results.push({ status: 'WARN', message: `${imagesMissingAlt.length} image(s) missing alt text`, detail: 'Provide descriptive alt attributes for accessibility and SEO.' });
    } else {
        results.push({ status: 'PASS', message: 'All images include alt text or no images are present' });
    }

    return results;
}

function runSeoValidation() {
    console.log('Starting SEO validation for the current page...');
    const results = validateSeoRules();
    results.forEach(result => logSeoResult(result.status, result.message, result.detail));
}

// Auto-execute validation on the current page's DOM when loaded
(() => {
    window.addEventListener('load', async () => {
        console.log(`Page Code Validation version: ${getAppVersion()}`);
        console.log('Starting Auto HTML + SEO Validation for the current page...');
        const fullHtml = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
        await validateHTML(fullHtml);
        runSeoValidation();
    });
})();