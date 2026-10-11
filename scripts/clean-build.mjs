// Cross-platform clean (PowerShell/Windows and Linux) without shell-specific rm.
import {rmSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=dirname(dirname(fileURLToPath(import.meta.url)));
for(const name of ['dist','server.js'])rmSync(join(root,name),{force:true,recursive:true});
console.log('Limpieza de archivos generados completada.');
