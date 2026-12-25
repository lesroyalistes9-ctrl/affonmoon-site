// One small file that says how fresh this build is. The daily job compares it with the repository.
import { site, changelog } from '../../lib/site.js';
import state from '../../../monitor/state.json';
import { execSync } from 'node:child_process';

// The commit this build was made from: Netlify gives it, a local clone asks git.
function commitId() {
  if (process.env.COMMIT_REF) return process.env.COMMIT_REF.slice(0, 12);
  try { return execSync('git rev-parse HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim().slice(0, 12); } catch { return null; }
}

export function GET() {
  const entries = [...changelog].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const body = {
    site: site.url,
    commit: commitId(),
    lastMoonCheck: state.lastRun || null,
    moonPagesCompared: state.ok ?? Object.keys(state.sources || {}).length,
    changelogEntries: entries.length,
    latestChange: entries[0] ? { id: entries[0].id, date: entries[0].date, kind: entries[0].kind } : null,
    feeReadingsDate: site.readingsDate,
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { 'content-type': 'application/json; charset=utf-8' } });
}
