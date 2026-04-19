const fs = require('fs');

const inputFile = process.argv[2];
const outputFile = process.argv[3];
const componentName = process.argv[4] || 'Page';

const html = fs.readFileSync(inputFile, 'utf8');

// Extract everything inside <body> ... </body>
const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
if (!bodyMatch) {
    console.error('No body tag found in', inputFile);
    process.exit(1);
}

let bodyContent = bodyMatch[1];

// Global replacements for jsx
bodyContent = bodyContent.replace(/class=/g, 'className=');
bodyContent = bodyContent.replace(/for=/g, 'htmlFor=');

// Remove HTML comments
bodyContent = bodyContent.replace(/<!--[\s\S]*?-->/g, '');

bodyContent = bodyContent.replace(/<input(.*?)>/g, (match, body) => {
    if (body.endsWith('/')) return match;
    return `<input${body} />`;
});
bodyContent = bodyContent.replace(/<img(.*?)>/g, (match, body) => {
    if (body.endsWith('/')) return match;
    return `<img${body} />`;
});
bodyContent = bodyContent.replace(/<br>/g, '<br />');

// Escape unescaped entities carefully (basic fix for text nodes with single unescaped ")
// It is better to just ignore them, or handle manually
// We'll replace standalone " in text by looking at >..."<
// Actually a simpler way is to ignore for now and fix lint later if needed.
bodyContent = bodyContent.replace(/>([^<]*?)"([^<]*?)</g, '>$1&quot;$2<');

// Convert style attributes to JSX style objects
bodyContent = bodyContent.replace(/style="([^"]*)"/g, (match, styleString) => {
    const styles = styleString.split(';').filter(s => s.trim().length > 0);
    const reactStyles = styles.map(s => {
        const [key, ...values] = s.split(':');
        const value = values.join(':'); // reconnect url(...) if any
        const camelKey = key.trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase());
        return `${camelKey}: "${value.trim().replace(/"/g, '\\"')}"`;
    }).join(', ');
    return `style={{ ${reactStyles} }}`;
});

const pageContent = `export default function ${componentName}() {
  return (
    <main>
      ${bodyContent}
    </main>
  );
}`;

fs.writeFileSync(outputFile, pageContent);
console.log('Successfully generated', outputFile);
