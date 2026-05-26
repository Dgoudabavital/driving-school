const fs = require('fs');
const path = require('path');

const inputPath = path.join(__dirname, 'whatsapp_index.html');
const outDir = path.join(__dirname, 'driving_school', 'public');
const backendDir = path.join(__dirname, 'driving_school');

if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
}

let content = fs.readFileSync(inputPath, 'utf8');

// Extract CSS
let cssBlocks = [];
let replacedCss = false;
content = content.replace(/<style>([\s\S]*?)<\/style>/g, (match, css) => {
    cssBlocks.push(css);
    if (!replacedCss) {
        replacedCss = true;
        return '<link rel="stylesheet" href="style.css">';
    }
    return ''; // Remove subsequent style tags
});

// Extract JS
let jsBlocks = [];
let replacedJs = false;
content = content.replace(/<script>([\s\S]*?)<\/script>/g, (match, js) => {
    jsBlocks.push(js);
    if (!replacedJs) {
        replacedJs = true;
        return '<script src="main.js" defer></script>';
    }
    return ''; // Remove subsequent script tags
});

// Write files
fs.writeFileSync(path.join(outDir, 'style.css'), cssBlocks.join('\n\n'));
fs.writeFileSync(path.join(outDir, 'main.js'), jsBlocks.join('\n\n'));
fs.writeFileSync(path.join(outDir, 'index.html'), content);

// Provide basic server.js structure
const serverJsContent = `const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/contact', (req, res) => {
    console.log('Received contact:', req.body);
    res.json({ success: true, message: 'Message received by backend!' });
});

app.listen(PORT, () => {
    console.log(\`Server running at http://localhost:\${PORT}\`);
});
`;

fs.writeFileSync(path.join(backendDir, 'server.js'), serverJsContent);

console.log('Files separated successfully!');
