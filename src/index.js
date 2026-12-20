import { runScan } from "./commands/scan.js";
const HELP = `vibecheck - safety check for AI-generated code changes

Usage:
  vibecheck [options]

Options:
  --staged   check staged changes instead of working tree
  --cwd <d>  project directory
  -h, --help show help
  -v, --version show version
`;
function parseArgs(argv){const o={_:[]};for(let i=0;i<argv.length;i++){const a=argv[i];if(a==="-h"||a==="--help")o.help=true;else if(a==="-v"||a==="--version")o.version=true;else if(a==="--staged")o.staged=true;else if(a==="--cwd")o.cwd=argv[++i];else o._.push(a);}return o;}
export async function main(argv){
  const o=parseArgs(argv);
  if(o.version){console.log("1.0.0");return;}
  if(o.help){console.log(HELP);return;}
  runScan(o);
}
