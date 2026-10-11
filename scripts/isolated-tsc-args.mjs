import {execFileSync} from 'node:child_process';

/** Adapt isolated CommonJS calculator builds to the installed TypeScript major. */
export function adaptIsolatedTscArgs(args, major) {
  const result = [...args];
  if (major < 6) return result;
  // TS6 requires --ignoreConfig for command-line file inputs, and removes node10
  // module resolution (previously selected by --moduleResolution node).
  const moduleIndex = result.indexOf('--module');
  const resolutionIndex = result.indexOf('--moduleResolution');
  if (moduleIndex !== -1 && result[moduleIndex + 1].toLowerCase() === 'commonjs') {
    result[moduleIndex + 1] = 'Node16';
  }
  if (resolutionIndex !== -1 && ['node', 'node10'].includes(result[resolutionIndex + 1].toLowerCase())) {
    result[resolutionIndex + 1] = 'Node16';
  }
  if (!result.includes('--ignoreConfig')) result.unshift('--ignoreConfig');
  return result;
}

let compilerMajor;
export function isolatedTscArgs(args) {
  if (compilerMajor === undefined) {
    const version = execFileSync('tsc', ['--version'], {encoding: 'utf8'}).trim();
    const match = /^Version\s+(\d+)\./.exec(version);
    if (!match) throw new Error(`Cannot identify TypeScript version: ${version}`);
    compilerMajor = Number(match[1]);
  }
  return adaptIsolatedTscArgs(args, compilerMajor);
}
