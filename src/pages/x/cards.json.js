// The words of every X card, for scripts/xcards.mjs, which draws them.
import { xCards } from '../../lib/xcards.js';

export function GET() {
  return new Response(JSON.stringify({ cards: xCards }), { headers: { 'Content-Type': 'application/json' } });
}
