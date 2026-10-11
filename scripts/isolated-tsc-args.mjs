import {execFileSync} from 'node:child_process';
// TS 6 requires --ignoreConfig for isolated source-file compilations; TS 5 rejects it.
let major;
export function isolatedTscArgs(args) {
  if (major === undefined) {
    const version = execFileSync('tsc', ['--version'], {encoding: 'utf8'}).trim();
    const match = /^Version\s+(\d+)\./.exec(version);
    if (!match) throw new Error(`Unknown TypeScript version: ${version}`);
    major = Number(match[1]);
  }
  return major >= 6 ? ['--ignoreConfig', ...args] : args;
}
