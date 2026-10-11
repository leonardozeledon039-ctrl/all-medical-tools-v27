import fs from 'node:fs';
const required=['package.json','index.html','vite.config.ts','src/main.tsx','src/App.tsx','src/data/toolsRegistry.ts'];
for(const file of required){if(!fs.existsSync(file))throw new Error('Missing '+file)}
const main=fs.readFileSync('src/main.tsx','utf8');
if(!main.includes('BrowserRouter'))throw new Error('BrowserRouter not configured');
const pkg=JSON.parse(fs.readFileSync('package.json','utf8'));
for(const name of ['react','react-dom','vite','react-router-dom']) if(!pkg.dependencies[name])throw new Error('Missing dependency '+name);
console.log('AI Studio project structure: OK');
