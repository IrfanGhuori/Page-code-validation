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

// Auto-execute validation on the current page's DOM when loaded
(() => {
    // Wait for the window to finish loading to ensure DOM is ready
    window.addEventListener('load', () => {
        console.log("Starting Auto HTML Validation for the current page...");
        // Reconstruct the full HTML of the current document
        const fullHtml = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
        validateHTML(fullHtml);
    });
})();